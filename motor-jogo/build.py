"""Gera o jogo (um único index.html offline + sw.js + manifest) a partir de src/.
Uso:  python3 build.py [versao]      -> dist/   (versao = texto do cache, ex.: 2026-12-22)
Tudo do tema fica em src/tema.js; ícones em icones/ (180 e 512 px)."""
import os, re, sys, glob, shutil
H = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(H, 'src'); D = os.path.join(H, 'dist')
R = lambda n: open(os.path.join(S, n), encoding='utf-8').read()
ver = sys.argv[1] if len(sys.argv) > 1 else 'dev'
tema = R('tema.js')
get = lambda k: re.search(k + r":\s*'([^']*)'", tema).group(1)
nome, sub, cache = get('nome'), get('subtitulo'), get('cache')
mods = sorted(glob.glob(os.path.join(S, 'course_w*.js')), key=lambda p: int(re.search(r'course_w(\d+)', p).group(1)))
files = ['course_utils.js'] + [os.path.basename(m) for m in mods] + ['course_optfix.js', 'course_num.js', 'lessons.js', 'tema.js', 'treino.js', 'extra_state.js', 'game.js', 'calc.js', 'page.js', 'fx.js', 'extra.js', 'nivel_dados.js', 'nivel.js']
css = R('game.css') + '\n' + R('course_fig.css') + '\n.ill{margin:6px 0 4px;background:var(--surface-2);border-radius:14px;padding:10px 8px 8px}\n.ill svg{width:100%;height:auto;display:block;overflow:visible}\n' + R('calc.css') + '\n' + R('fx.css') + '\n' + R('extra.css') + '\n' + R('nivel.css')
js = '\n'.join(R(f) for f in files) + "\ngo('mapa');"
html = ('<!DOCTYPE html>\n<!-- jogo-curso-app -->\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n'
 '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>' + nome + ': ' + sub + '</title>\n'
 '<meta name="theme-color" content="#F3EEE3"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">\n'
 '<meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="' + nome + '">\n'
 '<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-180.png">\n'
 + R('fonts.html') + '<style>\n' + css + '\n</style>\n</head>\n<body>\n' + R('body.html') + '<script>\n' + js + '\n</script>\n</body>\n</html>\n')
sw = R('sw.js')
sw = re.sub(r"const VERSION = '[^']*';", "const VERSION = '%s';" % ver, sw, count=1)
sw = re.sub(r"const PFX = '[^']*';", "const PFX = '%s';" % cache, sw, count=1)
sw = sw.replace("'./icon-lino-180.png', './icon-lino-512.png'", "'./icon-180.png', './icon-512.png'")
sw = sw.replace("const MARK = 'jogo-gestor-app';", "const MARK = 'jogo-curso-app';")
os.makedirs(D, exist_ok=True)
open(os.path.join(D, 'index.html'), 'w', encoding='utf-8').write(html)
open(os.path.join(D, 'sw.js'), 'w', encoding='utf-8').write(sw)
open(os.path.join(D, 'manifest.webmanifest'), 'w', encoding='utf-8').write('{\n  "name": "%s: %s",\n  "short_name": "%s",\n  "start_url": "./",\n  "scope": "./",\n  "display": "standalone",\n  "background_color": "#F3EEE3",\n  "theme_color": "#F3EEE3",\n  "lang": "pt-BR",\n  "icons": [\n    { "src": "icon-180.png", "sizes": "180x180", "type": "image/png" },\n    { "src": "icon-512.png", "sizes": "512x512", "type": "image/png" }\n  ]\n}\n' % (nome, sub, nome))
shutil.copy(os.path.join(H, 'icones', 'icon-lino-180.png'), os.path.join(D, 'icon-180.png'))
shutil.copy(os.path.join(H, 'icones', 'icon-lino-512.png'), os.path.join(D, 'icon-512.png'))
print('ok', nome, ver, len(html), 'bytes')
