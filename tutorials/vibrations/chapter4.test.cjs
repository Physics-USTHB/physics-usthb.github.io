'use strict';
// Run: node tutorials/vibrations/chapter4.test.cjs
const fs=require('node:fs'),path=require('node:path');

function runChapter4Tests(files){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)},near=(a,b,t=1e-8)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
 const data=['chapter2-core.js','chapter4-core.js','chapter4-a.js','chapter4-b.js'].map(k=>files[k]).join('\n');
 const {bank,modes2,traceFor4,det2,mv2,dot2,modalAt2,state2,rk4,energies2,freeResponse,release4,reference4,rate4,modalEnergy4}=new Function(data+'\nreturn {bank:[...chapter4A,...chapter4B],modes2,traceFor4,det2,mv2,dot2,modalAt2,state2,rk4,energies2,freeResponse,release4,reference4,rate4,modalEnergy4};')();
 const base=e=>Object.fromEntries(e.params.map(d=>[d.key,d.value])),get=n=>bank[n-1],calc=(n,p={})=>get(n).solve({...base(get(n)),...p});
 assert(bank.length===40,'bank length');
 let variants=0,traces=0,states=0,modeResiduals=0,auditChecks=0,seed=45,maxDrift=0,maxResidual=0;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 for(const [i,e] of bank.entries()){
  assert(e.id==='V04-'+String(i+1).padStart(2,'0'),e.id+' identity');
  assert(e.questions.length===3&&e.solution.length>=4&&e.statement.length>80,e.id+' content');
  assert(new Set(e.params.map(d=>d.key)).size===e.params.length,e.id+' unique keys');
  const p=base(e),cases=[p,Object.fromEntries(e.params.map(d=>[d.key,d.min])),Object.fromEntries(e.params.map(d=>[d.key,d.max]))];
  for(const d of e.params){assert(d.min<=d.value&&d.value<=d.max&&d.step>0,e.id+' range');assert(near((d.value-d.min)/d.step,Math.round((d.value-d.min)/d.step)),e.id+' grid');assert(near((d.max-d.min)/d.step,Math.round((d.max-d.min)/d.step)),e.id+' bounds');cases.push({...p,[d.key]:d.min},{...p,[d.key]:d.max})}
  for(let j=0;j<100;j++)cases.push(Object.fromEntries(e.params.map(d=>[d.key,Number((d.min+Math.floor(rand()*(Math.round((d.max-d.min)/d.step)+1))*d.step).toFixed(12))])));
  for(const q of cases){
   const d=e.build(q),s=modes2(d),a=e.solve(q);
   assert(a.length===e.checks.length&&a.every(Number.isFinite),e.id+' finite checkpoints');variants++;
   assert(d.M[0]>0&&det2(d.M)>0,e.id+' SPD inertia');
   for(const A of [d.K,d.C])assert(A[0]>=0&&A[2]>=0&&det2(A)>=-1e-8*Math.max(1,A[0]*A[2]),e.id+' nonnegative energy form');
   assert(s.w[0]>=0&&s.w[1]>=s.w[0],e.id+' ordered frequencies');
   for(let j=0;j<2;j++){
    const u=s.vectors[j],ku=mv2(d.K,u),mu=mv2(d.M,u);
    assert(near(dot2(u,mu),1),e.id+' unit modal mass');
    for(let k=0;k<2;k++){const residual=Math.abs(ku[k]-s.w[j]**2*mu[k])/Math.max(1,Math.abs(ku[k]),Math.abs(s.w[j]**2*mu[k]));maxResidual=Math.max(maxResidual,residual);assert(residual<1e-8,e.id+' eigenmode residual')}
    modeResiduals++;
   }
   assert(near(dot2(s.vectors[0],mv2(d.M,s.vectors[1])),0),e.id+' mass orthogonality');
   assert(near(s.w[0]**2*s.w[1]**2,det2(d.K)/det2(d.M)),e.id+' characteristic product');
   assert(near(s.w[0]**2+s.w[1]**2,(d.K[0]*d.M[2]+d.K[2]*d.M[0]-2*d.K[1]*d.M[1])/det2(d.M)),e.id+' characteristic sum');
  }
  for(const q of cases.slice(0,3)){
   for(const choice of ['default','low','high','second','rate']){
    const tr=traceFor4(e,q,choice),rows=tr.rows,initial=release4(e,q,tr.model,choice);
    assert(tr.duration>0&&Number.isFinite(tr.duration)&&rows.length>=601,e.id+' time grid');
    assert(near(rows[0][1],initial[0])&&near(rows[0][2],initial[1]),e.id+' initial state');
    const v0=rate4(e,q,tr.model,choice);assert(near(rows[0][3],v0[0])&&near(rows[0][4],v0[1]),e.id+' initial rate');
    const E0=rows[0][7];for(const [i,row] of rows.entries()){assert(row.every(Number.isFinite)&&row[7]>=-1e-10,e.id+' finite trace');if(i)assert(row[7]<=rows[i-1][7]+1e-8*Math.max(1,E0),e.id+' energy gain');if(!tr.damp)maxDrift=Math.max(maxDrift,Math.abs(row[7]-E0)/Math.max(1e-12,E0));states++}
    traces++;
   }
  }
 }
 assert(maxDrift<1e-8,'conservative energy drift');
 // Rigid-body motion must be observable with nonzero initial velocity.
 for(const n of [8,14,16]){
 const e=get(n),p=base(e),tr=traceFor4(e,p,'rate'),v=tr.rows[0].slice(3,5);
 assert(v.some(x=>Math.abs(x)>0),'nonzero initial rate');
 for(const row of tr.rows){assert(row.slice(1,3).every((q,i)=>near(q,row[0]*v[i]))&&row.slice(3,5).every((x,i)=>near(x,v[i])),'zero mode drift');}
 auditChecks++;
 }
 // At a repeated eigenvalue, exercise 37 chooses physical sum and difference directions.
 {const e=get(37),p=base(e),d=e.build(p),m=reference4(e,d);
 assert(m.repeated&&m.dampingSelected&&near(m.vectors[0][0],m.vectors[0][1])&&near(m.vectors[1][0],-m.vectors[1][1]),'sum/difference basis');
 assert(near(dot2(m.vectors[0],mv2(d.C,m.vectors[1])),0),'damping diagonalized');
 for(const choice of ['low','high']){const tr=traceFor4(e,p,choice),initial=tr.rows[0][7];
 for(const row of tr.rows){assert(near(row[1],(choice==='low'?1:-1)*row[2]),'selected damper mode remains pure');if(choice==='low')assert(near(row[7],initial),'sum mode energy constant');}
 if(choice==='high')assert(tr.rows.at(-1)[7]<initial,'difference mode dissipates energy');}
 auditChecks+=4;}
 // Contact bound holds at every phase, including extreme parameter combinations.
 {const e=get(28);for(const ms of [200,500])for(const mu of [20,60])for(const ks of [10000,30000])for(const kt of [100000,300000]){
 const p={...base(e),ms,mu,ks,kt},limit=.5*(ms+mu)*9.81/kt;
 for(const choice of ['default','low','high','second','rate']){
 const tr=traceFor4(e,p,choice);assert(tr.rows.every(row=>Math.abs(row[2])<=limit+1e-10),'tire compression maintained');auditChecks++;}
 }}
 // Reference-mode energy partition and damping power in all models.
 for(const e of bank){const p=base(e),tr=traceFor4(e,p),d=tr.model,m=reference4(e,d);
 for(const row of tr.rows.filter((_,i)=>i%20===0)){
 const q=row.slice(1,3),v=row.slice(3,5),E=modalEnergy4(d,m,q,v);
 assert(near(E[0]+E[1],row[7]),'reference modal energy sum '+e.id);
 assert(dot2(v,mv2(d.C,v))>=-1e-12,'nonnegative damping loss '+e.id);
 }auditChecks++;}

 // Independently integrate the full physical ODE and compare to modal solutions.
 let comparisons=0,maxError=0;
 for(const e of bank){const d=e.build(base(e));if(d.C.some(x=>x!==0))continue;const q=[.013,-.019],v=[.011,.023];
  for(const t of [.2,.7,1.3]){let s=[...q,...v],N=Math.ceil(t/.00025),h=t/N;
   for(let j=0;j<N;j++)s=rk4((_,a)=>[a[2],a[3],...state2(d,a.slice(0,2),a.slice(2))],s,j*h,h);
   const b=modalAt2(d,t,q,v);for(let j=0;j<4;j++)maxError=Math.max(maxError,Math.abs(b[j]-s[j]));
   assert(s.every((x,j)=>near(x,b[j],1e-7)),e.id+' independent ODE comparison');comparisons++;
  }
 }
 const checks=[
 ['identical modes',()=>{const a=calc(1);return near(a[0],Math.sqrt(20))&&near(a[1],Math.sqrt(35))&&a[2]===-1}],
 ['midpoint arm',()=>near(calc(2)[2],-15*1.2/2)],
 ['bar inertia',()=>near(calc(3)[2],2*.5**2+3*.8**2)],
 ['pulley linkage mass',()=>near(calc(4)[2],5)],
 ['heave pitch balance',()=>near(calc(5,{a:1,b:1,k1:18000,k2:18000})[2],0)],
 ['single grounded determinant',()=>near(calc(7)[2],30*15)],
 ['rigid translation',()=>near(calc(8)[0],0)&&near(calc(8)[1],Math.sqrt(15*(1/2+1/3)))],
 ['repeated roots',()=>{const s=calc(9,{m1:2,m2:2,k1:40,k2:40});return near(s[0],s[1])}],
 ['coupled pendulum lower mode',()=>near(calc(10)[0],Math.sqrt(9.81))],
 ['double pendulum equal parameters',()=>{const a=calc(12,{m1:2,m2:2,l1:1,l2:1});return near(a[0]**2,9.81*(2-Math.SQRT2))&&near(a[1]**2,9.81*(2+Math.SQRT2))}],
 ['free cart mode',()=>{const a=calc(14);return a[0]===0&&near(a[1],Math.sqrt(9.81*6/4))}],
 ['free shaft mode',()=>near(calc(16)[0],0)&&near(calc(16)[2],.8*1.2/2)],
 ['gear positive stiffness',()=>calc(17)[2]>0],
 ['rolling inertia scale',()=>near(calc(18)[0],calc(6)[0]/Math.sqrt(1.5))],
 ['sphere inertia',()=>near(calc(19)[2],2.8)],
 ['elastic pendulum length',()=>near(calc(21)[2],1+2*9.81/40)],
 ['liquid stiffness conversion',()=>near(calc(23)[2],2*1000*9.81*20e-4)],
 ['shared capacitance units',()=>near(calc(24)[2],-40)],
 ['mutual sign frequency invariance',()=>near(calc(25,{f:.8})[0],calc(25,{f:-.8})[0])],
 ['relative coordinate invariance',()=>{const x=calc(26),y=calc(7,{m1:4,m2:2});return near(x[0],y[0])&&near(x[1],y[1])}],
 ['symmetric heave pitch',()=>near(calc(27)[2],Math.sqrt(2*40*.7**2))],
 ['beam coordinates',()=>near(calc(29)[2],2/6)],
 ['perpendicular coupling endpoint',()=>near(calc(30,{beta:0})[2],0)],
 ['tuned weighted mode',()=>near(calc(31)[0],4)&&near(calc(31)[2],-2/3)],
 ['avoided crossing minimum',()=>calc(32,{lambda:1})[2]<calc(32,{lambda:1.5})[2]],
 ['pure release',()=>{const e=get(33),p=base(e),d=e.build(p),q=release4(e,p,d);return near(dot2(modes2(d).vectors[1],mv2(d.M,q)),0)}],
 ['beats envelope',()=>{const a=calc(34);return near(a[2],Math.PI/(a[1]-a[0]))}],
 ['modal energy',()=>{const e=get(35),p=base(e),d=e.build(p),q=[p.A,0],m=modes2(d);return near(m.w.reduce((sum,w,i)=>sum+.5*w*w*dot2(m.vectors[i],mv2(d.M,q))**2,0),calc(35)[2])}],
 ['proportional damping',()=>{const e=get(36),d=e.build(base(e)),m=modes2(d);return near(dot2(m.vectors[0],mv2(d.C,m.vectors[1])),0)}],
 ['difference damping',()=>near(calc(37)[2],4/Math.sqrt(80))],
 ['nonproportional power',()=>near(calc(38)[2],.22)],
 ['relative damping power',()=>near(calc(39)[2],.16)],
 ['inverse stiffness',()=>near(calc(40)[0],4)&&near(calc(40)[1],6)&&near(calc(40)[2],20)]
 ];for(const [name,check] of checks)assert(check(),name);
 // UI harness: tests DOM logic, not browser rendering.
 class N{
  constructor(tag='div'){this.tagName=tag;this.children=[];this.attrs={};this.dataset={};this.events={};this.value='';this._text='';this.className='';this.style={};this.classList={toggle:(name,on)=>{const a=new Set(this.className.split(/\s+/).filter(Boolean));on?a.add(name):a.delete(name);this.className=[...a].join(' ')}}}
  set textContent(v){this._text=String(v);this.children=[]}get textContent(){return this._text+this.children.map(n=>n.textContent).join('')}
  append(...nodes){this.children.push(...nodes)}
  replaceChildren(...nodes){this._text='';this.children=nodes;if(this.tagName==='select')this.value=nodes[0]?.value||''}
  setAttribute(k,v){this.attrs[k]=String(v);if(k==='id')this.id=String(v);if(k==='hidden')this.hidden=true}
  removeAttribute(k){delete this.attrs[k];if(k==='hidden')this.hidden=false}
  addEventListener(k,f){(this.events[k]??=[]).push(f)}
  fire(k,extra={}){for(const f of this.events[k]||[])f({preventDefault(){},currentTarget:this,target:this,...extra})}
  querySelectorAll(tag){return this.children.flatMap(n=>[...(n.tagName===tag?[n]:[]),...n.querySelectorAll(tag)])}
  focus(){this.focused=true}
 }


 const html=files['chapter4.html'],roots={};for(const m of html.matchAll(/<([a-z0-9]+)\b[^>]*\bid="([^"]+)"/gi)){assert(!roots[m[2]],'unique HTML id');roots[m[2]]=new N(m[1]);roots[m[2]].id=m[2]}
 function find(n,id){if(n.id===id)return n;for(const c of n.children){const x=find(c,id);if(x)return x}}
 const document=new N('document');document.getElementById=id=>{for(const n of Object.values(roots)){const x=find(n,id);if(x)return x}return null};document.createElement=t=>new N(t);document.createElementNS=(_,t)=>new N(t);
 const window=new N('window'),location={hash:'#V04-01',href:''},store=new Map([['physics-usthb:vibrations:v01-01:mastered','yes'],['physics-usthb:vibrations:v02-01:mastered','yes'],['physics-usthb:vibrations:v03-01:mastered','yes']]),localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
 let nextId=0,callbacks=new Map();const raf=f=>{callbacks.set(++nextId,f);return nextId},cancel=id=>callbacks.delete(id);
 const ui=new Function('document','window','location','localStorage','confirm','requestAnimationFrame','cancelAnimationFrame','performance',data+'\n'+files['chapter4.js']+'\nreturn {load,completed};')(document,window,location,localStorage,()=>true,raf,cancel,{now:()=>0});
 const $=id=>document.getElementById(id);let workflows=0,playback=0,animated=0;
 const walk=n=>{for(const [k,v] of Object.entries(n.attrs))assert(!/NaN|Infinity/.test(v),'invalid SVG '+k);n.children.forEach(walk)};
 for(const e of bank){
  location.hash='#'+e.id;window.fire('hashchange');assert($('title').textContent===e.title,e.id+' navigation');assert($('list').querySelectorAll('a').length===40,'navigation entries');
  assert($('params').querySelectorAll('input').length===e.params.length,e.id+' controls');
  assert($('fields').querySelectorAll('input').length===e.checks.length,e.id+' checkpoints');
  walk($('diagram'));walk($('graph'));walk($('modeGraph'));assert($('diagram').children.length>2,e.id+' schematic');
  const a=e.solve(base(e));a.forEach((v,i)=>{$('answer-'+i).value=String(v+1e6)});$('answers').fire('submit');assert(!ui.completed.has(e.id),e.id+' wrong answers');
  a.forEach((v,i)=>{$('answer-'+i).value=String(v)});$('answers').fire('submit');assert(ui.completed.has(e.id),e.id+' correct answers');
  $('variant').fire('click');assert($('fields').querySelectorAll('input').every(n=>n.value===''),e.id+' stale answers cleared');
  $('reset').fire('click');const d=e.params[0],inp=$('param-'+d.key);inp.value=String(d.max);inp.fire('input');
  $('sweep').value=String(e.params.length-1);$('quantity').value=String(e.checks.length-1);$('sweep').fire('change');walk($('graph'));walk($('diagram'));walk($('modeGraph'));
  for(const choice of ['low','high','second','rate','default']){$('initialMode').value=choice;$('initialMode').fire('change');walk($('motionGraph'));walk($('stateGraph'));walk($('physicalMotion'))}
  for(const mode of ['q1','q2','v1','v2','phase1','phase2','energy','modal','loss','compare']){$('motionPlot').value=mode;$('motionPlot').fire('change');walk($('motionGraph'))}
  $('motionTime').value='300';$('motionTime').fire('input');assert($('motionReadout').children.length===3,e.id+' scrub readout');
  $('motionPlay').fire('click');assert(callbacks.size===1,e.id+' playback starts');const [id,cb]=[...callbacks][0];callbacks.delete(id);cb(2000);walk($('motionGraph'));walk($('stateGraph'));walk($('physicalMotion'));$('motionPlay').fire('click');assert(callbacks.size===0,e.id+' playback pauses');$('motionReset').fire('click');assert($('motionTime').value==='0',e.id+' rewind');playback++;
  if(!$('physicalMotion').hidden)animated++;workflows++;
 }
 assert(ui.completed.size===40,'chapter completion aggregate');location.hash='#V04-40';window.fire('hashchange');$('notes').value='Private derivation';location.hash='#problem';window.fire('hashchange');assert($('number').textContent.startsWith('V04-40')&&$('notes').value==='Private derivation','fragment navigation preserves notes');auditChecks++;$('clearProgress').fire('click');assert(ui.completed.size===0&&store.size===3,'clear progress preserves Chapters 1–3');
 assert([...files['chapter4.js'].matchAll(/\$\('([^']+)'\)/g)].every(m=>roots[m[1]]),'literal DOM references');
 return {exercises:bank.length,variants,modeResiduals,traces,states,comparisons,physicsBenchmarks:checks.length,workflows,playback,animated,auditChecks,maxDrift,maxResidual,maxError};
}

const files=Object.fromEntries(["chapter2-core.js","chapter4-core.js","chapter4-a.js","chapter4-b.js","chapter4.js","chapter4.html"].map(n=>[n,fs.readFileSync(path.join(__dirname,n),'utf8')]));console.log(JSON.stringify(runChapter4Tests(files),null,2));
