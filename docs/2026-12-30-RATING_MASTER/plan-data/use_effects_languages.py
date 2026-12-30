import csv,re,sys,pickle
csv.field_size_limit(10**9)
d=sys.argv[1]; rows,_,K=pickle.load(open(d+'_rows.pkl','rb'))
for l in 'enUS deDE frFR koKR zhCN ruRU esES zhTW itIT ptBR'.split():
    T={r['ID']:r['Description_lang'] for r in csv.DictReader(open(f'{d}/Spell'+('' if l=='enUS' else '_'+l)+'.csv',encoding='utf-8',newline='')) if r['ID'].isdigit() and int(r['ID']) in rows}
    ok=0; bad=[]
    for s,(sec,c,keys,oth,part,p,nm,n,t) in rows.items():
        am,base,durs,per=K[s]; x=T.get(str(s),'')
        if not x: bad.append((s,'none')); continue
        def f(m):
            sp,k,n=m.group(1) or str(s),m.group(2),int(m.group(3) or 1)
            if k=='d': v=durs.get(sp,sec); return f'{v} S'
            if k in'smwMS':
                return ' 7777 ' if (sp,n) in am else str(abs(base.get((sp,n),0)))
            if k=='t': return str(per.get(n,0))
            return '??'
        y=re.sub(r'\$(\d{3,})?([a-zA-Z]+?)(\d*)(?![a-zA-Z0-9])',f,x)
        y=re.sub(r'\$(\d{3,})?([dsmwMS])(\d*)',f,y)
        nums=[int(a) for a in re.findall(r'\d+',y)]
        def rm(v):
            if v in nums: nums.remove(v); return True
        has=rm(sec) or (sec%60==0 and rm(sec//60))
        for o in oth: rm(o)
        if has and set(nums)=={7777}: ok+=1
        else: bad.append((s,has,nums,x[:110]))
    print(d,l,ok,'of',len(rows),bad[:3])
