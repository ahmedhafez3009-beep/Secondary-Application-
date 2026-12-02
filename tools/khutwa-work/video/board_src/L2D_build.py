# السبورة L2D: ركن الامتحان للدرس ٢ (2D.1–2D.17-ج على «قالب ركن الامتحان») + دقيقة المراجعة RC + الكويز والدرس الجاي وتنويه التطبيق والتوقيع
import re,json,sys,glob
V='/home/claude/secondary-application-/tools/khutwa-work/video/'
md=open(V+'hist_l2_script_v1.md',encoding='utf-8').read()
sec=md.split('## BOARD L2D')[1].split('## أسئلة لأحمد')[0]
main=sec.split('### دقيقة المراجعة RC')[0]
rc=sec.split('### دقيقة المراجعة RC')[1].split('### الكويز')[0]
end=sec.split('### الكويز والدرس الجاي والتوقيع')[1]
S={};SRC={}
AR=str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩')
def src(x):
    x=x.strip()
    if x in ('—',''): return ''
    out=[]
    for p in x.replace('(','').replace(')','').split('+'):
        p=p.strip()
        p=re.sub(r'درس (\d)',r'الدرس \1',p)
        p=re.sub(r'(?<![؀-ۿ])ص(\d)',r'الكتاب ص\1',p)
        out.append(p)
    r=' + '.join(out)
    i=r.find('الكتاب ')
    if i>=0: r=r[:i+7]+r[i+7:].replace('الكتاب ','')
    return r.replace('المنهج + الكتاب ص31','المنهج + الكتاب ص31').translate(AR)
def rows(txt,pat,ncol=4):
    for l in txt.splitlines():
        c=[x.strip() for x in l.split('|')]
        if len(c)>ncol and re.match(pat,c[1]): yield c
for c in rows(main,r'^2D\.\d+(-[سحج])?$'): S[c[1]]=c[2];SRC[c[1]]=src(c[4])
for c in rows(rc,r'^RC\d+$',3): S[c[1]]=c[2];SRC[c[1]]='مراجعة'
for c in rows(end,r'^(2D\.\d+|APP)$'): S[c[1]]=c[2];SRC[c[1]]=src(c[4])
for k in S:
    if k.endswith('-ح'): SRC[k]='طريقة الحل'
assert len(S)==64,len(S)
if len(sys.argv)>1:
    for k,t in S.items(): print(k,'|',SRC[k],'|',t)
    sys.exit()
t=open(V+'board_template.html',encoding='utf-8').read()
body=''.join(open(f,encoding='utf-8').read()+'\n' for f in sorted(glob.glob('/home/claude/out/tools/L2D_p[0-9].js')))+open('/home/claude/out/tools/APP_card.js',encoding='utf-8').read()+'\n'
a=t.index('/*__CONTENT_START__');b=t.index('/*__CONTENT_END__*/')+len('/*__CONTENT_END__*/')
t=t[:a]+'/*__CONTENT_START__*/\nconst S='+json.dumps(S,ensure_ascii=False)+',SRC='+json.dumps(SRC,ensure_ascii=False)+';\n'+body+'\n/*__CONTENT_END__*/'+t[b:]
t,n1=re.subn(r'<title>.*?</title>','<title>خُطوة · تاريخ · الدرس ٢ · السبورة L2D (ركن الامتحان + المراجعة + الختام)</title>',t)
t,n2=re.subn(r'<p id="note">نسخة v7 · الافتتاحية A0 \+ الشرايح A1–A3 \(السكريبت v3 \+ تبسيط v4\)\.','<p id="note">نسخة v1 · السبورة L2D (الدرس ٢ · ركن الامتحان ص٢٩–٣٠ على «قالب ركن الامتحان»: السؤال ← طريقة الحل ← الإجابة، ودقيقة المراجعة RC، والكويز والدرس الجاي وتنويه تطبيق خُطوة والتوقيع).',t)
H=10200
t,n3=re.subn(r'<rect y="-1800" width="3200" height="3600"','<rect y="-1800" width="3200" height="%d"'%H,t)
assert (n1,n2,n3)==(1,1,2),(n1,n2,n3)
t,n4=re.subn(r"if\(l!==curL\)\{curL=l;","if(l!==curL){curL=l;$('#sub').style.fontSize=l&&l.tk.length>48?'.56em':l&&l.tk.length>36?'.64em':l&&l.tk.length>27?'.74em':l&&l.tk.length>21?'.88em':'';",t)
t,n5=re.subn(r"#world text\{font-family:Lalezar,Cairo,Tahoma,sans-serif\}","#world text{font-family:Lalezar,Cairo,Tahoma,sans-serif;text-rendering:geometricPrecision}",t)
t,n6=re.subn(r"(if\(it\.off!=null\)it\.e\.setAttribute\('opacity',1-sm\(\(T-it\.off\)/\.4\)\);)(it\.r\.setAttribute\('y',b\.y-6\))",
    r"\1if(it.hl!=null){const on=T>=it.hl;it.e.setAttribute('fill',on?it.hc:it.col);it.e.setAttribute('text-decoration',on&&it.hd?it.hd:'none')}\2",t)
assert (n4,n5,n6)==(1,1,1),(n4,n5,n6)
open('/home/claude/out/khutwa_hist_board_L2D.html','w',encoding='utf-8').write(t)
print('built',len(S))
