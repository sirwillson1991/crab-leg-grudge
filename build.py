# Rebuild index.html from src/: python3 build.py
import glob
js='\n'.join(open(f).read() for f in sorted(glob.glob('src/[0-9]_*.js')))
html=open('src/shell.html').read().replace('/*GAME*/',js)
open('index.html','w').write(html)
print(len(html))
