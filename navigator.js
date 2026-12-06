(function(){
  var $=SS.$,fmt=SS.fmt,C=299792458,WORLD=6e20,LY=9.4607e15;
  var P=[],SYS={},sel=null,sortK='ly',sortD=1;
  function hab(p){return p.s!=null&&p.s>=0.25&&p.s<=1.5&&((p.r!=null&&p.r<=1.8)||(p.r==null&&p.m!=null&&p.m<=10))}
  var ENG=[
   {n:'Chemical rocket',st:'Flown · Voyager 1',v:17e3,note:'Fastest object leaving the solar system: 17 km/s.'},
   {n:'Ion drive',st:'Flown · Dawn, Psyche',v:100e3,note:'Gentle thrust for years. 100 km/s is optimistic.'},
   {n:'Nuclear pulse',st:'Design · Project Orion (1958–65)',v:0.033*C,note:'Ride a stream of small nuclear blasts.'},
   {n:'Fusion rocket',st:'Design · Project Daedalus (1978)',v:0.12*C,note:'Fly-by probe study by the British Interplanetary Society.'},
   {n:'Laser light sail',st:'Research · Breakthrough Starshot',v:0.2*C,maxm:0.01,note:'Ground lasers push gram-scale sails. Doesn\'t scale up to big ships.'},
   {n:'1 g torch ship',st:'Speculative · needs a perfect antimatter rocket',torch:true,note:'Constant 1 g the whole way: comfortable, and relativity shortens the trip on board.'},
   {n:'Warp bubble',st:'Fiction · Alcubierre (1994) math, needs negative energy',warp:true,note:'Space itself moves. No time dilation, no known way to build one.'}
  ];
  function dur(y){if(!isFinite(y))return'∞';if(y<1/365)return fmt(y*365*24,1)+' h';if(y<1)return fmt(y*365,0)+' days';if(y<1000)return fmt(y,y<10?1:0)+' yr';return SS.sci(y,1)+' yr'}
  function calc(){var D=+$('#dist').value||0,m=+$('#mass').value,stop=$('#stop').value==='1',wf=Math.pow(10,+$('#warp').value);$('#warpv').textContent=fmt(wf,0);
    $('#eng').innerHTML=ENG.map(function(e){var v,t,tau,E,extra='';
      if(e.torch){var a=1.0323;if(stop){var h=D/2,th=(1/a)*Math.acosh(1+a*h);tau=2*th;t=2*(1/a)*Math.sinh(a*th);var g=1+a*h}else{tau=(1/a)*Math.acosh(1+a*D);t=(1/a)*Math.sinh(a*tau);g=1+a*D}v=C*Math.sqrt(1-1/(g*g));E=(g-1)*m*C*C*(stop?2:1)}
      else if(e.warp){v=wf*C;t=D/wf;tau=t;E=NaN;extra=' (needs negative energy)'}
      else{v=e.v;var b=v/C,g2=1/Math.sqrt(1-b*b);t=D/b;tau=t/g2;E=(g2-1)*m*C*C*(stop?2:1);if(e.maxm&&m>e.maxm)extra=' <span class="red">· not feasible at this payload</span>'}
      var sp=v>=0.01*C?(v/C*100).toFixed(v<0.1*C?1:1)+'% of light'+(e.warp?' ×':''):fmt(v/1000)+' km/s';if(e.warp)sp=fmt(wf,0)+'× light';
      var es=isNaN(E)?'<span class="violet">undefined</span>':SS.sci(E,1)+' J',ws=isNaN(E)?'—':SS.sci(E/WORLD,1);
      return'<tr><td><b>'+e.n+'</b><br><span class="note">'+e.note+'</span></td><td class="readout">'+e.st+'</td><td class="readout">'+sp+(e.torch?' peak':'')+'</td><td class="readout"><b>'+dur(t)+'</b></td><td class="readout">'+dur(tau)+'</td><td class="readout">'+es+extra+'</td><td class="readout">'+ws+'</td></tr>'}).join('')}
  ['#dist','#mass','#stop','#warp'].forEach(function(s){$(s).addEventListener('input',calc)});
  function xyz(p){var a=p.ra*Math.PI/180,d=p.dec*Math.PI/180;return[p.ly*Math.cos(d)*Math.cos(a),p.ly*Math.cos(d)*Math.sin(a),p.ly*Math.sin(d)]}
  var cv=$('#chart'),g=cv.getContext('2d'),pts=[];
  function drawChart(){var W=cv.width,H=cv.height,rng=+$('#range').value,onlyH=$('#hab').checked,s=Math.min(W,H)/2/rng*0.92;g.clearRect(0,0,W,H);
    g.strokeStyle='#1d3247';g.fillStyle='#86a0b5';g.font='11px monospace';
    var step=rng<=15?5:rng<=30?10:20;for(var r=step;r<=rng;r+=step){g.beginPath();g.arc(W/2,H/2,r*s,0,7);g.stroke();g.fillText(r+' ly',W/2+r*s+3,H/2-3)}
    g.fillStyle='#ffb547';g.beginPath();g.arc(W/2,H/2,4,0,7);g.fill();g.fillText('Sun',W/2+6,H/2+12);
    pts=[];Object.keys(SYS).forEach(function(h){var S=SYS[h];if(S.ly>rng)return;if(onlyH&&!S.hab)return;var x=W/2+S.x*s,y=H/2-S.y*s,rad=2.5+Math.min(4,S.pl.length);pts.push([x,y,h]);
      g.globalAlpha=0.35+0.65*(0.5+0.5*S.z/Math.max(rng,1));g.fillStyle=h===sel?'#ffb547':S.hab?'#5dffa8':'#4fe3ff';g.beginPath();g.arc(x,y,rad,0,7);g.fill();g.globalAlpha=1;
      if(h===sel||S.ly<8||(rng<=15)){g.fillStyle='#d6e6f2';g.fillText(h,x+rad+3,y+3)}});
    g.fillStyle='#86a0b5';g.fillText('Projected onto Earth\'s equatorial plane. Brighter = north of it.',8,H-8)}
  cv.addEventListener('click',function(e){var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*cv.width/r.width,y=(e.clientY-r.top)*cv.height/r.height,b=null,bd=1e9;pts.forEach(function(p){var d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;b=p}});if(b&&bd<20)target(b[2])});
  function target(h){sel=h;var S=SYS[h];$('#dist').value=S.ly.toFixed(2);calc();drawChart();
    $('#target').innerHTML='<h3 style="margin-top:0">'+h+'</h3><p class="readout" style="margin-top:0">'+S.ly.toFixed(2)+' light-years · '+(S.sp||'type n/a')+(S.tf?' · '+fmt(S.tf)+' K':'')+' · light now arriving left it around '+Math.round(new Date().getFullYear()-S.ly)+'</p>'+
    S.pl.map(function(p){return'<div class="stat" style="margin:6px 0"><b>'+p.n+'</b>'+(hab(p)?' <span class="tag v-yes">temperate rocky candidate</span>':'')+'<div class="readout">'+(p.r?p.r+' Earth radii · ':'')+(p.m?p.m+' Earth masses · ':'')+(p.per?fmt(p.per,p.per<10?2:0)+'-day year · ':'')+(p.teq?p.teq+' K · ':'')+'found '+p.y+' by '+p.meth.toLowerCase()+'</div></div>'}).join('')+'<p class="note">Course calculator updated to '+S.ly.toFixed(2)+' ly. A radio message would take '+fmt(S.ly,1)+' years each way.</p>'}
  function table(){var q=($('#q').value||'').toLowerCase(),rows=P.filter(function(p){return!q||p.n.toLowerCase().indexOf(q)>=0||p.h.toLowerCase().indexOf(q)>=0});
    rows.sort(function(a,b){var x=a[sortK],y=b[sortK];if(x==null)return 1;if(y==null)return-1;return(x>y?1:x<y?-1:0)*sortD});
    $('#count').textContent=rows.length+' planets around '+new Set(rows.map(function(p){return p.h})).size+' stars';
    $('#tbl').innerHTML=rows.map(function(p){return'<tr data-h="'+p.h.replace(/"/g,'&quot;')+'"'+(p.h===sel?' class="sel"':'')+' style="cursor:pointer"><td>'+p.n+(hab(p)?' <span class="tag v-yes">temperate</span>':'')+'</td><td>'+p.ly.toFixed(2)+'</td><td>'+(p.r??'—')+'</td><td>'+(p.m??'—')+'</td><td>'+(p.per!=null?fmt(p.per,p.per<10?2:0):'—')+'</td><td>'+(p.teq??'—')+'</td><td>'+(p.s??'—')+'</td><td>'+p.y+'</td></tr>'}).join('');
    SS.$$('#tbl tr').forEach(function(tr){tr.onclick=function(){target(tr.dataset.h);table();window.scrollTo({top:$('#target').getBoundingClientRect().top+scrollY-90,behavior:'smooth'})}})}
  SS.$$('th[data-k]').forEach(function(th){th.onclick=function(){var k=th.dataset.k;if(sortK===k)sortD=-sortD;else{sortK=k;sortD=1}table()}});
  $('#q').oninput=table;$('#range').onchange=drawChart;$('#hab').onchange=drawChart;
  fetch('data/exoplanets.json').then(function(r){return r.json()}).then(function(d){P=d.planets;
    P.forEach(function(p){var S=SYS[p.h];if(!S){var c=xyz(p);S=SYS[p.h]={ly:p.ly,x:c[0],y:c[1],z:c[2],sp:p.sp,tf:p.tf,pl:[],hab:false}}S.pl.push(p);if(hab(p))S.hab=true});
    $('#src').textContent='Source: '+d.source+'. Snapshot taken '+d.retrieved+'. "—" means not measured.';
    table();drawChart();target('Proxima Cen')});
  calc();
})();
