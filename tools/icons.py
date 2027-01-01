from PIL import Image,ImageDraw,ImageFont
import re
F='/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'
import math
def petal(d,x,y,r,a,c):  # notched cherry petal, bezier matches app.js
    def bz(p0,p1,p2,p3): return [tuple((1-t)**3*p0[i]+3*(1-t)**2*t*p1[i]+3*(1-t)*t*t*p2[i]+t**3*p3[i] for i in(0,1)) for t in [k/16 for k in range(17)]]
    P=bz((0,0),(-6,-3),(-5,-9),(-2,-11.5))+[(0,-9.6)]+bz((2,-11.5),(5,-9),(6,-3),(0,0));q=r/12;s_,c_=math.sin(a),math.cos(a)
    d.polygon([(x+q*(u*c_-v*s_),y+q*(u*s_+v*c_)) for u,v in P],fill=c)
def flower(d,x,y,r,a,c,h):
    for k in range(5): petal(d,x,y,r,math.radians(a+72*k),c)
    d.ellipse([x-r*.17,y-r*.17,x+r*.17,y+r*.17],fill=h)
def icon(n,pad=0):
    s=4;N=n*s;im=Image.new('RGB',(N,N),'#f9c3d3');d=ImageDraw.Draw(im)
    flower(d,N*.5,N*.5,N*(.43 if pad else .48),0,'#ffffff','#ffffff')
    f=ImageFont.truetype(F,int(N*(.33 if pad else .37)),index=0);d.text((N/2,N*.49),'旅',font=f,fill='#c02f68',anchor='mm')
    return im.resize((n,n),Image.LANCZOS)
icon(180).save('icons/apple-touch-icon.png',optimize=True);icon(192).save('icons/icon-192.png',optimize=True);icon(512).save('icons/icon-512.png',optimize=True);icon(512,1).save('icons/icon-maskable-512.png',optimize=True)
# launch screens: css w, css h, ratio
S=[(375,667,2),(375,812,3),(390,844,3),(393,852,3),(402,874,3),(414,896,2),(414,896,3),(420,912,3),(428,926,3),(430,932,3),(440,956,3)]
tags=[]
for w,h,r in S:
    for mode,bg,fg in (('light','#fdf1f4','#2c1a25'),('dark','#170f1e','#f9eff4')):
        W,H=w*r,h*r;im=Image.new('RGB',(W,H),bg);d=ImageDraw.Draw(im);cy=int(H*.44)
        f=ImageFont.truetype(F,int(W*.26));d.text((W/2,cy),'旅',font=f,fill=fg,anchor='mm')
        p,p2,hh=('#f7b6ca','#fbd3de','#c02f68') if mode=='light' else ('#f3a3bd','#ffcfde','#a8305f')
        for fx,fy,fr,fa,fc in ((.93,.05,.15,10,p),(.74,.03,.11,40,p2),(.97,.17,.10,-15,p2),(.60,.07,.06,5,p),(.07,.95,.15,20,p),(.27,.98,.10,-10,p2),(.05,.84,.09,35,p2)): flower(d,W*fx,H*fy,W*fr,fa,fc,hh)
        flower(d,W/2,cy+int(W*.25),W*.045,0,p,hh)
        n=f'icons/splash-{w}x{h}-{r}-{mode}.png';im.quantize(32).save(n,optimize=True)
        tags.append(f'<link rel="apple-touch-startup-image" media="(device-width:{w}px) and (device-height:{h}px) and (-webkit-device-pixel-ratio:{r}) and (orientation:portrait) and (prefers-color-scheme:{mode})" href="{n}">')
h=open('index.html').read();h=re.sub(r'(<!--SPLASH-->)(\n<link rel="apple-touch-startup-image".*)*','<!--SPLASH-->\n'+'\n'.join(tags),h);open('index.html','w').write(h)
