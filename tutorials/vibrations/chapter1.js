'use strict';
// The exercise data are static authored JavaScript; no runtime evaluation of student input.
const exercises=[...chapter1A,...chapter1B,...chapter1C];
const $=id=>document.getElementById(id), NS='http://www.w3.org/2000/svg';
const first={id:'V01-01',title:'Particle constrained to a vertical circle'};
const all=[first,...exercises], prefix='physics-usthb:vibrations:';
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
function drawDiagram(){
 const svg=$('diagram');svg.replaceChildren();node(svg,'title',{id:'diagramTitle'},ex.title);node(svg,'desc',{id:'diagramDesc'},'Schematic of '+ex.title+'. Parameter values are listed below.');
 const deg=(p.deg||0)*Math.PI/180, id=ex.id;let animatedGeometry=false;
 const pivot=(x,y)=>{line(svg,x-45,y,x+45,y,'#647a8a',4);node(svg,'circle',{cx:x,cy:y,r:4,fill:'#142b40'})};
 const ball=(x,y,label)=>{node(svg,'circle',{cx:x,cy:y,r:12,fill:'#14748d',stroke:'white','stroke-width':1.5});text(svg,x+15,y+4,label)};
 const rod=(x,y,l,theta,label,spring=false)=>{const X=x+l*Math.sin(theta),Y=y+l*Math.cos(theta);line(svg,x,y,x,y+l,'#8798a4',1,'4 4');if(spring)connector(svg,'S',x,y,X,Y,'k');else line(svg,x,y,X,Y,'#14748d',3);text(svg,(x+X)/2+8,(y+Y)/2,label);return[X,Y]};
 if(id==='V01-02'){
  animatedGeometry=true;const x=160+71*Math.sin(deg),y=112-83*Math.cos(deg);
  node(svg,'circle',{cx:160,cy:112,r:83,fill:'#edf5f8',stroke:'#14748d','stroke-width':2});
  node(svg,'ellipse',{cx:160,cy:112,rx:83,ry:24,fill:'none',stroke:'#8798a4','stroke-dasharray':'4 3'});
  node(svg,'ellipse',{cx:160,cy:112,rx:71,ry:83,fill:'none',stroke:'#8798a4'});
  arrow(svg,160,112,160,17,'#647a8a');text(svg,170,20,'+z');line(svg,160,112,x,y,'#14748d',2);ball(x,y,'m');text(svg,15,218,'θ = '+p.deg+'°; meridian shown at fixed azimuth');
 }else if(id==='V01-04'){
  animatedGeometry=true;const a=[54,151],b=[265,65],f=p.m2/(p.m1+p.m2),gx=a[0]+f*(b[0]-a[0]),gy=a[1]+f*(b[1]-a[1]);line(svg,...a,...b,'#14748d',3);ball(...a,'m₁');ball(...b,'m₂');node(svg,'circle',{cx:gx,cy:gy,r:5,fill:'#a66d23'});text(svg,gx-5,gy-12,'G');text(svg,15,197,'d₁ = '+format(p.L*f)+' m; d₂ = '+format(p.L*(1-f))+' m');text(svg,15,218,'G shifts with the selected mass ratio.');
 }else if(id==='V01-05'){
  animatedGeometry=true;const x=188+100*p.x;line(svg,25,65,25,168,'#647a8a',4);line(svg,25,168,305,168,'#647a8a',3);line(svg,188,75,188,174,'#8798a4',1,'4 4');connector(svg,'S',25,140,x-23,140,'k');
  node(svg,'rect',{x:x-23,y:116,width:46,height:49,rx:3,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});text(svg,x,145,'m',{'text-anchor':'middle'});text(svg,15,218,'x = '+format(p.x)+' m; dashed line: equilibrium');
 }else if(id==='V01-19'||id==='V01-22'){
  animatedGeometry=true;const rollingSpring=id==='V01-19',X=rollingSpring?180+85*p.x:170,Y=128,R=35;
  line(svg,18,Y+R,302,Y+R,'#647a8a',3);
  node(svg,'circle',{cx:X,cy:Y,r:R,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});
  const phi=rollingSpring? p.x/p.R:0;
  line(svg,X,Y,X+R*Math.sin(phi),Y-R*Math.cos(phi),'#14748d',2);node(svg,'circle',{cx:X,cy:Y,r:3,fill:'#142b40'});
  text(svg,X+9,Y+11,'m');text(svg,X+7,Y-19,'R');
  if(rollingSpring){line(svg,180,65,180,166,'#8798a4',1,'4 4');line(svg,20,82,20,163,'#647a8a',3);connector(svg,'S',20,Y,X-R,Y,'k');text(svg,15,210,'x = '+format(p.x)+' m; clockwise φ = x/R');}
  else{line(svg,X,Y-R,285,Y-R);if(p.F>0){arrow(svg,255,Y-R,302,Y-R);text(svg,258,Y-R-11,'F');arrow(svg,X,Y+R,X+40,Y+R,'#647a8a');text(svg,X+39,Y+R-8,'f');}text(svg,15,210,'Top rope velocity = 2 × centre velocity.');}
 }else if(id==='V01-20'||id==='V01-21'){
  animatedGeometry=true;const stepped=id==='V01-21',X=160,Y=65,R=48,R1=R,R2=stepped?R*p.r2/p.r1:R;
  pivot(X,Y-50);line(svg,X,Y-50,X,Y,'#647a8a',3);
  node(svg,'circle',{cx:X,cy:Y,r:R1,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});
  if(stepped)node(svg,'circle',{cx:X,cy:Y,r:R2,fill:'#edf5f8',stroke:'#647a8a','stroke-width':1.5});
  node(svg,'circle',{cx:X,cy:Y,r:3,fill:'#142b40'});text(svg,166,60,stepped?'I':'M');
  for(const [i,xx] of [X-R1,X+R2].entries()){const yy=153;line(svg,xx,Y,xx,yy);const h=30,w=44;node(svg,'rect',{x:xx-w/2,y:yy,width:w,height:h,rx:3,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});text(svg,xx,yy+19,i?'m₂':'m₁',{'text-anchor':'middle'});arrow(svg,xx+(i?32:-32),yy+8,xx+(i?32:-32),yy+(i?-28:42));}
  text(svg,15,218,stepped?'R₁ = '+format(p.r1)+' m; R₂ = '+format(p.r2)+' m':'Equal rope radii: R = '+format(p.R)+' m');
 }else if(id==='V01-29'){
  animatedGeometry=true;const scale=85/Math.max(p.r,p.l0,1.5),X=160,Y=112,dx=scale*p.r,dy=-scale*p.r*.45;
  node(svg,'circle',{cx:X,cy:Y,r:103,fill:'#edf5f8',stroke:'#647a8a','stroke-width':2});
  line(svg,X,Y,X+94,Y-42,'#647a8a',3);node(svg,'circle',{cx:X,cy:Y,r:4,fill:'#142b40'});connector(svg,'S',X,Y,X+dx,Y+dy,'k');ball(X+dx,Y+dy,'m');text(svg,X+5,Y+18,'O');text(svg,15,229,'r = '+format(p.r)+' m; Ω = '+format(p.Om)+' rad/s');
 }else if(id==='V01-13'){
  animatedGeometry=true;const x=160,y=95+60*p.x;line(svg,95,18,225,18,'#647a8a',4);line(svg,85,95,235,95,'#8798a4',1,'4 4');connector(svg,'S',x,18,x,y-19,'k');node(svg,'rect',{x:135,y:y-19,width:50,height:38,rx:3,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});text(svg,x,y+4,'m',{'text-anchor':'middle'});arrow(svg,160,y+19,160,y+45);text(svg,171,y+42,'mg');text(svg,15,218,'x = '+format(p.x)+' m from natural length (dashed)');
 }else if(['V01-07','V01-08','V01-14','V01-23'].includes(id)){
  animatedGeometry=true;const theta=deg,ux=Math.cos(theta),uy=Math.sin(theta),nx=uy,ny=-ux;
  const start=[30,52],len=Math.min(266/ux,126/uy),end=[30+len*ux,52+len*uy];
  poly(svg,[start,end,[30,end[1]],start],'#647a8a',2);const at=(s,h)=>[30+s*ux+h*nx,52+s*uy+h*ny];
  const pos=len*(id==='V01-14'?(.48+.19*p.x):.54),rolling=id==='V01-07',h=rolling?26:14;
  const [X,Y]=at(pos,h);
  if(rolling){node(svg,'circle',{cx:X,cy:Y,r:26,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});node(svg,'circle',{cx:X,cy:Y,r:3,fill:'#142b40'});line(svg,X,Y,X+26*nx,Y+26*ny,'#14748d');text(svg,X+8,Y-9,'R')}
  else {const g=node(svg,'g',{transform:'translate('+X+' '+Y+') rotate('+p.deg+')'});node(g,'rect',{x:-21,y:-14,width:42,height:28,rx:3,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});text(g,0,4,'m',{'text-anchor':'middle'});}
  if(id==='V01-14'){const A=at(9,h),B=at(pos-21,h);connector(svg,'S',...A,...B,'k')}
  if(id==='V01-08'){if(p.F>0){arrow(svg,X,Y,X+40*ux,Y+40*uy);text(svg,X+43*ux,Y+43*uy-7,'F');}if(p.mu>0){arrow(svg,X,Y,X-36*ux,Y-36*uy,'#647a8a');text(svg,X-39*ux-12,Y-39*uy-6,'f')}}
  if(id==='V01-07'){const A=at(pos,0);arrow(svg,A[0],A[1],A[0]-31*ux,A[1]-31*uy,'#647a8a');text(svg,A[0]-38*ux,A[1]-38*uy+10,'f')}
  if(id==='V01-23'){line(svg,15,end[1]+15,310,end[1]+15);for(const f of [.22,.78])node(svg,'circle',{cx:30+(end[0]-30)*f,cy:end[1]+7,r:7,fill:'#e9f3f6',stroke:'#647a8a'});text(svg,35,end[1]-8,'M');arrow(svg,40,end[1]+29,100,end[1]+29);text(svg,104,end[1]+33,'X')}
  text(svg,15,230,'β = '+p.deg+'°; positive sliding coordinate downhill');
 }else if(['V01-06','V01-11','V01-17','V01-24','V01-26'].includes(id)){
  animatedGeometry=true;const x=160,y=28,len=id==='V01-24'?Math.min(145,60+36*p.r):120;
  if(id==='V01-26'){line(svg,35,20,285,20,'#647a8a',3);node(svg,'rect',{x:135,y:8,width:50,height:20,fill:'#dbe6ed',stroke:'#647a8a'});arrow(svg,185,8,245,8);text(svg,250,12,'s(t)')}else pivot(x,y);
  const [X,Y]=rod(x,y,len,deg,id==='V01-24'?'r':'L',id==='V01-24');
  if(id==='V01-17'){const gx=(X+x)/2,gy=(Y+y)/2;node(svg,'circle',{cx:gx,cy:gy,r:5,fill:'#a66d23'});text(svg,gx+8,gy,'G');arrow(svg,gx,gy,gx,gy+30);text(svg,gx+7,gy+29,'mg')}
  else {ball(X,Y,'m');arrow(svg,X,Y+12,X,Y+36);text(svg,X+7,Y+33,'mg');if(id==='V01-11'){const sx=Math.cos(deg),sy=-Math.sin(deg);if(p.F!==0){arrow(svg,X,Y,X+35*sx*Math.sign(p.F),Y+35*sy*Math.sign(p.F));text(svg,X+40*sx*Math.sign(p.F),Y+40*sy*Math.sign(p.F),'F')}if(p.w!==0&&p.c>0){arrow(svg,X,Y,X-28*sx*Math.sign(p.w),Y-28*sy*Math.sign(p.w),'#647a8a')}}}
  text(svg,18,218,'θ = '+p.deg+'°');
 }else if(id==='V01-25'){
  animatedGeometry=true;const scale=142/(p.l1+p.l2);pivot(160,23);const [X,Y]=rod(160,23,p.l1*scale,p.d1*Math.PI/180,'ℓ₁');ball(X,Y,'m₁');const [u,v]=rod(X,Y,p.l2*scale,p.d2*Math.PI/180,'ℓ₂');ball(u,v,'m₂');text(svg,15,218,'Absolute angles: '+p.d1+'°, '+p.d2+'°');
 }else if(id==='V01-12'){
  animatedGeometry=true;const scale=Math.min(119/p.a,76/p.b),a=p.a*scale,b=p.b*scale,x=160+a*Math.cos(deg),y=113-b*Math.sin(deg);
  node(svg,'ellipse',{cx:160,cy:113,rx:a,ry:b,fill:'#edf5f8',stroke:'#14748d','stroke-width':2});line(svg,25,113,295,113,'#8798a4',1,'4 4');line(svg,160,23,160,203,'#8798a4',1,'4 4');line(svg,160,113,x,y,'#647a8a',1);ball(x,y,'m');text(svg,17,218,'q = '+p.deg+'°; y upward');
 }else if(id==='V01-15'){
  animatedGeometry=true;const scale=Math.min(110/Math.max(Math.abs(p.x),.1),125/p.h),x=160+scale*p.x,y=179,ay=y-p.h*scale;
  line(svg,18,y+15,302,y+15);line(svg,160,ay,160,y,'#8798a4',1,'4 4');node(svg,'circle',{cx:160,cy:ay,r:4,fill:'#142b40'});connector(svg,'S',160,ay,x,y,'k');node(svg,'rect',{x:x-17,y:y-15,width:34,height:30,rx:3,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});text(svg,x,y+4,'m',{'text-anchor':'middle'});text(svg,165,(ay+y)/2,'h');text(svg,15,218,'x = '+format(p.x)+' m');
 }else if(id==='V01-16'){
  animatedGeometry=true;const x=160,y=120,X=x+90*Math.cos(deg),Y=y-90*Math.sin(deg);line(svg,35,y,285,y,'#8798a4',1,'4 4');line(svg,x,y,X,Y,'#14748d',4);node(svg,'circle',{cx:x,cy:y,r:4,fill:'#142b40'});if(p.F!==0){arrow(svg,X,Y,X,Y-35*Math.sign(p.F));text(svg,X+7,Y-22*Math.sign(p.F),'F');}text(svg,(x+X)/2,(y+Y)/2-8,'a');text(svg,15,218,'θ = '+p.deg+'°');
 }else schematic(svg,ex.diagram);
 $('diagramNote').textContent=animatedGeometry?'Geometry responds to the selected coordinates; visual scale is illustrative.':'Original fixed schematic, not to scale. Parameter values and the graph respond to your controls.';
}
function refreshProgress(){const n=completed.size;$('progress').textContent=n+' of 30 exercises numerically checked';$('progressBar').value=n;for(const a of $('list').querySelectorAll('a')){const e=all.find(x=>x.id===a.dataset.id);a.textContent=(completed.has(e.id)?'✓ ':'')+e.id+' · '+e.title;a.classList.toggle('done',completed.has(e.id))}}
function makeList(){const root=$('list');root.replaceChildren();for(const e of all){const a=element('a',e.id+' · '+e.title);a.href=e===first?'index.html#exercise':'#'+e.id;a.dataset.id=e.id;if(e===ex)a.setAttribute('aria-current','page');root.append(a)}refreshProgress();filter()}
function filter(){const q=$('filter').value.toLowerCase().trim();for(const a of $('list').querySelectorAll('a'))a.hidden=!a.textContent.toLowerCase().includes(q)}
function clearAnswers(){for(const input of $('fields').querySelectorAll('input'))input.value='';for(const feedback of $('fields').querySelectorAll('small')){feedback.textContent='';feedback.className=''}$('feedback').textContent=''}
function populateList(id,values){$(id).replaceChildren(...values.map(s=>element('li',s)))}
function update(){
 const vals=ex.solve(p);if(vals.length!==ex.checks.length||!vals.every(Number.isFinite))throw new Error('Nonfinite exercise result '+ex.id);
 $('given').textContent=ex.params.map(d=>d.label+' = '+format(p[d.key])+(d.unit?' '+d.unit:'')).join(' · ');
 for(const d of ex.params){$('out-'+d.key).textContent=format(p[d.key])+' '+d.unit;$('param-'+d.key).value=String(p[d.key])}
 $('results').replaceChildren(...ex.checks.map((a,i)=>{const box=element('div',undefined,'result');box.append(element('small',a[0]),element('strong',format(vals[i])+(a[1]?' '+a[1]:'')));return box}));
 drawDiagram();drawGraph();
}
function drawGraph(){
 const svg=$('graph'),d=ex.params[Number($('sweep').value)||0],index=Number($('quantity').value)||0;if(!d)return;
 const samples=Array.from({length:81},(_,i)=>{const x=d.min+(d.max-d.min)*i/80;return[x,ex.solve({...p,[d.key]:x})[index]]});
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
 if(ex)noteMemory[ex.id]=$('notes').value;ex=exercises.find(e=>e.id===id)||exercises[0];p=Object.fromEntries(ex.params.map(d=>[d.key,d.value]));
 $('number').textContent=ex.id+' · '+ex.level;$('title').textContent=ex.title;$('statement').textContent=ex.statement;$('theory').textContent=ex.theory;$('notes').value=noteMemory[ex.id]||'';
 populateList('questions',ex.questions);populateList('steps',ex.solution);$('solution').open=false;$('explore').open=false;
 const hints=[ex.theory,ex.solution[0],ex.solution[1]];
 $('hints').replaceChildren(...hints.map((s,i)=>{const d=element('details');d.append(element('summary',['Hint 1 — Modelling principle','Hint 2 — Coordinates and energy','Hint 3 — Next derivation step'][i]),element('p',s));return d}));
 $('params').replaceChildren(...ex.params.map(d=>{const div=element('div',undefined,'parameter'),label=element('label',d.label+' · '),out=element('output');out.id='out-'+d.key;label.htmlFor='param-'+d.key;label.append(out);const input=element('input');input.type='range';input.id='param-'+d.key;input.min=d.min;input.max=d.max;input.step=d.step;input.value=d.value;input.addEventListener('input',()=>{p[d.key]=Number(input.value);clearAnswers();$('solution').open=false;update()});div.append(label,input);return div}));
 $('fields').replaceChildren(...ex.checks.map((a,i)=>{const label=element('label',a[0]+(a[1]?' ('+a[1]+')':'')),input=element('input'),f=element('small');input.id='answer-'+i;input.name='answer-'+i;input.type='number';input.required=true;input.step=a[2]?'1':'any';f.id='feedback-'+i;input.setAttribute('aria-describedby',f.id);label.append(input,f);return label}));
 $('sweep').replaceChildren(...ex.params.map((d,i)=>option(d.label,i)));$('quantity').replaceChildren(...ex.checks.map((a,i)=>option(a[0],i)));
 // Prefer the first quantitative (not discrete coordinate-count) result.
 $('quantity').value=String(Math.max(0,ex.checks.findIndex(a=>!a[2])));
 clearAnswers();makeList();$('next').disabled=ex.id===all.at(-1).id;update();
}
function navigate(delta){const i=all.findIndex(e=>e.id===ex.id)+delta;if(i===0){location.href='index.html#exercise';return}if(i>0&&i<all.length)location.hash=all[i].id}
function reset(random){for(const d of ex.params){const n=Math.round((d.max-d.min)/d.step);p[d.key]=random?Number((d.min+Math.floor(Math.random()*(n+1))*d.step).toFixed(10)):d.value}clearAnswers();$('solution').open=false;update()}
$('filter').addEventListener('input',filter);$('prev').addEventListener('click',()=>navigate(-1));$('next').addEventListener('click',()=>navigate(1));$('reset').addEventListener('click',()=>reset(false));$('variant').addEventListener('click',()=>reset(true));$('clearAnswers').addEventListener('click',clearAnswers);
$('sweep').addEventListener('change',drawGraph);$('quantity').addEventListener('change',drawGraph);
$('answers').addEventListener('submit',e=>{e.preventDefault();const expected=ex.solve(p);let count=0;
 ex.checks.forEach((a,i)=>{const raw=$('answer-'+i).value.trim(),v=Number(raw),t=expected[i],ok=raw!==''&&Number.isFinite(v)&&(a[2]?v===t:Math.abs(v-t)<=Math.max(.000001,.01*Math.abs(t)));const f=$('feedback-'+i);f.textContent=ok?'Correct':'Check your derivation, units and sign';f.className=ok?'ok':'bad';if(ok)count++});
 $('feedback').textContent=count+' of '+expected.length+' correct. '+(count===expected.length?'Numerical checks complete; compare the full derivation with your work.':'Use the hints and try again.');
 if(count===expected.length){completed.add(ex.id);try{localStorage.setItem(key(ex.id),'yes')}catch(err){}refreshProgress()}
});
$('clearProgress').addEventListener('click',()=>{if(!confirm('Clear all Chapter 1 numerical completion flags and in-session working notes?'))return;for(const e of all){try{localStorage.removeItem(key(e.id))}catch(err){}}completed.clear();noteMemory={};$('notes').value='';clearAnswers();refreshProgress()});
window.addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(exercises.some(e=>e.id===id)){load(id);$('problem').focus()}});
window.addEventListener('storage',e=>{if(e.key===null||e.key.startsWith(prefix)){completed.clear();for(const e of all){try{if(localStorage.getItem(key(e.id))==='yes')completed.add(e.id)}catch(err){}}refreshProgress()}});
load(location.hash.slice(1));
