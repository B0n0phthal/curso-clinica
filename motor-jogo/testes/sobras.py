"""Procura sobras do tema antigo no código-fonte.
Uso: python3 testes/sobras.py clínica Lino lince Gestor retinógrafo ...
Mostra arquivo:linha de cada ocorrência (ignora course_w*.js se --sem-conteudo)."""
import sys, glob, os, re
H = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src')
words = [w for w in sys.argv[1:] if not w.startswith('--')]
skip = '--sem-conteudo' in sys.argv
n = 0
for f in sorted(glob.glob(os.path.join(H, '*'))):
    b = os.path.basename(f)
    if not b.endswith(('.js', '.html', '.css')) or (skip and b.startswith(('course_w', 'lessons'))): continue
    for i, line in enumerate(open(f, encoding='utf-8'), 1):
        for w in words:
            if re.search(re.escape(w), line, re.I):
                n += 1; print('%s:%d  [%s]  %s' % (b, i, w, line.strip()[:110]))
print('\n%d ocorrência(s)' % n)
