# السبورة L23B (منسوخة من أدوات L21B ← L18A ← L17 ← L12A = نسخة أدوات L7X)
import re,json,sys,glob
V='/home/claude/secondary-application-/tools/khutwa-work/video/'
md=open(V+'hist_l23_script_v1.md',encoding='utf-8').read()
sec=md.split('## BOARD L23B')[1].split('### كروت الحفظ — L23B')[0]
rc=md.split('### مراجعة L23B (RB)')[1].split('\n---')[0]
S={};SRC={}
AR=str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩')
def src(x):
    x=x.strip()
    if x in ('—',''): return ''
    out=[]
    for p in re.split(r'\)\s*\+\s*|\+\s*\(|\s\+\s',x):
        p=p.replace('(','').replace(')','').strip()
        if not p: continue
        p=re.sub(r'درس (\d)',r'الدرس \1',p)
        p=re.sub(r'(?<![؀-ۿ])ص(\d)',r'الكتاب ص\1',p)
        out.append(p)
    r=' + '.join(out)
    i=r.find('الكتاب ')
    if i>=0: r=r[:i+7]+r[i+7:].replace('الكتاب ','')
    return r.translate(AR)
for l in sec.splitlines():
    c=[x.strip() for x in l.split('|')]
    if len(c)>4 and re.match(r'^(23B\.\d+(-[سحج])?|APP)$',c[1]): S[c[1]]=c[2];SRC[c[1]]=src(c[4])
for l in rc.splitlines():
    c=[x.strip() for x in l.split('|')]
    if len(c)>3 and re.match(r'^RB\d+$',c[1]): S[c[1]]=c[2];SRC[c[1]]='مراجعة'
for k in S:
    if k.endswith('-ح'): SRC[k]='طريقة الحل'
assert len(S)==24,len(S)
if len(sys.argv)>1:
    for k,t in S.items(): print(k,'|',SRC[k],'|',t)
    sys.exit()
t=open(V+'board_template.html',encoding='utf-8').read()
body=''.join(open(f,encoding='utf-8').read()+'\n' for f in sorted(glob.glob('/home/claude/out/tools/L23B_p[0-9].js')))
body=body.replace('/*__APP__*/',open('/home/claude/out/tools/APP_card.js',encoding='utf-8').read())
a=t.index('/*__CONTENT_START__');b=t.index('/*__CONTENT_END__*/')+len('/*__CONTENT_END__*/')
t=t[:a]+'/*__CONTENT_START__*/\nconst S='+json.dumps(S,ensure_ascii=False)+',SRC='+json.dumps(SRC,ensure_ascii=False)+';\n'+body+'\n/*__CONTENT_END__*/'+t[b:]
t,n1=re.subn(r'<title>.*?</title>','<title>خُطوة · تاريخ · الدرس ٢٣ · السبورة L23B (الفصل ٢ · لجان الأدوار: المنظمات الإقليمية)</title>',t)
t,n2=re.subn(r'<p id="note">نسخة v7 · الافتتاحية A0 \+ الشرايح A1–A3 \(السكريبت v3 \+ تبسيط v4\)\.','<p id="note">نسخة v1 · السبورة L23B (الدرس ٢٣ · الفصل ٢: ثانيًا: المنظمات الإقليمية، والجامعة العربية، والتعاون الإسلامي، والاتحاد الأوروبي — 23B.1–23B.19، ودقيقة المراجعة RB).',t)
H=int(open("/home/claude/out/tools/L23B_H.txt").read()) if __import__("os").path.exists("/home/claude/out/tools/L23B_H.txt") else 9000
t,n3=re.subn(r'<rect y="-1800" width="3200" height="3600"','<rect y="-1800" width="3200" height="%d"'%H,t)
assert (n1,n2,n3)==(1,1,2),(n1,n2,n3)
t,n4=re.subn(r"if\(l!==curL\)\{curL=l;","if(l!==curL){curL=l;$('#sub').style.fontSize=l&&l.tk.length>70?'.56em':l&&l.tk.length>50?'.62em':l&&l.tk.length>38?'.68em':l&&l.tk.length>27?'.74em':l&&l.tk.length>21?'.88em':'';",t)
t,n5=re.subn(r"#world text\{font-family:Lalezar,Cairo,Tahoma,sans-serif\}","#world text{font-family:Lalezar,Cairo,Tahoma,sans-serif;text-rendering:geometricPrecision}",t)
assert (n4,n5)==(1,1),(n4,n5)
open('/home/claude/out/khutwa_hist_board_L23B.html','w',encoding='utf-8').write(t)
print('built',len(S))
