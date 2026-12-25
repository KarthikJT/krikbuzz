const bat=(n,r,b,f,s,how)=>({n,r,b,f,s,how}), bowl=(n,balls,m,r,w,dots)=>({n,balls,m,r,w,dots});
const teams={
 NL:{name:'Northland',coach:'S. Grant',captain:'T. Hale',squad:['T. Hale']},
 SL:{name:'Southland',coach:'M. Perera',captain:'N. Silva',squad:['N. Silva']},
 EL:{name:'Eastland',coach:'J. Okafor',captain:'D. Mensah',squad:['D. Mensah']},
 WL:{name:'Westland',coach:'C. Baker',captain:'L. Shaw',squad:['L. Shaw']},
 HH:{name:'Harbor Hawks',coach:'D. Menon',captain:'M. Iyer',squad:['M. Iyer','P. Shah','T. Wood','J. Cole','M. Reid','S. Khan','L. Pinto']},
 CT:{name:'Coastal Tigers',coach:'R. Fernando',captain:'A. Rao',squad:['A. Rao','K. Das','R. Sen','V. Nair','H. Gill','B. Roy','N. Jain']},
 NS:{name:'Northern Storm',coach:'P. Ellis',captain:'E. Clarke',squad:['E. Clarke','F. Malik','G. Stone']},
 DK:{name:'Desert Kings',coach:'Y. Omar',captain:'Z. Ali',squad:['Z. Ali','I. Noor','Q. Aziz']}};
const live={id:'m1',cat:['live','league'],status:'live',series:'Krikbuzz Premier League (demo)',no:'Match 7',
 venue:'Seaside Oval',time:'Today, 7:30 PM',toss:'Coastal Tigers chose to bowl',a:'HH',b:'CT',target:172,
 first:{team:'HH',runs:171,wk:6,balls:120,extras:11,
  batting:[bat('M. Iyer',54,36,5,2,'c Gill b Roy'),bat('P. Shah',38,27,4,1,'b Jain'),bat('T. Wood',31,20,2,2,'c Rao b Roy'),bat('J. Cole',14,13,1,0,'lbw b Gill'),bat('M. Reid',11,10,1,0,'c Das b Nair'),bat('S. Khan',9,9,1,0,'b Nair'),bat('L. Pinto',2,3,0,0,'not out'),bat('D. Vale',1,2,0,0,'not out')],
  bowling:[bowl('B. Roy',24,0,32,2,9),bowl('N. Jain',24,0,29,1,10),bowl('H. Gill',24,0,35,1,8),bowl('V. Nair',24,0,38,2,7),bowl('O. Paul',24,0,33,0,8)]},
 inn:null,comm:[],worm:[0,8,17,31,38,47,55,62,70,79,86,95]};
const start=()=>({team:'CT',runs:98,wk:2,balls:69,extras:4,striker:2,non:3,bowler:3,
 batting:[bat('K. Das',9,8,1,0,'b Cole'),bat('R. Sen',22,17,3,0,'c Iyer b Reid'),bat('A. Rao',45,30,5,1,'not out'),bat('V. Nair',18,14,2,0,'not out')],
 bowling:[bowl('J. Cole',18,0,24,1,7),bowl('M. Reid',18,0,26,1,6),bowl('S. Khan',18,0,25,0,6),bowl('T. Wood',15,0,20,0,5),bowl('L. Pinto',0,0,0,0,0)],
 fow:['1-31 (K. Das, 4.2 ov)','2-62 (R. Sen, 8.1 ov)'],over:0});
