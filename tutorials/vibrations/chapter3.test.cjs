'use strict';
// Run: node tutorials/vibrations/chapter3.test.cjs
const fs=require('node:fs'),path=require('node:path');

function runChapter3Tests(files){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)},near=(a,b,t=1e-8)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
 const data=['chapter2-core.js','chapter3-core.js','chapter3-a.js','chapter3-b.js','chapter3-c.js'].map(k=>files[k]).join('\n');
 const lib=new Function(data+'\nreturn {bank:[...chapter3A,...chapter3B,...chapter3C],forcedAt,forcedTrace,harmonic,harmonicAt,modelFor3,frequencyFor3,rk4,baseResponse,H};')();
 const {bank,forcedAt,forcedTrace,harmonic,harmonicAt,modelFor3,frequencyFor3,rk4,baseResponse,H}=lib;
 const base=e=>Object.fromEntries(e.params.map(d=>[d.key,d.value])),get=n=>bank[n-1],calc=(n,p={})=>get(n).solve({...base(get(n)),...p});
 assert(bank.length===50,'bank length');
 let variants=0,traces=0,states=0,curves=0,seed=45;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 for(const [i,e] of bank.entries()){
  assert(e.id==='V03-'+String(i+1).padStart(2,'0'),e.id+' identity');
  assert(e.questions.length===3&&e.solution.length>=3&&e.statement.length>80,e.id+' authored content');
  assert(new Set(e.params.map(d=>d.key)).size===e.params.length,e.id+' unique keys');
  const p=base(e),cases=[p,Object.fromEntries(e.params.map(d=>[d.key,d.min])),Object.fromEntries(e.params.map(d=>[d.key,d.max]))];
  for(const d of e.params){
   assert(d.min<=d.value&&d.value<=d.max&&d.step>0,e.id+' range');
   assert(near((d.value-d.min)/d.step,Math.round((d.value-d.min)/d.step)),e.id+' default grid');
   assert(near((d.max-d.min)/d.step,Math.round((d.max-d.min)/d.step)),e.id+' bounds grid');
   cases.push({...p,[d.key]:d.min},{...p,[d.key]:d.max});
  }
  for(let j=0;j<100;j++)cases.push(Object.fromEntries(e.params.map(d=>[d.key,Number((d.min+Math.floor(rand()*(Math.round((d.max-d.min)/d.step)+1))*d.step).toFixed(12))])));
  for(const q of cases){const a=e.solve(q);assert(a.length===e.checks.length&&a.every(Number.isFinite),e.id+' finite checkpoints');variants++}
  for(const q of cases.slice(0,3)){
   const d=modelFor3(e,q);
   if(d){const tr=forcedTrace(d);assert(tr.duration>0&&Number.isFinite(tr.duration),e.id+' duration');const rows=tr.series[0].rows;
    assert(near(rows[0][1],d.x)&&near(rows[0][2],d.v),e.id+' initial state');assert(rows.length>=601,e.id+' samples');
    for(const row of rows){assert(row.every(Number.isFinite)&&row[3]>=0,e.id+' finite trace');states++}traces++;
   }
   const g=frequencyFor3(e,q);if(g){assert(g.max>g.min,e.id+' frequency range');for(let j=0;j<=360;j++)assert(Number.isFinite(g.at(g.min+(g.max-g.min)*j/360)),e.id+' curve finite');curves++}
  }
 }
 let comparisons=0,maxError=0;
 // Independent integration of the forced differential equation, including exact resonance and phase-shifted forcing.
 for(const z of [0,.00001,.05,.2,.99999,1,1.00001,2])for(const r of [0,.5,.9999,1,1.0001,2])for(const t of [.2,1,3]){
  const m=2,k=40,c=2*z*Math.sqrt(m*k),Om=r*Math.sqrt(k/m),d={m,k,c,F:7,Om,x:.13,v:-.31,phase:.37};
  let state=[d.x,d.v],N=Math.ceil(t/.0005),h=t/N;
  for(let j=0;j<N;j++)state=rk4((t,s)=>[s[1],(d.F*Math.cos(Om*t+d.phase)-c*s[1]-k*s[0])/m],state,j*h,h);
  const a=forcedAt(d,t);for(let j=0;j<2;j++)maxError=Math.max(maxError,Math.abs(state[j]-a[j]));
  assert(a.every((v,j)=>near(v,state[j],2e-7)),'forced ODE comparison '+z+' '+r+' '+t);comparisons++;
 }
 const checks=[
 ['resonant growth coefficient',()=>near(calc(7)[2],10/(2*Math.sqrt(80)))],
 ['near resonance beats',()=>near(calc(8)[1],2*Math.PI/(.06*Math.sqrt(20)))],
 ['resonance phase',()=>near(calc(9,{r:1})[1],90)],
 ['arbitrary initial conditions',()=>near(calc(10,{t:0})[1],.2)&&near(calc(10,{t:0})[2],.4)],
 ['peak ordering',()=>calc(11)[0]<Math.sqrt(20)&&calc(12)[1]>Math.sqrt(20)],
 ['velocity/power resonance',()=>near(calc(13,{r:1})[2],1)],
 ['half-power product and width',()=>{const [a,b,Q]=calc(14);return near(a*b,20)&&near(b-a,.4*Math.sqrt(20))&&near(Q,2.5)}],
 ['strong damping monotonic',()=>calc(15,{r:.2})[1]>calc(15,{r:2})[1]],
 ['orthogonal force projection',()=>near(calc(16,{beta:90})[1],0)],
 ['vertical equilibrium symmetry',()=>{const [a,b,c]=calc(17);return near((b+c)/2,a)}],
 ['physical pendulum inertia',()=>near(calc(20)[0],Math.sqrt(3*9.81/2))],
 ['rolling doubled force',()=>near(calc(23)[1],2*calc(22)[2])],
 ['geared amplitude ratio',()=>near(calc(25)[2]/calc(25)[1],1.5)],
 ['spring support limit',()=>near(calc(26)[1],.05*H(.8,.2))],
 ['damper phase lead',()=>calc(27)[2]<0],
 ['base force equals inertia force',()=>{const a=calc(28);return near(a[2],40*.8**2*a[0])}],
 ['support cancellation',()=>near(calc(29,{Y1:.02,Y2:.05,z:.2,r:1,psi:90})[2],0)],
 ['isolation threshold',()=>near(baseResponse(Math.SQRT2,.2),1)&&baseResponse(2,.2)<1],
 ['unbalance high-speed limit',()=>near(calc(32)[2],.5*.05/40)],
 ['accelerometer static limit',()=>near(H(0,.2),1)],
 ['impedance reactance sign',()=>calc(36)[1]<0],
 ['Maxwell branch passivity',()=>calc(37)[0]>0&&calc(37)[1]<0],
 ['impedance power',()=>near(calc(38)[2],.5*4*calc(38)[1]**2)],
 ['massless input cancellation',()=>{const p=base(get(39)),a=calc(39);return near(1/(p.k-p.m*a[0]**2)+1/p.K,0)}],
 ['cycle power balance',()=>{const p=base(get(40)),d=modelFor3(get(40),p),h=harmonic(d.m,d.k,d.c,d.F,d.Om);return near(calc(40)[2],Math.PI*d.F*h.amp*Math.sin(h.phase))}],
 ['RLC current resonance',()=>near(calc(41,{r:1})[1],6/(.4*Math.sqrt(.5/.02)))],
 ['parallel minimum input',()=>near(calc(42,{r:1})[0],.3)],
 ['step overshoot and initial displacement',()=>near(calc(44,{t:0})[2],0)&&calc(44)[1]>0],
 ['impulse jump',()=>near(calc(45,{t:0})[2],1)],
 ['square wave coefficients',()=>near(calc(46)[0],40/Math.PI)],
 ['multi-harmonic RMS',()=>{const p=base(get(47)),d=modelFor3(get(47),p);let s=0;for(let i=0;i<1000;i++)s+=d.stationary(2*Math.PI*i/(1000*d.Om))[0]**2;return near(Math.sqrt(s/1000),calc(47)[2])}],
 ['inverse bandwidth',()=>near(calc(48)[0],50)&&near(calc(48)[1],3)],
 ['complex inverse identification',()=>calc(49).every((v,i)=>near(v,[2,40,4][i]))],
 ['chirp phase and crossing',()=>near(calc(50)[1],5)&&near(calc(50)[2],10*Math.sqrt(20))]
 ];for(const [name,check] of checks)assert(check(),name);
 // Simulated document checks for every exercise, including playback and all frequency-plot modes.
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

 const html=files['chapter3.html'],roots={};for(const m of html.matchAll(/<([a-z0-9]+)\b[^>]*\bid="([^"]+)"/gi)){assert(!roots[m[2]],'unique HTML id');roots[m[2]]=new N(m[1]);roots[m[2]].id=m[2]}
 function find(n,id){if(n.id===id)return n;for(const c of n.children){const x=find(c,id);if(x)return x}}
 const document=new N('document');document.getElementById=id=>{for(const n of Object.values(roots)){const x=find(n,id);if(x)return x}return null};document.createElement=t=>new N(t);document.createElementNS=(_,t)=>new N(t);
 const window=new N('window'),location={hash:'#V03-01',href:''},store=new Map([['physics-usthb:vibrations:v01-01:mastered','yes'],['physics-usthb:vibrations:v02-01:mastered','yes']]),localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
 let nextId=0,callbacks=new Map();const raf=f=>{callbacks.set(++nextId,f);return nextId},cancel=id=>callbacks.delete(id);
 const ui=new Function('document','window','location','localStorage','confirm','requestAnimationFrame','cancelAnimationFrame','performance',data+'\n'+files['chapter3.js']+'\nreturn {load,completed};')(document,window,location,localStorage,()=>true,raf,cancel,{now:()=>0});
 const $=id=>document.getElementById(id);let workflows=0,playback=0,frequencyWorkflows=0,physicalViews=0,auditChecks=0;
 const walk=n=>{for(const [k,v] of Object.entries(n.attrs))assert(!/NaN|Infinity/.test(v),'invalid SVG '+k);n.children.forEach(walk)};
 for(const e of bank){
  location.hash='#'+e.id;window.fire('hashchange');assert($('title').textContent===e.title,e.id+' navigation');assert($('list').querySelectorAll('a').length===50,'navigation entries');
  assert($('params').querySelectorAll('input').length===e.params.length,e.id+' controls');
  assert($('fields').querySelectorAll('input').length===e.checks.length,e.id+' checkpoints');
  walk($('diagram'));walk($('graph'));assert($('diagram').children.length>2,e.id+' visual present');
  const a=e.solve(base(e));a.forEach((v,i)=>{$('answer-'+i).value=String(v+1e6)});$('answers').fire('submit');assert(!ui.completed.has(e.id),e.id+' wrong answers');
  a.forEach((v,i)=>{$('answer-'+i).value=String(v)});$('answers').fire('submit');assert(ui.completed.has(e.id),e.id+' correct answers');
  $('variant').fire('click');assert($('fields').querySelectorAll('input').every(n=>n.value===''),e.id+' stale answers cleared');
  $('reset').fire('click');const d=e.params[0],inp=$('param-'+d.key);inp.value=String(d.max);inp.fire('input');
  $('sweep').value=String(e.params.length-1);$('quantity').value=String(e.checks.length-1);$('sweep').fire('change');walk($('graph'));walk($('diagram'));
  const hasMotion=!!modelFor3(e,base(e)),hasFreq=!!frequencyFor3(e,base(e));
  assert($('motionPanel').hidden===!hasMotion,e.id+' motion visibility');assert($('frequencyPanel').hidden===!hasFreq,e.id+' frequency visibility');
  if(hasFreq){for(const mode of ['x','v','a','power','phase']){$('frequencyPlot').value=mode;$('frequencyPlot').fire('change');walk($('frequencyGraph'))}frequencyWorkflows++}
  if(hasMotion){for(const mode of ['x','v','phase','energy']){$('motionPlot').value=mode;$('motionPlot').fire('change');walk($('motionGraph'));walk($('physicalMotion'))}$('motionTime').value='300';$('motionTime').fire('input');assert($('motionReadout').children.length>0,e.id+' scrub readout');
   $('motionPlay').fire('click');assert(callbacks.size===1,e.id+' playback starts');const [id,cb]=[...callbacks][0];callbacks.delete(id);cb(2000);walk($('motionGraph'));$('motionPlay').fire('click');assert(callbacks.size===0,e.id+' playback pauses');$('motionReset').fire('click');assert($('motionTime').value==='0',e.id+' rewind');playback++;if(!$('physicalMotion').hidden)physicalViews++;
  }
  workflows++;
 }
 assert(ui.completed.size===50,'chapter completion aggregate');
 // Full beat period, including the slowest allowed oscillator and closest drive frequency.
 {const e=get(8),p={...base(e),m:6,k:10,r:.98},d=modelFor3(e,p),tr=forcedTrace(d),beat=calc(8,p)[1],rows=tr.series[0].rows;
 assert(near(tr.duration,beat)&&tr.duration>120,'complete slow beat period');
 assert(rows.length>1200&&near(rows.at(-1)[0],beat),'adequate beat samples');auditChecks+=2;}
 for(const n of [6,7,10,44,45]){const e=get(n),p={...base(e),m:1,k:100,t:5},d=modelFor3(e,p);assert(forcedTrace(d).duration>=p.t,'requested time included '+n);auditChecks++}
 {const e=get(39),p=base(e),d=modelFor3(e,p),tr=forcedTrace(d);assert(tr.series[0].rows.every(row=>near(row[1]+p.F*Math.cos(d.Om*row[0])/p.K,0)),'antiresonance input point fixed');
 const g=frequencyFor3(e,p);assert(near(g.at(g.marker),0),'marked antiresonance zero');auditChecks+=2;}
 {const e=get(34),p=base(e),g=frequencyFor3(e,p);assert(near(g.at(p.r),1+calc(34)[2]/100),'accelerometer calibration curve');auditChecks++}
 for(const n of [36,37]){const e=get(n),p=base(e),g=frequencyFor3(e,p);assert(near(g.at(g.marker),calc(n)[2]),'impedance curve agrees with checkpoint '+n);auditChecks++}
 {const e=get(45);assert(!frequencyFor3(e,base(e)),'impulse is not harmonic excitation');auditChecks++}
 {const e=get(46),d=modelFor3(e,base(e)),tr=forcedTrace(d);assert(d.harmonicOrder===3&&tr.series[0].rows.length-1>=tr.duration*3*d.Om*24/(2*Math.PI),'harmonic sampling');auditChecks++}
 location.hash='#V03-50';window.fire('hashchange');$('notes').value='Private notes';location.hash='#problem';window.fire('hashchange');assert($('number').textContent.startsWith('V03-50')&&$('notes').value==='Private notes','fragment preserves notes');auditChecks++;

 $('clearProgress').fire('click');assert(ui.completed.size===0&&store.size===2,'clear progress preserves Chapters 1–2');
 assert([...files['chapter3.js'].matchAll(/\$\('([^']+)'\)/g)].every(m=>roots[m[1]]),'literal DOM references');
 return {exercises:bank.length,variants,traces,states,curves,comparisons,physicsBenchmarks:checks.length,workflows,playback,frequencyWorkflows,physicalViews,auditChecks,maxError};
}

const files=Object.fromEntries(["chapter2-core.js","chapter3-core.js","chapter3-a.js","chapter3-b.js","chapter3-c.js","chapter3.js","chapter3.html"].map(n=>[n,fs.readFileSync(path.join(__dirname,n),'utf8')]));console.log(JSON.stringify(runChapter3Tests(files),null,2));
