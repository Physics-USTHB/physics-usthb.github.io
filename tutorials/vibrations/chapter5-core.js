'use strict';
// Complex pairs [real, imaginary]; phasors use Re(Q exp(i Ωt)).
const z5=(r,i=0)=>[r,i], za5=(a,b)=>[a[0]+b[0],a[1]+b[1]], zs5=(a,b)=>[a[0]-b[0],a[1]-b[1]], zm5=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]], zn5=a=>Math.hypot(...a), zx5=(a,s)=>a.map(x=>x*s);
function zd5(a,b){const s=Math.max(Math.abs(b[0]),Math.abs(b[1]));if(!s)return null;const c=b[0]/s,d=b[1]/s,h=c*c+d*d;return[(a[0]/s*c+a[1]/s*d)/h,(a[1]/s*c-a[0]/s*d)/h]}
const phase5=a=>zn5(a)<1e-12?0:Math.atan2(a[1],a[0])*180/Math.PI;
const F5=P('F','Force amplitude','N',5,1,15,1), O5=P('Om','Excitation angular frequency','rad/s',4,1,15,.5), B5=P('b','Ground damping factor','s⁻¹',.6,.2,2,.2);
const r5=P('r','Frequency / lower reference frequency','',.8,.2,3,.1), torque5=P('tau','Torque amplitude','N·m',2,1,8,1);
const Y5=P('Y','Support amplitude','m',.01,.005,.03,.005);
const p5=(d,Om,f)=>({...d,Om,f});
const damp5=(d,b)=>({...d,C:add2(d.C,scale2(d.M,b))});
const chain5=(p,force=[z5(p.F),z5(0)])=>p5(damp5(model2(massDiag(p),spring2(p.k1,p.k2,p.kc)),p.b),p.Om,force);
const base5=(d,Om,Y,v)=>{const k=mv2(d.K,v),c=mv2(d.C,v);return p5(d,Om,k.map((a,i)=>[a*Y,Om*c[i]*Y]))};
function phasor5(d,w=d.Om,f=d.f){
 const D=d.K.map((x,i)=>[x-w*w*d.M[i],w*d.C[i]]);
 const det=zs5(zm5(D[0],D[2]),zm5(D[1],D[1]));
 const scale=Math.max(...D.map(zn5),1e-30);
 if(zn5(det)<=1e-13*scale*scale){
  // Singular lossless dynamic stiffness: distinguish a driven pole from an unforced mode.
  if(d.C.some(x=>x!==0))return null;
  const m=modes2(d),Q=[z5(0),z5(0)],forceScale=Math.max(1e-30,...f.map(zn5));
  for(let j=0;j<2;j++){
   const u=m.vectors[j],g=za5(zx5(f[0],u[0]),zx5(f[1],u[1])),den=m.w[j]**2-w*w;
   if(Math.abs(den)<=1e-11*Math.max(1,m.w[j]**2,w*w)){
    if(zn5(g)>1e-10*forceScale*Math.hypot(...u))return null;
   }else for(let i=0;i<2;i++)Q[i]=za5(Q[i],zx5(g,u[i]/den));
  }
  return Q; // Choose zero free amplitude in each unforced resonant mode.
 }
 return [zd5(zs5(zm5(D[2],f[0]),zm5(D[1],f[1])),det),zd5(zs5(zm5(D[0],f[1]),zm5(D[1],f[0])),det)];
}
const realAt5=(Q,w,t)=>Q.map(a=>a[0]*Math.cos(w*t)-a[1]*Math.sin(w*t));
const rateAt5=(Q,w,t)=>Q.map(a=>-w*(a[0]*Math.sin(w*t)+a[1]*Math.cos(w*t)));
const power5=(d,Q)=>.5*d.Om**2*(d.C[0]*zn5(Q[0])**2+2*d.C[1]*(Q[0][0]*Q[1][0]+Q[0][1]*Q[1][1])+d.C[2]*zn5(Q[1])**2);
const forceAt5=(d,t)=>realAt5(d.f,d.Om,t);
// Instantaneous physical energy and power, including prescribed moving supports.
function balance5(d,t,q,v){
 const [T,U]=energies2(d,q,v),f=forceAt5(d,t);
 if(!d.mounts)return {energy:T+U,input:dot2(f,v),loss:dot2(v,mv2(d.C,v))};
 let energy=T+U,input=0,loss=dot2(v,mv2(d.C,v));
 const physicalQ=d.relative?q.map((x,i)=>x+realAt5(d.base,d.Om,t)[i]):q;
 const physicalV=d.relative?v.map((x,i)=>x+rateAt5(d.base,d.Om,t)[i]):v;
 if(d.relative){energy=energies2(d,q,physicalV).reduce((a,b)=>a+b,0)}
 for(const {u,k,c,Y} of d.mounts){
  const y=realAt5([Y],d.Om,t)[0],yd=rateAt5([Y],d.Om,t)[0],x=dot2(u,physicalQ),xd=dot2(u,physicalV),delta=x-y,rate=xd-yd;
  if(!d.relative){energy+=.5*k*(delta*delta-x*x);loss+=c*(rate*rate-xd*xd)}
  input-=(k*delta+c*rate)*yd;
 }
 return {energy,input,loss:Math.max(0,loss)};
}
function physicalMean5(d,Q){
 if(!d.mounts)return power5(d,Q);
 let loss=power5(d,Q);
 if(d.relative)return loss;
 for(const {u,c,Y} of d.mounts){const x=za5(zx5(Q[0],u[0]),zx5(Q[1],u[1]));loss+=.5*d.Om**2*c*(zn5(zs5(x,Y))**2-zn5(x)**2)}
 return Math.max(0,loss);
}
function trace5(d,choice='rest'){
 const Q=phasor5(d),w=modes2(d).w[1],Om=d.Om,duration=Math.max(d.minDuration||0,Math.min(100,Math.max(6*2*Math.PI/Math.max(Om,.1),3*2*Math.PI/w)));
 const N=Math.max(600,Math.ceil(duration*Math.max(w,Om)*12/Math.PI));
 const rate=Math.max(...[inv2(d.M,[d.C[0],d.C[1]]),inv2(d.M,[d.C[1],d.C[2]])].flat().map(Math.abs))*2;
 const h=duration/N,sub=Math.max(1,Math.ceil(h*Math.max(w,Om,rate)/.035));
 let s=choice==='steady'&&Q?[...realAt5(Q,Om,0),...rateAt5(Q,Om,0)]:[0,0,0,0],rows=[];
 const rhs=(t,a)=>{const v=a.slice(2),q=a.slice(0,2),acc=state2(d,q,v),drive=inv2(d.M,forceAt5(d,t));return [...v,...acc.map((x,i)=>x+drive[i])]};
 for(let i=0;i<=N;i++){const t=i*h;
 if(choice==='steady'&&Q)s=[...realAt5(Q,Om,t),...rateAt5(Q,Om,t)];
 else if(i)for(let j=0;j<sub;j++)s=rk4(rhs,s,(i-1)*h+j*h/sub,h/sub);
 const [T,U]=energies2(d,s.slice(0,2),s.slice(2));rows.push([t,...s,T,U,T+U]);}
 return{duration,rows,model:d,damp:d.C.some(x=>x!==0),stationary:!!Q};
}
// Force laws can depend on frequency (base motion, unbalance); sweep rebuilds the input phasor.
function modelAt5(e,p,w){const d=e.build(p);return {...d,Om:w,f:d.forceLaw?d.forceLaw(w):d.f}}
function sweep5(e,p){
 const d=e.build(p),m=modes2(d),max=Math.max(1.25*d.Om,1.45*m.w[1]),lo=0;
 const xs=Array.from({length:321},(_,i)=>lo+(max-lo)*i/320).concat([d.Om,...m.w]).sort((a,b)=>a-b);
 const n=Number(e.id.slice(-2));
 if([21,22,23,24,26,27,39].includes(n))xs.push(Math.sqrt(d.K[2]/d.M[2]));
 // Resolve narrow resonances locally, without treating reference frequencies as peaks.
 for(let j=0;j<2;j++){const u=m.vectors[j],width=dot2(u,mv2(d.C,u))/2;
  if(width>0)for(const a of [-4,-2,-1,-.5,-.25,0,.25,.5,1,2,4]){const x=m.w[j]+a*width;if(x>=0&&x<=max)xs.push(x)}
 }
 return [...new Set(xs.filter(w=>w>=0&&w<=max))].sort((a,b)=>a-b).map(w=>{const q=phasor5(modelAt5(e,p,w));return {w,q}});
}
function E5(n,title,level,statement,params,build,derive,diagram,extra=null,options={}){
 const id='V05-'+String(n).padStart(2,'0'),raw=build;
 build=p=>{const d=raw(p);if(d.forceLaw)d.f=d.forceLaw(d.Om);if(n===6)d.minDuration=p.t;
 const y=z5(p.Y||0),yp=zx5([Math.cos(rad(p.psi||0)),Math.sin(rad(p.psi||0))],p.Y||0);
 if([10,11,35].includes(n)){d.mounts=[{u:[1,0],k:p.k1,c:p.b*p.m1,Y:y},{u:[0,1],k:p.k2,c:p.b*p.m2,Y:n===11?yp:y}];if(n===35){d.relative=true;d.base=[y,y]}}
 if(n===19)d.mounts=[{u:[0,1],k:p.kt,c:p.cu,Y:y}];
 if(n===40)d.mounts=[{u:[1,-p.a],k:p.k1,c:p.beta*p.k1,Y:y},{u:[1,p.b],k:p.k2,c:p.beta*p.k2,Y:yp}];return d};
 // Exact undamped poles are reserved for a dedicated exercise; no fake finite amplitude.
 const checks=options.checks||[S('Coordinate 1 stationary amplitude',options.units?.[0]||'m'),S('Coordinate 2 stationary amplitude',options.units?.[1]||'m'),...(extra?[extra.check]:[S('Mean dissipated power','W')])];
 return {id,title,level,statement,params,build,diagram,theory:'Write Mq̈+Cq̇+Kq=f(t). For harmonic excitation use q=Re(Q exp(iΩt)), and solve the two complex simultaneous equations (K−Ω²M+iΩC)Q=F. A singular undamped system needs a separate resonant treatment.',
 questions:['Choose the two coordinates; derive both forced equations with the stated signs.',n===6?'Show why the resonant mode has no bounded stationary solution; solve its initial-value problem.':'Eliminate the two complex amplitudes or use dynamic stiffness to find the stationary response (where it exists).',extra?extra.question:options.question||'Evaluate mean dissipated power and interpret the relative motion.'],
 checks,solve:p=>{const d=build(p),q=phasor5(d);if(options.solve)return options.solve(p,d,q);if(!q)throw Error('Unexpected singular response '+id);return [zn5(q[0]),zn5(q[1]),extra?extra.value(p,d,q):power5(d,q)]},
 solution:[...derive,'For each Ω define D₁₁=K₁₁−Ω²M₁₁+iΩC₁₁, D₂₂ analogously, and D₁₂=K₁₂−Ω²M₁₂+iΩC₁₂. Then Δ=D₁₁D₂₂−D₁₂². When Δ≠0, Q₁=(D₂₂F₁−D₁₂F₂)/Δ and Q₂=(D₁₁F₂−D₁₂F₁)/Δ. Use magnitudes for amplitude and arg Q for phase relative to the cosine reference. At an exact undamped pole a bounded response may fail to exist; these formulas must not be used there.',extra?extra.explanation:options.explanation||'Mean dissipated power is ½Ω² Re(Q*ᵀ C Q), equal to mean input power in stationary motion. For zero damping it vanishes in a bounded harmonic solution.'],
 ...options.metadata};
}
const X5=(question,label,unit,value,explanation)=>({question,check:S(label,unit),value,explanation});
const chainForce5=chain+'|A 55 48 119 48|T 64 38 F₁(t)';
const absorber5='L 15 175 305 175|L 15 40 15 175|S 15 120 105 120 k|B 105 95 56 50 M|S 161 120 235 120 k_a|B 235 95 48 50 m_a|A 78 55 145 55|T 91 43 F(t)';
const unitsR={units:['rad','rad']},unitsM={units:['m','rad']},unitsE={units:['C','C']};
