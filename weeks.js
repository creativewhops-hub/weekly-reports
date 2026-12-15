/* One entry per Tuesday report, newest first. Add a new line every Tuesday. */
window.WEEKS=[
 {date:"2026-12-15",label:"Tue 15 Dec 2026",stamp:"Published 2:29 PM · updated 6:00 PM, Qatar time"}
];
window.NEXT={label:"Tue 22 Dec 2026",stamp:"Due by 4:00 PM, Qatar time"};
(function(){
 var cur=document.body.getAttribute("data-week"),base="/weekly-reports/";
 var h=WEEKS.map(function(w,i){var on=w.date===cur;
  return '<a class="wt'+(on?' on':'')+'" href="'+base+(i===0?'':'reports/'+w.date+'/')+'"'+(on?' aria-current="page"':'')+'><b>'+w.label+'</b><small>'+w.stamp+'</small></a>'}).join("");
 if(NEXT)h+='<span class="wt nx"><b>'+NEXT.label+'</b><small>'+NEXT.stamp+'</small></span>';
 ["weeks","weeks-side"].forEach(function(id){var el=document.getElementById(id);if(el)el.innerHTML=h});
})();
