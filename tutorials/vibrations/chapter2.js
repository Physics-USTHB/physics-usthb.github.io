'use strict';
// The exercise data are static authored JavaScript; no runtime evaluation of student input.
const exercises=[...chapter2A,...chapter2B,...chapter2C,...chapter2D];
const $=id=>document.getElementById(id), NS='http://www.w3.org/2000/svg';
const all=exercises, prefix='physics-usthb:vibrations:';
const key=id=>prefix+id.toLowerCase()+':mastered';
let ex=null, p={}, noteMemory={}, completed=new Set();
for(const e of all){try{if(localStorage.getItem(key(e.id))==='yes')completed.add(e.id)}catch(err){}}
const format=x=>Math.abs(x)<1e-12?'0':Number(x.toPrecision(6)).toString();
function element(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}
function node(svg,tag,attrs={},txt){const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([a,v])=>n.setAttribute(a,String(v)));if(txt!==undefined)n.textContent=txt;svg.append(n);return n}
function line(svg,x1,y1,x2,y2,color='#647a8a',width=2,dash){return node(svg,'line',{x1,y1,x2,y2,stroke:color,'stroke-width':width,'stroke-linecap':'round',...(dash?{'stroke-dasharray':dash}:{})})}
function text(svg,x,y,t,attrs={}){return node(svg,'text',{x,y,'font-size':11,fill:'#142b40',...attrs},t)}
function poly(svg,pts,color='#14748d',width=2){return node(svg,'polyline',{points:pts.map(v=>v.join(',')).join(' '),fill:'none',stroke:color,'stroke-width':width,'stroke-linejoin':'round','stroke-linecap':'round'})}
function arrow(svg,x1,y1,x2,y2,color='#a66d23'){line(svg,x1,y1,x2,y2,color);const a=Math.atan2(y2-y1,x2-x1);poly(svg,[[x2-8*Math.cos(a-.5),y2-8*Math.sin(a-.5)],[x2,y2],[x2-8*Math.cos(a+.5),y2-8*Math.sin(a+.5)]],color)}
function connector(svg,op,x1,y1,x2,y2,lab){
 const dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy);if(d<.01)return;const ux=dx/d,uy=dy/d,px=-uy,py=ux;
 const at=(f,h=0)=>[x1+dx*f+px*h,y1+dy*f+py*h];
 if(op==='S'||op==='Z'||op==='I'){
  const pts=[at(0),at(.12)];for(let i=1;i<18;i++){const f=.12+.76*i/18;pts.push(at(f,op==='I'?7*Math.sin(i*Math.PI/2):i%2?6:-6))}pts.push(at(.88),at(1));poly(svg,pts);
 }else if(op==='H'){
  poly(svg,[at(0),at(.35)] ,'#a66d23');poly(svg,[at(.35,-9),at(.72,-9),at(.72,9),at(.35,9)],'#a66d23');poly(svg,[at(.53,-9),at(.53,9)],'#a66d23');poly(svg,[at(.53),at(1)],'#a66d23');
 }else if(op==='K'){
  poly(svg,[at(0),at(.43)]);poly(svg,[at(.57),at(1)]);poly(svg,[at(.43,-13),at(.43,13)]);poly(svg,[at(.57,-13),at(.57,13)]);
 }
 if(lab){const [x,y]=at(.5,-13);text(svg,x,y,lab,{'text-anchor':'middle'})}
}
function schematic(svg,commands){
 for(const cmd of commands.split('|')){const [op,...a]=cmd.split(' ');const n=a.map(Number);
  if(op==='L')line(svg,...n.slice(0,4));
  else if(op==='A')arrow(svg,...n.slice(0,4));
  else if(op==='C')node(svg,'circle',{cx:n[0],cy:n[1],r:n[2],fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});
  else if(op==='E')node(svg,'ellipse',{cx:n[0],cy:n[1],rx:n[2],ry:n[3],fill:'none',stroke:'#647a8a','stroke-width':1.7});
  else if(op==='D')node(svg,'circle',{cx:n[0],cy:n[1],r:4,fill:'#142b40'});
  else if(op==='B'){node(svg,'rect',{x:n[0],y:n[1],width:n[2],height:n[3],rx:3,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});if(a.length>4)text(svg,n[0]+n[2]/2,n[1]+n[3]/2+4,a.slice(4).join(' '),{'text-anchor':'middle'})}
  else if(op==='T')text(svg,n[0],n[1],a.slice(2).join(' '));
  else if(['S','H','Z','I','K'].includes(op))connector(svg,op,...n.slice(0,4),a.slice(4).join(' '));
 }
}

