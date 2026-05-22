/**
 * chart-init.js — Chart.js for dashboard. Dark Cosmos theme.
 */
(function(){
  'use strict';
  var el=document.getElementById('scan-chart');
  if(!el||typeof Chart==='undefined') return;
  var raw=el.getAttribute('data-chart');
  var data;
  try{data=JSON.parse(raw)}catch(e){data={labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],values:[3,7,5,12,8,15,10]}}
  var ctx=el.getContext('2d');
  var gradient=ctx.createLinearGradient(0,0,0,280);
  gradient.addColorStop(0,'rgba(100,80,255,0.15)');
  gradient.addColorStop(1,'rgba(0,220,200,0.02)');
  new Chart(ctx,{
    type:'line',
    data:{labels:data.labels,datasets:[{
      label:'Scans',data:data.values,
      borderColor:'#6450FF',backgroundColor:gradient,borderWidth:2.5,
      pointBackgroundColor:'#00DCC8',pointBorderColor:'#00DCC8',pointRadius:4,pointHoverRadius:6,
      tension:0.4,fill:true
    }]},
    options:{
      responsive:true,maintainAspectRatio:false,
      interaction:{intersect:false,mode:'index'},
      plugins:{legend:{display:false},tooltip:{
        backgroundColor:'rgba(13,13,43,0.95)',titleColor:'#F0EEFF',bodyColor:'#8080AA',
        borderColor:'rgba(255,255,255,0.07)',borderWidth:1,cornerRadius:12,padding:12,
        titleFont:{family:"'Syne',sans-serif",weight:'700',size:13},
        bodyFont:{family:"'Inter',sans-serif",size:12}
      }},
      scales:{
        x:{grid:{color:'rgba(255,255,255,0.03)',drawBorder:false},ticks:{color:'#8080AA',font:{family:"'Inter',sans-serif",size:11}}},
        y:{grid:{color:'rgba(255,255,255,0.05)',drawBorder:false},ticks:{color:'#8080AA',font:{family:"'Space Mono',monospace",size:11},padding:8},beginAtZero:true}
      }
    }
  });
})();
