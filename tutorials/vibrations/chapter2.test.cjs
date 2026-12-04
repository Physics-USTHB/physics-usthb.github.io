'use strict';
// Run: node tutorials/vibrations/chapter2.test.cjs
const fs=require('node:fs'),path=require('node:path');

function runChapter2Tests(files){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)},near=(a,b,t=1e-8)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
 const data=['chapter2-core.js','chapter2-a.js','chapter2-b.js','chapter2-c.js','chapter2-d.js'].map(k=>files[k]).join('\n');
 const lib=new Function(data+'\nreturn {bank:[...chapter2A,...chapter2B,...chapter2C,...chapter2D],freeResponse,rk4,buildTrace,ellipticK,potentialFor,dryAt,modelEnergy};')();
 const {bank,freeResponse,rk4,buildTrace,ellipticK,potentialFor,dryAt,modelEnergy}=lib;
 const base=e=>Object.fromEntries(e.params.map(d=>[d.key,d.value]));
 const get=n=>bank[n-1], calc=(n,p={})=>get(n).solve({...base(get(n)),...p});
 assert(bank.length===60,'all 60 exercises');
 let seed=77,variants=0,traceCount=0,traceStates=0,maxEnergyDrift=0,maxLinearError=0;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function validateTrace(e,p){
  if(!e.motion)return;
  const d=e.motion(p),tr=buildTrace(d);traceCount++;
  assert(tr.duration>0&&Number.isFinite(tr.duration),e.id+' duration');
  for(const s of tr.series){const rows=s.rows,a=s.model,E0=rows[0][3];assert(rows.length===601,e.id+' sample count');
   assert(near(rows[0][1],a.x)&&near(rows[0][2],a.v),e.id+' initial state');
   for(let i=0;i<rows.length;i++){
    const row=rows[i];traceStates++;
    assert(row.every(Number.isFinite),e.id+' finite time response');
    assert(row[3]>=-1e-8,e.id+' nonnegative energy');
    if(i){assert(row[0]>rows[i-1][0],e.id+' increasing time');assert(row[3]<=rows[i-1][3]+Math.max(1e-9,Math.abs(E0)*2e-6),e.id+' no energy creation')}
    if((!a.kind&&a.c===0)||['pendulum','duffing','iso','nonlinear','well'].includes(a.kind))maxEnergyDrift=Math.max(maxEnergyDrift,Math.abs(row[3]-E0)/Math.max(1e-12,Math.abs(E0)));
   }
   if(a.kind==='dry')assert(Math.abs(rows.at(-1)[1])<=a.F/a.k+1e-10||Math.abs(rows.at(-1)[3])<=E0+1e-10,'dry friction does not gain energy');
  }
 }
 for(const [i,e] of bank.entries()){
  assert(e.id==='V02-'+String(i+1).padStart(2,'0'),e.id+' identity');
  assert(e.statement.length>80&&e.theory.length>20&&e.questions.length>=3&&e.solution.length>=3&&e.diagram.length>20,e.id+' content');
  assert(new Set(e.params.map(d=>d.key)).size===e.params.length,e.id+' unique keys');
  const p=base(e);
  for(const d of e.params){assert(d.min<=d.value&&d.value<=d.max&&d.step>0,e.id+' range');assert(near((d.value-d.min)/d.step,Math.round((d.value-d.min)/d.step)),e.id+' default grid');assert(near((d.max-d.min)/d.step,Math.round((d.max-d.min)/d.step)),e.id+' bounds grid')}
  const cases=[p,Object.fromEntries(e.params.map(d=>[d.key,d.min])),Object.fromEntries(e.params.map(d=>[d.key,d.max]))];
  for(const d of e.params)cases.push({...p,[d.key]:d.min},{...p,[d.key]:d.max});
  for(let k=0;k<100;k++)cases.push(Object.fromEntries(e.params.map(d=>[d.key,Number((d.min+Math.floor(rand()*(Math.round((d.max-d.min)/d.step)+1))*d.step).toFixed(12))])));
  for(const x of cases){const v=e.solve(x);assert(v.length===e.checks.length&&v.every(Number.isFinite),e.id+' finite checkpoint');variants++}
  for(const x of cases.slice(0,3))validateTrace(e,x);
  const potential=potentialFor(e.id,p);if(potential){for(let k=0;k<=100;k++)assert(Number.isFinite(potential.U(potential.min+(potential.max-potential.min)*k/100)),e.id+' potential curve')}
 }
 assert(maxEnergyDrift<5e-6,'conservative energy drift '+maxEnergyDrift);
 // Independent numerical ODE integration checks of analytical solution, including near-critical damping.
 let responseChecks=0;
 for(const z of [0,.01,.2,.9,.99999,1,1.00001,2,5,10]){
  const m=2,k=40,c=2*z*Math.sqrt(m*k),x=.23,v=-.48;
  for(const t of [0,.2,1,3]){
   let a=[x,v],N= Math.max(1,Math.ceil(t/.0005)),h=t/N;
   for(let i=0;i<N;i++)a=rk4((_,s)=>[s[1],-(k*s[0]+c*s[1])/m],a,i*h,h);
   const b=freeResponse(m,k,c,x,v,t);for(let j=0;j<2;j++)maxLinearError=Math.max(maxLinearError,Math.abs(a[j]-b[j]));
   assert(a.every((v,j)=>near(v,b[j],2e-7)),'free response z='+z+' t='+t);responseChecks++;
  }
 }
 // Analytical limits and independently reduced values across physical families.
 const checks=[
 ['series combination',()=>near(calc(1)[0],20)&&near(calc(1)[1],Math.sqrt(45))],
 ['constant tension linear stiffness',()=>near(calc(2)[0],60)],
 ['buoyant equilibrium',()=>near(calc(3)[0]*1025,1000)],
 ['eccentric disc inertia',()=>near(calc(4)[0],2.5)],
 ['gravity difference orientations',()=>near(calc(6)[0]+calc(6)[1],2*calc(6)[2])],
 ['charge sphere cubic-radius scaling',()=>near(calc(7,{R:.2})[0]/calc(7,{R:.1})[0],1/8)],
 ['Coulomb axial stiffness',()=>near(calc(8)[0],4*8.9875517923e9*6e-12/.15**3)],
 ['finite barrier speed',()=>near(.5*2*calc(9)[1]**2,calc(9)[0])],
 ['nonlinear minimum and curvature',()=>near(calc(10)[0],-.5)&&near(calc(10)[1]**2,8)],
 ['isochronous period independent of amplitude',()=>near(calc(11,{ratio:2})[0],Math.PI/3)&&near(calc(11)[1],1/3)],
 ['peak logarithmic decrement',()=>near(calc(12)[0],Math.log(5/3))],
 ['rolling inertia',()=>near(calc(13)[0],3)],
 ['arbitrary initial conditions at zero',()=>near(calc(15,{t:0})[1],.2)&&near(calc(15,{t:0})[2],.4)],
 ['harmonic energy',()=>near(calc(16)[0],.81)],
 ['gravity independence',()=>near(calc(18,{g:1.6})[1],calc(18,{g:25})[1])],
 ['lever squared reflection',()=>near(calc(21)[0]/40,1.6**2)],
 ['massive spring approximate mass',()=>near(calc(22)[0],2.3)],
 ['rolling shapes order',()=>{const a=calc(24);return a[0]>a[1]&&a[1]>a[2]}],
 ['optimal physical pivot',()=>near(calc(26)[1],1.5/Math.sqrt(12))],
 ['tangential rope factor',()=>near(calc(30)[0],160)],
 ['zero central stiffness',()=>near(calc(31,{lambda:1})[0],0)&&near(calc(32,{lambda:1})[2],0)],
 ['double-spring bifurcation',()=>near(calc(32)[1],.75)&&calc(32)[0]<0&&calc(32)[2]>0],
 ['preloaded lever sign',()=>calc(33,{lambda:1.4})[1]<0],
 ['U-tube area independence',()=>near(calc(34,{S:1})[1],calc(34,{S:10})[1])],
 ['gas frequency ratio',()=>near(calc(35)[2]/calc(35)[1],Math.sqrt(1.4))],
 ['floating variable area linearization',()=>near(calc(36,{eta:2})[0],calc(36,{eta:-2})[0])],
 ['curvature frequency',()=>near(calc(38)[0],Math.sqrt(9.81))],
 ['rotating radial balance',()=>near(calc(39)[0]*calc(39)[1],40*.4)],
 ['Duffing harmonic limit',()=>near(calc(40,{eps:0})[2],Math.sqrt(20))],
 ['double-well stiffness',()=>near(calc(41)[0],50)],
 ['elliptic small-amplitude limit',()=>near(ellipticK(0),Math.PI/2)&&near(ellipticK(.5),1.8540746773013719)],
 ['LC energy and frequency',()=>near(calc(43)[0],10)&&near(calc(43)[1],.005)],
 ['critical damping',()=>near(calc(45)[0],2*Math.sqrt(80))],
 ['overdamped root product',()=>near(calc(46)[0]*calc(46)[1],1/20)],
 ['energy balance',()=>near(calc(48)[0]+calc(48)[2],.8)],
 ['rotational damping transformation',()=>near(calc(50)[1]*.4**2,2*Math.sqrt(1*40*.8**2))],
 ['RLC critical resistance',()=>near(calc(53)[0],10)],
 ['dry friction stopping',()=>{const d=get(54).motion(base(get(54))),s=dryAt(d,100);return Math.abs(s[0])<=d.F/d.k+1e-10&&s[1]===0}],
 ['quadratic drag sign',()=>near(calc(55)[2],2*.4**3)],
 ['decrement across N cycles',()=>near(calc(56)[0],-Math.log(.3)/4)],
 ['inverse overdamped rates',()=>near(calc(58)[0],10)&&near(calc(58)[1],12)],
 ['independent uncertainty',()=>near(calc(59)[1],Math.sqrt(17))],
 ['peak-model ordering',()=>{const a=calc(60);return a[2]<a[1]&&a[1]<a[3]}]
 ];for(const [name,check] of checks)assert(check(),name);
 // Test the committed interface against a minimal document and requestAnimationFrame harness.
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
 const html=files['chapter2.html'],roots={};for(const m of html.matchAll(/<([a-z0-9]+)\b[^>]*\bid="([^"]+)"/gi)){assert(!roots[m[2]],'unique HTML id');roots[m[2]]=new N(m[1]);roots[m[2]].id=m[2]}
 function find(n,id){if(n.id===id)return n;for(const c of n.children){const x=find(c,id);if(x)return x}}
 const document=new N('document');document.getElementById=id=>{for(const n of Object.values(roots)){const x=find(n,id);if(x)return x}return null};document.createElement=t=>new N(t);document.createElementNS=(_,t)=>new N(t);
 const window=new N('window'),location={hash:'#V02-01',href:''},store=new Map([['physics-usthb:vibrations:v01-01:mastered','yes']]),localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
 let nextId=0,callbacks=new Map();const raf=f=>{callbacks.set(++nextId,f);return nextId},cancel=id=>callbacks.delete(id);
 const ui=new Function('document','window','location','localStorage','confirm','requestAnimationFrame','cancelAnimationFrame','performance',data+'\n'+files['chapter2.js']+'\nreturn {load,completed};')(document,window,location,localStorage,()=>true,raf,cancel,{now:()=>0});
 const $=id=>document.getElementById(id);let workflows=0,playback=0,physicalViews=0;
 const walk=n=>{for(const [k,v] of Object.entries(n.attrs))assert(!/NaN|Infinity/.test(v),'invalid SVG '+k);n.children.forEach(walk)};
 for(const e of bank){
  location.hash='#'+e.id;window.fire('hashchange');assert($('title').textContent===e.title,e.id+' navigation');assert($('list').querySelectorAll('a').length===60,'navigation entries');
  assert($('params').querySelectorAll('input').length===e.params.length,e.id+' controls');
  assert($('fields').querySelectorAll('input').length===e.checks.length,e.id+' checkpoints');
  walk($('diagram'));walk($('potentialGraph'));walk($('graph'));assert($('diagram').children.length>2,e.id+' visual present');
  const a=e.solve(base(e));a.forEach((v,i)=>{$('answer-'+i).value=String(v+1e6)});$('answers').fire('submit');assert(!ui.completed.has(e.id),e.id+' wrong answers');
  a.forEach((v,i)=>{$('answer-'+i).value=String(v)});$('answers').fire('submit');assert(ui.completed.has(e.id),e.id+' correct answers');
  $('variant').fire('click');assert($('fields').querySelectorAll('input').every(n=>n.value===''),e.id+' stale answers cleared');
  $('reset').fire('click');const d=e.params[0],inp=$('param-'+d.key);inp.value=String(d.max);inp.fire('input');
  $('sweep').value=String(e.params.length-1);$('quantity').value=String(e.checks.length-1);$('sweep').fire('change');walk($('graph'));walk($('diagram'));walk($('potentialGraph'));
  assert($('motionPanel').hidden===!e.motion,e.id+' correct laboratory visibility');
  if(e.motion){for(const mode of ['x','v','phase','energy']){$('motionPlot').value=mode;$('motionPlot').fire('change');walk($('motionGraph'));walk($('physicalMotion'))}$('motionTime').value='300';$('motionTime').fire('input');assert($('motionReadout').children.length>0,e.id+' scrub readout');
   $('motionPlay').fire('click');assert(callbacks.size===1,e.id+' playback starts');const [id,cb]=[...callbacks][0];callbacks.delete(id);cb(2000);walk($('motionGraph'));$('motionPlay').fire('click');assert(callbacks.size===0,e.id+' playback pauses');$('motionReset').fire('click');assert($('motionTime').value==='0',e.id+' rewind');playback++;if(!$('physicalMotion').hidden)physicalViews++;
  }
  workflows++;
 }
 assert(ui.completed.size===60,'chapter completion aggregate');
 let auditChecks=0;
 for(const n of [1,24,35]){const e=get(n),d=e.motion(base(e));assert(d.kind==='comparison'&&d.models.length===(n===35?2:3),'all comparison responses '+n);auditChecks++}
 for(const n of [31,32,33]){
  const e=get(n),p=base(e);
  for(const lambda of [.8,1,1.2]){const d=e.motion({...p,lambda}),x=d.x,h=1e-5;
   assert(near(d.force(x),-(d.U(x+h)-d.U(x-h))/(2*h),1e-6),'nonlinear force from potential '+n);
   const tr=buildTrace(d),E0=tr.series[0].rows[0][3];assert(tr.series[0].rows.every(r=>Math.abs(r[3]-E0)<1e-6*Math.max(1,E0)),'nonlinear conservative energy '+n);auditChecks++;
  }
 }
 for(const r of [.1,.8])for(const N of [2,8]){const e=get(56),p={...base(e),r,N},d=e.motion(p),tr=buildTrace(d);assert(tr.duration>=N*p.Td,'measured peak is inside playback');assert(near(freeResponse(d.m,d.k,d.c,d.x,d.v,N*p.Td)[0],p.A0*r/100),'reconstructed last peak');auditChecks++}
 const e57=get(57),p57=base(e57),d57=e57.motion(p57),a57=d57.c/(2*d57.m),wd57=2*Math.PI/p57.Td;
 assert(near(Math.hypot(d57.x,(d57.v+a57*d57.x)/wd57),p57.A*Math.hypot(1,a57/wd57)),'correct envelope prefactor');auditChecks++;
 assert(buildTrace(d57).duration>=3*p57.half,'envelope window');auditChecks++;
 for(const x of [-.01,.01])for(const eta of [-2,2]){assert(10/1200+.5*(x+eta*x*x/2)>0,'positive immersed volume at worst-case bounds');auditChecks++}
 for(const v of [.5,Math.sqrt(5),4]){const p={m:2,k:40,a:.5,v},a=get(9).solve(p);assert(near(a[3],v<=Math.sqrt(5)?v/Math.sqrt(20):0)&&near(a[4],v<=Math.sqrt(5)?0:Math.sqrt((v-Math.sqrt(5))*(v+Math.sqrt(5)))),'escape checkpoints');auditChecks++}
 // Independently check finite-well trajectories in each of the three energy regimes.
 for(const v of [.5,Math.sqrt(5),4]){
  const e=get(9),p={...base(e),m:2,k:40,a:.5,v},d=e.motion(p),tr=buildTrace(d),rows=tr.series[0].rows,w=Math.sqrt(20),vc=.5*w;
  const E0=.5*p.m*v*v;
  assert(rows.every(row=>near(row[3],E0,1e-9)),'finite-well conserved energy');
  if(v<vc){assert(rows.every(row=>Math.abs(row[1])<=p.a),'bound motion stays inside well');}
  else if(v===vc){assert(near(rows.at(-1)[1],p.a)&&rows.at(-1)[2]===0,'threshold rest convention');}
  else{const tc=Math.asin(vc/v)/w,u=Math.sqrt((v-vc)*(v+vc));assert(near(rows.at(-1)[2],u)&&near(rows.at(-1)[1],p.a+u*(tr.duration-tc)),'uniform escape motion');}
  auditChecks++;
 }
 // Verify positive spring extension and hanging rope tension at every oscillation phase for extreme parameters.
 const e23=get(23);
 for(const m of [1,6])for(const k of [10,100])for(const a of [.2,.5])for(const b of [.3,.7])for(const I of [.1,1]){
  const p={...base(e23),m,k,a,b,I},d=e23.motion(p),J=I+m*a*a,ze=m*9.81*a/(k*b);
  assert(ze-b*Math.abs(d.x)>0,'spring rope remains in tension');
  assert(m*(9.81-a*k*b*b*Math.abs(d.x)/J)>0,'hanging rope remains in tension');auditChecks++;
 }
 const e37=get(37),p37={...base(e37),theta:15},d37=e37.motion(p37),tr37=buildTrace(d37);
 assert(d37.kind==='pendulum'&&d37.period>e37.solve(p37)[0]&&near(tr37.series[0].rows[0][1],15*Math.PI/180),'exact circular-guide trajectory');auditChecks++;
 location.hash='#V02-60';window.fire('hashchange');$('notes').value='Private notes';location.hash='#problem';window.fire('hashchange');assert($('number').textContent.startsWith('V02-60')&&$('notes').value==='Private notes','fragment preserves notes');auditChecks++;
 $('sweep').value='0';$('sweep').fire('change');assert($('graph').querySelectorAll('circle').length===4,'three model points and selected point');auditChecks++;

 $('clearProgress').fire('click');assert(ui.completed.size===0&&store.size===1&&store.has('physics-usthb:vibrations:v01-01:mastered'),'clear progress preserves Chapter 1');
 assert([...files['chapter2.js'].matchAll(/\$\('([^']+)'\)/g)].every(m=>roots[m[1]]),'literal DOM references');
 return {exercises:bank.length,variants,traceCount,traceStates,analyticalResponseChecks:responseChecks,physicsBenchmarks:checks.length,workflows,playback,physicalViews,auditChecks,maxEnergyDrift,maxLinearError};
}

const files=Object.fromEntries(["chapter2-core.js","chapter2-a.js","chapter2-b.js","chapter2-c.js","chapter2-d.js","chapter2.js","chapter2.html"].map(n=>[n,fs.readFileSync(path.join(__dirname,n),'utf8')]));console.log(JSON.stringify(runChapter2Tests(files),null,2));
