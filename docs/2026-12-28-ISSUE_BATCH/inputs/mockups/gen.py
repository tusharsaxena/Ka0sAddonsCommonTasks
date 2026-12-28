import os, json, html, math, random
R=os.path.dirname(os.path.abspath(__file__))+'/project/'
CSS='''body{margin:0;background:#0f0d0b}a{color:#e8b84a}a:hover{color:#ffd100}
.pg{box-sizing:border-box;background:#12100e;color:#ece6da;font:14px/1.4 "Fira Sans",sans-serif;padding:36px 40px;display:flex;flex-direction:column;gap:22px}
.pg h1{margin:0;font-size:28px;line-height:1.2;color:#f0b43a;font-weight:600}.pg h2{margin:0;font-size:17px;color:#f0b43a;font-weight:600}.lead{margin:0;font-size:15px;color:#b5ab9c;max-width:1000px}
.win{background:#211a15;border:1px solid #000;box-shadow:inset 0 0 0 1px #3d342c;font-size:13px}.tb{background:#000;height:36px;display:flex;align-items:center;justify-content:center;position:relative;font-weight:600;font-size:14px;color:#fff}.tb i{position:absolute;right:12px;font-style:normal;color:#b9b1a4;font-size:14px;letter-spacing:8px}
.tabs{display:flex;gap:4px;padding:4px 8px 0}.tabs span{padding:8px 0;width:118px;text-align:center;color:#a79d8f;font-weight:500;font-size:14px}.tabs .on{background:#0c0a08;color:#fff;box-shadow:inset 0 -2px #d7a46a}
.bar{display:flex;gap:8px;padding:10px 8px;align-items:center}.dd,.bt{background:#0c0a08;border:1px solid #4a4038;padding:5px 12px;font-weight:500;color:#f3eee4;display:flex;justify-content:space-between;gap:14px;white-space:nowrap}.dd b{color:#d7a46a}.bt{background:#1b1613;justify-content:center}.bt.on{border-color:#d7a46a;color:#ffd27a;background:#33261a}
.ft{border-top:1px solid #000;display:flex;justify-content:space-between;padding:7px 10px;color:#a79d8f;font-size:12.5px}
.cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;padding:8px 10px}.card{background:#181512;border:1px solid #302822;text-align:center;padding:11px 6px}.card b{display:block;font-size:20px;color:#f0b43a}.card>span{color:#a79d8f;font-size:12.5px}
.sec{color:#f0b43a;font-weight:600;font-size:14.5px;padding:10px 12px 4px}.r{display:grid;padding:5px 12px;align-items:center;white-space:nowrap}.r:nth-child(even){background:#2c2520}.hd{background:#120f0d!important;color:#e0a040;font-weight:600}.n{text-align:right;font-variant-numeric:tabular-nums}
.up{color:#4be05a}.dn{color:#ff6a60}.mu{color:#a79d8f}.go{color:#ffd100}.lb{color:#7fc4ff}
.co{display:inline-block;width:10px;height:10px;border-radius:50%;margin-left:3px;background:#e7b71c;box-shadow:inset 0 0 0 1px #7a5500}.co.s{background:#c3c8d0;box-shadow:inset 0 0 0 1px #666c76}.co.c{background:#c06a34;box-shadow:inset 0 0 0 1px #673010}
.tip{background:#0b0908;border:1px solid #6a6058;padding:11px 13px;font-size:13.5px;display:flex;flex-direction:column;gap:3px}.tip>div{display:flex;justify-content:space-between;gap:20px}.tip hr{border:0;border-top:1px solid #4a433d;width:100%;margin:4px 0}.tip .h{color:#ffd100;font-weight:600;margin-top:5px}
.row{display:flex;gap:28px;align-items:flex-start}.col{display:flex;flex-direction:column;gap:10px}.cap{font-size:13px;color:#cbbfae;font-weight:600}.note{font-size:13.5px;color:#b5ab9c;margin:0}
.strip{padding:6px 12px;font-weight:500}.test{background:#3b2a14;color:#e9b872}.sim{background:#0f3338;color:#7fe0ea}
.set{display:grid;grid-template-columns:1fr 1fr;gap:12px 30px;padding:8px 16px 14px}.ck{display:flex;gap:9px;align-items:center}.bx{width:15px;height:15px;border:1px solid #7a6b5c;background:#0c0a08;color:#ffd100;font:700 13px/15px "Fira Sans",sans-serif;text-align:center;flex:none}.sl{display:flex;flex-direction:column;gap:5px}.sl u{display:block;height:5px;background:#0c0a08;border:1px solid #4a4038;text-decoration:none;position:relative}.sl u s{position:absolute;top:-5px;width:9px;height:14px;background:#d7a46a}'''
def g(n,cls='',sign=False):
    if n==0 and sign: return '<span class="mu">–</span>'
    c=cls or (('up' if n>0 else 'dn') if sign else ''); sg=('+' if n>0 else '−') if sign else ('−' if n<0 else '')
    n=abs(n); a,b,d=n//10000,n//100%100,n%100; p=[]
    if a:p.append(f'{a:,}<span class="co"></span>')
    if b:p.append((f'{b:02d}' if p else f'{b}')+'<span class="co s"></span>')
    if d or not p:p.append((f'{d:02d}' if p else f'{d}')+'<span class="co c"></span>')
    return f'<span class="{c}">{sg}{" ".join(p)}</span>'
