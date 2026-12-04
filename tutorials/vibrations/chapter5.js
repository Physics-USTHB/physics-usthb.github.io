'use strict';
// The exercise data are static authored JavaScript; no runtime evaluation of student input.
const exercises=[...chapter5A,...chapter5B];
const $=id=>document.getElementById(id), NS='http://www.w3.org/2000/svg';
const all=exercises, prefix='physics-usthb:vibrations:';
const key=id=>prefix+id.toLowerCase()+':mastered';
let ex=exercises[0], p={}, noteMemory={}, completed=new Set();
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


function drawDiagram(){
 const svg=$('diagram');$('potentialGraph').setAttribute('hidden','');svg.setAttribute('viewBox','0 0 320 235');svg.replaceChildren();node(svg,'title',{id:'diagramTitle'},ex.title);node(svg,'desc',{id:'diagramDesc'},'Configuration for '+ex.title);
 schematic(svg,ex.diagram);$('diagramNote').textContent='Original illustrative schematic. The statement defines the coordinate signs, constraints and physical parameters.';
}
function matString(a){return '['+format(a[0])+', '+format(a[1])+'; '+format(a[1])+', '+format(a[2])+']'}
function updateModes(){
 const d=ex.build(p),m=modes2(d),svg=$('modeGraph');svg.replaceChildren();node(svg,'title',{},'Reference undamped modes');
 const boxes=[['M — inertia coefficients',matString(d.M)],['K — restoring coefficients',matString(d.K)],['C — damping coefficients',matString(d.C)],['Coordinate units',d.names.map((n,i)=>n+' ('+d.units[i]+')').join(', ')]].map(([a,b])=>{const box=element('div',undefined,'result');box.append(element('small',a),element('strong',b));return box});
 $('matrixReadout').replaceChildren(...boxes);
 for(let j=0;j<2;j++){
  const u=m.vectors[j],max=Math.max(...u.map(Math.abs)),center=165,y=29+j*110;
  text(svg,12,y,'Mode '+(j+1)+' · ω = '+format(m.w[j])+' rad/s',{'font-weight':700,'font-size':12});
  for(let i=0;i<2;i++){const val=u[i]/max,Y=y+25+30*i;line(svg,57,Y,273,Y,'#dce5ee',1);line(svg,center,Y-9,center,Y+9,'#647a8a',1);line(svg,center,Y,center+val*103,Y,palette[i],7);node(svg,'circle',{cx:center+val*103,cy:Y,r:4,fill:palette[i]});text(svg,10,Y+4,d.names[i],{'font-size':11});text(svg,281,Y+4,format(val),{'font-size':9})}
 }
 $('modeNote').textContent=(m.repeated?'Repeated reference frequency: the displayed orthonormal basis is one of many. ':m.w[0]<1e-8?'The first mode is rigid or neutral motion (zero frequency). ': 'Distinct reference modes are orthogonal with respect to M. ')+(d.C.some(x=>x!==0)?'Damping can mix the reference modes. The spatial forcing determines which modes participate.':'With no damping, the force projection on each mode determines its excitation.');
}
let trace=null,animation=null,playStart=0,playIndex=0,motionAxis=null,motionCursor=null;
function stopMotion(){
 if(animation!==null){cancelAnimationFrame(animation);animation=null}
 $('motionPlay').textContent='Play';$('motionPlay').setAttribute('aria-pressed','false');
}

