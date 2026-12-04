'use strict';
// SI units throughout. These are independent teaching models.
const G=9.81, rad=x=>x*Math.PI/180, sq=x=>x*x;
const P=(key,label,unit,value,min,max,step)=>({key,label,unit,value,min,max,step});
const mass=P('m','Mass','kg',2,1,6,.5), stiff=P('k','Stiffness','N/m',40,10,100,5);
const x0=P('x0','Initial displacement','m',.2,-.5,.5,.05), v0=P('v0','Initial velocity','m/s',.4,-1,1,.1);
const A=P('A','Amplitude','m',.2,.05,.5,.05), time=P('t','Time','s',1,0,5,.25);
const length=P('l','Length','m',1,.5,2,.1), ang=P('theta','Angle','°',20,-60,60,5);
const damper=P('c','Viscous coefficient','kg/s',4,0,20,1);
const S=(label,unit='',exact=false)=>[label,unit,exact];
const E=(n,title,level,statement,theory,params,questions,checks,solve,solution,diagram,motion=null)=>({id:'V02-'+String(n).padStart(2,'0'),title,level,statement,theory,params,questions,checks,solve,solution,diagram,motion});
const linear=(m,k,c=0,x=0.2,v=0,unit='m',label='Displacement')=>({m,k,c,x,v,unit,label});
function freeResponse(m,k,c,x,v,t){
 const a=c/(2*m), w2=k/m, d=w2-a*a;
 if(Math.abs(d)<=1e-10*Math.max(1,w2,a*a)){
  const B=v+a*x,e=Math.exp(-a*t);return [e*(x+B*t),e*(v-a*B*t)];
 }
 if(d>0){const w=Math.sqrt(d),B=(v+a*x)/w,e=Math.exp(-a*t),co=Math.cos(w*t),si=Math.sin(w*t),u=x*co+B*si;
 return [e*u,e*(-a*u-x*w*si+B*w*co)];}
 const b=Math.sqrt(-d),r1=-w2/(a+b),r2=-a-b,A=(v-r2*x)/(r1-r2),B=x-A,e1=Math.exp(r1*t),e2=Math.exp(r2*t);
 return [A*e1+B*e2,r1*A*e1+r2*B*e2];
}
function linValues(m,k){return [Math.sqrt(k/m),2*Math.PI*Math.sqrt(m/k)]}
function rk4(f,s,t,h){const a=f(t,s),b=f(t+h/2,s.map((v,i)=>v+h*a[i]/2)),c=f(t+h/2,s.map((v,i)=>v+h*b[i]/2)),d=f(t+h,s.map((v,i)=>v+h*c[i]));return s.map((v,i)=>v+h*(a[i]+2*b[i]+2*c[i]+d[i])/6)}
// Elliptic integral K(m), by arithmetic-geometric mean (0<=m<1).
function ellipticK(m){let a=1,b=Math.sqrt(1-m);for(let i=0;i<20&&Math.abs(a-b)>1e-15;i++){const n=(a+b)/2;b=Math.sqrt(a*b);a=n}return Math.PI/(2*a)}
const diagrams={
 spring:'L 25 40 25 175|L 25 175 300 175|S 25 130 190 130 k|B 190 105 55 60 m|A 195 85 275 85|T 238 75 x',
 vertical:'L 75 20 245 20|S 160 20 160 133 k|B 130 133 60 42 m|A 240 115 240 194|T 250 158 x',
 damp:'L 25 40 25 175|L 25 175 300 175|S 25 105 190 105 k|H 25 150 190 150 c|B 190 84 55 83 m|A 195 65 275 65|T 238 55 x',
 pend:'L 80 22 160 22|D 120 22|L 120 22 120 205|L 120 22 208 175|C 208 175 13|T 224 175 m|T 153 95 θ|T 168 80 ℓ',
 torsion:'L 160 15 160 75|E 160 125 108 48|D 160 125|L 160 125 239 103|C 239 103 10|T 251 96 m|T 197 104 a|T 170 45 C|T 171 143 M',
 roll:'L 20 25 20 178|L 20 178 310 178|C 230 128 50|S 20 128 230 128 k|D 230 128|L 230 128 265 93|T 271 92 R|A 185 202 275 202|T 227 218 x',
 incline:'L 25 45 298 190|L 25 45 25 190|L 25 190 298 190|S 35 35 161 102 k|B 155 88 42 34 m|A 218 138 267 164|T 265 145 x|T 258 181 β',
 lever:'D 35 55|L 35 55 290 55|D 120 55|D 250 55|H 120 55 120 185 c|S 250 55 250 185 k|L 80 185 295 185|T 67 43 a|T 190 43 b|T 19 75 O',
 pulley:'C 160 67 55|C 160 67 25|D 160 67|L 105 67 105 170|L 185 67 185 141|B 81 170 48 32 m|S 185 141 185 211 k|T 112 61 R₁|T 164 89 R₂',
 oblique:'L 20 178 300 178|L 100 35 100 178|D 100 35|S 100 35 235 159 k|B 215 145 40 33 m|T 76 110 h|A 100 197 235 197|T 160 214 x',
 float:'L 20 104 300 104|B 114 55 92 108 m|A 240 74 240 152|T 250 120 x|T 30 95 liquid|T 124 173 S',
 gas:'L 85 25 85 208|L 85 208 235 208|L 235 208 235 25|B 85 82 150 24 piston|T 138 157 gas|A 260 75 260 130|T 270 113 x',
 circuit:'L 55 42 112 42|Z 112 42 215 42 R|L 215 42 265 42|I 265 42 265 134 L|L 265 134 265 180|L 265 180 185 180|K 185 180 135 180 C|L 135 180 55 180|L 55 180 55 42|A 105 65 170 65|T 135 80 i',
 lc:'L 55 42 265 42|I 265 42 265 134 L|L 265 134 265 180|L 265 180 185 180|K 185 180 135 180 C|L 135 180 55 180|L 55 180 55 42|A 105 65 170 65|T 135 80 i',
 graph:'A 35 190 302 190|A 35 190 35 20|T 295 208 x|T 10 23 U|L 35 190 160 85|L 160 85 285 190|T 70 217 Conceptual axes; see model graph',
 experiment:'A 35 190 300 190|A 35 190 35 20|T 295 207 t|T 8 25 x|T 68 220 Use the recorded peaks / response',
 gears:'C 98 110 60|C 206 110 48|D 98 110|D 206 110|L 98 110 98 50|L 206 110 206 62|T 58 190 I₁,r₁|T 180 180 I₂,r₂|T 133 31 no slip',
 tube:'L 72 25 72 155|L 72 155 248 155|L 248 155 248 25|L 95 25 95 132|L 95 132 225 132|L 225 132 225 25|L 72 70 95 70|L 225 100 248 100|T 112 62 liquid|A 265 70 265 100|T 276 89 2x',
 radial:'C 160 115 94|L 160 115 235 46|D 160 115|S 160 115 220 60 k|C 220 60 11|T 233 55 m|T 192 98 r|T 78 24 Ω',
 string:'L 20 110 160 145|L 160 145 300 110|D 20 110|D 300 110|C 160 145 10|L 20 110 300 110|T 55 100 T₀|T 235 100 T₀|T 140 168 x',
};

