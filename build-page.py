"""Make the pages stand on their own. Run by update-from-project.sh.

Some school and parental filters (macOS Screen Time, for example) allow only the page
that was approved and hold back everything it loads. So the main page carries its own
code and fonts, and says what is wrong if something still can't load.
"""
import base64, glob, hashlib, os, re, subprocess

def read(path):
    with open(path, encoding='utf8') as f:
        return f.read()

def write(path, text):
    with open(path, 'w', encoding='utf8') as f:
        f.write(text)

def font(path):
    with open(path, 'rb') as f:
        return 'data:font/woff2;base64,' + base64.b64encode(f.read()).decode()

def swap(text, old, new):
    assert text.count(old) == 1, (old[:60], text.count(old))
    return text.replace(old, new)

def old(code):
    """Rewrite newer JavaScript so that older browsers can run it."""
    out = subprocess.run(['npx', '--yes', 'esbuild@0.25.0', '--loader=js', '--target=safari11', '--charset=utf8'],
                         input=code, capture_output=True, text=True, check=True).stdout
    assert '</script' not in out.lower()
    return out

RULE = re.compile(r'([^{}]+)\{([^{}]*)\}')
VALUE = r'((?:[^;{}"\'`()]|\((?:[^()]|\([^()]*\))*\))+)'

def sides(m):
    """padding-inline and padding-block, spelled the way Safari before 14.1 knows them."""
    kind, way, value = m.groups()
    parts = re.findall(r'(?:[^\s()]|\((?:[^()]|\([^()]*\))*\))+', value.replace('!important', ''))
    a, b = ('left', 'right') if way == 'inline' else ('top', 'bottom')
    end = '!important' if '!important' in value else ''
    return f'{kind}-{a}:{parts[0]}{end};{kind}-{b}:{parts[-1]}{end}'

def old_css(css):
    """Give flex rows margins where the browser ignores "gap" (compat.js adds the class nogap)."""
    flex = {}
    def rule(m):
        sel, body = m.group(1), m.group(2)
        gap = re.search(r'(?:^|;)\s*gap:([^;]+)', body)
        names = [x.strip() for x in re.sub(r'/\*.*?\*/', '', sel, flags=re.S).split(',')]
        if re.search(r'display:(inline-)?flex', body):
            kind = 'wrap' if 'flex-wrap:wrap' in body else 'column' if 'direction:column' in body else 'row'
            for x in names:
                flex[x] = kind
        out = m.group(0)
        if not gap or 'display:grid' in body:
            return out
        g = gap.group(1).split()
        for x in names:
            kind = flex.get(x) or flex.get(x.split(' ')[-1]) or flex.get('.' + x.split(' ')[-1].strip('.').split('.')[0])
            if x.startswith(':') or not kind:
                continue
            out += {'wrap': f'.nogap {x}>*{{margin-right:{g[-1]};margin-bottom:{g[0]}}}',
                    'column': f'.nogap {x}>*+*{{margin-top:{g[0]}}}',
                    'row': f'.nogap {x}>*+*{{margin-left:{g[-1]}}}'}[kind]
        return out
    css = RULE.sub(rule, css)
    # Safari 16 leaves a page blank below its first screen when the body has overflow-x:clip.
    return css.replace('overflow-x:clip', 'overflow-x:hidden')

def older(text):
    text = re.sub(r'<style>(.*?)</style>', lambda m: '<style>' + old_css(m.group(1)) + '</style>', text, flags=re.S)
    text = re.sub(r'height:calc\(100dvh - (\d+px)\)', r'height:calc(100vh - \1);height:calc(100dvh - \1)', text)
    return re.sub(r'\b(padding|margin)-(inline|block):' + VALUE, sides, text)

GOOGLE = re.compile(r'<link href="https://fonts\.googleapis\.com/[^>]*>')
FACE = "@font-face{font-family:%s;font-weight:%s;font-display:swap;src:url(%s) format('woff2')}"

sources = sorted(glob.glob('*.js') + glob.glob('play/*.html') + glob.glob('fonts/*.woff2')) + ['index.html', 'build-page.py']
version = hashlib.sha256(b''.join(open(p, 'rb').read() for p in sources)).hexdigest()[:10]
write('version.txt', version + '\n')

for path in glob.glob('play/*.html'):
    page = older(read(path))
    face = '<style>' + FACE % ('Lexend', '100 900', '../fonts/lexend.woff2') + '</style>'
    page, n = re.subn(r'<script>(.*?)</script>', lambda m: '<script>\n' + old(m.group(1)) + '</script>', page, flags=re.S)
    assert n == 1, (path, n)
    write(path, GOOGLE.sub(lambda m: face + '<script>\n' + read('compat.js') + '</script>', page))

