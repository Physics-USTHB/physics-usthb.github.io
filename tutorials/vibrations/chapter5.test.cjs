'use strict';
// Run: node tutorials/vibrations/chapter5.test.cjs
const fs=require('node:fs'),path=require('node:path');

function runChapter5Tests(files){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)},near=(a,b,t=1e-8)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
 const data=['chapter2-core.js','chapter4-core.js','chapter5-core.js','chapter5-a.js','chapter5-b.js'].map(k=>files[k]).join('\n');
 const {bank,phasor5,trace5,sweep5,modelAt5,realAt5,rateAt5,power5,forceAt5,zn5,zm5,za5,zs5,zd5,zx5,modes2,mv2,inv2,state2,det2,rk4,freeResponse,dot2,balance5,physicalMean5}=new Function(data+'\nreturn {bank:[...chapter5A,...chapter5B],phasor5,trace5,sweep5,modelAt5,realAt5,rateAt5,power5,forceAt5,zn5,zm5,za5,zs5,zd5,zx5,modes2,mv2,inv2,state2,det2,rk4,freeResponse,dot2,balance5,physicalMean5};')();
 const base=e=>Object.fromEntries(e.params.map(d=>[d.key,d.value])),get=n=>bank[n-1],calc=(n,p={})=>get(n).solve({...base(get(n)),...p});
 assert(bank.length===40,'bank length');
 let variants=0,residuals=0,sweeps=0,sweepSamples=0,singular=0,traces=0,states=0,maxResidual=0,maxPowerError=0,maxTraceError=0,auditChecks=0,maxPhysicalBalanceError=0,seed=33;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function verifyQ(d,q,id){
  const D=d.K.map((k,i)=>[k-d.Om**2*d.M[i],d.Om*d.C[i]]);
  for(let i=0;i<2;i++){
   const a=zm5(D[2*i],q[i]),b=zm5(D[1],q[1-i]),err=zn5(zs5(za5(a,b),d.f[i]))/Math.max(1,zn5(a),zn5(b),zn5(d.f[i]));maxResidual=Math.max(maxResidual,err);assert(err<1e-8,id+' dynamic stiffness residual');residuals++;
  }
  const input=.5*d.Om*d.f.reduce((sum,f,i)=>sum+f[1]*q[i][0]-f[0]*q[i][1],0),loss=power5(d,q),err=Math.abs(input-loss)/Math.max(1,Math.abs(input),Math.abs(loss));maxPowerError=Math.max(maxPowerError,err);assert(err<1e-8,id+' equivalent energy balance');
 }
 for(const [i,e] of bank.entries()){
  assert(e.id==='V05-'+String(i+1).padStart(2,'0'),e.id+' identity');
  assert(e.questions.length===3&&e.solution.length>=4&&e.statement.length>80,e.id+' content');
  assert(new Set(e.params.map(d=>d.key)).size===e.params.length,e.id+' unique keys');
  const p=base(e),cases=[p,Object.fromEntries(e.params.map(d=>[d.key,d.min])),Object.fromEntries(e.params.map(d=>[d.key,d.max]))];
  for(const d of e.params){assert(d.min<=d.value&&d.value<=d.max&&d.step>0,e.id+' range');assert(near((d.value-d.min)/d.step,Math.round((d.value-d.min)/d.step)),e.id+' default grid');assert(near((d.max-d.min)/d.step,Math.round((d.max-d.min)/d.step)),e.id+' bounds');cases.push({...p,[d.key]:d.min},{...p,[d.key]:d.max})}
  for(let j=0;j<100;j++)cases.push(Object.fromEntries(e.params.map(d=>[d.key,Number((d.min+Math.floor(rand()*(Math.round((d.max-d.min)/d.step)+1))*d.step).toFixed(12))])));
  for(const p of cases){
   const d=e.build(p),a=e.solve(p),q=phasor5(d);variants++;
   assert(a.length===e.checks.length&&a.every(Number.isFinite),e.id+' finite checkpoint');
   assert(d.M[0]>0&&det2(d.M)>0,e.id+' positive inertia');for(const A of [d.K,d.C])assert(A[0]>=0&&A[2]>=0&&det2(A)>=-1e-8*Math.max(1,A[0]*A[2]),e.id+' passive energy form');
   if(i===5)assert(!q,'exact resonance singular');else{assert(q&&q.flat().every(Number.isFinite),e.id+' finite harmonic response');verifyQ(d,q,e.id)}
  }
  for(const p of cases.slice(0,3)){
   const d=e.build(p),q=phasor5(d);
   const sw=sweep5(e,p);assert(sw.length>=321,e.id+' frequency samples');
   for(const s of sw){if(!s.q){singular++;continue}assert(s.q.flat().every(Number.isFinite),e.id+' finite sweep');sweepSamples++;verifyQ(modelAt5(e,p,s.w),s.q,e.id+' sweep')}
   sweeps++;
   for(const choice of q?['rest','steady']:['rest']){
    const tr=trace5(d,choice),rows=tr.rows;assert(rows.length>=601,e.id+' time samples');
    const expected=choice==='rest'?[0,0,0,0]:[...realAt5(q,d.Om,0),...rateAt5(q,d.Om,0)];assert(rows[0].slice(1,5).every((x,j)=>near(x,expected[j])),e.id+' initial state');
    for(const row of rows){assert(row.every(Number.isFinite)&&row[7]>=-1e-9,e.id+' finite trace');states++}
    // Compare numerical rest trace against an independent smaller-step integration at its final time.
    if(choice==='rest'){
     let s=[0,0,0,0],T=tr.duration,N=Math.ceil(T/.001),h=T/N;
     const rhs=(t,a)=>{const v=a.slice(2),f=forceAt5(d,t),g=mv2(d.C,v),k=mv2(d.K,a.slice(0,2));return [...v,...inv2(d.M,f.map((x,i)=>x-g[i]-k[i]))]};
     for(let j=0;j<N;j++)s=rk4(rhs,s,j*h,h);
     const b=rows.at(-1).slice(1,5);for(let j=0;j<4;j++)maxTraceError=Math.max(maxTraceError,Math.abs(s[j]-b[j])/Math.max(1,Math.abs(s[j]),Math.abs(b[j])));
     assert(b.every((x,j)=>near(x,s[j],.0001)),e.id+' independent transient comparison');
    }traces++;
   }
  }
 }
 const checks=[
 ['in-phase response',()=>{const a=calc(4);return near(a[0],a[1])&&near(a[2],0)}],
 ['opposite phase response',()=>{const a=calc(5);return near(a[0],a[1])&&near(a[2],2*a[0])}],
 ['resonant time solution',()=>{const e=get(6),p=base(e),d=e.build(p),t=trace5(d),row=t.rows.at(-1),w=d.Om;return near(row[1],p.F*row[0]*Math.sin(w*row[0])/(2*p.m*w),1e-5)}],
 ['cross reciprocity',()=>{const e=get(8),d=e.build(base(e)),a=phasor5(d),b=phasor5(d,d.Om,[[0,0],[1,0]]);return a[1].every((x,j)=>near(x,b[0][j]))}],
 ['common base static response',()=>{const e=get(10),p=base(e),q=phasor5(modelAt5(e,p,0));return q.slice(0,2).every(x=>near(x[0],p.Y)&&near(x[1],0))}],
 ['relative and absolute base equivalence',()=>{const e=get(10),p=base(e),a=phasor5(e.build(p)),b=phasor5(get(35).build(p));return a.slice(0,2).every((q,i)=>near(q[0],b[i][0]+p.Y)&&near(q[1],b[i][1]))}],
 ['symmetric heave and pitch',()=>near(calc(18,{e:0})[1],0)],
 ['unbalance quadruples',()=>{const e=get(20),p=base(e);return near(modelAt5(e,p,4).f[0][0],4*modelAt5(e,p,2).f[0][0])}],
 ['exact tuned absorber',()=>near(calc(21)[0],0)&&near(calc(21)[1],.4)],
 ['primary damping preserves notch',()=>near(calc(22)[0],0)&&near(calc(22)[2],0)],
 ['absorber damping fills notch',()=>calc(23)[0]>0],
 ['mistuned exact ratio',()=>near(calc(24,{r:1})[2],0)],
 ['grounded secondary antiresonance',()=>near(calc(25)[0],0)&&near(calc(25)[1],5/15)],
 ['absorber stroke limit',()=>near(calc(26)[1],.15)],
 ['split frequencies bracket tuning',()=>{const a=calc(27);return a[0]<Math.sqrt(20)&&a[1]>Math.sqrt(20)}],
 ['damping modal cross vanishes for C=bM',()=>near(calc(29,{c1:2,c2:3})[2],0)],
 ['Rayleigh modal reconstruction',()=>{const e=get(30),p=base(e),d=e.build(p),m=modes2(d),Q=phasor5(d),sum=[[0,0],[0,0]];for(let j=0;j<2;j++){const u=m.vectors[j],w=m.w[j],f=p.F*u[0],eta=zd5([f,0],[w*w-d.Om*d.Om,d.Om*(p.alpha+p.beta*w*w)]);for(let i=0;i<2;i++)sum[i]=za5(sum[i],zx5(eta,u[i]))}return sum.every((q,i)=>q.every((x,j)=>near(x,Q[i][j])))}],
 ['loss fraction bounded',()=>calc(31)[2]>0&&calc(31)[2]<1],
 ['inductive uncoupling',()=>near(calc(33,{f:0})[1],0)],
 ['inverse receptance',()=>near(calc(36)[2],15)],
 ['inverse antiresonance',()=>near(calc(37)[2],40*(1.4**2-1))&&near(calc(37)[0],0)],
 ['active cancellation',()=>near(calc(38)[2],0)],
 ['relative absorber stroke',()=>calc(39)[2]>0]
 ];for(const [name,check] of checks)assert(check(),name);
 // At the higher pole of the equal-force lossless chain, only the lower mode is driven.
 {const e=get(6),p=base(e),d=e.build(p),w=modes2(d).w[1],q=phasor5(d,w);
 assert(q&&near(q[0][0],q[1][0]),'compatible singular mode');
 verifyQ({...d,Om:w},q,'compatible pole');
 assert(near(q[0][0],-p.F/(2*p.kc)),'compatible particular solution');
 assert(!phasor5(d),'driven singular mode remains undefined');auditChecks+=3;}
 // Differentiate the actual energy along the ODE and verify input minus physical loss.
 for(const e of bank){
  const d=e.build(base(e)),tr=trace5(d),rhs=(t,a)=>{const v=a.slice(2),g=mv2(d.C,v),k=mv2(d.K,a.slice(0,2)),f=forceAt5(d,t);return [...v,...inv2(d.M,f.map((x,i)=>x-g[i]-k[i]))]};
  for(const i of [0,Math.floor(tr.rows.length/3),Math.floor(tr.rows.length*2/3)]){
   const row=tr.rows[i],t=row[0],s=row.slice(1,5),h=1e-6,a=rk4(rhs,s,t,-h),b=rk4(rhs,s,t,h);
   const B=balance5(d,t,s.slice(0,2),s.slice(2)),diff=(balance5(d,t+h,b.slice(0,2),b.slice(2)).energy-balance5(d,t-h,a.slice(0,2),a.slice(2)).energy)/(2*h);
   const err=Math.abs(diff-B.input+B.loss)/Math.max(1,Math.abs(diff),Math.abs(B.input),B.loss);
   maxPhysicalBalanceError=Math.max(maxPhysicalBalanceError,err);assert(err<1e-5,e.id+' physical instantaneous energy balance');auditChecks++;
  }
  const Q=phasor5(d);
  if(Q){let pin=0,loss=0;for(let j=0;j<128;j++){const t=2*Math.PI*j/(128*d.Om),B=balance5(d,t,realAt5(Q,d.Om,t),rateAt5(Q,d.Om,t));pin+=B.input/128;loss+=B.loss/128;}
   assert(near(pin,loss,1e-8)&&near(loss,physicalMean5(d,Q),1e-8),e.id+' physical cycle mean');auditChecks++;}
 }
 // Absolute/relative common-base energy and physical power agree at the same state.
 {const p=base(get(10)),a=get(10).build(p),b=get(35).build(p),Qa=phasor5(a),Qb=phasor5(b);
 for(const t of [0,.2,.7,1.5]){const A=balance5(a,t,realAt5(Qa,a.Om,t),rateAt5(Qa,a.Om,t)),B=balance5(b,t,realAt5(Qb,b.Om,t),rateAt5(Qb,b.Om,t));for(const k of ['energy','input','loss'])assert(near(A[k],B[k]),'physical coordinate equivalence '+k);auditChecks++;}
 }
 for(const n of [21,22,24,26,27,39]){const e=get(n),p=base(e),d=e.build(p),w=Math.sqrt(d.K[2]/d.M[2]);assert(sweep5(e,p).some(s=>near(s.w,w,1e-12)),'tuning explicitly sampled');auditChecks++;}
 {const e=get(6),p=base(e);p.t=15;assert(trace5(e.build(p)).duration>=p.t,'requested resonance time covered');auditChecks++;}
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



 const html=files['chapter5.html'],roots={};for(const m of html.matchAll(/<([a-z0-9]+)\b[^>]*\bid="([^"]+)"/gi)){assert(!roots[m[2]],'unique HTML id');roots[m[2]]=new N(m[1]);roots[m[2]].id=m[2]}
 function find(n,id){if(n.id===id)return n;for(const c of n.children){const x=find(c,id);if(x)return x}}
 const document=new N('document');document.getElementById=id=>{for(const n of Object.values(roots)){const x=find(n,id);if(x)return x}return null};document.createElement=t=>new N(t);document.createElementNS=(_,t)=>new N(t);
 const window=new N('window'),location={hash:'#V05-01',href:''},store=new Map([1,2,3,4].map(i=>['physics-usthb:vibrations:v0'+i+'-01:mastered','yes'])),localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
 let nextId=0,callbacks=new Map();const raf=f=>{callbacks.set(++nextId,f);return nextId},cancel=id=>callbacks.delete(id);
 const ui=new Function('document','window','location','localStorage','confirm','requestAnimationFrame','cancelAnimationFrame','performance',data+'\n'+files['chapter5.js']+'\nreturn {load,completed};')(document,window,location,localStorage,()=>true,raf,cancel,{now:()=>0});
 const $=id=>document.getElementById(id);let workflows=0,playback=0,animated=0,frequencyWorkflows=0;
 const walk=n=>{for(const [k,v] of Object.entries(n.attrs))assert(!/NaN|Infinity/.test(v),'invalid SVG '+k);n.children.forEach(walk)};
 for(const e of bank){
  location.hash='#'+e.id;window.fire('hashchange');assert($('title').textContent===e.title,e.id+' navigation');assert($('list').querySelectorAll('a').length===40,'navigation entries');
  assert($('params').querySelectorAll('input').length===e.params.length,e.id+' controls');assert($('fields').querySelectorAll('input').length===e.checks.length,e.id+' checkpoints');
  for(const id of ['diagram','graph','modeGraph','frequencyGraph'])walk($(id));
  const a=e.solve(base(e));a.forEach((v,i)=>{$('answer-'+i).value=String(v+1e6)});$('answers').fire('submit');assert(!ui.completed.has(e.id),e.id+' wrong answers');
  a.forEach((v,i)=>{$('answer-'+i).value=String(v)});$('answers').fire('submit');assert(ui.completed.has(e.id),e.id+' correct answers');
  $('variant').fire('click');assert($('fields').querySelectorAll('input').every(n=>n.value===''),e.id+' stale answers cleared');
  $('reset').fire('click');const d=e.params[0],inp=$('param-'+d.key);inp.value=String(d.max);inp.fire('input');
  $('sweep').value=String(e.params.length-1);$('quantity').value=String(e.checks.length-1);$('sweep').fire('change');walk($('graph'));
  for(const mode of ['amp1','amp2','phase1','phase2','power','physical',...([21,22,23,24,26,27,39].includes(Number(e.id.slice(-2)))?['ratio']:[])]){$('frequencyPlot').value=mode;$('frequencyPlot').fire('change');walk($('frequencyGraph'))}frequencyWorkflows++;
  for(const choice of ['steady','rest']){$('initialMode').value=choice;$('initialMode').fire('change');walk($('motionGraph'));walk($('stateGraph'));walk($('physicalMotion'));if(e.id==='V05-06')assert($('initialMode').value==='rest','singular harmonic start rejected')}
  for(const mode of ['q1','q2','v1','v2','phase1','phase2','energy','physicalEnergy','balance','compare']){$('motionPlot').value=mode;$('motionPlot').fire('change');walk($('motionGraph'))}
  $('motionTime').value='300';$('motionTime').fire('input');assert($('motionReadout').children.length===3,e.id+' scrub readout');
  $('motionPlay').fire('click');assert(callbacks.size===1,e.id+' playback starts');const [id,cb]=[...callbacks][0];callbacks.delete(id);cb(2000);walk($('motionGraph'));walk($('stateGraph'));walk($('physicalMotion'));$('motionPlay').fire('click');assert(callbacks.size===0,e.id+' playback pauses');$('motionReset').fire('click');assert($('motionTime').value==='0',e.id+' rewind');playback++;
  if(!$('physicalMotion').hidden)animated++;workflows++;
 }
 assert(ui.completed.size===40,'chapter completion aggregate');$('clearProgress').fire('click');assert(ui.completed.size===0&&store.size===4,'clear progress preserves Chapters 1–4');
 assert([...files['chapter5.js'].matchAll(/\$\('([^']+)'\)/g)].every(m=>roots[m[1]]),'literal DOM references');
 return {exercises:bank.length,variants,residuals,sweeps,sweepSamples,singular,traces,states,transientComparisons:120,physicsBenchmarks:checks.length,workflows,playback,animated,frequencyWorkflows,auditChecks,maxPhysicalBalanceError,maxResidual,maxPowerError,maxTraceError};
}

const files=Object.fromEntries(["chapter2-core.js","chapter4-core.js","chapter5-core.js","chapter5-a.js","chapter5-b.js","chapter5.js","chapter5.html"].map(n=>[n,fs.readFileSync(path.join(__dirname,n),'utf8')]));console.log(JSON.stringify(runChapter5Tests(files),null,2));