function updateMotion(){
 stopMotion();$('motionTime').value='0';$('motionPanel').hidden=false;
 const d=ex.build(p),Q=phasor5(d),choice=$('initialMode').value||'rest';
 if(!Q&&choice==='steady')$('initialMode').value='rest';
 trace=trace5(d,Q&&choice==='steady'?'steady':'rest');
 $('motionTime').max=String(trace.rows.length-1);
 $('motionNote').textContent=!Q?'At this singular undamped frequency the selected input drives a resonant mode. No bounded harmonic solution exists; playback integrates the motion from rest.':choice==='steady'?'Exact harmonic particular motion initialized in its stationary state. In an undamped system other initial conditions retain free motion.':'Full coupled RK4 response from rest, including the free transient. Energy can increase due to external work; for prescribed supports, plotted energy is the quadratic equivalent-coordinate energy.';
 if(d.mounts)$('motionNote').textContent+=' Select physical energy or physical input and dissipation to include the work of moving supports.';
 if(ex.id==='V05-19'){const reactions=trace.rows.map(r=>(p.ms+p.mu)*G+p.kt*(r[2]-p.Y*Math.cos(d.Om*r[0]))+p.cu*(r[4]+p.Y*d.Om*Math.sin(d.Om*r[0]))),minimum=Math.min(...reactions);$('motionNote').textContent+=' Minimum sampled tire reaction: '+format(minimum)+' N. '+(minimum<=0?'Contact is lost in the linear prediction; this is not a valid unilateral road-contact trajectory.':'Sampled reactions are positive; this is not a proof of continuous contact between samples.')}
 $('motionLegend').replaceChildren();drawMotion();
}
function updateFrequency(){
 const d=ex.build(p),absorber=[21,22,23,24,26,27,39].includes(Number(ex.id.slice(-2)));
 let mode=$('frequencyPlot').value||'amp1';if(mode==='ratio'&&!absorber){mode='amp1';$('frequencyPlot').value=mode}
 for(const o of $('frequencyPlot').querySelectorAll('option'))if(o.value==='ratio')o.disabled=!absorber;
 const i=mode.endsWith('2')?1:0,phase=mode.startsWith('phase'),power=mode==='power',physical=mode==='physical',ratio=mode==='ratio',samples=sweep5(ex,p);
 const bare=w=>zd5(d.f[0],[p.k-p.m*w*w,w*(p.c||((p.b||0)*p.m))]);
 const val=(w,q)=>!q?null:physical?physicalMean5({...d,Om:w},q):ratio?(bare(w)?zn5(q[0])/zn5(bare(w)):0):power?power5({...d,Om:w},q):phase?(zn5(q[i])<=1e-12?null:phase5(q[i])):zn5(q[i]);
 const rows=samples.map(s=>[s.w,val(s.w,s.q)]),valid=rows.filter(r=>r[1]!==null&&Number.isFinite(r[1]));
 const svg=$('frequencyGraph');svg.replaceChildren();node(svg,'title',{},'Coupled frequency response');
 const label=physical?'Physical mean dissipation (W)':ratio?'Primary amplitude / bare amplitude':power?'Equivalent-coordinate loss (W)':d.names[i]+(phase?' phase (°)':' amplitude ('+d.units[i]+')');
 const hi=Math.max(...valid.map(r=>r[1]),ratio?1:1e-12),yb=phase?[-180,180]:[0,hi*1.08],xmax=rows.at(-1)[0];
 const {sx,sy}=axes(svg,[0,xmax],yb,'Excitation Ω (rad/s)',label,{width:330,height:235});
 for(const w of modes2(d).w){line(svg,sx(w),29,sx(w),192,'#8798a4',1,'3 3')}
 if(ratio)line(svg,sx(0),sy(1),sx(xmax),sy(1),'#8798a4',1,'4 4');
 let pts=[],last=null;
 function flush(){if(pts.length>1)poly(svg,pts,'#14748d',2);pts=[]}
 for(const [w,v] of rows){
  if(v===null||!Number.isFinite(v)){flush();last=null;continue}
  if(phase&&last!==null&&Math.abs(v-last)>180)flush();
  pts.push([sx(w),sy(v)]);last=v;
 }flush();
 const Q=phasor5(d),v=val(d.Om,Q);
 if(v!==null&&Number.isFinite(v)){node(svg,'circle',{cx:sx(d.Om),cy:sy(v),r:5,fill:'#a66d23',stroke:'white','stroke-width':1});}
 $('frequencyReadout').textContent='Selected Ω = '+format(d.Om)+' rad/s. '+(!Q?'Singular dynamic stiffness: no bounded response is assigned.':v===null?'Phase undefined at zero amplitude.':label+' = '+format(v))+'. '+(power?'For moving supports this is the equivalent-coordinate quadratic loss, not the physical mount dissipation relative to the moving support.':'');
 const read=[0,1].map(i=>{const b=element('div',undefined,'result'),unit=d.units[i],a=Q&&Q[i];b.append(element('small',d.names[i]+' harmonic phasor'),element('strong',a?format(a[0])+' '+(a[1]<0?'−':'+')+' '+format(Math.abs(a[1]))+'i '+unit:'Undefined'),element('small',a?'Amplitude '+format(zn5(a))+' '+unit+' · phase '+(zn5(a)<=1e-12?'undefined':format(phase5(a))+'°'):'Driven resonant mode'));return b});
 $('phasorReadout').replaceChildren(...read);
}
$('frequencyPlot').addEventListener('change',updateFrequency);
function drawMotion(){
 if(!trace)return;
 const svg=$('motionGraph'),mode=$('motionPlot').value||'q1',d=trace.model,rows=trace.rows,phase=mode.startsWith('phase'),i=mode.endsWith('2')?1:0,u=d.units[i],rate=u==='C'?'A':u+'/s';
 let sets,xlabel,ylabel;
 if(mode==='energy'){sets=[5,6,7].map(j=>rows.map(r=>[r[0],r[j]]));xlabel='Time (s)';ylabel='Quadratic coordinate energy (J)'}
 else if(mode==='physicalEnergy'||mode==='balance'){const b=rows.map(r=>balance5(d,r[0],r.slice(1,3),r.slice(3,5)));sets=mode==='balance'?['input','loss'].map(k=>rows.map((r,j)=>[r[0],b[j][k]])):[rows.map((r,j)=>[r[0],b[j].energy])];xlabel='Time (s)';ylabel=mode==='balance'?'Power (W)':'Physical energy (J)'}
 else if(mode==='compare'){const same=d.units[0]===d.units[1],scale=[0,1].map(i=>same?1:Math.max(1e-12,...rows.map(r=>Math.abs(r[1+i]))));sets=[0,1].map(i=>rows.map(r=>[r[0],r[1+i]/scale[i]]));xlabel='Time (s)';ylabel=same?'Coordinates ('+d.units[0]+')':'Coordinates / separate peak magnitudes'}
 else if(phase){sets=[rows.map(r=>[r[1+i],r[3+i]])];xlabel=d.names[i]+' ('+u+')';ylabel='Rate ('+rate+')'}
 else {const j=mode.startsWith('v')?3+i:1+i;sets=[rows.map(r=>[r[0],r[j]])];xlabel='Time (s)';ylabel=mode.startsWith('v')?'Rate of '+d.names[i]+' ('+rate+')':d.names[i]+' ('+u+')'}
 const points=sets.flat(),xb=phase?bounds(points.map(a=>a[0])):[0,trace.duration],yb=bounds(points.map(a=>a[1]));
 svg.replaceChildren();node(svg,'title',{},ylabel+' versus '+xlabel);
 const {sx,sy}=axes(svg,xb,yb,xlabel,ylabel,{width:330,height:235});motionAxis={sx,sy,mode,sets};
 sets.forEach((set,j)=>poly(svg,set.map(([x,y])=>[sx(x),sy(y)]),palette[j],2));
 $('motionLegend').replaceChildren(...(mode==='energy'?['Kinetic','Potential','Total']:mode==='balance'?['Input power','Dissipated power']:mode==='compare'?d.names:[ylabel]).map((s,j)=>{const tag=element('span',s);tag.style.color=palette[j];return tag}));
 motionCursor=node(svg,'g');drawMotionCursor();
}

