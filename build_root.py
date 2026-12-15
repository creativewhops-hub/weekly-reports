"""Copy the newest week's page to the site root, pointing its images into that week's folder.
Usage: python3 build_root.py 2026-12-15"""
import sys
d=sys.argv[1]; P=f'reports/{d}/'
s=open(P+'index.html').read()
for a in ['src="img/','src="shots/','url(shots/','"shots/p-"','talesbypre:"shots/','src="img/${p[2]}']:
    s=s.replace(a,a.replace('img/',P+'img/',1) if 'img/' in a else a.replace('shots/',P+'shots/',1))
open('index.html','w').write(s)
