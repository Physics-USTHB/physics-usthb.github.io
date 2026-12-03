(function(){
"use strict";
var KEY="physicsUsthbScientificMlV2", OLD_KEY="physicsUsthbScientificMlV1";
var course=window.SCIML_COURSE||{units:[]}, units=course.units;
if(!units.length){document.body.innerHTML="<p>Course data could not be loaded.</p>";return}
var state=load(), current=Math.max(0,Math.min(units.length-1,parseInt(location.hash.replace("#unit-",""),10)||state.last||0)), py=null;
function el(id){return document.getElementById(id)}
function load(){
  var base={done:[],checks:{},track:"graduate",last:0,python:false,labPass:{},notes:{},capstone:{}};
  try{
    var raw=localStorage.getItem(KEY);
    if(raw){var x=JSON.parse(raw);return Object.assign(base,x,{done:Array.isArray(x.done)?x.done:[],checks:x.checks||{},labPass:x.labPass||{},notes:x.notes||{},capstone:x.capstone||{}})}
    var old=JSON.parse(localStorage.getItem(OLD_KEY)||"null");
    if(old){base.done=Array.isArray(old.done)?old.done:[];base.checks=old.checks||{};base.track=old.track==="postgraduate"?"postgraduate":"graduate";base.last=Number.isInteger(old.last)?old.last:0;base.python=!!old.python}
  }catch(e){}
  return base
}
function save(){state.last=current;try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function escapeHtml(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function nav(){
  var list=el("unit-list"),lastStage="";list.innerHTML="";
  units.forEach(function(u,i){
    if(u.stage!==lastStage){var h=document.createElement("li");h.className="stage-label";h.textContent=u.stage;list.appendChild(h);lastStage=u.stage}
    var li=document.createElement("li"),b=document.createElement("button");b.type="button";b.className="unit-link"+(i===current?" active":"");
    b.innerHTML="<span class='unit-num'>"+i+"</span><span class='unit-name'>"+escapeHtml(u.short)+"</span><span class='tick'>"+(state.done.indexOf(i)>=0?"✓":"")+"</span>";
    b.addEventListener("click",function(){go(i)});li.appendChild(b);list.appendChild(li)
  })
}
function refsHtml(refs){
  if(!refs||!refs.length)return "";
  return "<div class='references'><h4>Research references</h4><ul>"+refs.map(function(r){return "<li><a href='"+escapeHtml(r.url)+"' target='_blank' rel='noopener noreferrer'>"+escapeHtml(r.label)+" ↗</a></li>"}).join("")+"</ul></div>"
}
function listHtml(items){return "<ul>"+items.map(function(x){return "<li>"+escapeHtml(x)+"</li>"}).join("")+"</ul>"}
function render(){
  var u=units[current];
  el("lesson-header").innerHTML="<div class='lesson-head'><div class='lesson-kicker'>UNIT "+current+" · "+escapeHtml(u.stage)+" · "+escapeHtml(u.level)+"</div><h2>"+escapeHtml(u.title)+"</h2><p>"+escapeHtml(u.intro)+"</p><div class='lesson-meta'><span class='pill'>"+escapeHtml(u.time)+"</span><span class='pill'>self-study</span><span class='pill'>physics-first</span></div></div>";
  var research=state.track==="postgraduate"?"<div class='callout research'><strong>Research depth.</strong> "+escapeHtml(u.research)+"</div>":"";
  var note=escapeHtml(state.notes[current]||"");
  el("lesson-content").innerHTML=
    "<section class='block'><h3>Learning objectives</h3>"+listHtml(u.objectives)+
    "<h3>Physics view</h3><p>"+escapeHtml(u.theory)+"</p><div class='eq'>"+escapeHtml(u.eq)+"</div>"+
    "<h3>Derivation path</h3><ol>"+u.derivation.map(function(x){return "<li>"+escapeHtml(x)+"</li>"}).join("")+"</ol>"+
    "<div class='callout'><strong>Study protocol.</strong>"+listHtml(u.workflow)+"</div>"+research+
    "<div class='activity' id='activity'><div class='activity-head'><h4>Interactive work</h4><span>PREDICT → EXPERIMENT → EXPLAIN</span></div><div id='lab'></div></div>"+
    "<div class='check'><fieldset><legend>"+escapeHtml(u.q)+"</legend>"+u.opts.map(function(o,i){return "<label class='choice'><input type='radio' name='q"+current+"' value='"+i+"'> "+escapeHtml(o)+"</label>"}).join("")+"<button type='button' class='btn light' id='check-answer'>Check answer</button><p class='feedback' id='answer-feedback'></p></fieldset></div>"+
    "<div class='notes'><h3>Research notebook</h3><p>Write the explanation you would want to recover later. Notes stay in this browser and are included in progress export.</p><textarea id='unit-note' rows='5' placeholder='Your derivation, interpretation, failure mode, or question…'>"+note+"</textarea><div class='inline-actions'><button type='button' class='btn light' id='save-note'>Save note</button><span class='feedback' id='note-status'></span></div></div>"+
    refsHtml(u.refs)+"</section>";
  el("prev-unit").disabled=current===0;el("next-unit").disabled=current===units.length-1;
  updateCompleteButton();nav();progress();buildLab(u.lab);
  el("check-answer").addEventListener("click",checkAnswer);
  el("save-note").addEventListener("click",function(){state.notes[current]=el("unit-note").value;save();el("note-status").textContent="Saved locally.";el("note-status").className="feedback ok"})
}
function go(i){current=Math.max(0,Math.min(units.length-1,i));save();history.replaceState(null,"","#unit-"+current);render();el("lesson").focus({preventScroll:true});window.scrollTo({top:Math.max(0,el("lesson").getBoundingClientRect().top+scrollY-20),behavior:"smooth"})}
function progress(){
  var p=Math.round(state.done.length/units.length*100), checks=Object.values(state.checks).filter(Boolean).length;
  el("progress-pct").textContent=p+"%";el("progress-bar").style.width=p+"%";el("done-count").textContent=state.done.length+" / "+units.length;el("check-count").textContent=checks+(state.python?1:0);
  var stageStats={};units.forEach(function(u,i){if(!stageStats[u.stage])stageStats[u.stage]=[0,0];stageStats[u.stage][1]++;if(state.done.indexOf(i)>=0)stageStats[u.stage][0]++});
  if(el("stage-progress"))el("stage-progress").innerHTML=Object.keys(stageStats).map(function(s){return "<span>"+escapeHtml(s)+": <b>"+stageStats[s][0]+"/"+stageStats[s][1]+"</b></span>"}).join("")
}
function readyForCompletion(){
  var ok=!!state.checks["u"+current];
  if(current===7)ok=ok&&state.python;
  if(current===18)ok=ok&&!!state.labPass[18];
  return ok
}
function updateCompleteButton(){
  var b=el("mark-complete"),done=state.done.indexOf(current)>=0,ready=readyForCompletion();
  b.textContent=done?"✓ Unit complete":ready?"Mark unit complete":current===7?"Pass the check and NumPy lab first":current===18?"Pass the check and generate a capstone plan first":"Pass the concept check first";
  b.disabled=!done&&!ready
}
function checkAnswer(){
  var c=document.querySelector("input[name='q"+current+"']:checked"),f=el("answer-feedback");
  if(!c){f.textContent="Choose an answer first.";f.className="feedback bad";return}
  var ok=Number(c.value)===units[current].ans;
  f.textContent=ok?"Correct. Now explain the reason in your own words.":"Not yet. Re-read the relationship above and try again.";
  f.className="feedback "+(ok?"ok":"bad");
  if(ok){state.checks["u"+current]=true;save();progress();updateCompleteButton()}
}
function canvas(id){var c=el(id);return[c,c.getContext("2d")]}
function axes(c,x){x.clearRect(0,0,c.width,c.height);x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.strokeStyle="#e1e9ef";x.lineWidth=1;for(var i=1;i<6;i++){x.beginPath();x.moveTo(i*c.width/6,0);x.lineTo(i*c.width/6,c.height);x.stroke()}for(var j=1;j<5;j++){x.beginPath();x.moveTo(0,j*c.height/5);x.lineTo(c.width,j*c.height/5);x.stroke()}}
function ymap(y,min,max,h){return h-(y-min)/(max-min)*h}
function dot(x,a,b,r,col){x.beginPath();x.fillStyle=col;x.arc(a,b,r,0,Math.PI*2);x.fill()}
function linePlot(c,x,fn,xmin,xmax,ymin,ymax,color,dash){
  x.strokeStyle=color||"#187f96";x.lineWidth=3;x.setLineDash(dash||[]);x.beginPath();
  for(var i=0;i<c.width;i++){var q=xmin+(xmax-xmin)*i/(c.width-1),py=ymap(fn(q),ymin,ymax,c.height);if(i===0)x.moveTo(i,py);else x.lineTo(i,py)}x.stroke();x.setLineDash([])
}
function buildLab(name){
  var labs={diag:diag,neuron:neuron,loss:lossLab,fit:fitLab,basis:basisLab,backprop:backprop,gd:gdLab,python:pythonLab,approx:approxLab,autodiff:autodiffLab,generalization:generalizationLab,classifier:classifierLab,neuralode:neuralOdeLab,pinnode:pinnOdeLab,pinnpde:pinnPdeLab,inverse:inverseLab,structure:structureLab,operator:operatorLab,capstone:capstoneLab};
  if(labs[name])labs[name]()
}
function diag(){el("lab").innerHTML="<p>Answer mentally before revealing: If y=(u(x))², what is dy/dx?</p><button class='btn light' id='reveal'>Reveal</button><p class='feedback' id='reveal-out'></p>";el("reveal").onclick=function(){el("reveal-out").textContent="dy/dx = 2u · du/dx. This chain-rule pattern is the core of backpropagation."}}
function neuron(){
  el("lab").innerHTML="<div class='controls'><div class='control'><label>w <output id='wo'></output></label><input id='w' type='range' min='-4' max='4' step='.1' value='1.5'></div><div class='control'><label>b <output id='bo'></output></label><input id='b' type='range' min='-3' max='3' step='.1' value='0'></div><div class='control'><label>Activation</label><select id='act'><option>tanh</option><option>ReLU</option><option>linear</option></select></div></div><div class='viz'><canvas id='cv' width='760' height='330'></canvas></div>";
  function d(){var w=+el("w").value,b=+el("b").value,a=el("act").value,p=canvas("cv"),c=p[0],x=p[1];el("wo").textContent=w.toFixed(1);el("bo").textContent=b.toFixed(1);axes(c,x);linePlot(c,x,function(xx){var z=w*xx+b;return a==="tanh"?Math.tanh(z):a==="ReLU"?Math.max(0,z):z},-4,4,-3,3,"#187f96")}["w","b","act"].forEach(function(id){el(id).addEventListener("input",d)});d()
}
function lossLab(){
  el("lab").innerHTML="<div class='control'><label>Trial w <output id='lwo'></output></label><input id='lw' type='range' min='-1' max='4' step='.05' value='.4'></div><div class='viz'><canvas id='cv' width='760' height='330'></canvas></div><p id='li' class='feedback'></p>";
  var xs=[-2,-1,0,1,2],ys=[-4.1,-2,.1,2.05,4.2],L=function(w){return xs.reduce(function(s,v,i){return s+Math.pow(w*v-ys[i],2)},0)/xs.length};
  function d(){var w=+el("lw").value,p=canvas("cv"),c=p[0],x=p[1];el("lwo").textContent=w.toFixed(2);axes(c,x);linePlot(c,x,function(q){return Math.min(20,L(q))},-1,4,0,20,"#187f96");dot(x,(w+1)/5*c.width,ymap(L(w),0,20,c.height),6,"#9b4e4e");var g=2*xs.reduce(function(s,v,i){return s+(w*v-ys[i])*v},0)/xs.length;el("li").textContent="MSE = "+L(w).toFixed(3)+" ; dL/dw ≈ "+g.toFixed(3)}
  el("lw").oninput=d;d()
}
function fitLab(){
  el("lab").innerHTML="<div class='controls'><div class='control'><label>Amplitude a <output id='ao'></output></label><input id='a' type='range' min='.2' max='2.5' step='.02' value='.8'></div><div class='control'><label>Decay b <output id='do'></output></label><input id='d' type='range' min='.02' max='1.2' step='.01' value='.2'></div></div><div class='viz'><canvas id='cv' width='760' height='350'></canvas></div><p id='fi' class='feedback'></p>";
  var xs=Array.from({length:18},function(_,i){return i*.28}),noise=[.03,-.04,.02,.05,-.03,.015,-.05,.035,-.02,.01,.04,-.025,.02,-.03,.01,.02,-.015,.005],ys=xs.map(function(v,i){return 1.65*Math.exp(-.48*v)+noise[i]});
  function z(){var a=+el("a").value,b=+el("d").value,p=canvas("cv"),c=p[0],x=p[1];el("ao").textContent=a.toFixed(2);el("do").textContent=b.toFixed(2);axes(c,x);linePlot(c,x,function(q){return a*Math.exp(-b*q)},0,5,0,1.9,"#187f96");xs.forEach(function(q,i){dot(x,q/5*c.width,ymap(ys[i],0,1.9,c.height),4,"#8a4f62")});var m=xs.reduce(function(s,q,i){return s+Math.pow(a*Math.exp(-b*q)-ys[i],2)},0)/xs.length;el("fi").textContent="MSE = "+m.toFixed(5)+". Try to reach < 0.002."}
  el("a").oninput=z;el("d").oninput=z;z()
}
function basisLab(){
  el("lab").innerHTML="<div class='control'><label>Hidden neurons <output id='ho'></output></label><input id='h' type='range' min='1' max='8' value='4'></div><div class='viz'><canvas id='cv' width='760' height='330'></canvas></div>";
  function d(){var n=+el("h").value,p=canvas("cv"),c=p[0],x=p[1];el("ho").textContent=n;axes(c,x);linePlot(c,x,Math.sin,-3.2,3.2,-1.4,1.4,"#8a4f62",[6,5]);linePlot(c,x,function(q){var y=0;for(var j=0;j<n;j++){var center=-2.7+5.4*(j+.5)/n;y+=Math.sin(center)*1.1/n*Math.tanh(1.5*(q-center))}return y},-3.2,3.2,-1.4,1.4,"#187f96")}
  el("h").oninput=d;d()
}
function backprop(){
  var steps=["Start with ∂L/∂ŷ: the residual becomes the first backward signal.","For ŷ=a₁W₂+b₂, compute ∂L/∂W₂=a₁ᵀ(∂L/∂ŷ).","Propagate through W₂ᵀ to obtain ∂L/∂a₁.","For tanh, multiply by 1−a₁² to obtain ∂L/∂z₁.","For z₁=XW₁+b₁, compute ∂L/∂W₁=Xᵀ(∂L/∂z₁)."];
  el("lab").innerHTML="<div class='stepper' id='steps'></div><div class='graph-info' id='stepout'></div>";
  steps.forEach(function(s,i){var b=document.createElement("button");b.type="button";b.className="step-chip"+(i===0?" active":"");b.textContent=(i+1)+" · step";b.onclick=function(){document.querySelectorAll(".step-chip").forEach(function(x){x.classList.remove("active")});b.classList.add("active");el("stepout").textContent=s};el("steps").appendChild(b)});el("stepout").textContent=steps[0]
}
function gdLab(){
  el("lab").innerHTML="<div class='controls'><div class='control'><label>Initial w <output id='so'></output></label><input id='s' type='range' min='-2' max='2' step='.05' value='1.8'></div><div class='control'><label>η <output id='ro'></output></label><input id='r' type='range' min='.01' max='.35' step='.01' value='.08'></div><div class='inline-actions'><button class='btn light' id='step'>Step</button><button class='btn light' id='run'>Run 25</button></div></div><div class='viz'><canvas id='cv' width='760' height='350'></canvas></div><p id='gi' class='feedback'></p>";
  var w=+el("s").value,h=[w],L=function(q){return Math.pow(q*q-1,2)+.15*q+.3},g=function(q){return 4*q*(q*q-1)+.15};
  function d(){var p=canvas("cv"),c=p[0],x=p[1];el("so").textContent=(+el("s").value).toFixed(2);el("ro").textContent=(+el("r").value).toFixed(2);axes(c,x);linePlot(c,x,function(q){return Math.min(10,L(q))},-2.2,2.2,0,10,"#187f96");h.forEach(function(q,i){dot(x,(q+2.2)/4.4*c.width,ymap(Math.min(10,L(q)),0,10,c.height),i===h.length-1?6:3,i===h.length-1?"#9b4e4e":"#738697")});el("gi").textContent="w = "+w.toFixed(4)+" ; L = "+L(w).toFixed(4)+" ; dL/dw = "+g(w).toFixed(4)}
  function step(){w-=+el("r").value*g(w);if(!Number.isFinite(w)||Math.abs(w)>8){el("gi").textContent="Unstable trajectory. Reduce η.";return false}h.push(w);d();return true}
  el("s").oninput=function(){w=+el("s").value;h=[w];d()};el("r").oninput=d;el("step").onclick=step;el("run").onclick=function(){for(var i=0;i<25;i++)if(!step())break};d()
}
var starter="import numpy as np\n\nnp.random.seed(7)\nX=np.linspace(-np.pi,np.pi,240).reshape(-1,1)\ny=np.sin(X)\nN=len(X); hidden=32\nW1=np.random.randn(1,hidden)*0.6\nb1=np.zeros((1,hidden))\nW2=np.random.randn(hidden,1)*np.sqrt(1/hidden)\nb2=np.zeros((1,1))\nlr=0.02\nfor epoch in range(5000):\n    z1=X@W1+b1\n    a1=np.tanh(z1)\n    y_pred=a1@W2+b2\n    loss=np.mean((y_pred-y)**2)\n    dL_dy=2*(y_pred-y)/N\n    dW2=a1.T@dL_dy\n    db2=np.sum(dL_dy,axis=0,keepdims=True)\n    da1=dL_dy@W2.T\n    dz1=da1*(1-a1**2)\n    dW1=X.T@dz1\n    db1=np.sum(dz1,axis=0,keepdims=True)\n    W2-=lr*dW2; b2-=lr*db2\n    W1-=lr*dW1; b1-=lr*db1\nfinal_loss=float(loss)\nprint('final loss =',final_loss)\n";
function pythonLab(){
  el("lab").innerHTML="<p>The first run downloads a pinned browser Python runtime and NumPy. Your source runs in this browser.</p><div class='code-shell'><div class='code-toolbar'><span>numpy_network.py</span><div><button id='reset' type='button'>Reset</button> <button id='pyrun' type='button'>Run Python</button></div></div><textarea id='code' spellcheck='false'></textarea><pre class='console' id='console'>Python runtime not loaded yet.</pre></div><p id='pyfb' class='feedback'></p>";
  el("code").value=starter;el("reset").onclick=function(){el("code").value=starter};el("pyrun").onclick=runPython
}
async function getPy(){
  if(py)return py;el("console").textContent="Loading Python runtime and NumPy…";
  if(typeof loadPyodide!=="function")await new Promise(function(ok,bad){var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js";s.onload=ok;s.onerror=function(){bad(new Error("Could not download Python runtime."))};document.head.appendChild(s)});
  py=await loadPyodide({indexURL:"https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"});await py.loadPackage("numpy");return py
}
async function runPython(){
  var b=el("pyrun"),out=el("console");b.disabled=true;
  try{var p=await getPy(),buf="";p.setStdout({batched:function(s){buf+=s+"\n";out.textContent=buf}});p.setStderr({batched:function(s){buf+=s+"\n";out.textContent=buf}});await p.runPythonAsync(el("code").value);var loss=Number(p.globals.get("final_loss"));if(Number.isFinite(loss)){out.textContent=buf+"\nDetected final_loss = "+loss.toFixed(6);if(loss<.08){state.python=true;save();progress();updateCompleteButton();el("pyfb").textContent="Laboratory target reached: final_loss < 0.08.";el("pyfb").className="feedback ok"}else{el("pyfb").textContent="Keep working: target final_loss < 0.08.";el("pyfb").className="feedback bad"}}}catch(e){out.textContent+="\nError: "+e.message}finally{b.disabled=false}
}
function approxLab(){
  el("lab").innerHTML="<div class='control'><label>Physics residual weight λ <output id='lo'></output></label><input id='lam' type='range' min='0' max='10' step='.5' value='1'></div><div class='graph-info' id='ai'></div>";
  function d(){var l=+el("lam").value;el("lo").textContent=l.toFixed(1);el("ai").innerHTML="<strong>Total objective</strong><br>L = Ldata + "+l.toFixed(1)+" · Lphysics<br><br>Increasing λ gives the governing-equation residual more influence. It does not guarantee a better numerical solution; balance and conditioning matter."}
  el("lam").oninput=d;d()
}
function autodiffLab(){
  var torch="model = torch.nn.Sequential(\\n    torch.nn.Linear(1,32),\\n    torch.nn.Tanh(),\\n    torch.nn.Linear(32,1)\\n)\\noptimizer = torch.optim.Adam(model.parameters(), lr=1e-3)\\n\\noptimizer.zero_grad()\\ny_pred = model(x)\\nloss = ((y_pred-y)**2).mean()\\nloss.backward()\\noptimizer.step()";
  el("lab").innerHTML="<div class='controls'><div class='control'><label>w <output id='adw'></output></label><input id='ad-w' type='range' min='-3' max='3' step='.1' value='1.2'></div><div class='control'><label>x <output id='adx'></output></label><input id='ad-x' type='range' min='-2' max='2' step='.1' value='.7'></div><div class='control'><label>b <output id='adb'></output></label><input id='ad-b' type='range' min='-2' max='2' step='.1' value='.2'></div></div><div class='graph-info' id='ad-out'></div><h4>Translate your from-scratch loop to PyTorch</h4><pre class='static-code'>"+escapeHtml(torch)+"</pre>";
  function d(){var w=+el("ad-w").value,x=+el("ad-x").value,b=+el("ad-b").value,z=w*x+b,y=z*z,h=1e-5,yp=Math.pow((w+h)*x+b,2),ym=Math.pow((w-h)*x+b,2),num=(yp-ym)/(2*h),ana=2*z*x;el("adw").textContent=w.toFixed(1);el("adx").textContent=x.toFixed(1);el("adb").textContent=b.toFixed(1);el("ad-out").innerHTML="<strong>Graph:</strong> w → z=wx+b → y=z²<br>y = "+y.toFixed(4)+"<br>analytic dy/dw = "+ana.toFixed(6)+"<br>central difference ≈ "+num.toFixed(6)+"<br><br>Automatic differentiation computes the analytic chain-rule quantity by tracing operations, not by finite differencing."}
  ["ad-w","ad-x","ad-b"].forEach(function(id){el(id).oninput=d});d()
}
function solveLinear(A,b){
  var n=b.length,M=A.map(function(r,i){return r.slice().concat([b[i]])});
  for(var i=0;i<n;i++){var m=i;for(var k=i+1;k<n;k++)if(Math.abs(M[k][i])>Math.abs(M[m][i]))m=k;var tmp=M[i];M[i]=M[m];M[m]=tmp;var p=M[i][i];if(Math.abs(p)<1e-12)return null;for(var j=i;j<=n;j++)M[i][j]/=p;for(var r=0;r<n;r++)if(r!==i){var f=M[r][i];for(var q=i;q<=n;q++)M[r][q]-=f*M[i][q]}}
  return M.map(function(r){return r[n]})
}
function polyFit(xs,ys,d){
  var n=d+1,A=Array.from({length:n},function(){return Array(n).fill(0)}),b=Array(n).fill(0);
  for(var i=0;i<n;i++){for(var j=0;j<n;j++){for(var k=0;k<xs.length;k++)A[i][j]+=Math.pow(xs[k],i+j);if(i===j)A[i][j]+=1e-8}for(var z=0;z<xs.length;z++)b[i]+=ys[z]*Math.pow(xs[z],i)}
  return solveLinear(A,b)
}
function pval(c,x){return c?c.reduce(function(s,a,i){return s+a*Math.pow(x,i)},0):0}
function generalizationLab(){
  el("lab").innerHTML="<div class='control'><label>Polynomial degree <output id='deg-o'></output></label><input id='deg' type='range' min='1' max='10' value='3'></div><div class='viz'><canvas id='cv' width='760' height='350'></canvas></div><p id='gen-info' class='feedback'></p>";
  var tx=[-3,-2.55,-2.1,-1.65,-1.2,-.75,-.3,.15,.6,1.05,1.5,1.95,2.4,2.85],no=[.1,-.18,.08,.2,-.12,.06,-.16,.11,-.07,.17,-.09,.04,.13,-.14],ty=tx.map(function(x,i){return Math.sin(x)+no[i]}),vx=[-2.8,-2.3,-1.8,-1.3,-.8,-.3,.2,.7,1.2,1.7,2.2,2.7],vy=vx.map(Math.sin);
  function d(){var deg=+el("deg").value,cfs=polyFit(tx,ty,deg),p=canvas("cv"),c=p[0],x=p[1];el("deg-o").textContent=deg;axes(c,x);linePlot(c,x,Math.sin,-3.2,3.2,-2,2,"#8796a5",[5,5]);linePlot(c,x,function(q){return Math.max(-2,Math.min(2,pval(cfs,q)))},-3.2,3.2,-2,2,"#187f96");tx.forEach(function(q,i){dot(x,(q+3.2)/6.4*c.width,ymap(ty[i],-2,2,c.height),4,"#8a4f62")});var tr=tx.reduce(function(s,q,i){return s+Math.pow(pval(cfs,q)-ty[i],2)},0)/tx.length,va=vx.reduce(function(s,q,i){return s+Math.pow(pval(cfs,q)-vy[i],2)},0)/vx.length;el("gen-info").textContent="training MSE = "+tr.toFixed(4)+" · held-out MSE = "+va.toFixed(4)+(va>tr*3?" · gap suggests overfitting":"")}
  el("deg").oninput=d;d()
}
function classifierLab(){
  el("lab").innerHTML="<div class='controls'><div class='control'><label>Decision threshold |m| <output id='ct-o'></output></label><input id='ct' type='range' min='.1' max='.8' step='.02' value='.45'></div><div class='control'><label>Sigmoid sharpness <output id='cs-o'></output></label><input id='cs' type='range' min='2' max='30' step='1' value='12'></div></div><div class='viz'><canvas id='cv' width='760' height='320'></canvas></div><p id='cl-info' class='feedback'></p>";
  var ms=[-.95,-.82,-.7,-.61,-.5,-.42,-.31,-.22,-.1,.02,.14,.25,.36,.44,.53,.64,.76,.88],labels=ms.map(function(m){return Math.abs(m)>.45?1:0});
  function d(){var t=+el("ct").value,s=+el("cs").value,p=canvas("cv"),c=p[0],x=p[1],tp=0,tn=0,fp=0,fn=0;el("ct-o").textContent=t.toFixed(2);el("cs-o").textContent=s;axes(c,x);linePlot(c,x,function(m){return 1/(1+Math.exp(-s*(Math.abs(m)-t)))},-1,1,0,1,"#187f96");ms.forEach(function(m,i){var pr=1/(1+Math.exp(-s*(Math.abs(m)-t))),pred=pr>=.5?1:0;if(pred&&labels[i])tp++;else if(pred&&!labels[i])fp++;else if(!pred&&labels[i])fn++;else tn++;dot(x,(m+1)/2*c.width,ymap(labels[i]?"0.92":"0.08",0,1,c.height),4,labels[i]?"#8a4f62":"#527b69")});el("cl-info").textContent="TP "+tp+" · TN "+tn+" · FP "+fp+" · FN "+fn+" · accuracy "+((tp+tn)/ms.length*100).toFixed(1)+"%"}
  ["ct","cs"].forEach(function(id){el(id).oninput=d});d()
}
function neuralOdeLab(){
  el("lab").innerHTML="<div class='controls'><div class='control'><label>Learned decay k <output id='nk-o'></output></label><input id='nk' type='range' min='.2' max='1.5' step='.05' value='.6'></div><div class='control'><label>Euler step Δt <output id='ndt-o'></output></label><input id='ndt' type='range' min='.02' max='.6' step='.02' value='.2'></div></div><div class='viz'><canvas id='cv' width='760' height='350'></canvas></div><p id='node-info' class='feedback'></p>";
  function d(){var k=+el("nk").value,dt=+el("ndt").value,p=canvas("cv"),c=p[0],x=p[1],pts=[[0,1]],v=1,t=0;el("nk-o").textContent=k.toFixed(2);el("ndt-o").textContent=dt.toFixed(2);while(t<4-1e-9){v+=dt*(-k*v);t+=dt;pts.push([Math.min(t,4),v])}axes(c,x);linePlot(c,x,function(q){return Math.exp(-.8*q)},0,4,0,1.1,"#8a4f62",[6,5]);linePlot(c,x,function(q){return Math.exp(-k*q)},0,4,0,1.1,"#187f96");x.strokeStyle="#526b7f";x.lineWidth=2;x.beginPath();pts.forEach(function(pt,i){var px=pt[0]/4*c.width,py=ymap(pt[1],0,1.1,c.height);if(i===0)x.moveTo(px,py);else x.lineTo(px,py)});x.stroke();var modelErr=Math.abs(k-.8),numErr=Math.abs(pts[pts.length-1][1]-Math.exp(-k*pts[pts.length-1][0]));el("node-info").textContent="parameter/model mismatch |k−0.8| = "+modelErr.toFixed(3)+" · Euler end-point error = "+numErr.toFixed(4)+". Dashed: true dynamics; solid blue: exact learned field; gray: Euler integration."}
  ["nk","ndt"].forEach(function(id){el(id).oninput=d});d()
}
function pinnOdeLab(){
  el("lab").innerHTML="<div class='controls'><div class='control'><label>Amplitude A <output id='pa-o'></output></label><input id='pa' type='range' min='.2' max='1.8' step='.02' value='.7'></div><div class='control'><label>Candidate frequency q <output id='pq-o'></output></label><input id='pq' type='range' min='.4' max='1.6' step='.02' value='1.3'></div><div class='control'><label>IC/BC weight λ <output id='pl-o'></output></label><input id='pl' type='range' min='.1' max='10' step='.1' value='2'></div></div><div class='viz'><canvas id='cv' width='760' height='330'></canvas></div><p id='pinno-info' class='feedback'></p>";
  function d(){var A=+el("pa").value,q=+el("pq").value,l=+el("pl").value,p=canvas("cv"),c=p[0],x=p[1];el("pa-o").textContent=A.toFixed(2);el("pq-o").textContent=q.toFixed(2);el("pl-o").textContent=l.toFixed(1);axes(c,x);linePlot(c,x,Math.sin,0,Math.PI, -1.8,1.8,"#8a4f62",[6,5]);linePlot(c,x,function(t){return A*Math.sin(q*t)},0,Math.PI,-1.8,1.8,"#187f96");var sum=0,N=200;for(var i=0;i<N;i++){var t=Math.PI*i/(N-1),r=A*(1-q*q)*Math.sin(q*t);sum+=r*r}var lr=sum/N,bc=Math.pow(A*Math.sin(q*Math.PI/2)-1,2),tot=lr+l*bc;el("pinno-info").textContent="residual loss = "+lr.toExponential(2)+" · condition loss = "+bc.toExponential(2)+" · total = "+tot.toExponential(2)+". Target solution is sin(t)."}
  ["pa","pq","pl"].forEach(function(id){el(id).oninput=d});d()
}
function pinnPdeLab(){
  el("lab").innerHTML="<div class='control'><label>Candidate diffusion α <output id='alpha-o'></output></label><input id='alpha' type='range' min='.05' max='.9' step='.01' value='.2'></div><div class='viz'><canvas id='heat' width='760' height='300'></canvas></div><p id='pde-info' class='feedback'></p>";
  function d(){var a=+el("alpha").value,D=.4,p=canvas("heat"),c=p[0],x=p[1],nx=70,nt=30,max=0,sum=0;el("alpha-o").textContent=a.toFixed(2);x.clearRect(0,0,c.width,c.height);for(var j=0;j<nt;j++)for(var i=0;i<nx;i++){var xx=i/(nx-1),t=j/(nt-1),u=Math.exp(-a*Math.PI*Math.PI*t)*Math.sin(Math.PI*xx),r=(D-a)*Math.PI*Math.PI*u,mag=Math.min(1,Math.abs(r)/4);sum+=r*r;max=Math.max(max,Math.abs(r));var shade=Math.round(245-120*mag);x.fillStyle="rgb("+shade+","+(246-Math.round(50*mag))+","+(248-Math.round(20*mag))+")";x.fillRect(i*c.width/nx,j*c.height/nt,c.width/nx+1,c.height/nt+1)}el("pde-info").textContent="PDE: u_t − 0.4 u_xx = 0 · RMS residual = "+Math.sqrt(sum/(nx*nt)).toFixed(4)+" · max |residual| = "+max.toFixed(4)+". Darker cells indicate larger residual."}
  el("alpha").oninput=d;d()
}
function inverseLab(){
  el("lab").innerHTML="<div class='controls'><div class='control'><label>Damping γ <output id='ig-o'></output></label><input id='ig' type='range' min='.05' max='.5' step='.005' value='.12'></div><div class='control'><label>Angular frequency ω <output id='iw-o'></output></label><input id='iw' type='range' min='1.4' max='2.8' step='.01' value='1.8'></div></div><div class='viz'><canvas id='cv' width='760' height='350'></canvas></div><p id='inv-info' class='feedback'></p>";
  var ts=Array.from({length:45},function(_,i){return i*.14}),noise=[.01,-.015,.006,.018,-.01,.005,-.012,.007,0,.011,-.008,.006,-.004,.009,-.007,.004,.002,-.006,.008,-.004,.003,-.005,.006,-.003,.002,-.004,.005,-.002,.003,-.003,.004,-.002,.002,-.003,.003,-.002,.002,-.002,.002,-.001,.001,-.001,.001,-.001,0],ys=ts.map(function(t,i){return Math.exp(-.22*t)*Math.cos(2.1*t)+noise[i]});
  function d(){var g=+el("ig").value,w=+el("iw").value,p=canvas("cv"),c=p[0],x=p[1];el("ig-o").textContent=g.toFixed(3);el("iw-o").textContent=w.toFixed(2);axes(c,x);linePlot(c,x,function(t){return Math.exp(-g*t)*Math.cos(w*t)},0,6.2,-1.1,1.1,"#187f96");ts.forEach(function(t,i){dot(x,t/6.2*c.width,ymap(ys[i],-1.1,1.1,c.height),3,"#8a4f62")});var m=ts.reduce(function(s,t,i){return s+Math.pow(Math.exp(-g*t)*Math.cos(w*t)-ys[i],2)},0)/ts.length;el("inv-info").textContent="MSE = "+m.toFixed(5)+" · hidden synthetic truth: infer γ and ω from the observations. Try to reach MSE < 0.001."}
  ["ig","iw"].forEach(function(id){el(id).oninput=d});d()
}
function structureLab(){
  el("lab").innerHTML="<div class='controls'><div class='control'><label>Time step Δt <output id='sd-o'></output></label><input id='sd' type='range' min='.01' max='.35' step='.01' value='.12'></div><div class='control'><label>Steps <output id='ss-o'></output></label><input id='ss' type='range' min='50' max='600' step='10' value='250'></div></div><div class='viz'><canvas id='cv' width='760' height='350'></canvas></div><p id='str-info' class='feedback'></p>";
  function d(){var dt=+el("sd").value,n=+el("ss").value,p=canvas("cv"),c=p[0],x=p[1],qe=1,pe=0,qs=1,ps=0,Ee=[],Es=[];el("sd-o").textContent=dt.toFixed(2);el("ss-o").textContent=n;for(var i=0;i<n;i++){var qe0=qe,pe0=pe;qe=qe0+dt*pe0;pe=pe0-dt*qe0;Ee.push(.5*(qe*qe+pe*pe));ps=ps-dt*qs;qs=qs+dt*ps;Es.push(.5*(qs*qs+ps*ps))}axes(c,x);x.strokeStyle="#9b4e4e";x.lineWidth=2;x.beginPath();Ee.forEach(function(e,i){var px=i/(n-1)*c.width,py=ymap(Math.min(1.5,e),0,1.5,c.height);if(i===0)x.moveTo(px,py);else x.lineTo(px,py)});x.stroke();x.strokeStyle="#187f96";x.beginPath();Es.forEach(function(e,i){var px=i/(n-1)*c.width,py=ymap(Math.min(1.5,e),0,1.5,c.height);if(i===0)x.moveTo(px,py);else x.lineTo(px,py)});x.stroke();el("str-info").textContent="Red: non-structure-aware update · blue: symplectic Euler. Final energy deviations: "+Math.abs(Ee[Ee.length-1]-.5).toExponential(2)+" vs "+Math.abs(Es[Es.length-1]-.5).toExponential(2)+". This numerical analogy motivates respecting known structure in learned dynamics."}
  ["sd","ss"].forEach(function(id){el(id).oninput=d});d()
}
function operatorLab(){
  el("lab").innerHTML="<div class='control'><label>Retained spectral modes <output id='om-o'></output></label><input id='om' type='range' min='1' max='8' value='2'></div><div class='viz'><canvas id='cv' width='760' height='350'></canvas></div><p id='op-info' class='feedback'></p>";
  var amps={1:1,4:.8,8:.6};
  function exact(x){var s=0;Object.keys(amps).forEach(function(k){var n=+k;s+=amps[k]*Math.sin(n*Math.PI*x)/(n*n*Math.PI*Math.PI)});return s}
  function approx(x,m){var s=0;Object.keys(amps).forEach(function(k){var n=+k;if(n<=m)s+=amps[k]*Math.sin(n*Math.PI*x)/(n*n*Math.PI*Math.PI)});return s}
  function d(){var m=+el("om").value,p=canvas("cv"),c=p[0],x=p[1],mx=.12;el("om-o").textContent=m;axes(c,x);linePlot(c,x,exact,0,1,-mx,mx,"#8a4f62",[6,5]);linePlot(c,x,function(q){return approx(q,m)},0,1,-mx,mx,"#187f96");var sum=0,N=300;for(var i=0;i<N;i++){var q=i/(N-1);sum+=Math.pow(exact(q)-approx(q,m),2)}el("op-info").textContent="Poisson surrogate RMS error = "+Math.sqrt(sum/N).toExponential(3)+". Dashed: all forcing modes; blue: retained modes. Operator learning generalizes this idea to learned mappings across many input fields."}
  el("om").oninput=d;d()
}
function capstoneLab(){
  var c=state.capstone||{};
  el("lab").innerHTML="<div class='capstone-grid'><label>Project family<select id='cp-family'><option value=''>Choose…</option><option>PINN / differential equation</option><option>Inverse problem</option><option>Structure-aware dynamics</option><option>Graph physical simulator</option><option>Neural operator / surrogate</option><option>Uncertainty / calibration study</option></select></label><label>Physical system<input id='cp-system' value='"+escapeHtml(c.system||"")+"' placeholder='e.g. damped oscillator'></label><label>Conventional baseline<input id='cp-base' value='"+escapeHtml(c.baseline||"")+"' placeholder='e.g. RK4 / finite differences'></label><label>Primary metric<input id='cp-metric' value='"+escapeHtml(c.metric||"")+"' placeholder='e.g. relative L2 error + energy drift'></label><label class='wide'>Scientific question<textarea id='cp-question' rows='3' placeholder='A falsifiable question…'>"+escapeHtml(c.question||"")+"</textarea></label><label class='wide'>Validation / ablation plan<textarea id='cp-valid' rows='3' placeholder='Held-out conditions, baseline comparison, ablations…'>"+escapeHtml(c.validation||"")+"</textarea></label></div><div class='inline-actions'><button type='button' class='btn primary' id='cp-generate'>Generate research plan</button></div><pre class='plan' id='cp-plan'>"+escapeHtml(c.plan||"Complete the fields to generate a local capstone plan.")+"</pre>";
  if(c.family)el("cp-family").value=c.family;
  el("cp-generate").onclick=function(){var o={family:el("cp-family").value,system:el("cp-system").value.trim(),baseline:el("cp-base").value.trim(),metric:el("cp-metric").value.trim(),question:el("cp-question").value.trim(),validation:el("cp-valid").value.trim()};if(Object.values(o).some(function(v){return !v})){el("cp-plan").textContent="Complete every field before generating the plan.";return}o.plan="CAPSTONE RESEARCH PLAN\n\nQuestion\n"+o.question+"\n\nSystem\n"+o.system+"\n\nModel family\n"+o.family+"\n\nBaseline\n"+o.baseline+"\n\nPrimary metric\n"+o.metric+"\n\nValidation and ablations\n"+o.validation+"\n\nRequired report structure\n1. Physical question and assumptions\n2. Governing equations / data generation\n3. Baseline method\n4. Learned model and training protocol\n5. Held-out validation\n6. Physical diagnostics and uncertainty/sensitivity\n7. Ablations and failure cases\n8. Computational cost\n9. Limitations and reproducibility notes\n10. Conclusion tied to the original question";state.capstone=o;state.labPass[18]=true;save();el("cp-plan").textContent=o.plan;updateCompleteButton()}
}
function exportProgress(){
  var payload={schema:"physics-usthb-sciml-progress-v2",exported:new Date().toISOString(),courseVersion:course.version,state:state};
  var blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="scientific-ml-progress.json";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},1000)
}
function importProgress(file){
  var r=new FileReader();r.onload=function(){try{var p=JSON.parse(r.result);if(p.schema!=="physics-usthb-sciml-progress-v2"||!p.state)throw new Error("Not a Scientific ML progress export.");state=Object.assign(state,p.state);save();current=Math.max(0,Math.min(units.length-1,state.last||0));render()}catch(e){alert("Import failed: "+e.message)}};r.readAsText(file)
}
el("track").value=state.track;el("track").onchange=function(e){state.track=e.target.value;save();render()};
el("prev-unit").onclick=function(){go(current-1)};el("next-unit").onclick=function(){go(current+1)};
el("mark-complete").onclick=function(){if(state.done.indexOf(current)<0){state.done.push(current);state.done.sort(function(a,b){return a-b})}save();render()};
el("resume").onclick=function(){go(state.last||0)};
el("reset-progress").onclick=function(){if(confirm("Clear all local Scientific ML course progress and notes in this browser?")){state={done:[],checks:{},track:state.track,last:0,python:false,labPass:{},notes:{},capstone:{}};save();current=0;render()}};
if(el("export-progress"))el("export-progress").onclick=exportProgress;
if(el("import-progress"))el("import-progress").onclick=function(){el("import-file").click()};
if(el("import-file"))el("import-file").onchange=function(e){if(e.target.files&&e.target.files[0])importProgress(e.target.files[0]);e.target.value=""};
render();
})();