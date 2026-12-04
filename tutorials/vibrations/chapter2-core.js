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
