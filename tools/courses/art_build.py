#!/usr/bin/env python3
"""Daniel's 70 Weeks art: export WebP (1280 + 640) and record a focal point per image.

  python3 tools/courses/art_build.py            # export from art-src/*.jpg (if present) and refresh art_focal.json

Sources: tools/courses/art-src/<name>.jpg (full-size paintings). Images with no art-src file keep their current
studies/daniel-70-weeks/<name>-1280.webp and are only analysed.

Focal points (art_focal.json -> studies/daniel-70-weeks.json "art"): for each image
  faces : [[x,y,w,h], ...] normalised 0..1, found with OpenCV YuNet (tools/courses/models/yunet.onnx, downloaded on
          first run from opencv_zoo), because Valentin wants faces centred and never cut off in any crop
  fx,fy : normalised focal point = centre of the union box of the faces (or FOCUS_MANUAL for images with no faces)
  w,h   : exported pixel size of the -1280 file (the app uses them for the width/height attributes)
The app (dnPic + dnFocus in index.html) writes object-position per image from fx,fy so the face sits in the middle of
whatever box the image is shown in (hero, cards, journey, presenter), clamped to the image edges.
A new image: drop <name>.jpg in art-src/, add it to NAMES, run this script, run build.py, bump ?v=/CACHE."""
import os, sys, json, urllib.request
import cv2
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); R=os.path.abspath(os.path.join(HERE,'..','..'))
OUT=R+'/studies/daniel-70-weeks'; SRC=HERE+'/art-src'
NAMES=['hero','baptism','cross','jesus-cross','church','nations','jerusalem','cutoff','books','quiz','babylon-map','stephen','l2-hero','l2-strip','l2-lamassu','l2-temple']
# images where no face exists: the subject centre (x,y as 0..1), set by eye
FOCUS_MANUAL={'cross':(0.62,0.46),'jerusalem':(0.58,0.52),'cutoff':(0.46,0.60),'books':(0.48,0.58),'quiz':(0.50,0.45),'babylon-map':(0.5,0.5),'l2-strip':(0.5,0.5),'l2-lamassu':(0.62,0.42),'l2-temple':(0.66,0.45)}
# Maps with labels must never be cropped (object-fit:contain in the app).
FIT_CONTAIN={'babylon-map'}
MODEL=HERE+'/models/yunet.onnx'
MODEL_URL='https://github.com/opencv/opencv_zoo/raw/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx'
def detector(w,h,th):
    if not os.path.exists(MODEL):
        os.makedirs(os.path.dirname(MODEL),exist_ok=True); urllib.request.urlretrieve(MODEL_URL,MODEL)
    return cv2.FaceDetectorYN.create(MODEL,'',(w,h),th,0.3,5000)
def faces_of(path):
    im=cv2.imread(path); h,w=im.shape[:2]
    for th in (0.6,0.4,0.25):
        _,f=detector(w,h,th).detect(im)
        if f is not None and len(f): return [[round(max(0,float(r[0]))/w,4),round(max(0,float(r[1]))/h,4),round(float(r[2])/w,4),round(float(r[3])/h,4)] for r in f if r[14]>=th]
    return []
def export(name):
    s=f'{SRC}/{name}.jpg'
    if not os.path.exists(s): return None
    im=Image.open(s).convert('RGB'); ar=im.width/im.height
    for w in (1280,640):
        h=round(w/ar); im.resize((w,h),Image.LANCZOS).save(f'{OUT}/{name}-{w}.webp','WEBP',quality=82,method=6)
    return s
art={}
for n in NAMES:
    src=export(n) or f'{OUT}/{n}-1280.webp'
    tmp=None
    if src.endswith('.webp'):
        tmp='/tmp/_art_'+n+'.png'; Image.open(src).convert('RGB').save(tmp); src=tmp
    fc=[] if n in FOCUS_MANUAL else faces_of(src)
    w,h=Image.open(f'{OUT}/{n}-1280.webp').size
    if fc:
        # YuNet boxes cover brow-to-chin; pad up for the hair, and a little at the sides and below, before centring
        pad=[(f[0]-f[2]*0.25,f[1]-f[3]*0.55,f[0]+f[2]*1.25,f[1]+f[3]*1.2) for f in fc]
        x0=min(q[0] for q in pad); y0=min(q[1] for q in pad); x1=max(q[2] for q in pad); y1=max(q[3] for q in pad)
        fx,fy=(x0+x1)/2,(y0+y1)/2
    else:
        fx,fy=FOCUS_MANUAL.get(n,(0.5,0.5))
    rec={'w':w,'h':h,'fx':round(fx,4),'fy':round(fy,4),'faces':fc}
    if n in FIT_CONTAIN: rec['fit']='contain'
    art[n]=rec
    print(n,w,h,'focal',round(fx,3),round(fy,3),'faces',len(fc))
json.dump(art,open(HERE+'/art_focal.json','w'),indent=1)
