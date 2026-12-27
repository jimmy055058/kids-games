#!/usr/bin/env python3
"""改過任何檔案後執行：python3 tools/update.py
重算每個檔案的指紋並寫進 sw.js，玩家的裝置才會知道有新版，而且只下載有變的檔案。"""
import hashlib,json,os,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));F={}
for d,ds,fs in os.walk(R):
    ds[:]=[x for x in ds if x not in('.git','tools')]
    for f in fs:
        p=os.path.relpath(os.path.join(d,f),R).replace(os.sep,'/')
        if p.endswith(('.html','.js','.mp3','.png','.woff2','.css','.webmanifest'))and p!='sw.js':F[p]=hashlib.sha256(open(os.path.join(d,f),'rb').read()).hexdigest()
s=open(R+'/sw.js',encoding='utf-8').read()
s=re.sub(r'const FILES=\{.*?\};',lambda m:'const FILES='+json.dumps(dict(sorted(F.items())),indent=0)+';',s,flags=re.S)
open(R+'/sw.js','w',encoding='utf-8').write(s);print(len(F),'個檔案')
