"""Make the pages stand on their own. Run by update-from-project.sh.

Some school and parental filters (macOS Screen Time, for example) allow only the page
that was approved and hold back everything it loads. So the main page carries its own
code and fonts, and says what is wrong if something still can't load.
"""
import base64, glob, hashlib, re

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

GOOGLE = re.compile(r'<link href="https://fonts\.googleapis\.com/[^>]*>')
FACE = "@font-face{font-family:%s;font-weight:%s;font-display:swap;src:url(%s) format('woff2')}"

sources = sorted(glob.glob('*.js') + glob.glob('play/*.html') + glob.glob('fonts/*.woff2')) + ['index.html', 'build-page.py']
version = hashlib.sha256(b''.join(open(p, 'rb').read() for p in sources)).hexdigest()[:10]
write('version.txt', version + '\n')

for path in glob.glob('play/*.html'):
    page = read(path)
    face = '<style>' + FACE % ('Lexend', '100 900', '../fonts/lexend.woff2') + '</style>'
    write(path, GOOGLE.sub(lambda m: face, page))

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

page = read('index.html')
page = GOOGLE.sub('', page)
faces = FACE % ('Lexend', '100 900', font('fonts/lexend.woff2')) + FACE % ('Unbounded', '800', font('fonts/unbounded-800.woff2'))
page = swap(page, '</style></head>', '</style><style>' + faces + '</style></head>')
page = swap(page, '<title>', '<link rel="icon" href="favicon.svg">\n<title>')
page = swap(page, '<main id="m"></main>', '<main id="m"><p id="boot" style="padding:24px;text-align:center">Loading…</p></main>\n<noscript><p style="padding:24px;text-align:center">This site needs JavaScript, which is turned off in this browser.</p></noscript>\n' + GUARD)

def inline(m):
    code = read(m.group(1))
    assert '</script' not in code.lower(), m.group(1)
    return '<script>/* ' + m.group(1) + ' */\n' + code + '\n</script>'

page, n = re.subn(r'<script src="([a-z]+\.js)"></script>', inline, page)
assert n >= 7 and '<script src' not in page and 'fonts.googleapis' not in page
write('index.html', page)
