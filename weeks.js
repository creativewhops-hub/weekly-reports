/* One entry per Tuesday report, newest first. Add a new line every Tuesday. */
window.WEEKS=[
 {date:"2026-12-15",label:"Tue 15 Dec 2026",pub:"Published 2:29 PM",upd:"Updated 6:25 PM"}
];
window.NEXT={label:"Tue 22 Dec 2026",pub:"Due by 4:00 PM"};
(function(){
 var cur=document.body.getAttribute("data-week"),base="/weekly-reports/";
 function tabs(full){
  var h=WEEKS.map(function(w,i){var on=w.date===cur;
   return '<a class="wt'+(on?' on':'')+'" href="'+base+(i===0?'':'reports/'+w.date+'/')+'"'+(on?' aria-current="page"':'')+'><b>'+w.label+'</b><small>'+w.pub+(full&&w.upd?'<br>'+w.upd:'')+'</small></a>'}).join("");
  if(NEXT)h+='<span class="wt nx"><b>'+NEXT.label+'</b><small>'+NEXT.pub+'</small></span>';
  return h}
 var a=document.getElementById("weeks");if(a)a.innerHTML=tabs(false);
 var b=document.getElementById("weeks-side");if(b)b.innerHTML=tabs(true);
})();
