#!/usr/bin/env python3
"""Add a photo from Wikimedia Commons, with its credit. Needs Python and Pillow (pip install pillow).

  python3 tools/photo.py PLACE_ID "File:Name of photo.jpg"          main photo
  python3 tools/photo.py PLACE_ID "File:Another one.jpg" --more     adds to the slideshow

Find file names at commons.wikimedia.org. Then run check.mjs and build.mjs."""
import html,io,json,os,re,sys,time,urllib.error,urllib.parse,urllib.request
from PIL import Image,ImageOps
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
a=[x for x in sys.argv[1:] if x!='--more'];more='--more' in sys.argv
if len(a)!=2: sys.exit(__doc__)
pid,title=a
if not re.fullmatch(r'[a-z0-9_]+',pid): sys.exit('The id must be lowercase letters, numbers or _')
def get(u):
    for i in range(6):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'JapanTripGuide/1.0 (https://github.com/mbriney/JapanTrip; personal family guide)'}),timeout=45).read()
        except urllib.error.HTTPError as e:
            if e.code in(400,404): break
            time.sleep(min(int(e.headers.get('Retry-After') or 6)+2,30))
        except OSError: time.sleep(4)
    sys.exit('Could not fetch it. Commons may be busy: try again in a few minutes.')
q=urllib.parse.urlencode(dict(action='query',format='json',titles=title,prop='imageinfo',iiprop='url|extmetadata',iiurlwidth=960))
p=next(iter(json.loads(get('https://commons.wikimedia.org/w/api.php?'+q))['query']['pages'].values()))
if 'imageinfo' not in p: sys.exit('No such file on Commons: '+title)
x=p['imageinfo'][0];m=x['extmetadata'];F='data/credits.js'
s,t=open(F,encoding='utf8').read().split(';\nwindow.SLIDES=');C=json.loads(s.split('=',1)[1]);S=json.loads(t.strip().rstrip(';'))
n=1
while f's/{pid}-{n}' in C: n+=1
key=f's/{pid}-{n}' if more else pid;w=720 if more else 760
im=ImageOps.exif_transpose(Image.open(io.BytesIO(get(x['thumburl'])))).convert('RGB')
ImageOps.fit(im,(w,int(w*.68)),Image.LANCZOS,centering=(.5,.42)).save(f'img/{key}.webp','WEBP',quality=62,method=6)
C[key]=dict(artist=html.unescape(re.sub('<[^>]+>','',m.get('Artist',{}).get('value','Unknown'))).strip()[:60],license=m.get('LicenseShortName',{}).get('value','?'),url=x['descriptionurl'])
if more: S.setdefault(pid,[]).append(key)
open(F,'w',encoding='utf8').write('window.CREDITS='+json.dumps(C,ensure_ascii=False,separators=(',',':'))+';\nwindow.SLIDES='+json.dumps(S,separators=(',',':'))+';\n')
print('saved',f'img/{key}.webp','by',C[key]['artist'],C[key]['license'])
