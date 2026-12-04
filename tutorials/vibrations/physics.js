'use strict';
function model(m,R,deg,w){const t=deg*Math.PI/180,g=9.81;return {x:R*Math.sin(t),y:-R*Math.cos(t),T:.5*m*R*R*w*w,U:m*g*R*(1-Math.cos(t)),acc:-g/R*Math.sin(t)}}
function step(state,h,R){const f=([q,v])=>[v,-9.81/R*Math.sin(q)];const k1=f(state),k2=f(state.map((x,i)=>x+h*k1[i]/2)),k3=f(state.map((x,i)=>x+h*k2[i]/2)),k4=f(state.map((x,i)=>x+h*k3[i]));return state.map((x,i)=>x+h*(k1[i]+2*k2[i]+2*k3[i]+k4[i])/6)}
if(typeof module!=="undefined")module.exports={model,step};
