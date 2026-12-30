import csv,sys,re,pickle
from collections import defaultdict,Counter
csv.field_size_limit(10**9)
d=sys.argv[1]; FE=d=='f'
def rd(t): return csv.DictReader(open(f'{d}/{t}.csv',encoding='utf-8',newline=''))
GEARNOT={0,18,19,4,27,24}|set(range(29,40))
sparse={r['ID']:(r['Display_lang'],int(r['InventoryType']),int(r['ItemLevel'])) for r in rd('ItemSparse')}
eff={r['ID']:r for r in rd('ItemEffect') if r['TriggerType']=='0'}
use=defaultdict(list); names=defaultdict(list)
for r in rd('ItemXItemEffect'):
    e=eff.get(r['ItemEffectID'])
    if not e: continue
    it=sparse.get(r['ItemID'])
    if it and it[1] in GEARNOT: continue
    if not it and not FE: continue
    use[e['SpellID']].append((r['ItemID'],e)); names[e['SpellID']].append((it[0]+f'({it[2]})') if it else '#'+r['ItemID'])
txt={r['ID']:r['Description_lang'] for r in rd('Spell')}
if FE:   # items the public list does not have an effect row for
    for r in eff.values():
        if r['SpellID'] not in use and txt.get(r['SpellID']): use[r['SpellID']].append((None,r)); names[r['SpellID']].append('?')
refs=set()
for s in use: refs|=set(re.findall(r'\$(\d{3,})',txt.get(s,'')))
want=set(use)|refs
se=defaultdict(dict)
for r in rd('SpellEffect'):
    if r['SpellID'] in want and r['DifficultyID']=='0': se[r['SpellID']][int(r['EffectIndex'])+1]=r
dur={r['ID']:int(r['Duration']) for r in rd('SpellDuration')}
sd={r['SpellID']:dur.get(r['DurationIndex'],0) for r in rd('SpellMisc') if r['SpellID'] in want and r['DifficultyID']=='0'}
cd={}
for r in rd('SpellCooldowns'):
    if r['SpellID'] in want and r['DifficultyID']=='0': cd[r['SpellID']]=max(int(r['CategoryRecoveryTime']),int(r['RecoveryTime']))
def bits(m): 
    m&=0xffffffff; return [i for i in range(32) if m>>i&1]
RES={2:'fireResist',3:'natureResist',4:'frostResist',5:'shadowResist',6:'arcaneResist'}
def stats(e):
    if e['Effect'] not in('6','35','119','65','128'): return None
    a,m=int(e['EffectAura']),int(e['EffectMiscValue_0'])
    if a==29:
        one={0:['strength'],1:['agility'],2:['stamina'],3:['intellect'],4:['spirit'],-1:['strength','agility','stamina','intellect']+(['spirit'] if FE else []),-2:['strength','agility','intellect']}.get(m)
        return one
    if a==99: return ['attackPower']
    if a==124: return ['rangedAttackPower']
    if a in(34,230): return ['health']
    if a==189 and not FE:
        M={2:'dodge',3:'parry',4:'block',8:'crit',9:'crit',10:'crit',17:'haste',18:'haste',19:'haste',25:'mastery',28:'versatility',29:'versatility',30:'versatility',16:'leech',20:'avoidance',13:'speed'}
        out=[]
        for b in bits(m):
            if b not in M: return ['?']
            if M[b] not in out: out.append(M[b])
        return out
    if a==22 or a==674:
        if m==1: return ['armor']
        if a==22 and FE:
            b=[x for x in bits(m) if x>1]; 
            return [RES[x] for x in b] if 0 not in bits(m) else ['?']
        return ['?']
    if FE:
        if a==13:
            if m==126: return ['spellDamage']
            return [{1:'holyDamage',2:'fireDamage',3:'natureDamage',4:'frostDamage',5:'shadowDamage',6:'arcaneDamage'}.get(x,'?') for x in bits(m)]
        if a==135: return ['healing']
        if a==85 and m==0: return ['manaRegen']
        if a==274: return ['blockValue']
        p={290:'critPercent',52:'physicalCritPercent',57:'spellCritPercent',49:'dodgePercent',47:'parryPercent',51:'blockPercent',54:'hitPercent',55:'spellHitPercent'}.get(a)
        if p: return [p]
    return None