const worm0=[...live.worm];
function reset(){live.inn=start();live.status='live';live.result='';live.worm=[...worm0];live.comm=[{o:'11.3',t:'Demo feed joined: Tigers 98/2, chasing 172.',k:''}];}
reset();
const next=['H. Gill','B. Roy','N. Jain','O. Paul','U. Seth','W. Bose','X. Dutt'];
function tick(){
 const i=live.inn;if(live.status!=='live'){reset();return;}
 const s=i.batting[i.striker],w=i.bowling[i.bowler];
 const roll=[0,0,0,1,1,1,1,1,2,2,4,4,6,'W'][Math.random()*14|0];
 const o=`${i.balls/6|0}.${i.balls%6+1}`;i.balls++;s.b++;w.balls++;
 let t,k='';
 if(roll==='W'){i.wk++;w.w++;w.dots++;s.how='b '+w.n;i.fow.push(`${i.wk}-${i.runs} (${s.n}, ${o} ov)`);t=`${w.n} to ${s.n}, OUT! Bowled.`;k='W';
  if(i.wk<10){i.batting.push(bat(next[i.wk-3],0,0,0,0,'not out'));i.striker=i.batting.length-1;}}
 else{s.r+=roll;i.runs+=roll;w.r+=roll;i.over+=roll;if(!roll)w.dots++;if(roll===4){s.f++;k='4';}if(roll===6){s.s++;k='6';}
  t=`${w.n} to ${s.n}, ${roll===0?'no run':roll===4?'FOUR, finds the gap':roll===6?'SIX, over the rope':roll+' run'+(roll>1?'s':'')}.`;
  if(s.r>=50&&s.r-roll<50)t+=` Fifty for ${s.n}.`;if(roll%2)[i.striker,i.non]=[i.non,i.striker];}
 live.comm.unshift({o,t,k});
 if(i.runs>=live.target){live.status='done';live.result=`Coastal Tigers won by ${10-i.wk} wickets`;}
 else if(i.wk>=10||i.balls>=120){live.status='done';live.result=i.runs===live.target-1?'Match tied':`Harbor Hawks won by ${live.target-1-i.runs} runs`;}
 if(i.balls%6===0){live.worm.push(i.runs);live.comm.unshift({o:'',t:`End of over ${i.balls/6}: Tigers ${i.runs}/${i.wk}`,k:'end'});[i.striker,i.non]=[i.non,i.striker];
  const prev=i.bowler;i.bowler=i.bowling.map((b,x)=>x).filter(x=>x!==prev&&i.bowling[x].balls<24).sort((a,b)=>i.bowling[a].balls-i.bowling[b].balls)[0]??prev;i.over=0;}
 live.comm.length=Math.min(live.comm.length,80);
}
const matches=[live,
 {id:'m2',cat:['upcoming','international','women'],status:'upcoming',series:'Women’s T20I Series (demo)',no:'1st T20I',venue:'Hill Park',time:'Tomorrow, 2:00 PM',a:'NS',b:'DK'},
 {id:'m3',cat:['recent','domestic'],status:'done',series:'Domestic Cup (demo)',no:'Semi-final',venue:'City Ground',time:'Yesterday',a:'DK',b:'NS',sa:'148/8 (20)',sb:'149/4 (18.2)',result:'Northern Storm won by 6 wickets'},
 {id:'m4',cat:['recent','international'],status:'done',series:'Test Series (demo)',no:'1st Test',venue:'National Oval',time:'Last week',a:'NL',b:'SL',sa:'312 & 188/4d',sb:'245 & 201',result:'Northland won by 54 runs'},
 {id:'m5',cat:['upcoming','international'],status:'upcoming',series:'Test Series (demo)',no:'2nd Test',venue:'Lake Ground',time:'30 Dec, 9:30 AM',a:'SL',b:'NL',sa:'',sb:'',result:''},
 {id:'m6',cat:['recent','international'],status:'done',series:'ODI Series (demo)',no:'1st ODI',venue:'River Stadium',time:'22 Dec',a:'EL',b:'WL',sa:'278/7 (50)',sb:'279/5 (48.3)',result:'Westland won by 5 wickets'},
 {id:'m7',cat:['upcoming','international'],status:'upcoming',series:'ODI Series (demo)',no:'2nd ODI',venue:'Summit Park',time:'27 Dec, 1:30 PM',a:'WL',b:'EL',sa:'',sb:'',result:''},
 {id:'m8',cat:['recent','international'],status:'done',series:'T20I Series (demo)',no:'1st T20I',venue:'Seaside Oval',time:'20 Dec',a:'SL',b:'EL',sa:'167/5 (20)',sb:'155/9 (20)',result:'Southland won by 12 runs'}];
const table=[['CT',6,5,1,10,'+0.84'],['HH',6,4,2,8,'+0.41'],['NS',6,2,4,4,'-0.22'],['DK',6,1,5,2,'-1.03']];
const players=[
 {n:'A. Rao',team:'CT',role:'Top-order batter',bat:'Right-hand',bowl:'Off break',m:48,runs:1620,avg:38.6,sr:139.2,wk:4,form:[62,14,47,81,33]},
 {n:'M. Iyer',team:'HH',role:'Wicketkeeper batter',bat:'Left-hand',bowl:'None',m:55,runs:1748,avg:36.4,sr:134.8,wk:0,form:[21,73,40,9,54]},
 {n:'B. Roy',team:'CT',role:'Fast bowler',bat:'Right-hand',bowl:'Right-arm fast',m:41,runs:118,avg:9.8,sr:108.3,wk:57,form:[2,0,7,4,1]}];
const news=[
 {id:'n3',img:'injury',cat:'Injury update',h:'Hawks pacer J. Cole hurts ankle in training',by:'Krikbuzz Demo Desk',at:'25 Dec 2026',body:'This story is fictional. J. Cole twisted an ankle during a practice session and will be assessed before the next demo match.'},
 {id:'n1',img:'preview',cat:'Preview',h:'Hawks and Tigers meet with top spot in play',by:'Krikbuzz Demo Desk',at:'25 Dec 2026',body:'This fictional preview shows how articles appear. The Tigers lead the demo table, and the Hawks trail them by two points.'},
 {id:'n2',img:'report',cat:'Report',h:'Storm chase down 149 to reach the final',by:'Krikbuzz Demo Desk',at:'24 Dec 2026',body:'In this fictional report, Northern Storm won by six wickets with ten balls to spare.'}];
module.exports={teams,matches,table,players,news,tick};