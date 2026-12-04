'use strict';
// The exercise data are static authored JavaScript; no runtime evaluation of student input.
const exercises=[...chapter3A,...chapter3B,...chapter3C];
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
 const svg=$('diagram'),potential=$('potentialGraph');potential.hidden=true;potential.replaceChildren();svg.setAttribute('viewBox','0 0 320 235');svg.replaceChildren();node(svg,'title',{id:'diagramTitle'},ex.title);node(svg,'desc',{id:'diagramDesc'},'Configuration for '+ex.title);
 if(ex.id==='V03-49'){
  const D1=p.k-p.m*p.w1**2,D2=p.k-p.m*p.w2**2,B1=p.c*p.w1;
  text(svg,16,29,'Synthetic calibrated measurements',{'font-weight':700,'font-size':14});
  text(svg,16,67,'Ω₁ = '+format(p.w1)+' rad/s');text(svg,16,92,'Re D₁ = '+format(D1)+' N/m');text(svg,16,117,'Im D₁ = '+format(B1)+' N/m');
  text(svg,16,157,'Ω₂ = '+format(p.w2)+' rad/s');text(svg,16,182,'Re D₂ = '+format(D2)+' N/m');
  $('diagramNote').textContent='Synthetic complex stiffness data; use these measurements for the inverse problem.';return;
 }
 if(ex.id==='V03-48'){
  const low=p.w*(Math.hypot(1,p.b/2)-p.b/2),high=p.w*(Math.hypot(1,p.b/2)+p.b/2),a=Array.from({length:161},(_,i)=>{const x=3*i/160;return[x*p.w,(p.b*x*H(x,p.b/2))**2]});
  const {sx,sy}=axes(svg,[0,3*p.w],[0,1.1],'Ω (rad/s)','P / Pmax');
  poly(svg,a.map(([x,y])=>[sx(x),sy(y)]),'#14748d',2.3);
  for(const x of [low,high]){line(svg,sx(x),sy(0),sx(x),sy(.5),'#8798a4',1,'3 3');node(svg,'circle',{cx:sx(x),cy:sy(.5),r:5,fill:'#a66d23'})}
  $('diagramNote').textContent='Synthetic half-power frequencies: '+format(low)+' and '+format(high)+' rad/s. Orange markers show P/Pmax=0.5.';return;
 }
 schematic(svg,ex.diagram);$('diagramNote').textContent='Original illustrative schematic; the problem statement defines the exact constraints and sign convention.';
}
function updateFrequency(){
 const d=frequencyFor3(ex,p);$('frequencyPanel').hidden=!d;if(!d)return;
 $('frequencyPlot').hidden=!d.standard;$('frequencyLabel').hidden=!d.standard;
 const mode=$('frequencyPlot').value||'x',r=d.marker,z=d.z;
 let f=d.at,label=d.label;
 if(d.standard){
  if(mode==='v'){f=r=>r*H(r,z);label='Normalized velocity'}
  else if(mode==='a'){f=r=>r*r*H(r,z);label='Normalized acceleration'}
  else if(mode==='power'){f=r=>(2*z*r*H(r,z))**2;label='Absorbed power / maximum'}
  else if(mode==='phase'){f=r=>Math.atan2(2*z*r,1-r*r)*180/Math.PI;label='Displacement phase lag (°)'}
 }
 const samples=Array.from({length:361},(_,i)=>{const x=d.min+(d.max-d.min)*i/360;return[x,f(x)]});
 if(Number.isFinite(r)&&r>=d.min&&r<=d.max)samples.push([r,f(r)]);
 samples.sort((a,b)=>a[0]-b[0]);
 const svg=$('frequencyGraph');svg.replaceChildren();node(svg,'title',{},label);
 const {sx,sy}=axes(svg,[d.min,d.max],bounds(samples.map(a=>a[1])),d.xlabel,label,{width:330,height:235});
 poly(svg,samples.map(([x,y])=>[sx(x),sy(y)]),'#14748d',2.3);
 if(Number.isFinite(r)&&r>=d.min&&r<=d.max){node(svg,'circle',{cx:sx(r),cy:sy(f(r)),r:5,fill:'#a66d23',stroke:'white','stroke-width':1});$('frequencyReadout').textContent='At Ω/ω₀ = '+format(r)+': '+format(f(r));}
 else $('frequencyReadout').textContent='Stationary curve on the indicated frequency interval.';
 $('frequencyNote').textContent=d.standard?'Constant force amplitude. Displacement is normalized by F/K, velocity by F/(Mω₀), acceleration by F/M, and power by its maximum. Phase is measured relative to the applied force.':'The curve uses this exercise’s excitation and measurement convention, which need not equal the constant-force displacement curve.';
}
$('frequencyPlot').addEventListener('change',updateFrequency);
let trace=null,animation=null,playStart=0,playIndex=0,motionAxis=null,motionCursor=null;
function stopMotion(){
 if(animation!==null){cancelAnimationFrame(animation);animation=null}
 $('motionPlay').textContent='Play';$('motionPlay').setAttribute('aria-pressed','false');
}
function updateMotion(){
 stopMotion();$('motionTime').value='0';const model=modelFor3(ex,p);$('motionPanel').hidden=!model;
 if(!model){trace=null;return}
 trace=forcedTrace(model);
 $('motionTime').max=String(trace.series[0].rows.length-1);
 $('motionNote').textContent=model.drive?'Numerical RK4 response to a prescribed frequency sweep.':model.stationary?'Stationary superposition of the specified harmonics.':'Exact forced response, including the free transient needed to satisfy the initial conditions. Initial conditions are illustrative unless specified. At exact undamped resonance no bounded stationary solution exists.';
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
 $('motionReadout').replaceChildren(...boxes);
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
function refreshProgress(){const n=completed.size;$('progress').textContent=n+' of 50 exercises numerically checked';$('progressBar').value=n;for(const a of $('list').querySelectorAll('a')){const e=all.find(x=>x.id===a.dataset.id);a.textContent=(completed.has(e.id)?'✓ ':'')+e.id+' · '+e.title;a.classList.toggle('done',completed.has(e.id))}}
function makeList(){const root=$('list');root.replaceChildren();for(const e of all){const a=element('a',e.id+' · '+e.title);a.href='#'+e.id;a.dataset.id=e.id;if(e===ex)a.setAttribute('aria-current','page');root.append(a)}refreshProgress();filter()}
function filter(){const q=$('filter').value.toLowerCase().trim();for(const a of $('list').querySelectorAll('a'))a.hidden=!a.textContent.toLowerCase().includes(q)}
function clearAnswers(){for(const input of $('fields').querySelectorAll('input'))input.value='';for(const feedback of $('fields').querySelectorAll('small')){feedback.textContent='';feedback.className=''}$('feedback').textContent=''}
function populateList(id,values){$(id).replaceChildren(...values.map(s=>element('li',s)))}
function update(){
 const vals=ex.solve(p);if(vals.length!==ex.checks.length||!vals.every(Number.isFinite))throw new Error('Nonfinite exercise result '+ex.id);
 $('given').textContent=ex.params.map(d=>d.label+' = '+format(p[d.key])+(d.unit?' '+d.unit:'')).join(' · ');
 for(const d of ex.params){$('out-'+d.key).textContent=format(p[d.key])+' '+d.unit;$('param-'+d.key).value=String(p[d.key])}
 $('results').replaceChildren(...ex.checks.map((a,i)=>{const box=element('div',undefined,'result');box.append(element('small',a[0]),element('strong',format(vals[i])+(a[1]?' '+a[1]:'')));return box}));
 drawDiagram();drawGraph();updateFrequency();updateMotion();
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
 populateList('questions',ex.questions);populateList('steps',ex.solution);$('solution').open=false;$('explore').open=false;$('motionDetails').open=false;$('frequencyDetails').open=false;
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
$('clearProgress').addEventListener('click',()=>{if(!confirm('Clear all Chapter 3 numerical completion flags and in-session working notes?'))return;for(const e of all){try{localStorage.removeItem(key(e.id))}catch(err){}}completed.clear();noteMemory={};$('notes').value='';clearAnswers();refreshProgress()});
window.addEventListener('hashchange',()=>{if(all.some(e=>e.id===location.hash.slice(1))){load(location.hash.slice(1));$('problem').focus()}});
window.addEventListener('storage',e=>{if(e.key===null||e.key.startsWith(prefix)){completed.clear();for(const e of all){try{if(localStorage.getItem(key(e.id))==='yes')completed.add(e.id)}catch(err){}}refreshProgress()}});
load(location.hash.slice(1));
