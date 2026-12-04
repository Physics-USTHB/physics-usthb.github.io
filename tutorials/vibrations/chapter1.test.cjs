'use strict';
// Run: node tutorials/vibrations/chapter1.test.cjs
const fs=require('node:fs');const path=require('node:path');

function runChapterTests(files){
 const assert=(ok,msg)=>{if(!ok)throw new Error(msg)};
 const near=(a,b,t=1e-8)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));
 const data=files['chapter1-a.js']+files['chapter1-b.js']+files['chapter1-c.js'];
 const bank=new Function(data+'\nreturn [...chapter1A,...chapter1B,...chapter1C]')();
 const base=e=>Object.fromEntries(e.params.map(d=>[d.key,d.value]));
 const ids=bank.map(e=>e.id);
 assert(ids.length===29&&new Set(ids).size===29,'unique exercises');
 let seed=7,variants=0,benchmarks=0;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 // Default results from independently reduced equations and hand-calculated benchmark cases.
 const known={
 'V01-02':[2,4,3], 'V01-03':[6,3,1,1.6], 'V01-04':[5,6/5,12.1],
 'V01-05':[-2,4.4,Math.sqrt(10)], 'V01-06':[-9.81/4,2*(2+9.81*Math.sqrt(3)/2)],
 'V01-07':[9.81/3,9.81/3,1/(3*Math.sqrt(3))],
 'V01-09':[6,13,14], 'V01-11':[-.9525,12], 'V01-13':[.981,5.81,4.37561],
 'V01-14':[.4905,1.905,Math.sqrt(10)], 'V01-16':[3.6*Math.sqrt(3),4.5*Math.sqrt(3)],
 'V01-17':[8/3,-3.67875,2*Math.PI*Math.sqrt(4/29.43)],
 'V01-18':[2.5,-(5*Math.PI/3+1)/2.5,1], 'V01-19':[3,-4/3,1.9],
 'V01-20':[19.62/7,4*(9.81-19.62/7),2*(9.81+19.62/7)],
 'V01-21':[1.43,10.791/1.43,5.3955/1.43], 'V01-22':[24,8,4],
 'V01-23':[6.54,-6.54*Math.sqrt(3)/6],
 'V01-26':[5+2*Math.sqrt(3),-(4.905+Math.sqrt(3))/2],
 'V01-27':[20,-(Math.PI/1.8+.75),2*Math.sqrt(20)/.25],
 'V01-28':[-4.25,2.5,6.75], 'V01-29':[.2,12,Math.sqrt(10)], 'V01-30':[0,.45,4]};
 for(const e of bank){
  const p=base(e);
  assert(e.questions.length>=3&&e.solution.length>=3,e.id+' complete learning content');
  for(const d of e.params){assert(d.min<=d.value&&d.value<=d.max&&d.step>0,e.id+' parameter range');assert(near((d.value-d.min)/d.step,Math.round((d.value-d.min)/d.step)),e.id+' default grid');assert(near((d.max-d.min)/d.step,Math.round((d.max-d.min)/d.step)),e.id+' bounds grid')}
  if(known[e.id]){const a=e.solve(p);assert(known[e.id].every((v,i)=>near(v,a[i])),e.id+' default benchmark');benchmarks++}
  const v=[p,Object.fromEntries(e.params.map(d=>[d.key,d.min])),Object.fromEntries(e.params.map(d=>[d.key,d.max]))];
  for(const d of e.params)v.push({...p,[d.key]:d.min},{...p,[d.key]:d.max});
  for(let i=0;i<100;i++)v.push(Object.fromEntries(e.params.map(d=>[d.key,d.min+(d.max-d.min)*rand()])));
  for(const x of v){const y=e.solve(x);assert(y.length===e.checks.length&&y.every(Number.isFinite),e.id+' finite results');variants++}
 }
 // Independent Newtonian, force/power and coupled-equation residuals, not comparisons to the same answer formula.
 for(const e of bank){const p=base(e),a=e.solve(p),g=9.81,t=(p.deg||0)*Math.PI/180;
  if(e.id==='V01-08'){assert(near(p.m*a[1],p.F+p.m*g*Math.sin(t)-a[0]),'dry friction residual');assert(near(a[0],p.mu*p.m*g*Math.cos(t)),'normal force');benchmarks++}
  if(e.id==='V01-10'){assert(near(a[1],g*p.m/p.c*(1-Math.exp(-p.c*p.t/p.m))),'terminal response');assert(near(p.c*a[2]+p.m*a[1],p.m*g*p.t),'integrated momentum');benchmarks++}
  if(e.id==='V01-12'){const h=1e-5,A=q=>p.a**2*Math.sin(q)**2+p.b**2*Math.cos(q)**2,U=q=>p.m*g*p.b*Math.sin(q),dA=(A(t+h)-A(t-h))/(2*h),dU=(U(t+h)-U(t-h))/(2*h);assert(near(p.m*A(t)*a[1]+.5*p.m*dA*p.w**2+dU,0,1e-6),'ellipse EL residual');benchmarks++}
  if(e.id==='V01-15'){const h=1e-5,U=x=>.5*p.k*(Math.hypot(x,p.h)-p.l0)**2;assert(near(p.m*a[1]+(U(p.x+h)-U(p.x-h))/(2*h),0,1e-6),'oblique spring residual');benchmarks++}
  if(e.id==='V01-24'){assert(near(p.m*a[1]-p.m*p.r*p.w**2+p.k*(p.r-p.l0)-p.m*g*Math.cos(t),0),'elastic radial residual');assert(near(p.r*a[2]+2*p.u*p.w+g*Math.sin(t),0),'elastic angular residual');benchmarks++}
  if(e.id==='V01-25'){const t1=p.d1*Math.PI/180,t2=p.d2*Math.PI/180,C=p.m2*p.l1*p.l2,H=C*Math.cos(t1-t2);assert(near((p.m1+p.m2)*p.l1**2*a[0]+H*a[1]+C*Math.sin(t1-t2)*p.w2**2+(p.m1+p.m2)*g*p.l1*Math.sin(t1),0),'double pendulum first residual');assert(near(H*a[0]+p.m2*p.l2**2*a[1]-C*Math.sin(t1-t2)*p.w1**2+p.m2*g*p.l2*Math.sin(t2),0),'double pendulum second residual');benchmarks++}
 }
 // Lightweight document harness; exercises the committed UI logic without a browser layout engine.
 class N{
  constructor(tag='div'){this.tagName=tag;this.children=[];this.attrs={};this.dataset={};this.events={};this.value='';this._text='';this.className='';this.classList={toggle:(name,on)=>{const classes=new Set(this.className.split(/\s+/).filter(Boolean));if(on)classes.add(name);else classes.delete(name);this.className=[...classes].join(' ')}}}
  set textContent(v){this._text=String(v);this.children=[]}get textContent(){return this._text+this.children.map(n=>n.textContent).join('')}
  append(...nodes){this.children.push(...nodes)}
  replaceChildren(...nodes){this._text='';this.children=nodes;if(this.tagName==='select')this.value=nodes[0]?.value||''}
  setAttribute(k,v){this.attrs[k]=String(v);if(k==='id')this.id=String(v)}
  addEventListener(k,f){(this.events[k]??=[]).push(f)}
  fire(k,extra={}){for(const f of this.events[k]||[])f({preventDefault(){},currentTarget:this,target:this,...extra})}
  querySelectorAll(tag){return this.children.flatMap(n=>[...(n.tagName===tag?[n]:[]),...n.querySelectorAll(tag)])}
  focus(){this.focused=true}
 }
 const roots={};for(const m of files['chapter1.html'].matchAll(/<([a-z0-9]+)\b[^>]*\bid="([^"]+)"/gi)){roots[m[2]]=new N(m[1]);roots[m[2]].id=m[2]}
 function find(n,id){if(n.id===id)return n;for(const c of n.children){const x=find(c,id);if(x)return x}}
 const document={getElementById(id){for(const n of Object.values(roots)){const x=find(n,id);if(x)return x}return null},createElement:t=>new N(t),createElementNS:(_,t)=>new N(t)};
 const window=new N('window'),location={hash:'#V01-02',href:''},store=new Map(),localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
 const ui=new Function('document','window','location','localStorage','confirm',data+'\n'+files['chapter1.js']+'\nreturn {load,reset,drawGraph,completed,exercises};')(document,window,location,localStorage,()=>true);
 const $=id=>document.getElementById(id);let workflows=0,auditChecks=0;
 for(const e of bank){
  location.hash='#'+e.id;window.fire('hashchange');assert($('title').textContent===e.title,e.id+' navigation');assert($('list').querySelectorAll('a').length===30,'all navigation entries');
  assert($('params').querySelectorAll('input').length===e.params.length,e.id+' parameter controls');
  assert($('fields').querySelectorAll('input').length===e.checks.length,e.id+' answer controls');
  const walk=n=>{for(const [k,v] of Object.entries(n.attrs)){assert(!/NaN|Infinity/.test(v),e.id+' invalid SVG '+k)}n.children.forEach(walk)};
  walk($('diagram'));walk($('graph'));assert($('diagram').children.length>2,'schematic present');
  // Wrong and correct answer sets. Negative sentinel is deliberately outside expected tolerance.
  const correct=e.solve(base(e));
  correct.forEach((v,i)=>{$('answer-'+i).value=String(v+1000000)});$('answers').fire('submit');assert(!ui.completed.has(e.id),e.id+' reject wrong answers');
  correct.forEach((v,i)=>{$('answer-'+i).value=String(v)});$('answers').fire('submit');assert(ui.completed.has(e.id)&&store.get('physics-usthb:vibrations:'+e.id.toLowerCase()+':mastered')==='yes',e.id+' accept correct answers');
  $('variant').fire('click');assert($('fields').querySelectorAll('input').every(n=>n.value===''),e.id+' clear stale answers');walk($('diagram'));walk($('graph'));
  $('reset').fire('click');const d=e.params[0],inp=$('param-'+d.key);inp.value=String(d.max);inp.fire('input');assert($('given').textContent.includes(d.label+' = '),e.id+' update parameter');
  $('sweep').value=String(e.params.length-1);$('quantity').value=String(e.checks.length-1);$('sweep').fire('change');walk($('graph'));workflows++;
 }
 assert(ui.completed.size===29,'completion aggregation');
 // Audit regression: fragment links must not reset a selected problem or its working notes.
 location.hash='#V01-25';window.fire('hashchange');$('notes').value='Derivation in progress';
 location.hash='#problem';window.fire('hashchange');
 assert($('number').textContent.startsWith('V01-25')&&$('notes').value==='Derivation in progress','skip link preserves exercise state');auditChecks++;
 // A small but nonzero error must not be accepted as an exact zero.
 location.hash='#V01-05';window.fire('hashchange');$('param-x').value='0';$('param-x').fire('input');
 const base5=base(bank.find(e=>e.id==='V01-05'));base5.x=0;
 const expected5=bank.find(e=>e.id==='V01-05').solve(base5);expected5.forEach((v,i)=>{$('answer-'+i).value=String(i===0?.001:v)});
 $('answers').fire('submit');assert($('feedback-0').textContent!=='Correct','near-zero wrong acceleration rejected');auditChecks++;
 $('answer-0').value='0';$('answers').fire('submit');assert($('feedback-0').textContent==='Correct','correct zero accepted');auditChecks++;
 // Centre-of-mass position changes when the mass ratio changes.
 location.hash='#V01-04';window.fire('hashchange');
 const center=()=>Number($('diagram').querySelectorAll('circle').find(n=>n.attrs.fill==='#a66d23').attrs.cx);
 const before=center();$('param-m2').value='6';$('param-m2').fire('input');assert(center()>before,'centre of mass shifts toward heavier second mass');auditChecks++;
 const landing=files['index.html'];assert(landing.includes('id="variant"')&&landing.includes("window.addEventListener('storage'"),'landing has variant and progress synchronization');auditChecks++;
 assert(landing.includes("String(raw).trim()!==''")&&landing.includes("Math.max(.000001,.01*Math.abs(target))"),'landing rejects empty and inaccurate near-zero answers');auditChecks++;

 $('clearProgress').fire('click');assert(store.size===0&&ui.completed.size===0,'clear progress');
 const m={exports:{}};new Function('module',files['physics.js'])(m);const {model,step}=m.exports;const b=model(.5,1,30,0);assert(near(b.x,.5)&&near(b.y,-Math.sqrt(3)/2)&&near(b.acc,-4.905),'V01-01 analytic benchmark');
 let drift=0,trajectories=0;for(const R of [.5,1,2])for(const deg of [-150,-30,0,30,150])for(const w of [-3,0,3]){let s=[deg*Math.PI/180,w];const E=([q,v])=>.5*R*R*v*v+9.81*R*(1-Math.cos(q)),e=E(s);for(let i=0;i<2000;i++){s=step(s,.005,R);drift=Math.max(drift,Math.abs(E(s)-e))}trajectories++}
 assert(drift<1e-5,'V01-01 energy conservation');
 return {exercises:30,variants,benchmarks,workflows,trajectories,auditChecks,maxSpecificEnergyDrift:drift};
}

const files=Object.fromEntries(['chapter1-a.js','chapter1-b.js','chapter1-c.js','chapter1.js','chapter1.html','physics.js','index.html'].map(n=>[n,fs.readFileSync(path.join(__dirname,n),'utf8')]));console.log(JSON.stringify(runChapterTests(files),null,2));