def K(x,seed=0):  # whole gold -> copper with believable silver and copper
    if x==0: return 0
    r=(abs(x)*37+seed*611+1913)%9999+1; return (abs(x)*10000+r)*(1 if x>0 else -1)
def coin(c,cls=''):
    a,b,d=c//10000,c//100%100,c%100; p=[]
    if a:p.append(f'{a}<span class="co"></span>')
    if b:p.append(f'{b}<span class="co s"></span>')
    if d:p.append(f'{d}<span class="co c"></span>')
    return f'<span class="{cls}">{" ".join(p)}</span>'
boards={}; order=[]
def board(f,title,w,h,body,x,y):
    order.append(f); boards[f]=dict(x=x,y=y,w=w,h=h,title=title)
    open(R+f,'w').write(f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{html.escape(title)}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fira+Sans:wght@400;500;600;700&amp;display=swap">
<style>
{CSS}
</style>
</helmet>
<div class="pg" style="width: {w}px; min-height: {h}px">
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>
class Component extends DCLogic {{ renderVals() {{ return {{}}; }} }}
</script>
</body>
</html>
''')
CH=[(n,c,K(a,1),K(b,2),K(d,2) if b==d else K(d,3),K(w,4),K(m,5),K(y,6),ls) for n,c,a,b,d,w,m,y,ls in [('Samplemender','#ffffff',412380,1240,1240,8420,31660,118400,'now'),('Mockshield','#c69b6d',188204,0,65,4300,14200,46210,'2 h'),('Mockflame','#3fc7eb',96540,0,0,1650,5350,20115,'1 d'),('Samplefletch','#aad372',23915,0,0,500,1100,3870,'6 d')]]
su=lambda i:sum(c[i] for c in CH)
WB=K(1250000,9); TOT=su(2)+WB; SES,TOD,WEEK,MONTH,YEAR=su(3),su(4),su(5),su(6),su(7)
INC=[(n,K(a,i),K(b,i+20)) for i,(n,a,b) in enumerate([('Loot',6420,0),('Quests',3180,0),('Vendor',4960,2870),('Auction house',58340,14120),('Mail',900,45),('Repairs',0,1980),('Training',0,420),('Travel',0,165),('Guild bank',0,2000),('Untracked',260,0),('Other',0,80)])]
INC.append(('Unexplained',0,sum(a-b for _,a,b in INC)-MONTH)); assert INC[-1][2]>0 and sum(a-b for _,a,b in INC)==MONTH
TABS=('History','Insights','Timeline','Holdings','Gold','Farm')
def tabs(on): return '<div class="tabs">'+''.join(f'<span class="{"on" if t==on else ""}">{t}</span>' for t in TABS)+'</div>'
def frame(tab,views,view,ctl,inner,fl,fr,w=''):
    v=''.join(f'<span class="bt{" on" if view==k else ""}" style="width:130px">{k}</span>' for k in views)
    return f'<div class="win"{w}><div class="tb">Loot History<i>–⚙✕</i></div>{tabs(tab)}<div class="bar">{v}<span style="flex:1"></span>{ctl}<span class="bt" style="width:70px">Export</span></div>{inner}<div class="ft"><span>{fl}</span><span>{fr}</span></div></div>'
dd=lambda t,w=150:f'<span class="dd" style="width:{w}px">{t} <b>▾</b></span>'
def win(view,inner,foot):
    per='' if view=='Summary' else dd('Period: '+('Last 30 days' if view=='History' else 'This month'),170)
    return frame('Gold',('Summary','Income &amp; Expenses','History'),view,per+dd('Character: All'),inner,foot,'Account total '+g(TOT))
G='grid-template-columns:1.15fr 1.35fr 1.1fr 1.1fr 1.15fr 1.2fr 1.25fr .7fr'
def cells(l): return ''.join(f'<span class="n">{x}</span>' for x in l)
card=lambda v,t:f'<div class="card" style="padding:11px 4px"><b style="font-size:17px;white-space:nowrap">{v}</b><span>{t}</span></div>'
C5='<div class="cards" style="grid-template-columns:1.2fr 1fr 1fr 1fr 1.1fr">'
s=C5+card(g(TOT),'account total')+card(g(SES,sign=True),'this session')+card(g(TOD,sign=True),'today')+card(g(MONTH,sign=True),'this month')+card(g(YEAR,sign=True),'this year, since 6 Oct')+f'</div><div style="padding:6px 10px 12px"><div class="r hd" style="{G}"><span>Character</span>{cells(["Gold ▾","Session","Today","This week","This month","This year","Last seen"])}</div>'
for c in CH: s+=f'<div class="r" style="{G}"><span style="color:{c[1]}">{c[0]}</span>{cells([g(c[2])]+[g(x,sign=True) for x in c[3:8]]+[c[8]])}</div>'
s+=f'<div class="r" style="{G}"><span class="lb">Warband bank</span>{cells([g(WB)]+[chr(60)+"span class=\"mu\">–</span>"]*5+["now"])}</div><div class="r hd" style="{G}"><span>Total</span>{cells([g(TOT)]+[g(x,sign=True) for x in (SES,TOD,WEEK,MONTH,YEAR)]+[""])}</div></div>'
board('Main.dc.html','LootHistory 60: Gold tab, Summary',1200,680,f'<h1>Gold tab: Summary</h1><p class="lead">What every character holds and how it changed, now with This year. A year that began before your first record says where it starts. Right-click a character to see their gold history or forget them. Moving gold between your own characters never counts as profit.</p>{win("Summary",s,"Session since login, 19:42")}',0,0)
mx=max(max(a,b) for _,a,b in INC); G2='grid-template-columns:140px 150px 1fr 150px 160px'
s=f'<div style="padding:4px 10px 12px"><div class="r hd" style="{G2}"><span>Source</span><span class="n">Expenses</span><span></span><span class="n">Income</span><span class="n">Net</span></div>'
for n,a,b in INC:
    s+=f'<div class="r" style="{G2}"><span class="{"mu" if n in("Untracked","Other","Unexplained") else ""}">{n}</span><span class="n">{g(b,"dn") if b else "–"}</span><span style="display:flex;padding:0 14px;height:13px"><span style="flex:1;display:flex;justify-content:flex-end;background:#2b231d"><span style="width:{b/mx*100:.1f}%;background:#c9433d"></span></span><span style="flex:1;background:#2b231d;border-left:1px solid #a79d8f"><span style="display:block;height:13px;width:{a/mx*100:.1f}%;background:#3f9d54"></span></span></span><span class="n">{g(a,"up") if a else "–"}</span><span class="n">{g(a-b,sign=True)}</span></div>'
ti,to=sum(x[1] for x in INC),sum(x[2] for x in INC)
s+=f'<div class="r hd" style="{G2}"><span>Total</span><span class="n">{g(to,"dn")}</span><span></span><span class="n">{g(ti,"up")}</span><span class="n">{g(ti-to,sign=True)}</span></div></div><div class="sec">Between your characters (not counted)</div><div style="padding:0 10px 12px"><div class="r" style="{G2}"><span class="lb">Warband bank</span><span class="n">{g(500000000)}</span><span class="mu" style="padding-left:14px">moved in by Samplemender</span><span></span><span class="n mu">–</span></div></div>'
board('GoldIncome.dc.html','LootHistory 60: Gold tab, Income & Expenses',1200,860,f'<h1>Gold tab: Income &amp; Expenses</h1><p class="lead">Every source for the chosen period: today, this week, this month, this year, or all time. “Unexplained” keeps the table equal to the real change in your gold, so a gap is visible instead of hidden.</p>{win("Income &amp; Expenses",s,"Details by source since 28-Dec-2026")}',1280,0)
random.seed(7); d=[random.randint(-35000000,65000000) for _ in range(29)]; d[11]=-72000000; d[20]=98000000; k=MONTH-TOD-sum(d); d=[x+k//29 for x in d]; d[0]+=MONTH-TOD-sum(d); d.append(TOD); assert sum(d)==MONTH
cum=[TOT-MONTH]; [cum.append(cum[-1]+x) for x in d]; lo,hi=min(cum),max(cum); W,H=1050,230
pts=' '.join(f'{40+i*W/30:.1f},{40+(hi-v)/(hi-lo)*H:.1f}' for i,v in enumerate(cum)); bm=max(abs(x) for x in d)
bars=''.join(f'<rect x="{40+(i+.18)*W/30:.1f}" y="{385-(max(x,0)/bm*50):.1f}" width="22" height="{max(abs(x)/bm*50,1):.1f}" fill="{"#3f9d54" if x>=0 else "#c9433d"}"/>' for i,x in enumerate(d))
lab=lambda x,y,t:f'<span style="position:absolute;left:{x}px;top:{y}px;font-size:12.5px;white-space:nowrap">{t}</span>'
bi=d.index(max(d))
s=f'<div class="sec">Gold over time</div><div style="position:relative"><svg role="img" aria-label="Account gold rising over thirty days, with daily gains and losses below" width="1118" height="462" viewBox="0 0 1118 462" style="display:block"><g stroke="#3a312a">'+''.join(f'<line x1="40" x2="1090" y1="{40+i*H/4}" y2="{40+i*H/4}"/>' for i in range(5))+f'</g><polyline points="{pts}" fill="none" stroke="#e7b71c" stroke-width="2.5"/><line x1="40" x2="1090" y1="385" y2="385" stroke="#a79d8f"/>{bars}</svg>'+lab(44,18,g(hi,"mu"))+lab(44,274,g(lo,"mu"))+f'<span class="sec" style="position:absolute;left:28px;top:298px">Gained and lost each day</span>'+lab(40,438,'<span class="mu">29 Nov</span>')+lab(1056,438,'<span class="mu">Today</span>')+f'<div class="tip" style="position:absolute;left:{40+(bi+1.2)*W/30:.0f}px;top:300px;width:230px;padding:7px 10px"><div><b class="go">{(bi+29)%30 or 30} Dec</b>{g(d[bi],sign=True)}</div><div><span class="mu">Account</span>{g(cum[bi+1])}</div></div></div>'
board('GoldHistory.dc.html','LootHistory 60: Gold tab, History',1200,860,f'<h1>Gold tab: History</h1><p class="lead">Account gold as a line, with each day’s gain or loss below. Pick one character to see only theirs. Timeline and Holdings keep gold as they do today; only the History tab’s list leaves gold entries out.</p>{win("History",s,"30 days shown")}',2560,0)
# Insights
IV=('History','Farm','Gold')
rk=lambda rows,col,tot:''.join(f'<div style="display:grid;grid-template-columns:118px 1fr 128px 40px;gap:10px;align-items:center;padding:3px 12px"><span>{n}</span><span style="height:13px;background:#2b231d"><span style="display:block;height:13px;width:{v/rows[0][1]*100:.1f}%;background:{col}"></span></span><span class="n">{g(v)}</span><span class="n mu">{v/tot*100:.0f}%</span></div>' for n,v in rows)
inc=sorted([(n,a) for n,a,_ in INC if a],key=lambda x:-x[1]); exp=sorted([(n,b) for n,_,b in INC if b],key=lambda x:-x[1])
def two(a,b): return f'<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:0 0 4px"><div style="min-width:0">{a}</div><div style="min-width:0">{b}</div></div>'
WD=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']; wv=[K(x,i) for i,x in enumerate([610,-240,905,1180,2110,3960,2675])]; wm=max(wv)
def sb(rows,col): 
    m=max(abs(v) for _,v in rows)
    return ''.join(f'<div style="display:grid;grid-template-columns:118px 1fr 150px;gap:10px;align-items:center;padding:3px 12px"><span>{n}</span><span style="height:13px;background:#2b231d"><span style="display:block;height:13px;width:{abs(v)/m*100:.1f}%;background:{"#3f9d54" if v>0 else "#c9433d"}"></span></span><span class="n">{g(v,sign=True)}</span></div>' for n,v in rows)
def heatmap(title,seed,peak,scale,neg=False):
    o=heat(title,seed,peak,scale); return o.replace('<div class="win" style="width:1118px;padding:4px 0 10px">','<div style="padding:4px 0 10px">')
def insights():
    s=C5.replace('1.2fr 1fr 1fr 1fr 1.1fr','repeat(5,minmax(0,1fr))')+card(g(MONTH,sign=True),'profit')+card(g(MONTH//28,sign=True),'average per day')+card(g(d[bi],sign=True),f'best day, {(bi+29)%30 or 30} Dec')+card(g(inc[0][1]),'most earned: Auction house')+card(g(exp[0][1],'dn'),'most spent: Auction house')+'</div>'
    s+=two(f'<div class="sec">Where gold comes from</div>{rk(inc,"#3f9d54",ti)}',f'<div class="sec">Where gold goes</div>{rk(exp[:6]+[("Everything else",sum(x[1] for x in exp[6:]))],"#c9433d",to)}')
    s+=two(f'<div class="sec">Profit by character</div>{sb([(c[0],c[6]) for c in CH],0)}',f'<div class="sec">Average profit by weekday</div>{sb(list(zip(WD,wv)),0)}')
    s+=heatmap('When you earn gold',21,20,12)
    board('InsightsGold.dc.html','LootHistory 60: Insights tab, Gold',1200,1080,f'<h1>One Insights tab: Gold</h1><p class="lead">New gold insights. History Insights and Farm Insights move into this one tab as sub headers, so the window has six tabs instead of the eight it would have had. Each sub header keeps its own filters. The heatmap reads single gold entries, so it reaches as far back as “Keep history for”.</p>{frame("Insights",IV,"Gold",dd("Period: This month",170)+dd("Character: All"),s,"Profit leaves out gold moved between your characters","Account total "+g(TOT))}',3840,0)
    hb=lambda rows,m:''.join(f'<div style="display:grid;grid-template-columns:118px 1fr 60px;gap:10px;align-items:center;padding:3px 12px"><span>{n}</span><span style="height:13px;background:#2b231d"><span style="display:block;height:13px;width:{v/m*100:.0f}%;background:{c}"></span></span><span class="n">{v}</span></div>' for n,v,c in rows)
    h='<div class="cards" style="grid-template-columns:repeat(4,1fr)">'+card('1,284','items')+card(g(K(18420,3)),'item value')+card('96','items per day')+card('14','rares and better')+'</div>'+two('<div class="sec">Items by source</div>'+hb([('Kills',702,'#6f8fd6'),('Gathering',311,'#6f8fd6'),('Containers',148,'#6f8fd6'),('Quests',123,'#6f8fd6')],702),'<div class="sec">Items by quality</div>'+hb([('Common',668,'#c9c9c9'),('Uncommon',472,'#3fbf4a'),('Rare',130,'#3f7fe0'),('Epic',14,'#a455e0')],668))+heatmap('When you loot',3,20,40)
    f=C5.replace('1.2fr 1fr 1fr 1fr 1.1fr','repeat(5,minmax(0,1fr))')+card('23','sessions')+card('18:42','time farmed')+card(g(K(142,2)),'total value')+card(g(K(7,5)),'value per hour')+card(g(K(12,8)),'best per hour')+'</div>'
    z='grid-template-columns:1fr 90px 80px 130px 130px'
    f+=f'<div class="sec">By zone</div><div style="padding:0 10px 12px"><div class="r hd" style="{z}"><span>Zone</span>{cells(["Sessions","Time","Value","Per hour"])}</div>'+''.join(f'<div class="r" style="{z}"><span>{a}</span>{cells([b,c,g(K(e,2)),g(K(v,4))])}</div>' for a,b,c,e,v in [('Felwood',9,'6:40',51,7),('Winterspring',8,'6:12',48,7),('Eastern Plaguelands',6,'5:50',43,7)])+'</div>'
    m='<span class="dd" style="width:200px;color:#a79d8f">Search items…</span>'
    board('InsightsOthers.dc.html','LootHistory 60: Insights tab, History and Farm',1200,1200,f'<h1>One Insights tab: History and Farm</h1><p class="lead">The same charts as today, under one roof (shortened here). Gold leaves the History charts because it has its own sub header. The tab reopens on the sub header you used last, and views you saved for either old tab carry over.</p>{frame("Insights",IV,"History",m+dd("Date: Last 30 days",170)+dd("Filters: 0",120),h,"1,284 records","30 days shown")}{frame("Insights",IV,"Farm",m+dd("Zone: All",130)+dd("Measure: AH",130),f,"23 sessions","Click a zone to list its sessions")}',5120,0)
def per(rows): return ''.join(f'<div><span>{a}</span>{g(b,sign=True)}</div>' for a,b in rows)
P=['Session','Today','Yesterday','This week','Last week','This month','Last month','This year']
def tip(ch,wb,a,b,moved,tot,name,realm):
    r=''.join(f'<div><span style="color:{c}">{n}</span>{g(x)}</div>' for n,c,x in ch)
    if wb:r+=f'<div><span class="lb">Warband bank</span>{g(wb)}</div>'
    return f'<div class="tip" style="width:372px;box-sizing:border-box"><div><b class="go">Loot History: Gold</b><span class="mu">All characters</span></div><hr>{r}<hr><div><b>Total</b><b>{g(tot)}</b></div><div class="h">{name}</div>{per(zip(P,a))}{moved}<div class="h">All characters</div>{per(zip(P,b))}<hr><div class="mu">Left-click: open the Gold tab</div><div class="mu">Right-click: gold settings</div></div>'
F=[('Sample Silentshot','#aad372',K(642,1)),('Mock Dinwiddie','#fff468',K(318,2)),('Sample Emberly','#3fc7eb',K(57,3))]
c0=CH[0]
t1=tip([(c[0],c[1],c[2]) for c in CH],WB,[c0[3],c0[4],K(-310,1),c0[5],K(12905,2),c0[6],K(-4200,3),c0[7]],[SES,TOD,K(2110,1),WEEK,K(19400,2),MONTH,K(38775,3),YEAR],f'<div class="mu"><span>Not counted: {g(500000000)} moved to the warband bank</span></div>',TOT,'Samplemender','')
own=[K(x,i+1) for i,x in enumerate([12,34,-6,88,140,402,0,402])]; own[7]=own[5]; al=[K(x,i+3) for i,x in enumerate([3,3,15,33,26,116,0,116])]; allv=[a+b for a,b in zip(own,al)]; allv[0]=own[0]; allv[7]=allv[5]
t2=tip(F,0,own,allv,f'<div class="mu"><span>Mail on its way to your characters: {g(100000)}</span></div>',sum(x[2] for x in F)+100000,'Sample Silentshot','')
cell=lambda t:f'<div style="background:#0b0908;border:1px solid #3d342c;padding:7px 12px;display:inline-flex;align-items:center;gap:8px;font-weight:500;align-self:flex-start">{t}</div>'
board('GoldTooltip.dc.html','LootHistory 60: broker and tooltip',1200,900,f'<h1>Gold on your data bar, and its tooltip</h1><div class="row"><div class="col"><span class="cap">Retail</span>{t1}</div><div class="col"><span class="cap">WoW Forever (no warband bank)</span>{t2}</div><div class="col" style="flex:1"><h2>What the bar shows</h2><span class="cap">Account total (default)</span>{cell(g(TOT))}<span class="cap">This character</span>{cell(g(c0[2]))}<span class="cap">This character and session</span>{cell(g(c0[2])+g(SES,sign=True))}<p class="note">Choose one on the gold settings page. A session starts when you log in and carries on through a /reload. The week starts on your region’s reset day; Monday is an option.</p><p class="note">Transfers to your own characters are left out of the profit lines and named underneath.</p></div></div>',0,920)

IC='<svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44" style="flex:none;background:#0c0a08;border:1px solid #000"><circle cx="22" cy="25" r="12" fill="none" stroke="#e8b84a" stroke-width="3"/><path d="M22 25V17M18 8h8M22 8v5" stroke="#e8b84a" stroke-width="3"/></svg>'
def toast(zone,det): return f'<div class="win" style="width:430px;padding:11px;display:flex;gap:12px;align-items:center">{IC}<div style="flex:1;line-height:1.35"><div style="color:#f0b43a;font-weight:600">Farm session started</div><div style="font-size:15px;font-weight:600">{zone}</div><div class="mu">{det}</div></div><div class="col" style="gap:6px"><span class="bt" style="padding:4px 12px">Open panel</span><span class="bt" style="padding:4px 12px">Stop</span></div></div>'
def ck(t,on=True,ind=0): return f'<div class="ck" style="padding-left:{ind}px"><span class="bx">{"✓" if on else ""}</span>{t}</div>'
def sl(t,v,p): return f'<div class="sl"><div style="display:flex;justify-content:space-between"><span>{t}</span><b class="go">{v}</b></div><u><s style="left:{p}%"></s></u></div>'
chat='<div style="background:#0b0908d9;padding:12px 14px;width:430px;box-sizing:border-box;display:flex;flex-direction:column;gap:5px"><div><span class="lb">Loot History:</span> farm session started in Felwood. <a href="#" class="go">[Open farm session]</a></div><div><span class="lb">Loot History:</span> new farm session in Winterspring. <a href="#" class="go">[Open farm session]</a></div><div><span class="lb">Loot History:</span> farm session ended after 15 idle minutes: 42 min, 3<span class="co"></span> 18<span class="co s"></span> 46<span class="co c"></span>. <a href="#" class="go">[Open farm session]</a></div></div>'
setp=f'<div class="win" style="width:640px"><div class="tb">Settings: Farm</div><div class="tabs"><span>General</span><span class="on">Auto start</span><span>Activity</span></div><div class="sec">Out in the world</div><div class="set">{ck("Start farm sessions automatically")}{ck("Kills")}{sl("Loots before starting","3",12)}{ck("Gathering")}{sl("Within (minutes)","5",15)}{ck("Fishing")}</div><div class="sec">Instances</div><div class="set">{ck("Start in instances without asking")}{ck("Offer a farm session in instances")}{ck("Dungeons")}{ck("Raids",False)}{ck("Delves and scenarios")}{ck("Battlegrounds and arenas",False)}</div><div class="sec">Ending</div><div class="set">{sl("End after idle (minutes)","15",25)}{sl("Shortest automatic session kept (minutes)","5",15)}{ck("New session in each zone")}</div><div class="sec">Notice</div><div class="set">{ck("Show a notice")}{sl("Seconds on screen","8",25)}{ck("Say it in chat")}{ck("Play a sound",False)}{ck("Open the farm panel too",False)}</div></div>'
board('FarmAuto.dc.html','LootHistory 61: automatic farm sessions',1200,860,f'<h1>Farm sessions that start on their own</h1><p class="lead">The settings are shown switched on. The feature ships off, so nothing changes until you tick the first box.</p><div class="row"><div class="col"><span class="cap">Out in the world</span>{toast("Felwood","3 loots in 2 minutes")}<span class="cap">Entering an instance</span>{toast("Scholomance","Dungeon")}<span class="cap">In chat, each with a link</span>{chat}<p class="note" style="width:430px">The notice shows for 8 seconds; hovering holds it. Stop throws the session away and keeps automatic start quiet until you change zone. A new zone splits the session at your first loot there, with a chat line and no second notice.</p></div>{setp}</div>',1280,920)
S=[('28 Dec 19:42',1,'Felwood','0:42',g(31846),g(45494)),('28 Dec 18:55',1,'Winterspring','0:31',g(20472),g(39623)),('27 Dec 21:10',0,'Eastern Plaguelands','1:24',g(96118),g(68656)),('27 Dec 20:02',1,'Scholomance','0:58',g(72035),g(74519))]
G3='grid-template-columns:28px 115px 1fr 70px 125px 125px'
s=f'<div class="win" style="width:700px"><div class="tb">Loot History</div><div class="sec">Farm sessions</div><div style="padding:0 10px 12px"><div class="r hd" style="{G3}"><span></span><span>Started</span><span>Zone</span>{cells(["Time","Value","Per hour"])}</div>'+''.join(f'<div class="r" style="{G3}"><span class="mu">{"↻" if a else ""}</span><span>{t}</span><span>{z}</span>{cells([d,v,p])}</div>' for t,a,z,d,v,p in S)+'</div></div>'
board('FarmSessions.dc.html','LootHistory 61: sessions list',1200,400,f'<h1>Automatic sessions in the list</h1><div class="row">{s}<div class="col" style="width:380px"><div class="tip"><div><b class="go">Felwood</b><span class="mu">0:42</span></div><div><span class="mu">Started</span><span>Automatically, 3 loots in 2 min</span></div><div><span class="mu">Ended</span><span>15 idle minutes</span></div></div><p class="note">A small mark shows which sessions started on their own. Those under 5 minutes are dropped. At the 100-session limit, the oldest automatic ones go first.</p></div></div>',2560,920)
def ct(top,worth,extra=''): return f'<div class="tip" style="width:314px"><div><b class="go">Cobalt Mageweaver</b></div><hr><div class="h"><span>Top drops</span><span class="mu">by chance</span></div>{top}<div class="h"><span>Worth per kill</span></div>{worth}{extra}<div class="mu" style="margin-top:4px">Ctrl-Alt-S: open in Search Master</div></div>'
b1=ct('<div><span class="lb">Solstice Staff</span><span>100%</span></div><div><span>Runecloth</span><span>34%</span></div>',f'<div><span>Vendor worth</span>{coin(50698)}</div>')
b2=ct('<div><span>Runecloth</span><span>34%</span></div><div><span class="lb">Solstice Staff</span><span class="mu">1 of 1</span></div>',f'<div><span>Vendor worth</span><span><span class="mu">about</span> {coin(3766)}</span></div>','<div class="mu"><span>Rough: 89% is one drop seen on 1 corpse</span></div>')
b3='<div class="tip" style="width:330px"><div><b class="go">Worth per kill</b><span class="mu">rough</span></div><hr>'+f'<div><span>Drops</span>{coin(3766)}</div><div><span>Mostly from</span><span class="lb">Solstice Staff</span></div><div><span>Seen</span><span>1 of 1 corpse</span></div><div><span>Counted as</span><span>6.7%, not 100%</span></div><hr><div class="mu"><span>Drops seen on few corpses are counted closer to a typical rate, until more kills are recorded.</span></div></div>'
G4='grid-template-columns:1.6fr 1fr 1fr 2fr'
rows=[('Cobalt Mageweaver',50698,3766,'Rough'),('Ravasaur Matriarch',44724,5142,'Rough: about 55% rests on thin drops'),('Ashen Acolyte (your report)',1018,923,'36 corpses: not rough'),('Skeletal Warrior',92,92,'Well recorded: unchanged')]
tb=f'<div class="win" style="padding:8px"><div class="r hd" style="{G4}"><span>Creature, vendor prices, drops only</span><span class="n">Today</span><span class="n">New</span><span style="padding-left:24px">Mark</span></div>'+''.join(f'<div class="r" style="{G4}"><span>{a}</span><span class="n">{coin(b)}</span><span class="n">{coin(c)}</span><span class="mu" style="padding-left:24px">{d}</span></div>' for a,b,c,d in rows)+'</div>'
board('Worth.dc.html','SearchMaster 21: worth per kill',1200,680,f'<h1>Worth per kill with thinly recorded drops</h1><p class="lead">Your mix of B and C: a thin drop is pulled toward a typical rate, and the figure is marked rough while more than half of it rests on drops seen on fewer than 20 corpses. Runecloth’s rate is a sample.</p><div class="row"><div class="col"><span class="cap">Today</span>{b1}</div><div class="col"><span class="cap">New</span>{b2}</div><div class="col"><span class="cap">New, hovering the figure in the window</span>{b3}</div></div>{tb}',0,1900)
def pop(w): return f'<div class="win" style="width:230px"><div class="tb" style="height:26px">Drop Watcher</div><div style="padding:9px 11px"><div style="font-weight:600" class="{"mu" if w=="Item" else "go"}">{w}</div><div class="mu" style="margin-top:3px">Need 1 · Greed 2 · Pass 1</div></div></div>'
KN=[('Equipment',1),('Tier tokens',1),('Mounts',1),('Pets',1),('Toys',1),('Recipes',1),('Cosmetics',0),('Lockboxes',1),('Containers',1),('Crafting reagents',1)]
kin='<div class="win" style="width:520px"><div class="tb">Settings: what to watch</div><div class="sec">Kinds</div><div class="set">'+''.join(ck(a,b) for a,b in KN)+'<div class="ck" style="outline:1px solid #d7a46a;outline-offset:5px"><span class="bx">✓</span>Tradeable quest items</div>'+ck('Everything else that is rolled on',False)+'</div></div>'
G5='grid-template-columns:1.6fr 1.1fr 1fr'
dr=f'<div class="win" style="width:520px;padding:8px"><div class="r hd" style="{G5}"><span>Item</span><span>Kind</span><span>Winner</span></div>'+''.join(f'<div class="r" style="{G5}"><span class="{c}">{a}</span><span>{b}</span><span>{w}</span></div>' for a,b,w,c in[('Two of Warlords','Darkmoon card','Mockshield','lb'),('Blue Hakkari Bijou','Quest item','Samplemender','lb'),('Zulian Coin','Quest item','Mockflame','up')])+'</div>'
board('DropWatcher.dc.html','DropWatcher 26: tradeable quest items',1200,520,f'<h1>Darkmoon cards and other tradeable quest items</h1><div class="row"><div class="col"><span class="cap">Roll popup today</span>{pop("Item")}<span class="cap">New, for the 32 cards</span>{pop("Darkmoon card")}<span class="cap">New, for the rest</span>{pop("Quest item")}</div><div class="col"><span class="cap">One new switch, on by default</span>{kin}</div></div>',1280,1900)
boards['DropWatcher.dc.html']['h']=640
RAMP=[(63,157,84),(214,186,52),(201,60,56)]
def colr(l,n=9):
    at=(l-1)/(n-1)*2; f=0 if at<1 else 1; a,b,t=RAMP[f],RAMP[f+1],at-f; return '#%02x%02x%02x'%tuple(round(a[i]+(b[i]-a[i])*t) for i in range(3))
def heat(title,seed,peak,scale):
    random.seed(seed); v=[[max(0,round(scale*math.exp(-((h-peak)/3.2)**2)*random.uniform(.5,1.1)*(1.25 if r>4 else 1)+(random.random()<.16)*scale*.18)) for h in range(24)] for r in range(7)]; m=max(map(max,v))
    o=f'<div class="win" style="width:1118px;padding:4px 0 10px"><div style="display:flex;justify-content:space-between;align-items:center;padding-right:14px"><div class="sec">{title}</div><div class="mu" style="display:flex;align-items:center;gap:7px;font-size:12.5px">Fewer <span style="display:flex">'+''.join(f'<span style="width:14px;height:10px;background:{colr(i)}"></span>' for i in range(1,10))+'</span> More</div></div><div style="display:grid;grid-template-columns:34px repeat(24,minmax(0,1fr));gap:2px;padding:0 14px 0 12px;font-size:11.5px">'
    for r,dn in enumerate(['Mon','Tue','Wed','Thu','Fri','Sat','Sun']):
        o+=f'<span class="mu">{dn}</span>'+''.join(f'<span style="height:15px;background:{colr(max(1,math.ceil(x/m*9))) if x else "#2b241f"}"></span>' for x in v[r])
    return o+'<span></span>'+''.join(f'<span class="mu">{h:02d}</span>' if h%6==0 else '<span></span>' for h in range(24))+'</div></div>'
board('Heatmaps.dc.html','LibKa0s 169: heatmap in Insights',1200,1190,f'<h1>The same heatmap in every Insights tab that can fill one</h1><p class="lead">Weekday by hour, following the filters at the top of the window. Hover a square for its count. Better Who keeps the look it has today. MultiMeters is left out: its Insights tab explains one fight and saves nothing over time.</p><div class="cap">Loot History, under Insights: History</div>{heat("When you loot",3,20,40)}<div class="cap">Bank Ledger</div>{heat("When the bank is used",5,18,14)}<div class="cap">Drop Watcher</div>{heat("When items drop",9,21,22)}<div class="cap">Combat Trail</div>{heat("When you fight",12,20,30)}',2560,1900)
def ex(k,t): return f'<div class="win" style="width:350px"><div class="tb" style="height:30px">Export</div><div class="strip {k}">{t}</div><div style="padding:12px;display:flex;flex-direction:column;gap:9px"><span class="dd">Format: CSV <b>▾</b></span><span class="dd">Rows: Shown <b>▾</b></span><span class="bt">Export</span></div></div>'
cp=f'<div class="win" style="width:350px"><div class="tb" style="height:30px">Copy</div><div class="strip test">Test mode: these rows are samples.</div><div style="margin:12px;background:#0c0a08;border:1px solid #4a4038;padding:9px;font:12px/1.5 monospace">date,item,quantity<br>2026-12-28,Sample Sword,1<br>2026-12-28,Sample Cloth,12</div></div>'
sc=f'<div class="win" style="width:520px"><div class="tb">Settings: General</div><div class="tabs"><span>General</span><span class="on">Window</span></div><div class="set">{ck("Fade when not in use",False)}{sl("Faded opacity","40%",40)}<div style="outline:1px solid #d7a46a;outline-offset:7px">{sl("Tool window scale","1",33)}</div></div></div>'
tt='<div class="tip" style="width:430px"><div><b class="go">Tool window scale</b></div><div><span>Scales this addon’s debug console, copy, export, simulator, performance, icon and skin picker windows. Separate from Master scale.</span></div><div><span>Default: 1.</span></div></div>'
t3='<div class="tip" style="width:430px"><div><b class="go">Lock frame</b></div><div><span>Stops the frame from being dragged.</span></div><div><span>Default: off.</span></div></div>'
board('Library.dc.html','LibKa0s 171, 168, 167',1200,660,f'<h1>Shared library changes you will see</h1><h2>Test and sim marker on export windows (171)</h2><div class="row" style="gap:20px">{ex("test","Test mode: these rows are samples.")}{ex("sim","Simulation: these rows are not real.")}{cp}</div><h2>Tool window scale (167) and the default in every tooltip (168)</h2><div class="row">{sc}<div class="col">{tt}{t3}</div></div>',0,3210)
insights()
json.dump({"v":3,"createdOnFiles":{"v":1,"at":"2026-12-28T12:00:00Z"},"title":"Ka0s issue batch mockups","launch":{"view":"canvas"},"pages":[],"boards":boards,"order":order,"notes":{},"designSystems":[]},open(R+'canvas.json','w'),indent=1)
print(len(order),'boards',TOT)