// Time traces: exact analytical linear, exact dry-friction segments and isochronous motion,
// or fixed-step RK4 for the explicitly labelled nonlinear examples.
function nonlinear2(m,k,x,force,U,unit='m',label='Displacement'){return {kind:'nonlinear',m,k,c:0,x,v:0,force,U,unit,label}}
function obliqueMotion2(p,n,x){return nonlinear2(p.m,n*p.k,x,u=>-n*p.k*u*(1-p.lambda*p.h/Math.hypot(p.h,u)),u=>.5*n*p.k*(Math.hypot(p.h,u)-p.lambda*p.h)**2)}
function modelEnergy(d,x,v){
 if(d.kind==='well')return .5*d.m*v*v+.5*d.k*Math.min(x*x,d.a*d.a);
 if(d.kind==='nonlinear')return .5*d.m*v*v+d.U(x);
 if(d.kind==='pendulum')return .5*d.m*d.l**2*v*v+d.m*G*d.l*(1-Math.cos(x));
 if(d.kind==='iso')return .5*d.m*(v*v+d.w*d.w*(x*x+d.a**4/(x*x)));
 if(d.kind==='duffing')return .5*d.m*v*v+.5*d.k*x*x+.25*d.beta*x**4;
 return .5*d.m*v*v+.5*d.k*x*x;
}
function durationFor(d){return Math.max(d.minDuration||0,baseDuration2(d))}
function baseDuration2(d){
 if(d.kind==='well')return 2*2*Math.PI*Math.sqrt(d.m/d.k);
 if(d.kind==='nonlinear')return 6*2*Math.PI*Math.sqrt(d.m/d.k);
 if(d.kind==='pendulum')return 3*d.period;
 if(d.kind==='iso')return 4*Math.PI/d.w;
 if(d.kind==='comparison')return Math.max(...d.models.map(durationFor));
 const w=Math.sqrt(d.k/d.m),T=2*Math.PI/w,z=(d.c||0)/(2*Math.sqrt(d.m*d.k));
 if(z>=1){const tau=(z+Math.sqrt(Math.max(0,z*z-1)))/w;return Math.min(120,Math.max(4*T,5*tau))}
 if(z>0)return Math.min(120,Math.max(4*T,Math.min(8*T,4/(z*w))));
 return 4*T;
}
function dryAt(d,t){
 const w=Math.sqrt(d.k/d.m),half=Math.PI/w,shift=d.F/d.k;let x=d.x,n=Math.floor(t/half),rem=t-n*half;
 for(let i=0;i<n;i++){if(Math.abs(x)<=shift+1e-12)return[x,0];x=2*Math.sign(x)*shift-x}
 if(Math.abs(x)<=shift+1e-12)return[x,0];
 const eq=Math.sign(x)*shift;
 return[eq+(x-eq)*Math.cos(w*rem),-(x-eq)*w*Math.sin(w*rem)];
}
// At the nonsmooth threshold, select the continuation that remains at the boundary.
function wellAt(d,t){
 const w=Math.sqrt(d.k/d.m),vc=w*d.a,ratio=d.v/vc;
 if(ratio<1-1e-12)return [d.v*Math.sin(w*t)/w,d.v*Math.cos(w*t)];
 const cross=Math.asin(Math.min(1,1/ratio))/w;
 if(t<cross)return [d.v*Math.sin(w*t)/w,d.v*Math.cos(w*t)];
 const speed=ratio<=1+1e-12?0:Math.sqrt(Math.max(0,(d.v-vc)*(d.v+vc)));
 return [d.a+speed*(t-cross),speed];
}
function buildTrace(d,duration=durationFor(d),N=600){
 const models=d.kind==='comparison'?d.models:[d], dt=duration/N;
 return {duration,unit:d.unit,label:d.label,series:models.map((a,j)=>{
  const rows=[];let state=[a.x,a.v];
  const f=a.kind==='nonlinear'?(_,s)=>[s[1],a.force(s[0])/a.m]:a.kind==='pendulum'?(_,s)=>[s[1],-G/a.l*Math.sin(s[0])]:a.kind==='quadratic'?(_,s)=>[s[1],(-a.k*s[0]-a.b*Math.abs(s[1])*s[1])/a.m]:a.kind==='duffing'?(_,s)=>[s[1],(-a.k*s[0]-a.beta*s[0]**3)/a.m]:null;
  for(let i=0;i<=N;i++){
   const t=i*dt;
   if(f&&i>0){const sub=a.kind==='nonlinear'?24:8;for(let k=0;k<sub;k++)state=rk4(f,state,(i-1)*dt+k*dt/sub,dt/sub)}
   else if(a.kind==='well')state=wellAt(a,t);
   else if(a.kind==='dry')state=dryAt(a,t);
   else if(a.kind==='iso'){const b=a.x,M=(b*b+a.a**4/(b*b))/2,H=b*b-M,x=Math.sqrt(M+H*Math.cos(2*a.w*t));state=[x,-a.w*H*Math.sin(2*a.w*t)/x]}
   else if(!f)state=freeResponse(a.m,a.k,a.c,a.x,a.v,t);
   rows.push([t,state[0],state[1],modelEnergy(a,...state)]);
  }
  return {name:a.name||d.label||'Response',rows,model:a};
 })};
}
function potentialFor(id,p){
 switch(id){
 case 'V02-09':return{min:-1.5*p.a,max:1.5*p.a,U:x=>.5*p.k*Math.min(x*x,p.a*p.a),points:[-p.a,0,p.a],xlabel:'x (m)'};
 case 'V02-10':return{min:-3*p.a,max:3*p.a,U:x=>p.B*x/(x*x+p.a*p.a),points:[-p.a,p.a],xlabel:'x (m)'};
 case 'V02-11':return{min:p.a/(p.ratio*1.25),max:p.a*p.ratio*1.1,U:x=>.5*p.m*p.w**2*(x*x+p.a**4/(x*x)),points:[p.a/p.ratio,p.a,p.a*p.ratio],xlabel:'x (m)'};
 case 'V02-31':case 'V02-32':return{min:-1.8*p.h,max:1.8*p.h,U:x=>(id==='V02-32'?1:.5)*p.k*(Math.hypot(p.h,x)-p.lambda*p.h)**2,points:p.lambda>1?[-p.h*Math.sqrt(p.lambda**2-1),0,p.h*Math.sqrt(p.lambda**2-1)]:[0],xlabel:'x (m)'};
 case 'V02-33':return{min:-Math.PI,max:Math.PI,U:x=>.5*p.k*(Math.sqrt(p.a**2+(p.a+p.gap)**2-2*p.a*(p.a+p.gap)*Math.cos(x))-p.lambda*p.gap)**2,points:[0],xlabel:'θ (rad)'};
 case 'V02-40':return{min:-1.2*p.A,max:1.2*p.A,U:x=>.5*p.k*x*x+.25*p.eps*p.k/p.A**2*x**4,points:[0,p.A],xlabel:'x (m)'};
 case 'V02-41':return{min:-1.5*p.b,max:1.5*p.b,U:x=>p.a*(x*x-p.b*p.b)**2/4,points:[-p.b,0,p.b],xlabel:'x (m)'};
 default:return null;
 }
}
