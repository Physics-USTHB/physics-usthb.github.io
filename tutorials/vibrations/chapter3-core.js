'use strict';
// Forced response, using Re{F exp(i Ωt)}. Reuse Chapter 2 free-response primitives.
const E3=(n,title,level,statement,theory,params,questions,checks,solve,solution,diagram,motion=null,frequency=null)=>({id:'V03-'+String(n).padStart(2,'0'),title,level,statement,theory,params,questions,checks,solve,solution,diagram,motion,frequency});
const force=P('F','Force amplitude','N',10,2,30,2), ratio=P('r','Excitation / natural frequency','',.8,.2,3,.1), zeta=P('z','Damping ratio','',.2,.05,.9,.05);
const freq=P('Om','Excitation angular frequency','rad/s',4,1,12,.5), torque=P('tau','Torque amplitude','N·m',4,1,12,1);
const Ipar=P('I','Inertia','kg·m²',1,.5,3,.5), Cpar=P('C','Torsional stiffness','N·m/rad',20,5,60,5);
const damped=(m,k,z,F,r,x=0,v=0,unit='m',label='Displacement')=>({m,k,c:2*z*Math.sqrt(m*k),F,Om:r*Math.sqrt(k/m),x,v,unit,label});
function harmonic(m,k,c,F,Om){
 const a=k-m*Om*Om,b=c*Om,h=Math.hypot(a,b);
 if(h<1e-14*Math.max(k,m*Om*Om,1e-30))return null;
 return {amp:Math.abs(F)/h,phase:Math.atan2(b,a),re:F*a/(h*h),im:-F*b/(h*h)};
}
function harmonicAt(d,t){const h=harmonic(d.m,d.k,d.c,d.F,d.Om);if(!h)return null;
 const w=d.Om,u=w*t+(d.phase||0);return[h.re*Math.cos(u)-h.im*Math.sin(u),-w*(h.re*Math.sin(u)+h.im*Math.cos(u))];
}
// Exact forced motion with arbitrary initial conditions. Resonant zero-damping limit handled separately.
function forcedAt(d,t){
 const {m,k,c,F,Om,x,v}=d,w=Math.sqrt(k/m),h=harmonic(m,k,c,F,Om);
 if(!h&&c===0){const phi=d.phase||0,A=F/(2*m*w),u=w*t;return[x*Math.cos(u)+v/w*Math.sin(u)+A*(t*Math.sin(u+phi)-Math.sin(phi)*Math.sin(u)/w),-x*w*Math.sin(u)+v*Math.cos(u)+A*(Math.sin(u+phi)+w*t*Math.cos(u+phi)-Math.sin(phi)*Math.cos(u))]}
 if(!h)throw Error('Singular forced model');
 const ss=harmonicAt(d,t),s0=harmonicAt(d,0),tr=freeResponse(m,k,c,x-s0[0],v-s0[1],t);
 return[ss[0]+tr[0],ss[1]+tr[1]];
}
function baseResponse(r,z){return Math.hypot(1,2*z*r)/Math.hypot(1-r*r,2*z*r)}
function H(r,z){return 1/Math.hypot(1-r*r,2*z*r)}
function steady(d){const h=harmonic(d.m,d.k,d.c,d.F,d.Om);if(!h)throw Error('No bounded stationary solution');return h}
function checkpoints(d){const h=steady(d);return[h.amp,h.phase*180/Math.PI,d.Om*h.amp]}
function responseFrequency(d){
 if(d.c<=0)return null;
 return {min:0,max:3,at:r=>{const w=Math.sqrt(d.k/d.m),h=harmonic(d.m,d.k,d.c,d.F,r*w);return h.amp},label:'Stationary amplitude ('+d.unit+')',xlabel:'Ω/ω₀'};
}
function forcedTrace(d,N=600){
 const w=Math.sqrt(d.k/d.m),T=2*Math.PI/Math.min(w,d.Om||w),duration=Math.max(d.minDuration||0,d.duration||Math.min(120,5*T));
 N=Math.max(N,Math.ceil(duration*Math.max(w,d.Om*(d.harmonicOrder||1),d.maxDriveFrequency||0)*24/(2*Math.PI)));
 let rows=[],state=[d.x,d.v],h=duration/N;
 const f=(t,s)=>[s[1],(d.drive(t)-d.c*s[1]-d.k*s[0])/d.m];
 for(let i=0;i<=N;i++){
 const t=i*h;
 if(d.stationary){state=d.stationary(t)}
 else if(d.drive){if(i)for(let j=0;j<12;j++)state=rk4(f,state,(i-1)*h+j*h/12,h/12)}
 else state=forcedAt(d,t);
 rows.push([t,state[0],state[1],.5*(d.m*state[1]**2+d.k*state[0]**2)]);
 }
 return{duration,unit:d.unit,label:d.label,series:[{name:d.label||'Response',rows,model:d}]};
}
const direct=p=>damped(p.m,p.k,p.z,p.F,p.r,p.x0||0,p.v0||0);
const commonChecks=[S('Stationary amplitude','m'),S('Phase lag','°'),S('Velocity amplitude','m/s')];
const angularChecks=[S('Angular amplitude','rad'),S('Phase lag','°'),S('Angular velocity amplitude','rad/s')];
const forcedDiagram='L 25 40 25 175|L 25 175 300 175|S 25 105 178 105 k|H 25 150 178 150 c|B 178 84 55 83 m|A 233 125 304 125|T 254 114 F(t)|A 180 65 255 65|T 215 55 x';
const baseDiagram='B 118 20 84 44 m|S 139 64 139 163 k|H 183 64 183 163 c|L 68 163 252 163|A 268 178 268 116|T 275 150 y(t)|A 228 64 228 20|T 239 42 x';
const rotorDiagram='C 160 115 75|D 160 115|L 160 115 230 115|C 219 115 9|A 90 32 225 32|T 117 22 τ(t)|T 165 104 R|T 172 136 I,C,b';
const imbalanceDiagram='B 78 20 164 86 machine|C 160 62 28|D 160 62|L 160 62 181 42|C 181 42 7|T 192 42 mₑ|S 110 106 110 190 k|H 210 106 210 190 c|L 35 190 285 190|T 168 83 Ω';
const torqueModel=(p,I,K,F)=>damped(I,K,p.z,F,p.r,0,0,'rad','Angle');
const phaseStep=(d,t)=>{const h=steady(d);return[d.Om*t-h.phase,h.amp*Math.cos(d.Om*t-h.phase)]};

