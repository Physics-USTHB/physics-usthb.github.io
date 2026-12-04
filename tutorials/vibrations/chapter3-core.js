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
 const w=d.Om,u=w*t;return[h.re*Math.cos(u)-h.im*Math.sin(u),-w*(h.re*Math.sin(u)+h.im*Math.cos(u))];
}
// Exact forced motion with arbitrary initial conditions. Resonant zero-damping limit handled separately.
function forcedAt(d,t){
 const {m,k,c,F,Om,x,v}=d,w=Math.sqrt(k/m),h=harmonic(m,k,c,F,Om);
 if(!h&&c===0){return[x*Math.cos(w*t)+v/w*Math.sin(w*t)+F*t*Math.sin(w*t)/(2*m*w),-x*w*Math.sin(w*t)+v*Math.cos(w*t)+F*(Math.sin(w*t)+w*t*Math.cos(w*t))/(2*m*w)]}
 if(!h)throw Error('Singular forced model');
 const ss=harmonicAt(d,t),tr=freeResponse(m,k,c,x-h.re,v+Om*h.im,t);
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
 const w=Math.sqrt(d.k/d.m),T=2*Math.PI/Math.min(w,d.Om||w),duration=Math.min(120,d.duration||5*T);
 let rows=[],state=[d.x,d.v],h=duration/N;
 const f=(t,s)=>[s[1],(d.drive(t)-d.c*s[1]-d.k*s[0])/d.m];
 for(let i=0;i<=N;i++){
 const t=i*h;
 if(d.drive){if(i)for(let j=0;j<12;j++)state=rk4(f,state,(i-1)*h+j*h/12,h/12)}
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