const palette=['#14748d','#a66d23','#7657a4'];
function bounds(values){let lo=Math.min(...values),hi=Math.max(...values);const pad=(hi-lo)*.08||Math.max(Math.abs(lo)*.12,1e-9);return[lo-pad,hi+pad]}
function axes(svg,xb,yb,xlabel,ylabel,{width=320,height=235}={}){
 const [xlo,xhi]=xb,[ylo,yhi]=yb,L=54,R=width-12,T=29,B=height-43;
 const sx=x=>L+(x-xlo)/(xhi-xlo)*(R-L),sy=y=>B-(y-ylo)/(yhi-ylo)*(B-T);
 for(let i=0;i<=4;i++){
  const x=xlo+(xhi-xlo)*i/4,y=ylo+(yhi-ylo)*i/4;
  line(svg,sx(x),T,sx(x),B,'#e2e9ee',1);line(svg,L,sy(y),R,sy(y),'#e2e9ee',1);
  text(svg,sx(x),B+15,format(x),{'text-anchor':'middle','font-size':9});
  text(svg,L-6,sy(y)+3,format(y),{'text-anchor':'end','font-size':9});
 }
 line(svg,L,T,L,B);line(svg,L,B,R,B);
 if(ylo<0&&yhi>0)line(svg,L,sy(0),R,sy(0),'#8798a4',1,'3 3');
 text(svg,L,15,ylabel,{'font-size':10});text(svg,(L+R)/2,height-9,xlabel,{'text-anchor':'middle','font-size':10});
 return {sx,sy};
}
function graphPotential(svg,d){
 const points=Array.from({length:161},(_,i)=>{const x=d.min+(d.max-d.min)*i/160;return[x,d.U(x)]});
 const {sx,sy}=axes(svg,[d.min,d.max],bounds(points.map(a=>a[1])),d.xlabel,'Potential energy U (J)');
 poly(svg,points.map(([x,y])=>[sx(x),sy(y)]),'#14748d',2.3);
 for(const x of d.points||[])node(svg,'circle',{cx:sx(x),cy:sy(d.U(x)),r:4,fill:'#a66d23',stroke:'white','stroke-width':1.1});
}
function measuredGraph(svg){
 let pts=[],xlabel='Time (s)',ylabel='Displacement (cm)',mode='points';
 if(ex.id==='V02-12')pts=[[0,p.A1],[p.Td,p.A1*p.r]];
 else if(ex.id==='V02-56')pts=[[0,p.A0],[p.N*p.Td,p.A0*p.r]];
 else if(ex.id==='V02-57'){pts=Array.from({length:81},(_,i)=>{const t=3*p.half*i/80;return[t,100*p.A*Math.hypot(1,Math.LN2*p.Td/(2*Math.PI*p.half))*2**(-t/p.half)]});ylabel='Amplitude envelope (cm)';mode='curve'}
 else if(ex.id==='V02-58'){pts=Array.from({length:81},(_,i)=>{const t=5*i/(80*p.l1);return[t,p.A1*Math.exp(-p.l1*t)+p.A2*Math.exp(-p.l2*t)]});ylabel='Displacement (m)';mode='curve'}
 else if(ex.id==='V02-59'){const u=p.T*p.et/100;const {sx,sy}=axes(svg,[Math.max(0,p.T-3*u),p.T+3*u],[0,1],'Period (s)','Measured mean ± standard uncertainty');line(svg,sx(p.T-u),sy(.5),sx(p.T+u),sy(.5),'#14748d',3);for(const x of [p.T-u,p.T+u])line(svg,sx(x),sy(.44),sx(x),sy(.56),'#14748d',2);node(svg,'circle',{cx:sx(p.T),cy:sy(.5),r:5,fill:'#a66d23'});return true}
 else if(ex.id==='V02-60'){pts=[[0,p.A0],[1,p.A0*p.r]];xlabel='Complete cycle index';ylabel='Positive peak (cm)'}
 else return false;
 const xmax=pts.at(-1)[0]||1,ymax=Math.max(...pts.map(a=>a[1]),1e-9);
 const {sx,sy}=axes(svg,[0,xmax*1.08],[0,ymax*1.12],xlabel,ylabel);
 if(mode==='curve')poly(svg,pts.map(([x,y])=>[sx(x),sy(y)]),'#14748d',2.3);
 else for(const [x,y] of pts){line(svg,sx(x),sy(0),sx(x),sy(y),'#8798a4',1,'3 3');node(svg,'circle',{cx:sx(x),cy:sy(y),r:5,fill:'#a66d23',stroke:'white','stroke-width':1})}
 return true;
}
function drawDiagram(){
 const svg=$('diagram'),potential=$('potentialGraph'),d=potentialFor(ex.id,p);potential.setAttribute('hidden','');potential.replaceChildren();svg.setAttribute('viewBox','0 0 320 235');svg.replaceChildren();node(svg,'title',{id:'diagramTitle'},ex.title);node(svg,'desc',{id:'diagramDesc'},'Configuration or supplied data for '+ex.title);
 const plotOnly=['V02-09','V02-10','V02-11','V02-40','V02-41'].includes(ex.id);
 if(d&&plotOnly){graphPotential(svg,d);$('diagramNote').textContent='Calculated potential-energy curve for the chosen parameters. Orange points identify relevant equilibrium, boundary or turning coordinates.';return}
 if(measuredGraph(svg)){$('diagramNote').textContent='Synthetic measurement data specified in the problem, not experimental observations from a real laboratory.';return}
 if(d){
  schematic(svg,ex.diagram);potential.removeAttribute('hidden');node(potential,'title',{},'Potential energy');graphPotential(potential,d);
  $('diagramNote').textContent='Physical schematic (not to scale) and computed potential. Orange markers show relevant reference equilibria; geometry is illustrative.';return;
 }
 svg.setAttribute('viewBox','0 0 320 235');
 schematic(svg,ex.diagram);$('diagramNote').textContent='Original schematic, not to scale. The physical parameters are defined by the problem and controls.';
}
let trace=null,animation=null,playStart=0,playIndex=0,motionAxis=null,motionCursor=null;
function stopMotion(){
 if(animation!==null){cancelAnimationFrame(animation);animation=null}
 $('motionPlay').textContent='Play';$('motionPlay').setAttribute('aria-pressed','false');
}
function updateMotion(){
 stopMotion();$('motionTime').value='0';$('motionPanel').hidden=!ex.motion;
 if(!ex.motion){trace=null;return}
 const model=ex.motion(p);trace=buildTrace(model);
 $('motionTime').max=String(trace.series[0].rows.length-1);
 $('motionNote').textContent=model.kind==='nonlinear'||model.kind==='pendulum'||model.kind==='duffing'||model.kind==='quadratic'?'Nonlinear response integrated with fixed-step fourth-order Runge–Kutta.':model.kind==='well'?'Exact harmonic motion inside the finite well and uniform motion outside. At the threshold playback selects rest at the boundary.':model.kind==='dry'?'Exact piecewise sliding solution with a sticking condition.':model.kind==='iso'?'Exact positive-half-line nonlinear solution.':model.kind==='comparison'?'Analytical responses compared using identical initial conditions.':'Analytical response of the stable linear model (linearized where stated). Initial conditions are illustrative unless specified in the exercise.';
 $('motionLegend').replaceChildren(...trace.series.map((s,i)=>{const tag=element('span',s.name);tag.style.color=palette[i];return tag}));
 drawMotion();
}
function motionCoordinates(row,mode){return mode==='phase'?[row[1],row[2]]:[row[0],row[mode==='v'?2:mode==='energy'?3:1]]}
function drawMotion(){
 if(!trace)return;
 const svg=$('motionGraph'),mode=$('motionPlot').value||'x',unit=trace.unit,vel=unit==='C'?'A':unit+'/s',label=trace.label||'Coordinate';
 const sets=trace.series.map(s=>s.rows.map(row=>motionCoordinates(row,mode)));
 const points=sets.flat(),xb=mode==='phase'?bounds(points.map(a=>a[0])):[0,trace.duration],yb=bounds(points.map(a=>a[1]));
 const xlabel=mode==='phase'?label+' ('+unit+')':'Time (s)',ylabel=mode==='energy'?'Stored energy (J)':mode==='phase'||mode==='v'?'Rate ('+vel+')':label+' ('+unit+')';
 svg.replaceChildren();node(svg,'title',{},ylabel+' versus '+xlabel);
 const {sx,sy}=axes(svg,xb,yb,xlabel,ylabel,{width:330,height:235});
 motionAxis={sx,sy,mode};sets.forEach((set,i)=>poly(svg,set.map(([x,y])=>[sx(x),sy(y)]),palette[i],2));
 motionCursor=node(svg,'g');drawMotionCursor();
}
function drawMotionCursor(){
 if(!trace||!motionAxis||!motionCursor)return;
 const idx=Math.max(0,Math.min(trace.series[0].rows.length-1,Number($('motionTime').value)||0)),{sx,sy,mode}=motionAxis;
 const t=trace.series[0].rows[idx][0];$('motionTimeOut').textContent=format(t)+' s';motionCursor.replaceChildren();
 if(mode!=='phase')line(motionCursor,sx(t),29,sx(t),192,'#8798a4',1,'3 3');
 const boxes=[];
 for(const [i,s] of trace.series.entries()){
  const row=s.rows[idx],xy=motionCoordinates(row,mode);
  node(motionCursor,'circle',{cx:sx(xy[0]),cy:sy(xy[1]),r:4.5,fill:palette[i],stroke:'white','stroke-width':1.2});
  const card=element('div',undefined,'result');
  card.append(element('small',s.name),element('strong',format(row[1])+' '+trace.unit),element('small','Rate: '+format(row[2])+' '+(trace.unit==='C'?'A':trace.unit+'/s')),element('small','Energy: '+format(row[3])+' J'));boxes.push(card);
 }
 $('motionReadout').replaceChildren(...boxes);drawPhysical2(idx);
}
function drawPhysical2(idx){
 const svg=$('physicalMotion'),note=$('physicalMotionNote');svg.replaceChildren();
 const n=Number(ex.id.slice(-2)),springIds=[1,13,15,16,17,18,19,20,22,24,44,45,46,47,48,54,55],pendIds=[25,37,42],obliqueIds=[31,32],known=springIds.includes(n)||pendIds.includes(n)||obliqueIds.includes(n)||[9,23,34,35,39].includes(n);
 if(!known){svg.setAttribute('hidden','');note.hidden=true;return}
 svg.removeAttribute('hidden');note.hidden=false;
 const series=trace.series,scale=27/Math.max(1e-8,...series.flatMap(s=>s.rows.map(r=>Math.abs(r[1]))));
 node(svg,'title',{},'Illustrative instantaneous configuration');
 const block=(x,y,label,w=42,h=28)=>{node(svg,'rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:3,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});text(svg,x,y+4,label,{'text-anchor':'middle','font-size':10})};
 if(n===9){
  const x=series[0].rows[idx][1],extent=Math.max(p.a,...series[0].rows.map(r=>Math.abs(r[1]))),g=125/extent,X=160+g*x;
  line(svg,15,112,315,112,'#647a8a',2);for(const b of [-p.a,p.a])line(svg,160+g*b,45,160+g*b,145,'#8798a4',1,'4 4');
  node(svg,'circle',{cx:X,cy:101,r:10,fill:'#14748d'});text(svg,160,28,'Finite-well coordinate',{'text-anchor':'middle'});text(svg,160,167,'x = '+format(x)+' m',{'text-anchor':'middle'});
  note.textContent='Dashed lines mark the well boundaries ±a; position is scaled to include any escaping trajectory. The energy graph gives the conserved total energy.';
 }else if(n===23){
  const q=series[0].rows[idx][1],J=p.I+p.m*p.a*p.a,ze=p.m*G*p.a/(p.k*p.b),R=45,rr=R*Math.min(p.a,p.b)/Math.max(p.a,p.b),rA=p.a>=p.b?R:rr,rB=p.b>=p.a?R:rr,g=23/(Math.max(1,p.b/p.a)*Math.max(1e-8,...series[0].rows.map(r=>Math.abs(r[1]))));
  node(svg,'circle',{cx:160,cy:52,r:R,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});node(svg,'circle',{cx:160,cy:52,r:rr,fill:'none',stroke:'#647a8a'});line(svg,160,52,160+R*Math.sin(q),52-R*Math.cos(q),'#14748d',2);
  const X=160-rA,Y=129+g*q,xx=160+rB,yy=116-g*q*p.b/p.a;
  line(svg,X,52,X,Y-14);block(X,Y,'m');line(svg,xx,52,xx,yy);connector(svg,'S',xx,yy,xx,185,'k');line(svg,xx-25,185,xx+25,185,'#647a8a',3);
  note.textContent='Opposite rope winding, with illustrative amplified movement. Spring extension = '+format(ze+p.b*q)+' m; hanging rope tension = '+format(p.m*(G+p.a*p.k*p.b*p.b*q/J))+' N.';
 }else if(obliqueIds.includes(n)){
  const x=series[0].rows[idx][1],max=Math.max(p.h,...series[0].rows.map(r=>Math.abs(r[1]))),g=85/max,X=160+g*x,Y=85,H=g*p.h;
  line(svg,15,Y+17,315,Y+17);line(svg,160,5,160,175,'#8798a4',1,'4 4');
  const top=Math.max(8,Y-H),bottom=Math.min(168,Y+H);connector(svg,'S',160,top,X,Y,'k');if(n===32)connector(svg,'S',160,bottom,X,Y,'k');block(X,Y,'m',30,26);
  note.textContent='Exact nonlinear coordinate motion; spring geometry is scaled to fit the diagram.';
 }else if(pendIds.includes(n)){
  const q=series[0].rows[idx][1];
  if(n===37){
   const cy=92,R=73,x=160+R*Math.sin(q),y=cy+R*Math.cos(q);node(svg,'circle',{cx:160,cy,r:R,fill:'#edf5f8',stroke:'#14748d','stroke-width':2});line(svg,160,cy,160,cy+R,'#8798a4',1,'4 4');line(svg,160,cy,x,y,'#647a8a');node(svg,'circle',{cx:x,cy:y,r:8,fill:'#14748d'});text(svg,x+12,y,'m');note.textContent='Exact nonlinear bead motion on a bilateral circular guide; the checkpoint period is the linear approximation.';
  }else if(n===25){
   const O=[160,24],L=143,tip=[O[0]+L*Math.sin(q),O[1]+L*Math.cos(q)],a=p.a/p.l;
   line(svg,125,O[1],195,O[1],'#647a8a',3);line(svg,...O,...tip,'#14748d',5);node(svg,'circle',{cx:O[0]+.5*(tip[0]-O[0]),cy:O[1]+.5*(tip[1]-O[1]),r:4,fill:'#a66d23'});node(svg,'circle',{cx:O[0]+a*(tip[0]-O[0]),cy:O[1]+a*(tip[1]-O[1]),r:9,fill:'#14748d'});text(svg,15,190,'M: uniform rod; m: attached mass');note.textContent='Linearized physical-pendulum motion; the attached point mass is placed using a/L, and the orange point marks the rod centre of mass.';
  }else{
   const cy=95,L=76,x=160+L*Math.sin(q),y=cy+L*Math.cos(q);
   line(svg,125,cy,195,cy,'#647a8a',3);line(svg,160,cy,160,cy+L,'#8798a4',1,'4 4');line(svg,160,cy,x,y,'#14748d',3);node(svg,'circle',{cx:x,cy:y,r:10,fill:'#14748d'});text(svg,x+13,y+4,'m');note.textContent='Exact nonlinear angular motion in radians, with an illustrative rod length.';
  }
 }else if(n===34){
  const x=series[0].rows[idx][1]*scale;poly(svg,[[70,15],[70,155],[250,155],[250,15]],'#647a8a',3);poly(svg,[[94,15],[94,131],[226,131],[226,15]],'#647a8a',3);
  poly(svg,[[82,70-x],[82,143],[238,143],[238,70+x]],'#14748d',19);line(svg,68,70-x,96,70-x,'#14748d',2);line(svg,224,70+x,252,70+x,'#14748d',2);
  note.textContent='The two free surfaces move in opposite directions with equal displacement magnitudes. Motion is amplified.';
 }else if(n===35){
  series.forEach((s,i)=>{const X=85+i*160,Y=77+s.rows[idx][1]*scale;node(svg,'rect',{x:X-42,y:Y,width:84,height:83-Y+69,fill:'#e9f3f6'});poly(svg,[[X-42,28],[X-42,155],[X+42,155],[X+42,28]],'#647a8a',2);block(X,Y,'piston',84,17);text(svg,X,18,s.name,{'text-anchor':'middle','font-size':10})});
  note.textContent='Positive displacement compresses the gas. Both linearized thermodynamic models use the same initial displacement.';
 }else if(n===39){
  const re=p.l0/(1-p.f*p.f),x=series[0].rows[idx][1],g=125/Math.max(re+.03,.04),X=22+g*(re+x);
  line(svg,22,80,305,80,'#647a8a',4);connector(svg,'S',22,80,X,80,'k');block(X,80,'m',24,24);text(svg,18,145,'Radius = '+format(re+x)+' m');
  note.textContent='Radial motion in the rotating frame, not the inertial path. The equilibrium radius is included.';
 }else{
  const count=series.length;
  for(const [i,s] of series.entries()){
   const y=count===1?89:39+i*53,X=185+s.rows[idx][1]*scale,rolling=n===13||n===24,vertical=n===18;
   if(vertical){const Y=86+s.rows[idx][1]*scale;line(svg,100,15,230,15,'#647a8a',3);connector(svg,'S',165,15,165,Y-14,'k');block(165,Y,'m');line(svg,110,86,225,86,'#8798a4',1,'4 4');continue}
   line(svg,16,y+17,307,y+17);line(svg,16,y-17,16,y+17);line(svg,185,y-19,185,y+18,'#8798a4',1,'4 4');connector(svg,'S',16,y,X-21,y,'');
   if(rolling){node(svg,'circle',{cx:X,cy:y,r:17,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});const a=s.rows[idx][1]/p.R;line(svg,X,y,X+16*Math.sin(a),y-16*Math.cos(a),'#14748d',2)}
   else block(X,y,'m');
   if(n===13||n>=44&&n<=48)connector(svg,'H',16,y+12,X-21,y+12,'');
   text(svg,260,y-4,count>1?s.name:'',{'text-anchor':'middle','font-size':9});
  }
  note.textContent='Reduced-coordinate motion, with a common amplified displacement scale and a dashed equilibrium reference. Equivalent elements represent the original configuration; the original schematic defines the actual geometry.';
 }
}
function tickMotion(now){
 const end=Number($('motionTime').max),idx=Math.min(end,Math.round(playIndex+(now-playStart)*end/10000));
 $('motionTime').value=String(idx);drawMotionCursor();if(idx>=end){stopMotion();return}animation=requestAnimationFrame(tickMotion);
}
$('motionTime').addEventListener('input',()=>{stopMotion();drawMotionCursor()});
$('motionPlot').addEventListener('change',()=>{stopMotion();drawMotion()});
$('motionReset').addEventListener('click',()=>{stopMotion();$('motionTime').value='0';drawMotionCursor()});
$('motionPlay').addEventListener('click',()=>{if(!trace)return;if(animation!==null){stopMotion();return}if(Number($('motionTime').value)>=Number($('motionTime').max))$('motionTime').value='0';playIndex=Number($('motionTime').value);playStart=performance.now();$('motionPlay').textContent='Pause';$('motionPlay').setAttribute('aria-pressed','true');animation=requestAnimationFrame(tickMotion)});
$('motionDetails').addEventListener('toggle',()=>{if(!$('motionDetails').open)stopMotion()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMotion()});
function refreshProgress(){const n=completed.size;$('progress').textContent=n+' of 60 exercises numerically checked';$('progressBar').value=n;for(const a of $('list').querySelectorAll('a')){const e=all.find(x=>x.id===a.dataset.id);a.textContent=(completed.has(e.id)?'✓ ':'')+e.id+' · '+e.title;a.classList.toggle('done',completed.has(e.id))}}
function makeList(){const root=$('list');root.replaceChildren();for(const e of all){const a=element('a',e.id+' · '+e.title);a.href='#'+e.id;a.dataset.id=e.id;if(e===ex)a.setAttribute('aria-current','page');root.append(a)}refreshProgress();filter()}
function filter(){const q=$('filter').value.toLowerCase().trim();for(const a of $('list').querySelectorAll('a'))a.hidden=!a.textContent.toLowerCase().includes(q)}
function clearAnswers(){for(const input of $('fields').querySelectorAll('input'))input.value='';for(const feedback of $('fields').querySelectorAll('small')){feedback.textContent='';feedback.className=''}$('feedback').textContent=''}
function populateList(id,values){$(id).replaceChildren(...values.map(s=>element('li',s)))}
function update(){
 const vals=ex.solve(p);if(vals.length!==ex.checks.length||!vals.every(Number.isFinite))throw new Error('Nonfinite exercise result '+ex.id);
 $('given').textContent=ex.params.map(d=>d.label+' = '+format(p[d.key])+(d.unit?' '+d.unit:'')).join(' · ');
 for(const d of ex.params){$('out-'+d.key).textContent=format(p[d.key])+' '+d.unit;$('param-'+d.key).value=String(p[d.key])}
 $('results').replaceChildren(...ex.checks.map((a,i)=>{const box=element('div',undefined,'result');box.append(element('small',a[0]),element('strong',format(vals[i])+(a[1]?' '+a[1]:'')));return box}));
 drawDiagram();drawGraph();updateMotion();
}
function drawGraph(){
 const svg=$('graph'),d=ex.params[Number($('sweep').value)||0],index=Number($('quantity').value)||0;if(!d)return;
 const discrete=d.key==='model'||d.key==='N',samples=Array.from({length:discrete?Math.round((d.max-d.min)/d.step)+1:81},(_,i)=>{const x=discrete?d.min+i*d.step:d.min+(d.max-d.min)*i/80;return[x,ex.solve({...p,[d.key]:x})[index]]});
 const v=ex.solve(p)[index],ys=samples.map(a=>a[1]).concat(v);let lo=Math.min(...ys),hi=Math.max(...ys);const pad=(hi-lo)*.07||Math.max(1,Math.abs(lo)*.1);lo-=pad;hi+=pad;
 const sx=x=>55+(x-d.min)/(d.max-d.min)*260,sy=y=>175-(y-lo)/(hi-lo)*150;
 svg.replaceChildren();node(svg,'title',{},ex.checks[index][0]+' versus '+d.label);
 for(let i=0;i<=4;i++){const y=lo+(hi-lo)*i/4;line(svg,55,sy(y),315,sy(y),'#dce5ee',1);text(svg,49,sy(y)+3,format(y),{'text-anchor':'end','font-size':9});if(!discrete){const x=d.min+(d.max-d.min)*i/4;text(svg,sx(x),190,format(x),{'text-anchor':'middle','font-size':9})}}if(discrete)for(const [x] of samples)text(svg,sx(x),190,format(x),{'text-anchor':'middle','font-size':9});
 line(svg,55,25,55,175);line(svg,55,175,315,175);if(discrete){for(const [x,y] of samples)node(svg,'circle',{cx:sx(x),cy:sy(y),r:4,fill:'#14748d'})}else poly(svg,samples.map(([x,y])=>[sx(x),sy(y)]),'#14748d',2.5);node(svg,'circle',{cx:sx(p[d.key]),cy:sy(v),r:5,fill:'#a66d23',stroke:'white','stroke-width':1.2});
 text(svg,55,14,ex.checks[index][0]+(ex.checks[index][1]?' ('+ex.checks[index][1]+')':''),{'font-size':10});text(svg,185,209,d.label+(d.unit?' ('+d.unit+')':''),{'text-anchor':'middle','font-size':10});
 $('graphText').textContent='At '+d.label+' = '+format(p[d.key])+' '+d.unit+', '+ex.checks[index][0].toLowerCase()+' = '+format(v)+' '+ex.checks[index][1]+'.';
}
function option(text,value){const o=element('option',text);o.value=String(value);return o}
function load(id){
 stopMotion();if(ex)noteMemory[ex.id]=$('notes').value;ex=exercises.find(e=>e.id===id)||exercises[0];p=Object.fromEntries(ex.params.map(d=>[d.key,d.value]));
 $('number').textContent=ex.id+' · '+ex.level;$('title').textContent=ex.title;$('statement').textContent=ex.statement;$('theory').textContent=ex.theory;$('notes').value=noteMemory[ex.id]||'';
 populateList('questions',ex.questions);populateList('steps',ex.solution);$('solution').open=false;$('explore').open=false;$('motionDetails').open=false;
 const hints=[ex.theory,ex.solution[0],ex.solution[1]];
 $('hints').replaceChildren(...hints.map((s,i)=>{const d=element('details');d.append(element('summary',['Hint 1 — Modelling principle','Hint 2 — Coordinates and energy','Hint 3 — Next derivation step'][i]),element('p',s));return d}));
 $('params').replaceChildren(...ex.params.map(d=>{const div=element('div',undefined,'parameter'),label=element('label',d.label+' · '),out=element('output');out.id='out-'+d.key;label.htmlFor='param-'+d.key;label.append(out);const input=element('input');input.type='range';input.id='param-'+d.key;input.min=d.min;input.max=d.max;input.step=d.step;input.value=d.value;input.addEventListener('input',()=>{p[d.key]=Number(input.value);clearAnswers();$('solution').open=false;update()});div.append(label,input);return div}));
 $('fields').replaceChildren(...ex.checks.map((a,i)=>{const label=element('label',a[0]+(a[1]?' ('+a[1]+')':'')),input=element('input'),f=element('small');input.id='answer-'+i;input.name='answer-'+i;input.type='number';input.required=true;input.step=a[2]?'1':'any';f.id='feedback-'+i;input.setAttribute('aria-describedby',f.id);label.append(input,f);return label}));
 $('sweep').replaceChildren(...ex.params.map((d,i)=>option(d.label,i)));$('quantity').replaceChildren(...ex.checks.map((a,i)=>option(a[0],i)));
 // Prefer the first quantitative (not discrete coordinate-count) result.
 $('quantity').value=String(Math.max(0,ex.checks.findIndex(a=>!a[2])));
 clearAnswers();makeList();$('prev').disabled=ex.id===all[0].id;$('next').disabled=ex.id===all.at(-1).id;update();
}
function navigate(delta){const i=all.findIndex(e=>e.id===ex.id)+delta;if(i>=0&&i<all.length)location.hash=all[i].id}
function reset(random){for(const d of ex.params){const n=Math.round((d.max-d.min)/d.step);p[d.key]=random?Number((d.min+Math.floor(Math.random()*(n+1))*d.step).toFixed(10)):d.value}clearAnswers();$('solution').open=false;update()}
$('filter').addEventListener('input',filter);$('prev').addEventListener('click',()=>navigate(-1));$('next').addEventListener('click',()=>navigate(1));$('reset').addEventListener('click',()=>reset(false));$('variant').addEventListener('click',()=>reset(true));$('clearAnswers').addEventListener('click',clearAnswers);
$('sweep').addEventListener('change',drawGraph);$('quantity').addEventListener('change',drawGraph);
$('answers').addEventListener('submit',e=>{e.preventDefault();const expected=ex.solve(p);let count=0;
 ex.checks.forEach((a,i)=>{const raw=$('answer-'+i).value.trim(),v=Number(raw),t=expected[i],ok=raw!==''&&Number.isFinite(v)&&(a[2]?v===t:Math.abs(v-t)<=Math.max(.000001,.01*Math.abs(t)));const f=$('feedback-'+i);f.textContent=ok?'Correct':'Check your derivation, units and sign';f.className=ok?'ok':'bad';if(ok)count++});
 $('feedback').textContent=count+' of '+expected.length+' correct. '+(count===expected.length?'Numerical checks complete; compare the full derivation with your work.':'Use the hints and try again.');
 if(count===expected.length){completed.add(ex.id);try{localStorage.setItem(key(ex.id),'yes')}catch(err){}refreshProgress()}
});
$('clearProgress').addEventListener('click',()=>{if(!confirm('Clear all Chapter 2 numerical completion flags and in-session working notes?'))return;for(const e of all){try{localStorage.removeItem(key(e.id))}catch(err){}}completed.clear();noteMemory={};$('notes').value='';clearAnswers();refreshProgress()});
window.addEventListener('hashchange',()=>{if(all.some(e=>e.id===location.hash.slice(1))){load(location.hash.slice(1));$('problem').focus()}});
window.addEventListener('storage',e=>{if(e.key===null||e.key.startsWith(prefix)){completed.clear();for(const e of all){try{if(localStorage.getItem(key(e.id))==='yes')completed.add(e.id)}catch(err){}}refreshProgress()}});
load(location.hash.slice(1));
