# السبورة L8A: الدرس ٨ · الفصل ١ · الهاكر اللي من غير عساكر: الاستعمار الجديد وأدواته (8A.1–8A.38) + دقيقة المراجعة RA
import re,json,sys,glob
V='/home/claude/secondary-application-/tools/khutwa-work/video/'
md=open(V+'hist_l8_script_v1.md',encoding='utf-8').read()
sec=md.split('## BOARD L8A')[1].split('### كروت الحفظ — L8A')[0]
ra=md.split('### مراجعة L8A (RA)')[1].split('\n---')[0]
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
    if len(c)>4 and re.match(r'^8A\.\d+$',c[1]): S[c[1]]=c[2];SRC[c[1]]=src(c[4])
for l in ra.splitlines():
    c=[x.strip() for x in l.split('|')]
    if len(c)>3 and re.match(r'^RA\d+$',c[1]): S[c[1]]=c[2];SRC[c[1]]='مراجعة'
assert len(S)==44,len(S)
if len(sys.argv)>1:
    for k,t in S.items(): print(k,'|',SRC[k],'|',t)
    sys.exit()
t=open(V+'board_template.html',encoding='utf-8').read()
body=''.join(open(f,encoding='utf-8').read()+'\n' for f in sorted(glob.glob('/home/claude/out/tools/L8A_p[0-9].js')))
a=t.index('/*__CONTENT_START__');b=t.index('/*__CONTENT_END__*/')+len('/*__CONTENT_END__*/')
t=t[:a]+'/*__CONTENT_START__*/\nconst S='+json.dumps(S,ensure_ascii=False)+',SRC='+json.dumps(SRC,ensure_ascii=False)+';\n'+body+'\n/*__CONTENT_END__*/'+t[b:]
t,n1=re.subn(r'<title>.*?</title>','<title>خُطوة · تاريخ · الدرس ٨ · السبورة L8A (الفصل ١ · الهاكر اللي من غير عساكر: الاستعمار الجديد وأدواته)</title>',t)
t,n2=re.subn(r'<p id="note">نسخة v7 · الافتتاحية A0 \+ الشرايح A1–A3 \(السكريبت v3 \+ تبسيط v4\)\.','<p id="note">نسخة v1 · السبورة L8A (الدرس ٨ · الفصل ١ · الهاكر اللي من غير عساكر: الاستعمار الجديد وأدواته، ص٨٣–٨٦، ودقيقة المراجعة RA).',t)
H=int(open('/home/claude/out/tools/L8A_H.txt').read()) if __import__('os').path.exists('/home/claude/out/tools/L8A_H.txt') else 11000
t,n3=re.subn(r'<rect y="-1800" width="3200" height="3600"','<rect y="-1800" width="3200" height="%d"'%H,t)
assert (n1,n2,n3)==(1,1,2),(n1,n2,n3)
t,n4=re.subn(r"if\(l!==curL\)\{curL=l;","if(l!==curL){curL=l;$('#sub').style.fontSize=l&&l.tk.length>48?'.56em':l&&l.tk.length>36?'.64em':l&&l.tk.length>27?'.74em':l&&l.tk.length>21?'.88em':'';",t)
# patch: مقاسات النص ثابتة مهما كان الزووم
t,n5=re.subn(r"#world text\{font-family:Lalezar,Cairo,Tahoma,sans-serif\}","#world text{font-family:Lalezar,Cairo,Tahoma,sans-serif;text-rendering:geometricPrecision}",t)
# باتش التعليم (من D_v8): عنصر نص عليه hl بيتلوّن (وبيتخط تحته/بيتشطب) من لحظة hl
t,n6=re.subn(r"(if\(it\.off!=null\)it\.e\.setAttribute\('opacity',1-sm\(\(T-it\.off\)/\.4\)\);)(it\.r\.setAttribute\('y',b\.y-6\))",
    r"\1if(it.hl!=null){const on=T>=it.hl;it.e.setAttribute('fill',on?it.hc:it.col);it.e.setAttribute('text-decoration',on&&it.hd?it.hd:'none')}\2",t)
assert (n4,n5,n6)==(1,1,1),(n4,n5,n6)
open('/home/claude/out/khutwa_hist_board_L8A.html','w',encoding='utf-8').write(t)
print('built',len(S))
