
(function(){
var st={theme:null,on:null};
try{var h=location.hash.replace('#','').split('-');if(h[0]==='light'||h[0]==='dark')st.theme=h[0];if(h[1]==='plain')st.on=false;else if(h[1]==='ny')st.on=true;}catch(e){}
try{if(!st.theme){var t=localStorage.getItem('ny-theme');if(t)st.theme=t;}if(st.on===null){var f=localStorage.getItem('ny-on');if(f)st.on=f==='1';}}catch(e){}
function DCLogic(){this.props=window.__props;}
DCLogic.prototype.setState=function(p){for(var k in p)this.state[k]=p[k];render();};
window.DCLogic=DCLogic;
var comp,vals;
function render(){
 vals=comp.renderVals();
 try{localStorage.setItem('ny-theme',vals.isLight?'light':'dark');localStorage.setItem('ny-on',vals.festive?'1':'0');}catch(e){}
 var r=document.documentElement;
 for(var k in vals){var v=vals[k];if(typeof v==='string'||typeof v==='number')r.style.setProperty('--'+k,v);}
 document.querySelectorAll('[data-if]').forEach(function(e){e.style.display=vals[e.getAttribute('data-if')]?'contents':'none';});
 document.querySelectorAll('[data-checked]').forEach(function(e){e.checked=!!vals[e.getAttribute('data-checked')];});
 document.querySelectorAll('[data-pressed]').forEach(function(e){e.setAttribute('aria-pressed',vals[e.getAttribute('data-pressed')]?'true':'false');});
 document.querySelectorAll('[data-expanded]').forEach(function(e){e.setAttribute('aria-expanded',vals[e.getAttribute('data-expanded')]?'true':'false');});
}
window.__start=function(Component){
 comp=new Component();if(st.theme)comp.state.theme=st.theme;if(st.on!==null)comp.state.on=st.on;
 render();
 document.addEventListener('click',function(e){
  var a=e.target.closest('[data-click]');if(a){var f=vals[a.getAttribute('data-click')];if(f)f();return;}
  var l=e.target.closest('a[href]');if(l){var u=l.getAttribute('href');if(u&&/^[A-Za-z0-9_-]+\.html$/.test(u)){e.preventDefault();location.href=u+'#'+(vals.isLight?'light':'dark')+'-'+(vals.festive?'ny':'plain');}}
 });
 document.addEventListener('change',function(e){var a=e.target.closest('[data-change]');if(a){var f=vals[a.getAttribute('data-change')];if(f)f();}});
};
})();
