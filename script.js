(function(){
  var root=document.documentElement,btns=document.querySelectorAll(".seg button");
  function apply(t){
    if(t==="light"||t==="dark")root.setAttribute("data-theme",t);else root.removeAttribute("data-theme");
    btns.forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.t===(t==="light"||t==="dark"?t:"system")));});
  }
  var saved="system";
  try{saved=localStorage.getItem("theme")||"system";}catch(e){}
  apply(saved);
  btns.forEach(function(b){b.addEventListener("click",function(){
    apply(b.dataset.t);
    try{localStorage.setItem("theme",b.dataset.t);}catch(e){}
  });});
})();