BAD=re.compile(r'friendly|an ally|the ally|\$\?|\$\{|\$/|\$<|\$u|\$[a-z]*u\d|stack|random|decay|dimin|reduced (by|each)|per |up to|next |split|highest|each time|for each|every',re.I)
rows={}; rej=Counter(); rejl=[]
for s in use:
    t=txt.get(s,''); D=sd.get(s,0)
    E=se.get(s,{})
    own={i:stats(e) for i,e in E.items()}
    toks=re.findall(r'\$(\d{3,})?([smwodtaxhnreiqbA-Z@]+[a-z]*)(\d*)',t)
    refstat=[(sp,int(n or 1)) for sp,k,n in toks if sp and k in('s','m','w') and stats(se.get(sp,{}).get(int(n or 1),defaultdict(lambda:'0'))) ]
    if not any(own.values()) and not refstat: continue
    def no(w): rej[w]+=1; rejl.append((w,s,names[s][:2],t[:200]))
    t2=re.sub(r'up to \$s','$s',t)
    if '$?pc' in t or BAD.search(t2): no('pattern'); continue
    am=set(); others=[]; hasd=False; bad=None; dv=D
    for sp,k,n in toks:
        n=int(n or 1); src=sp or s
        if k=='d':
            v=sd.get(src,0)
            if sp and v!=D: others.append(v//1000) 
            else: hasd=True
        elif k in('s','m','w','M','S'):
            e=se.get(src,{}).get(n)
            if not e: bad='noeffect'; break
            st=stats(e)
            if st and '?' not in st: am.add((src,n))
            else:
                if float(e['Coefficient'])!=0: bad='second amount scales'; break
                others.append(abs(int(float(e['EffectBasePointsF']))))
        elif k in('pri','t','a','A'): 
            if k=='t': others.append(int(E.get(n,{}).get('EffectAuraPeriod','0'))//1000)
            if k in 'aA': others.append(0)
        else: bad='token '+k; break
    if bad: no(bad); continue
    for lit in re.findall(r'(?<![\$\w.])\d+(?!\w)',re.sub(r'\$\d+','$',t)): others.append(int(lit))
    if '$a1' in t: no('radius'); continue
    # own stat effects that no token names must share the amount of one that is named
    if not am: no('no amount'); continue
    def pts(x): e=se[x[0]][x[1]]; return (float(e['EffectBasePointsF']),round(float(e['Coefficient']),4))
    P={pts(x) for x in am}
    if len(P)>1: no('two amounts'); continue
    if len(am)>1 and not all(1 for _ in am): pass
    p=list(P)[0]
    if p[0]<0 or p==(0,0): no('no points'); continue
    keys=[]
    srcs={x[0] for x in am}
    for sp in srcs:
        for i,e in se[sp].items():
            st=stats(e)
            if st and '?' not in st and pts((sp,i))==p: keys+=[k for k in st if k not in keys]
    unnamed=[i for sp in srcs for i,e in se[sp].items() if stats(e) and '?' not in stats(e) and pts((sp,i))!=p and pts((sp,i))!=(0,0)]
    if unnamed: no('unnamed other stat'); continue
    if any(not k.endswith('Percent') for k in keys) and re.search(r'\$%s?s%d%%'%(('(?:'+'|'.join(srcs)+')'),list(am)[0][1]),t): no('share of a total'); continue
    if not hasd: no('no duration'); continue
    sec=D//1000
    if sec<=0 or sec>120: no('long'); continue
    cds=set()
    for iid,e in use[s]:
        c=int(e['CoolDownMSec']); c=c if c>0 else 0
        c=max(c, int(e['CategoryCoolDownMSec']) if c==0 else 0, cd.get(s,0) if c==0 else 0)
        cds.add(c//1000)
    cds.discard(0)
    if len(cds)!=1: no(f'cooldowns {len(cds)}'); continue
    c=cds.pop()
    if c<sec: no('cooldown shorter'); continue
    part=bool(re.search(r'doubled|additional|\bIf |Paradox',t))
    others=sorted({o for o in others if o not in(0,sec)})
    rows[int(s)]=(sec,c,keys,others,part,p,names[s][:2],len(names[s]),t); keep=globals().setdefault('KEEP',{}); keep[int(s)]=(sorted(am),{(sp,n):int(float(e['EffectBasePointsF'])) for sp in want if sp in (set([s])|srcs) for n,e in se[sp].items()},{x:sd.get(x,0)//1000 for x in [s]+list(refs&set(re.findall(r'\$(\d{3,})',t)))},{n:int(e['EffectAuraPeriod'])//1000 for n,e in E.items()})
print(d,len(use),'rows',len(rows),rej)
pickle.dump((rows,rejl,KEEP),open(d+'_rows.pkl','wb'))
for s,r in sorted(rows.items()): print(s,r[0],r[1],','.join(r[2]),r[3],'PART' if r[4] else '',r[5],r[6],r[7],'|',r[8].replace('\r\n',' ')[:190])
if FE:
    print('--rej'); 
    for x in rejl: print(x)