function drawPhysical(row){
 const svg=$('physicalMotion'),note=$('physicalMotionNote'),n=Number(ex.id.slice(-2)),d=trace.model;
 const chains=[3,4,5,6,7,8,9,16,20,25,28,29,30,31,36,37,38],absorbers=[21,22,23,24,26,27,39];
 const known=chains.includes(n)||absorbers.includes(n)||[1,2,10,11,12,13,14,15,17,18,19,34,35,40].includes(n);
 if(known)svg.removeAttribute('hidden');else svg.setAttribute('hidden','');note.hidden=!known;svg.replaceChildren();if(!known)return;
 node(svg,'title',{},'Illustrative moving physical configuration');
 const q1=row[1],q2=row[2],max=Math.max(.001,...trace.rows.map(r=>Math.max(Math.abs(r[1]),Math.abs(r[2])))),gain=20/max;
 const block=(x,y,label,w=44,h=36)=>{node(svg,'rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:3,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});text(svg,x,y+4,label,{'text-anchor':'middle'})};
 const ball=(x,y,label)=>{node(svg,'circle',{cx:x,cy:y,r:11,fill:'#14748d',stroke:'white','stroke-width':1.3});text(svg,x+14,y+4,label)};
 const pivot=(x,y)=>node(svg,'circle',{cx:x,cy:y,r:4,fill:'#142b40'});
 const rod=(x,y,L,a)=>{const X=x+L*Math.sin(a),Y=y+L*Math.cos(a);line(svg,x,y,X,Y,'#14748d',3);return[X,Y]};
 const ground=y=>line(svg,12,y,318,y,'#647a8a',3);
 if(chains.includes(n)||absorbers.includes(n)){
  const x=98+gain*q1,y=232+gain*q2,cy=100,isA=absorbers.includes(n);
  ground(129);line(svg,14,57,14,129,'#647a8a',3);connector(svg,'S',14,cy,x-23,cy,isA?'k':'k₁');
  if(!isA){line(svg,316,57,316,129,'#647a8a',3);connector(svg,'S',y+23,cy,316,cy,'k₂')}
  if(n===16){for(const [j,X] of [x,y].entries()){node(svg,'circle',{cx:X,cy,r:29,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});line(svg,X,cy,X+29*Math.sin(gain*row[j+1]/29),cy-29*Math.cos(gain*row[j+1]/29),'#14748d',2);pivot(X,cy)}}
  else{block(x,cy,isA?'m':'m₁');block(y,cy,isA?'m_a':'m₂')}
  connector(svg,'S',x+23,cy,y-23,cy,isA?'k_a':'k_c');
  if(d.C[1]<0)connector(svg,'H',x+23,cy+13,y-23,cy+13,'');
  const g1=d.C[0]+d.C[1],g2=d.C[2]+d.C[1];if(g1>0)connector(svg,'H',14,cy+13,x-23,cy+13,'');if(g2>0&&!isA)connector(svg,'H',y+23,cy+13,316,cy+13,'');
  const F=forceAt5(d,row[0]),fm=Math.max(1e-12,...d.f.map(zn5));for(const [j,X] of [x,y].entries()){if(Math.abs(F[j])>1e-6*fm){arrow(svg,X,46,X+40*F[j]/fm,46,'#a66d23');text(svg,X-9,31,'F'+(j+1))}}
  note.textContent='Amplified displacement and instantaneous force direction. Springs and dampers are schematic; rolling rotation uses the drawing scale.';
 }else if([2,12,13].includes(n)){
  if(n===2){line(svg,35,20,295,20);pivot(90,20);pivot(240,20);const scale=116/Math.max(p.l1,p.l2),a=rod(90,20,scale*p.l1,q1),b=rod(240,20,scale*p.l2,q2);ball(...a,'1');ball(...b,'2');connector(svg,'S',...a,...b,'k_c')}
  else if(n===12){pivot(155,12);const scale=135/(p.l1+p.l2),a=rod(155,18,scale*p.l1,q1),b=rod(...a,scale*p.l2,q2);ball(...a,'1');ball(...b,'2')}
  else{const x=155+gain*q1;ground(58);block(x,37,'M',72,30);connector(svg,'S',12,37,x-36,37,'k');pivot(x,54);ball(...rod(x,54,105,q2),'m')}
  note.textContent='Illustrative pendulum motion with calculated angular coordinates in radians. The small-angle model is reliable only at small amplitudes; cart motion is amplified.';
 }else if([14,15].includes(n)){
  for(const [i,X] of [96,234].entries()){node(svg,'circle',{cx:X,cy:88,r:47,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});line(svg,X,88,X-43*Math.sin(row[i+1]),88-43*Math.cos(row[i+1]),palette[i],3);pivot(X,88);text(svg,X-12,149,'θ'+(i+1))}
  line(svg,143,88,187,88);note.textContent='Rotor angular indicators; the shaft or gear mesh is shown schematically, not as a rigid gear constraint.';
  }else if([10,11,35].includes(n)){
  const y1=p.Y*Math.cos(d.Om*row[0]),y2=p.Y*Math.cos(d.Om*row[0]+(n===11?rad(p.psi):0)),g=20/(max+p.Y),x=98+g*(q1+(n===35?y1:0)),y=232+g*(q2+(n===35?y2:0)),L=14+g*y1,R=316+g*y2;
  block(x,100,'m₁');block(y,100,'m₂');connector(svg,'S',L,94,x-22,94,'k₁');connector(svg,'H',L,113,x-22,113,'c₁');connector(svg,'S',x+22,100,y-22,100,'k_c');connector(svg,'S',y+22,94,R,94,'k₂');connector(svg,'H',y+22,113,R,113,'c₂');line(svg,L,58,L,135,'#647a8a',3);line(svg,R,58,R,135,'#647a8a',3);ground(135);note.textContent='Moving base paths and absolute mass positions. '+(n===35?'The plotted relative coordinates are converted by xᵢ=uᵢ+y.':'The supports move with the specified phase difference.');
 }else if(n===1||n===17){
  const vertical=n===1,O=vertical?[205,45]:[245,92],R=35,P=[O[0]+R*Math.sin(q2),O[1]-R*Math.cos(q2)];node(svg,'circle',{cx:O[0],cy:O[1],r:R,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});line(svg,...O,...P,'#14748d',2);pivot(...O);
  if(vertical){const Y=126+gain*q1,X=O[0]-R;block(X,Y,'m');line(svg,X,O[1],X,77);connector(svg,'S',X,77,X,Y-18,'k_c');connector(svg,'S',X,Y+18,X,173,'k₁');ground(173)}
  else{const X=90+gain*q1;block(X,112,'m');connector(svg,'S',12,112,X-22,112,'k₁');connector(svg,'S',X+22,112,O[0]-R,112,'k_c');ground(135)}
  note.textContent='Calculated compliant extension x−Rθ = '+format(q1-p.R*q2)+' m. Rotor and block are independent; connection geometry is schematic.';
 }else if(n===34){
  const Y=80-gain*q1,Y2=80+gain*q1,yp=97-gain*q2;poly(svg,[[30,25],[30,146],[130,146],[130,25]],'#647a8a',3);poly(svg,[[50,25],[50,126],[110,126],[110,25]],'#647a8a',3);poly(svg,[[40,Y2],[40,136],[120,136],[120,Y]],'#14748d',8);line(svg,111,Y,129,Y,'#a66d23',3);line(svg,120,Y,220,Y);connector(svg,'S',220,Y,220,yp+18,'k_c');block(220,yp,'m');connector(svg,'S',220,yp-18,220,12,'k');note.textContent='The liquid surfaces move oppositely, and the piston responds to the harmonic force; drawing uses an amplified scale.';
 }else if(n===19){
  const g=15/(max+p.Y),y1=37+g*q1,y2=103+g*q2,road=152+g*p.Y*Math.cos(d.Om*row[0]);block(165,y1,'m_s',100,24);block(165,y2,'m_u',65,22);connector(svg,'S',165,y1+12,165,y2-11,'k_s');connector(svg,'S',165,y2+11,165,road,'k_t');ground(road);note.textContent='Illustrative sprung mass, wheel and moving road; common amplified displacement scale.';
 }else{
  const cy=64+gain*q1,ar=p.a,br=n===40?p.b:p.a,scale=90/Math.max(ar,br),tilt=Math.max(-.3,Math.min(.3,q2)),a=[165-scale*ar,cy-scale*ar*tilt],b=[165+scale*br,cy+scale*br*tilt];poly(svg,[[a[0],a[1]-12],[b[0],b[1]-12],[b[0],b[1]+12],[a[0],a[1]+12],[a[0],a[1]-12]],'#14748d',3);
  for(const [j,A] of [a,b].entries()){const base=150+(n===40?gain*p.Y*Math.cos(d.Om*row[0]+(j?rad(p.psi):0)):0);connector(svg,'S',A[0],A[1]+12,A[0],base,'k'+(j+1));line(svg,A[0]-35,base,A[0]+35,base,'#647a8a',3)}
  note.textContent='Illustrative heave/pitch configuration, with amplified translation and bounded tilt.';
 }
}
function drawState(row){drawPhysical(row);
 const svg=$('stateGraph'),d=trace.model;svg.replaceChildren();node(svg,'title',{},'Instantaneous signed coordinates with separate scales');
 for(let i=0;i<2;i++){
  const max=Math.max(1e-12,...trace.rows.map(r=>Math.abs(r[1+i]))),y=33+i*49,X=165+row[1+i]/max*96;
  text(svg,10,y-13,d.names[i]+' ('+d.units[i]+')');line(svg,69,y,261,y,'#a6b9c6',2);line(svg,165,y-8,165,y+8,'#647a8a');line(svg,165,y,X,y,palette[i],5);node(svg,'circle',{cx:X,cy:y,r:7,fill:palette[i],stroke:'white','stroke-width':1.2});
  text(svg,165,y+20,'±'+format(max)+' '+d.units[i]+' scale',{'text-anchor':'middle','font-size':9});
 }
}
function drawMotionCursor(){
 if(!trace||!motionAxis||!motionCursor)return;
 const idx=Math.max(0,Math.min(trace.rows.length-1,Number($('motionTime').value)||0)),{sx,sy,mode,sets}=motionAxis,row=trace.rows[idx],d=trace.model;
 $('motionTimeOut').textContent=format(row[0])+' s';motionCursor.replaceChildren();
 if(!mode.startsWith('phase'))line(motionCursor,sx(row[0]),29,sx(row[0]),192,'#8798a4',1,'3 3');
 for(const [i,set] of sets.entries()){const xy=set[idx];node(motionCursor,'circle',{cx:sx(xy[0]),cy:sy(xy[1]),r:4.5,fill:palette[i],stroke:'white','stroke-width':1.2})}
 const boxes=[0,1].map(i=>{const box=element('div',undefined,'result'),unit=d.units[i];box.append(element('small',d.names[i]),element('strong',format(row[1+i])+' '+unit),element('small','Rate: '+format(row[3+i])+' '+(unit==='C'?'A':unit+'/s')));return box});
 const box=element('div',undefined,'result');box.append(element('small','Quadratic coordinate energy'),element('strong',format(row[7])+' J'),element('small','T = '+format(row[5])+' J · U = '+format(row[6])+' J'));boxes.push(box);
 $('motionReadout').replaceChildren(...boxes);drawState(row);
}
$('initialMode').addEventListener('change',updateMotion);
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
function refreshProgress(){const n=completed.size;$('progress').textContent=n+' of 40 exercises numerically checked';$('progressBar').value=n;for(const a of $('list').querySelectorAll('a')){const e=all.find(x=>x.id===a.dataset.id);a.textContent=(completed.has(e.id)?'✓ ':'')+e.id+' · '+e.title;a.classList.toggle('done',completed.has(e.id))}}
function makeList(){const root=$('list');root.replaceChildren();for(const e of all){const a=element('a',e.id+' · '+e.title);a.href='#'+e.id;a.dataset.id=e.id;if(e===ex)a.setAttribute('aria-current','page');root.append(a)}refreshProgress();filter()}
function filter(){const q=$('filter').value.toLowerCase().trim();for(const a of $('list').querySelectorAll('a'))a.hidden=!a.textContent.toLowerCase().includes(q)}
function clearAnswers(){for(const input of $('fields').querySelectorAll('input'))input.value='';for(const feedback of $('fields').querySelectorAll('small')){feedback.textContent='';feedback.className=''}$('feedback').textContent=''}
function populateList(id,values){$(id).replaceChildren(...values.map(s=>element('li',s)))}
function update(){
 const vals=ex.solve(p);if(vals.length!==ex.checks.length||!vals.every(Number.isFinite))throw new Error('Nonfinite exercise result '+ex.id);
 $('given').textContent=ex.params.map(d=>d.label+' = '+format(p[d.key])+(d.unit?' '+d.unit:'')).join(' · ');
 for(const d of ex.params){$('out-'+d.key).textContent=format(p[d.key])+' '+d.unit;$('param-'+d.key).value=String(p[d.key])}
 $('results').replaceChildren(...ex.checks.map((a,i)=>{const box=element('div',undefined,'result');box.append(element('small',a[0]),element('strong',format(vals[i])+(a[1]?' '+a[1]:'')));return box}));
 drawDiagram();drawGraph();updateModes();updateFrequency();updateMotion();
}
function drawGraph(){
 const svg=$('graph'),d=ex.params[Number($('sweep').value)||0],index=Number($('quantity').value)||0;if(!d)return;
 const samples=Array.from({length:81},(_,i)=>{const x=d.key==='model'||d.key==='N'?d.min+Math.round((d.max-d.min)*i/80):d.min+(d.max-d.min)*i/80;return[x,ex.solve({...p,[d.key]:x})[index]]});
 const v=ex.solve(p)[index],ys=samples.map(a=>a[1]).concat(v);let lo=Math.min(...ys),hi=Math.max(...ys);const pad=(hi-lo)*.07||Math.max(1,Math.abs(lo)*.1);lo-=pad;hi+=pad;
 const sx=x=>55+(x-d.min)/(d.max-d.min)*260,sy=y=>175-(y-lo)/(hi-lo)*150;
 svg.replaceChildren();node(svg,'title',{},ex.checks[index][0]+' versus '+d.label);
 for(let i=0;i<=4;i++){const y=lo+(hi-lo)*i/4;line(svg,55,sy(y),315,sy(y),'#dce5ee',1);text(svg,49,sy(y)+3,format(y),{'text-anchor':'end','font-size':9});const x=d.min+(d.max-d.min)*i/4;text(svg,sx(x),190,format(x),{'text-anchor':'middle','font-size':9})}
 line(svg,55,25,55,175);line(svg,55,175,315,175);poly(svg,samples.map(([x,y])=>[sx(x),sy(y)]),'#14748d',2.5);node(svg,'circle',{cx:sx(p[d.key]),cy:sy(v),r:5,fill:'#a66d23',stroke:'white','stroke-width':1.2});
 text(svg,55,14,ex.checks[index][0]+(ex.checks[index][1]?' ('+ex.checks[index][1]+')':''),{'font-size':10});text(svg,185,209,d.label+(d.unit?' ('+d.unit+')':''),{'text-anchor':'middle','font-size':10});
 $('graphText').textContent='At '+d.label+' = '+format(p[d.key])+' '+d.unit+', '+ex.checks[index][0].toLowerCase()+' = '+format(v)+' '+ex.checks[index][1]+'.';
}
function option(text,value){const o=element('option',text);o.value=String(value);return o}
function load(id){
 stopMotion();if(ex)noteMemory[ex.id]=$('notes').value;ex=exercises.find(e=>e.id===id)||exercises[0];p=Object.fromEntries(ex.params.map(d=>[d.key,d.value]));
 $('number').textContent=ex.id+' · '+ex.level;$('title').textContent=ex.title;$('statement').textContent=ex.statement;$('theory').textContent=ex.theory;$('notes').value=noteMemory[ex.id]||'';
 populateList('questions',ex.questions);populateList('steps',ex.solution);$('solution').open=false;$('explore').open=false;$('motionDetails').open=false;$('modeDetails').open=false;$('frequencyDetails').open=false;$('initialMode').value='rest';$('frequencyPlot').value='amp1';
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
$('clearProgress').addEventListener('click',()=>{if(!confirm('Clear all Chapter 5 numerical completion flags and in-session working notes?'))return;for(const e of all){try{localStorage.removeItem(key(e.id))}catch(err){}}completed.clear();noteMemory={};$('notes').value='';clearAnswers();refreshProgress()});
window.addEventListener('hashchange',()=>{if(all.some(e=>e.id===location.hash.slice(1))){load(location.hash.slice(1));$('problem').focus()}});
window.addEventListener('storage',e=>{if(e.key===null||e.key.startsWith(prefix)){completed.clear();for(const e of all){try{if(localStorage.getItem(key(e.id))==='yes')completed.add(e.id)}catch(err){}}refreshProgress()}});
load(location.hash.slice(1));