# Written in plain old JavaScript so that it runs even where the app itself can't.
GUARD = '''<script>
(function(){
var problems=[],tried=0;
window.onerror=function(m,f,l){problems.push(m+(l?' (line '+l+')':''))};
function box(html){var d=document.createElement('div');d.setAttribute('role','alert');
 d.style.cssText='max-width:760px;margin:16px auto;padding:18px 22px;border-radius:18px;background:#fffaf0;color:#17163b;line-height:1.6';d.innerHTML=html;return d}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function check(){var b=document.getElementById('boot');if(!b||tried)return;tried=1;
 b.parentNode.replaceChild(box('<b>Sorry, this page could not start.</b><br>Ask a grown-up to refresh it, or to open it in another browser.<br><small>What went wrong: '+esc(problems.join('; ')||'the app did not run')+'<br>Browser: '+esc(navigator.userAgent)+'</small>'),b)}
window.addEventListener('load',function(){setTimeout(check,300)});setTimeout(check,8000);
/* Can the page reach its own files? A filter that blocks them leaves videos, songs and games empty.
   The same file says if a newer version is out; if so, reload once. */
window.addEventListener('load',function(){if(!window.fetch||navigator.onLine===false||location.protocol==='file:')return;
 fetch('version.txt',{cache:'no-store'}).then(function(r){return r.text().then(function(t){t=t.trim();
  if(!r.ok||!/^[0-9a-f]{10}$/.test(t))throw 0;
  if(t!=='VERSION'){var k=location.pathname+'v';try{if(sessionStorage.getItem(k)!==t){sessionStorage.setItem(k,t);if(sessionStorage.getItem(k)===t)location.reload()}}catch(e){}}})})
 ['catch'](function(){var m=document.getElementById('m');m.parentNode.insertBefore(box('<b>Some parts of this site are blocked or could not load.</b><br>Songs, videos and games may not work. If this computer uses Screen Time or another filter, a grown-up can allow this address: <b>'+esc(location.hostname)+'</b>'),m)})});
})();
</script>'''.replace('VERSION', version)

page = older(read('index.html'))
page = GOOGLE.sub('', page)
faces = FACE % ('Lexend', '100 900', font('fonts/lexend.woff2')) + FACE % ('Unbounded', '800', font('fonts/unbounded-800.woff2'))
page = swap(page, '</style></head>', '</style><style>' + faces + '</style></head>')
page = swap(page, '<title>', '<link rel="icon" href="favicon.svg">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<meta name="apple-mobile-web-app-title" content="Fox’s Term 3">\n<title>')
page = swap(page, '<main id="m"></main>', '<main id="m"><p id="boot" style="padding:24px;text-align:center">Loading…</p></main>\n<noscript><p style="padding:24px;text-align:center">This site needs JavaScript, which is turned off in this browser.</p></noscript>\n' + GUARD + '<script>\n' + read('compat.js') + '</script>')

def inline(m):
    return '<script>/* ' + m.group(1) + ' */\n' + old(older(with_downloads(m.group(1), read(m.group(1))))) + '</script>'

# The website alone has downloads: every song in one zip, and each music video on its song's page.
ZIP = 'downloads/fox-term-3-songs.zip'

def megabytes(path):
    return max(1, round(os.path.getsize(path) / 1e6))

def with_downloads(name, code):
    if name != 'app.js':
        return code
    code = swap(code, 'and see the words.</p><ol class="list">', 'and see the words.</p><p style="margin-bottom:18px"><a class="b" href="' + ZIP
                + '" download>Download all ${SG.length} songs</a> <small>' + str(megabytes(ZIP)) + ' MB</small></p><ol class="list">')
    sizes = [megabytes(v) for v in re.findall(r'"mv": "([^"]+)"', read('songs.js'))]
    return swap(code, '<h2>Music video</h2>${mvBox(n)}</div>', '<h2>Music video</h2>${mvBox(n)}<p style="margin-top:14px"><a class="b" href="${s.mv}" download="${'
                + r"esc(s.title.replace(/[?:\/]/g,'').replace(/’/g,'\''))" + '}.mp4">Download this video</a> <small>${' + str(sizes) + '[n-1]} MB</small></p></div>')

page, n = re.subn(r'<script src="([a-z]+\.js)"></script>', inline, page)
assert n >= 7 and '<script src' not in page and 'fonts.googleapis' not in page
write('index.html', page)
