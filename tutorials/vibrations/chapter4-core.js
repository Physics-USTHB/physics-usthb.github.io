'use strict';
// Symmetric two-coordinate systems: packed matrices [11,12,22].
const add2=(a,b)=>a.map((x,i)=>x+b[i]), scale2=(a,s)=>a.map(x=>x*s), outer2=(v,k)=>[k*v[0]**2,k*v[0]*v[1],k*v[1]**2];
const mv2=(a,v)=>[a[0]*v[0]+a[1]*v[1],a[1]*v[0]+a[2]*v[1]];
const dot2=(a,b)=>a[0]*b[0]+a[1]*b[1], det2=a=>a[0]*a[2]-a[1]**2;
const inv2=(a,v)=>[(a[2]*v[0]-a[1]*v[1])/det2(a),(a[0]*v[1]-a[1]*v[0])/det2(a)];
const spring2=(k1,k2,kc)=>[k1+kc,-kc,k2+kc];
const model2=(M,K,C=[0,0,0],units=['m','m'],names=['x₁','x₂'])=>({M,K,C,units,names});
function modes2(d){
 const [a,b,c]=d.M,[k,l,n]=d.K;
 // M=L Lᵀ. Transform stiffness to L⁻¹ K L⁻ᵀ.
 const u=Math.sqrt(a),v=b/u,w=Math.sqrt(c-v*v);
 if(!(u>0&&w>0))throw Error('Mass matrix not positive definite');
 const A=k/(u*u),B=(l/u-v*A)/w,D=(n-2*v*l/u+v*v*A)/(w*w);
 const h=Math.hypot(A-D,2*B),hi=(A+D+h)/2;
 const lo=hi>0?Math.min(hi,Math.max(0,det2(d.K)/det2(d.M)/hi)):0;
 const angle=.5*Math.atan2(2*B,A-D);
 const toQ=y=>{const q2=y[1]/w,q1=(y[0]-v*q2)/u;const q=[q1,q2];const j=Math.abs(q[0])>=Math.abs(q[1])?0:1;return q[j]<0?q.map(x=>-x):q};
 return {w:[Math.sqrt(lo),Math.sqrt(Math.max(0,hi))],vectors:[toQ([-Math.sin(angle),Math.cos(angle)]),toQ([Math.cos(angle),Math.sin(angle)])],repeated:h<=1e-10*Math.max(1,hi)};
}
function state2(d,q,v){const f=mv2(d.K,q),g=mv2(d.C,v);return inv2(d.M,[-f[0]-g[0],-f[1]-g[1]])}
function energies2(d,q,v){return [.5*dot2(v,mv2(d.M,v)),.5*dot2(q,mv2(d.K,q))]}
function modalAt2(d,t,q0,v0){
 const m=modes2(d),Mq=mv2(d.M,q0),Mv=mv2(d.M,v0),q=[0,0],v=[0,0];
 for(let j=0;j<2;j++){const u=m.vectors[j],w=m.w[j],a=dot2(u,Mq),b=dot2(u,Mv);const x=w>1e-9?a*Math.cos(w*t)+b*Math.sin(w*t)/w:a+b*t,y=w>1e-9?-a*w*Math.sin(w*t)+b*Math.cos(w*t):b;for(let i=0;i<2;i++){q[i]+=u[i]*x;v[i]+=u[i]*y}}
 return [...q,...v];
}
function trace2(d,q0,v0,N=600,requestedDuration=null){
 const m=modes2(d),w=m.w[1],slow=m.w[0]>1e-8?m.w[0]:w,duration=requestedDuration||Math.min(80,Math.max(6*2*Math.PI/w,3*2*Math.PI/slow));
 const damp=d.C.some(x=>x!==0),rate=2*Math.max(...[inv2(d.M,[d.C[0],d.C[1]]),inv2(d.M,[d.C[1],d.C[2]])].flat().map(Math.abs));
 N=Math.max(N,Math.ceil(duration*w*10/Math.PI));
 const step=duration/N,sub=Math.max(1,Math.ceil(step*Math.max(w,rate)/.035));
 let s=[...q0,...v0],rows=[];
 for(let i=0;i<=N;i++){
 const t=i*step;
 if(!damp)s=modalAt2(d,t,q0,v0);
 else if(i)for(let j=0;j<sub;j++)s=rk4((_,a)=>[a[2],a[3],...state2(d,a.slice(0,2),a.slice(2))],s,(i-1)*step+j*step/sub,step/sub);
 const [T,U]=energies2(d,s.slice(0,2),s.slice(2));rows.push([t,...s,T,U,T+U]);
 }
 return{duration,rows,model:d,damp};
}
const m1=P('m1','First mass','kg',2,1,6,.5),m2=P('m2','Second mass','kg',3,1,6,.5);
const k1=P('k1','First grounded stiffness','N/m',30,10,80,5),k2=P('k2','Second grounded stiffness','N/m',40,10,80,5),kc=P('kc','Coupling stiffness','N/m',15,5,40,5);
const l1=P('l1','First length','m',1,.5,2,.1),l2=P('l2','Second length','m',1.2,.5,2,.1);
const j1=P('J1','First inertia','kg·m²',.8,.2,2,.2),j2=P('J2','Second inertia','kg·m²',1.2,.2,2,.2);
const Cpar=P('C','Torsional stiffness','N·m/rad',20,5,60,5);
const K1=P('K1','First torsion stiffness','N·m/rad',20,5,60,5),K2=P('K2','Second torsion stiffness','N·m/rad',25,5,60,5),Kc=P('Kc','Coupling torsion stiffness','N·m/rad',10,5,40,5);
const chain='L 12 35 12 170|L 308 35 308 170|L 12 170 308 170|S 12 120 73 120 k₁|B 73 95 48 50 m₁|S 121 120 199 120 k_c|B 199 95 48 50 m₂|S 247 120 308 120 k₂|A 78 80 131 80|A 204 80 257 80|T 97 70 x₁|T 225 70 x₂';
const pend2='L 35 20 285 20|D 85 20|D 235 20|L 85 20 105 174|L 235 20 215 174|C 105 174 12|C 215 174 12|S 95 98 225 98 k_c|T 117 177 m₁|T 228 177 m₂|T 66 67 ℓ₁|T 247 67 ℓ₂|T 42 214 Small angles from vertical';
const rotor2='L 20 115 300 115|E 95 115 25 67|E 225 115 25 67|S 120 115 200 115 C_c|T 68 38 J₁|T 211 38 J₂|T 75 199 θ₁|T 207 199 θ₂';
const heave2='B 63 65 194 40 rigid body|D 160 85|S 88 105 88 190 k₁|S 232 105 232 190 k₂|L 40 190 280 190|T 145 53 G|T 106 94 a|T 197 94 b|A 160 65 160 18|T 169 25 z, θ';
const double2='L 80 16 160 16|D 120 16|L 120 16 175 108|C 175 108 11|L 175 108 132 207|C 132 207 11|T 189 110 m₁|T 145 217 m₂|T 143 65 ℓ₁|T 145 158 ℓ₂';
const modalChecks=[S('Lower natural angular frequency','rad/s'),S('Upper natural angular frequency','rad/s')];
function E4(n,title,level,statement,params,build,derive,diagram,extra=null){
 const id='V04-'+String(n).padStart(2,'0'),rawBuild=build;
 build=p=>{const d=rawBuild(p);const labels={5:['z','θ'],23:['x','y'],27:['z','θ'],28:['z_s','z_u']};if(labels[n])d.names=labels[n];return d};
 return{id,title,level,statement,theory:'Use small displacements about equilibrium. Derive the two simultaneous equations from T and U; an undamped mode has q=u cos(ωt+φ), so det(K−ω²M)=0. Damping, when specified, is included separately.',params,build,diagram,
 questions:['Choose the two independent coordinates and derive kinetic and potential energies.','Write both simultaneous equations; obtain the undamped natural frequencies by eliminating the two amplitudes.',extra?extra.question:'Compare the two mode shapes and describe the physical motion.'],
 checks:[...modalChecks,...(extra?[extra.check]:[])],
 solve:p=>{const d=build(p),s=modes2(d);return [...s.w,...(extra?[extra.value(p,d,s)]:[])]},
 solution:[...derive,'Insert q₁=A₁cos(ωt+φ), q₂=A₂cos(ωt+φ) in the undamped equations. Eliminate A₁,A₂: (K₁₁−ω²M₁₁)(K₂₂−ω²M₂₂)−(K₁₂−ω²M₁₂)²=0. Expand in λ=ω²: det(M)λ²−(K₁₁M₂₂+K₂₂M₁₁−2K₁₂M₁₂)λ+det(K)=0. Use the quadratic formula for λ, then take the nonnegative square roots. For det(K)=0 one root is zero.','For each root, solve either nonzero row of (K−ω²M)u=0 for the amplitude relation. If one component vanishes, use the other row; for repeated roots the modal basis is not unique. Mode sign is arbitrary. The matrix notation summarizes the same two scalar equations.',...(extra?[extra.explanation]:[])]};
}
const extra4=(question,label,unit,value,explanation)=>({question,check:S(label,unit),value,explanation});
const massDiag=p=>[p.m1,0,p.m2], rotationDiag=p=>[p.J1,0,p.J2];
const rotModel=(M,K,C=[0,0,0])=>model2(M,K,C,['rad','rad'],['θ₁','θ₂']);
const mixModel=(M,K,C=[0,0,0])=>model2(M,K,C,['m','rad'],['x','θ']);
const modeEnergy=(d,u)=>.5*dot2(u,mv2(d.K,u));

