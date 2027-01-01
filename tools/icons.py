from PIL import Image,ImageDraw,ImageFont
import re
F='/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'
def icon(n,pad=0):
    s=4;N=n*s;im=Image.new('RGB',(N,N),'#ffffff');d=ImageDraw.Draw(im)
    b0,b1=int(N*.70),int(N*.86)                      # station-sign line band
    d.rectangle([0,b0,N,b1],fill='#c8371f')
    w=b1-b0;d.rectangle([N//2-w//2,b0,N//2+w//2,b1],fill='#8f2413');k=int(w*.24);d.rectangle([N//2-w//2+k,b0+k,N//2+w//2-k,b1-k],fill='#ffffff')
    f=ImageFont.truetype(F,int(N*(.50 if pad else .56)),index=0);d.text((N/2,N*(.375 if pad else .36)),'旅',font=f,fill='#16191d',anchor='mm')
    return im.resize((n,n),Image.LANCZOS)
icon(180).save('icons/apple-touch-icon.png',optimize=True);icon(192).save('icons/icon-192.png',optimize=True);icon(512).save('icons/icon-512.png',optimize=True);icon(512,1).save('icons/icon-maskable-512.png',optimize=True)
# launch screens: css w, css h, ratio
S=[(375,667,2),(375,812,3),(390,844,3),(393,852,3),(402,874,3),(414,896,2),(414,896,3),(420,912,3),(428,926,3),(430,932,3),(440,956,3)]
tags=[]
for w,h,r in S:
    for mode,bg,fg in (('light','#f3f5f4','#16191d'),('dark','#12161c','#f0f2f3')):
        W,H=w*r,h*r;im=Image.new('RGB',(W,H),bg);d=ImageDraw.Draw(im);cy=int(H*.44)
        f=ImageFont.truetype(F,int(W*.26));d.text((W/2,cy),'旅',font=f,fill=fg,anchor='mm')
        y=cy+int(W*.21);t=int(W*.055);d.rectangle([0,y,W,y+t],fill='#c8371f');d.rectangle([W//2-t//2,y,W//2+t//2,y+t],fill='#8f2413');k=int(t*.24);d.rectangle([W//2-t//2+k,y+k,W//2+t//2-k,y+t-k],fill=bg)
        n=f'icons/splash-{w}x{h}-{r}-{mode}.png';im.quantize(32).save(n,optimize=True)
        tags.append(f'<link rel="apple-touch-startup-image" media="(device-width:{w}px) and (device-height:{h}px) and (-webkit-device-pixel-ratio:{r}) and (orientation:portrait) and (prefers-color-scheme:{mode})" href="{n}">')
h=open('index.html').read();h=re.sub(r'(<!--SPLASH-->)(\n<link rel="apple-touch-startup-image".*)*','<!--SPLASH-->\n'+'\n'.join(tags),h);open('index.html','w').write(h)
