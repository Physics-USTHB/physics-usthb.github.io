'use strict';
// The exercise data are static authored JavaScript; no runtime evaluation of student input.
const exercises=[...chapter1A,...chapter1B,...chapter1C];
const $=id=>document.getElementById(id), NS='http://www.w3.org/2000/svg';
const first={id:'V01-01',title:'Particle constrained to a vertical circle'};
const all=[first,...exercises], prefix='physics-usthb:vibrations:';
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
function drawDiagram(){
 const svg=$('diagram');svg.replaceChildren();node(svg,'title',{id:'diagramTitle'},ex.title);node(svg,'desc',{id:'diagramDesc'},'Schematic of '+ex.title+'. Parameter values are listed below.');
 const deg=(p.deg||0)*Math.PI/180, id=ex.id;let animatedGeometry=false;
 const pivot=(x,y)=>{line(svg,x-45,y,x+45,y,'#647a8a',4);node(svg,'circle',{cx:x,cy:y,r:4,fill:'#142b40'})};
 const ball=(x,y,label)=>{node(svg,'circle',{cx:x,cy:y,r:12,fill:'#14748d',stroke:'white','stroke-width':1.5});text(svg,x+15,y+4,label)};
 const rod=(x,y,l,theta,label,spring=false)=>{const X=x+l*Math.sin(theta),Y=y+l*Math.cos(theta);line(svg,x,y,x,y+l,'#8798a4',1,'4 4');if(spring)connector(svg,'S',x,y,X,Y,'k');else line(svg,x,y,X,Y,'#14748d',3);text(svg,(x+X)/2+8,(y+Y)/2,label);return[X,Y]};
 if(['V01-06','V01-11','V01-17','V01-24','V01-26'].includes(id)){
  animatedGeometry=true;const x=160,y=28,len=id==='V01-24'?65+45*p.r:120;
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
  line(svg,18,y,302,y);line(svg,160,ay,160,y,'#8798a4',1,'4 4');node(svg,'circle',{cx:160,cy:ay,r:4,fill:'#142b40'});connector(svg,'S',160,ay,x,y-15,'k');node(svg,'rect',{x:x-17,y:y-30,width:34,height:30,rx:3,fill:'#e9f3f6',stroke:'#14748d','stroke-width':2});text(svg,x,y-10,'m',{'text-anchor':'middle'});text(svg,165,(ay+y)/2,'h');text(svg,15,218,'x = '+format(p.x)+' m');
 }else if(id==='V01-16'){
  animatedGeometry=true;const x=160,y=120,X=x+90*Math.cos(deg),Y=y-90*Math.sin(deg);line(svg,35,y,285,y,'#8798a4',1,'4 4');line(svg,x,y,X,Y,'#14748d',4);node(svg,'circle',{cx:x,cy:y,r:4,fill:'#142b40'});if(p.F!==0)arrow(svg,X,Y,X,Y-35*Math.sign(p.F));text(svg,X+7,Y-22*Math.sign(p.F),'F');text(svg,(x+X)/2,(y+Y)/2-8,'a');text(svg,15,218,'θ = '+p.deg+'°');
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
 ex.checks.forEach((a,i)=>{const raw=$('answer-'+i).value.trim(),v=Number(raw),t=expected[i],ok=raw!==''&&Number.isFinite(v)&&(a[2]?v===t:Math.abs(v-t)<=Math.max(.005,.01*Math.abs(t)));const f=$('feedback-'+i);f.textContent=ok?'Correct':'Check your derivation, units and sign';f.className=ok?'ok':'bad';if(ok)count++});
 $('feedback').textContent=count+' of '+expected.length+' correct. '+(count===expected.length?'Numerical checks complete; compare the full derivation with your work.':'Use the hints and try again.');
 if(count===expected.length){completed.add(ex.id);try{localStorage.setItem(key(ex.id),'yes')}catch(err){}refreshProgress()}
});
$('clearProgress').addEventListener('click',()=>{if(!confirm('Clear all Chapter 1 numerical completion flags and in-session working notes?'))return;for(const e of all){try{localStorage.removeItem(key(e.id))}catch(err){}}completed.clear();noteMemory={};$('notes').value='';clearAnswers();refreshProgress()});
window.addEventListener('hashchange',()=>{load(location.hash.slice(1));$('problem').focus()});
window.addEventListener('storage',e=>{if(e.key===null||e.key.startsWith(prefix)){completed.clear();for(const e of all){try{if(localStorage.getItem(key(e.id))==='yes')completed.add(e.id)}catch(err){}}refreshProgress()}});
load(location.hash.slice(1));