function reference4(e,d){
 const m=modes2(d);
 if(e.id==='V04-37'){const a=1/Math.sqrt(2*d.M[0]);return {...m,vectors:[[a,a],[a,-a]],dampingSelected:true}}
 return m;
}
function modalEnergy4(d,m,q,v){const Mq=mv2(d.M,q),Mv=mv2(d.M,v);return m.vectors.map((u,i)=>.5*(dot2(u,Mv)**2+m.w[i]**2*dot2(u,Mq)**2))}
function rawRelease4(e,p,d,choice='default'){
 const m=reference4(e,d),a=d.units.map(u=>u==='C'?.002:.03);
 if(choice==='low'||choice==='high'){
  const v=m.vectors[choice==='low'?0:1],s=Math.max(...v.map((x,i)=>Math.abs(x)/a[i]));return v.map(x=>x/s);
 }
 if(choice==='second')return[0,a[1]];
 if(choice==='rate')return[0,0];
 if(e.id==='V04-33')return[p.A,e.solve(p)[2]];
 if(e.id==='V04-34'||e.id==='V04-35')return[p.A,0];
 return[a[0],0];
}
function release4(e,p,d,choice='default'){
 const q=rawRelease4(e,p,d,choice);if(e.id!=='V04-28')return q;
 const m=modes2(d),Mq=mv2(d.M,q),bound=m.vectors.reduce((a,u)=>a+Math.abs(u[1]*dot2(u,Mq)),0),limit=.5*(p.ms+p.mu)*G/p.kt;
 return q.map(x=>x*Math.min(1,limit/Math.max(bound,1e-30)));
}
function rate4(e,p,d,choice){
 if(choice!=='rate')return [0,0];
 const m=reference4(e,d),u=m.vectors[0],scale=.03/Math.max(...u.map(Math.abs));let v=u.map(x=>x*scale);
 if(e.id==='V04-28'){const bound=Math.abs(v[1])/m.w[0],limit=.5*(p.ms+p.mu)*G/p.kt;v=v.map(x=>x*Math.min(1,limit/Math.max(bound,1e-30)))}return v;
}
function traceFor4(e,p,choice='default'){
 const d=e.build(p),s=modes2(d),q=release4(e,p,d,choice),duration=e.id==='V04-34'?2*Math.PI/(s.w[1]-s.w[0]):null;
 return trace2(d,q,rate4(e,p,d,choice),600,duration);
}