function withPhase(d,phase){return {...d,phase}}
function movingBase(p,w,Y){
 const r=w/Math.sqrt(p.k/p.m),a=p.k*Y,b=2*p.z*r*p.k*Y;
 return withPhase(damped(p.m,p.k,p.z,Math.hypot(a,b),r,0,0,'m','Absolute displacement'),Math.atan2(b,a));
}
function modelFor3(e,p){
 if(e.motion){const d=e.motion(p);if(Number.isFinite(p.t))d.minDuration=p.t;return d;}
 switch(e.id){
 case 'V03-02':return {m:p.I,k:p.C,c:2*p.z*Math.sqrt(p.I*p.C)+p.c*p.a**2,F:p.c*p.a*p.Y*p.Om,Om:p.Om,x:0,v:0,phase:Math.PI/2,unit:'rad',label:'Angle'};
 case 'V03-04':case 'V03-31':return movingBase(p,2*Math.PI*p.V/p.lambda,p.Y/100);
 case 'V03-14':return damped(p.m,p.k,p.z,1,1);
 case 'V03-27':return withPhase(damped(p.m,p.k,p.z,2*p.z*p.r*p.k*p.Y,p.r),Math.PI/2);
 case 'V03-29':{const q=2*p.z*p.r*p.k*p.Y2,a=p.k*p.Y1-q*Math.sin(rad(p.psi)),b=q*Math.cos(rad(p.psi));return withPhase(damped(p.m,p.k,p.z,Math.hypot(a,b),p.r),Math.atan2(b,a));}
 case 'V03-32':{const r=1/Math.sqrt(1-2*p.z**2);return damped(p.M,p.k,p.z,p.me*p.e/100*r*r*p.k/p.M,r);}
 case 'V03-34':return damped(1,p.w**2,p.z,p.Y/1000*(p.r*p.w)**2,p.r,0,0,'m','Relative displacement (unit-mass equivalent)');
 case 'V03-35':return damped(1,p.w**2,p.z,p.Y/1000*p.r**2*p.w**2,p.r,0,0,'m','Relative displacement (unit-mass equivalent)');
 case 'V03-36':return null;
 case 'V03-39':{const d={m:p.m,k:p.k,c:0,F:p.F,Om:Math.sqrt((p.k+p.K)/p.m),x:-p.F/p.K,v:0,unit:'m',label:'Mass displacement (harmonic particular solution)'};d.stationary=t=>harmonicAt(d,t);return d;}
 case 'V03-46':case 'V03-47':{
 const F1=e.id==='V03-46'?4*p.F/Math.PI:p.F1,F2=e.id==='V03-46'?-4*p.F/(3*Math.PI):p.F2,n=e.id==='V03-46'?3:2,psi=e.id==='V03-46'?0:rad(p.psi);
 const a=damped(p.m,p.k,p.z,F1,p.r),b=withPhase(damped(p.m,p.k,p.z,F2,n*p.r),psi);
 a.harmonicOrder=n;a.stationary=t=>{const u=harmonicAt(a,t),v=harmonicAt(b,t);return[u[0]+v[0],u[1]+v[1]]};
 [a.x,a.v]=a.stationary(0);return a;}
 default:return null;
 }
}
function frequencyFor3(e,p){
 if(e.frequency)return e.frequency(p);
 const id=e.id;
 if(['V03-03','V03-28','V03-35'].includes(id))return{min:0,max:Math.max(3,p.r||0),at:r=>r*r*H(r,p.z),label:'Relative / base amplitude',xlabel:'Ω/ω₀',marker:p.r};
 if(id==='V03-34')return{min:0,max:Math.max(1.5,p.r),at:r=>H(r,p.z),label:'Acceleration estimate / true amplitude',xlabel:'Ω/ω₀',marker:p.r};
 if(id==='V03-36'||id==='V03-37'){const w=Math.sqrt(p.k/p.m),at=r=>{const Om=r*w;if(id==='V03-36')return Math.hypot(p.c,p.m*Om-p.k/Om);const a=1/p.c1,b=Om/p.k1;return p.F/(Om*Math.hypot(a/(a*a+b*b),p.m*Om-p.k/Om-b/(a*a+b*b)))};return{min:.05,max:Math.max(3,1.1*p.Om/w),at,label:id==='V03-36'?'Velocity impedance magnitude (N·s/m)':'Displacement amplitude (m)',xlabel:'Ω/ω₀',marker:p.Om/w};}
 if(['V03-04','V03-31','V03-33'].includes(id)){const r=p.r||2*Math.PI*p.V/p.lambda/Math.sqrt(p.k/p.m);return{min:0,max:Math.max(3,1.05*r),at:x=>baseResponse(x,p.z),label:id==='V03-33'?'Force transmissibility':'Absolute displacement / base',xlabel:'Ω/ω₀',marker:r};}
 if(['V03-05','V03-32'].includes(id))return{min:0,max:Math.max(3,p.r||0),at:r=>r*r*H(r,p.z),label:'Displacement / (mₑe/M)',xlabel:'Ω/ω₀',marker:p.r||1/Math.sqrt(1-2*p.z**2)};
 if(id==='V03-27')return{min:0,max:3,at:r=>2*p.z*r*H(r,p.z),label:'Displacement / support amplitude',xlabel:'Ω/ω₀',marker:p.r};
 if(id==='V03-29')return{min:0,max:3,at:r=>Math.hypot(p.Y1-2*p.z*r*p.Y2*Math.sin(rad(p.psi)),2*p.z*r*p.Y2*Math.cos(rad(p.psi)))*H(r,p.z),label:'Displacement amplitude (m)',xlabel:'Ω/ω₀',marker:p.r};
 if(id==='V03-02')return{min:0,max:Math.max(3,p.Om/Math.sqrt(p.C/p.I)),at:r=>{const w=r*Math.sqrt(p.C/p.I),B=2*p.z*Math.sqrt(p.I*p.C)+p.c*p.a*p.a;return harmonic(p.I,p.C,B,p.c*p.a*p.Y*w,w).amp},label:'Angular amplitude (rad)',xlabel:'Ω/ω₀',marker:p.Om/Math.sqrt(p.C/p.I)};
 if(id==='V03-30')return{min:0,max:3,at:r=>r*r*p.Y/p.l*H(r,p.z),label:'Angular amplitude (rad)',xlabel:'Ω/ω₀',marker:p.r};
 if(id==='V03-42')return{min:.1,max:3,at:r=>{const C=p.C/1000,w=r/Math.sqrt(p.L*C);return p.E*Math.hypot(1/p.R,w*C-1/(w*p.L))},label:'Input current (A)',xlabel:'Ω/ω₀',marker:p.r};
 if(['V03-44','V03-45','V03-46','V03-47','V03-50'].includes(id))return null;
 const d=modelFor3(e,p);
 if(d&&d.c>0&&Math.abs(d.F)>1e-12){const w=Math.sqrt(d.k/d.m),z=d.c/(2*Math.sqrt(d.m*d.k));
 return{min:0,max:Math.max(3,d.Om/w),at:r=>H(r,z),label:'Normalized constant-force displacement',xlabel:'Ω/ω₀',marker:d.Om/w,z,standard:true};}
 return null;
}
