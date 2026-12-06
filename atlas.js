(function(){
  var $=SS.$,fmt=SS.fmt;
  var SLK=[0,6,7,8,9,10,11,11.7,12,13,14,14.5,15,16,17,18,19,20,21,25],SLM=[0,-3,-8,-15,-25,-35,-48,-55,-60,-70,-82,-95,-100,-110,-115,-120,-125,-130,-132,-132];
  function interp(x,X,Y){if(x<=X[0])return Y[0];for(var i=1;i<X.length;i++)if(x<=X[i])return Y[i-1]+(Y[i]-Y[i-1])*(x-X[i-1])/(X[i]-X[i-1]);return Y[Y.length-1]}
  function sea(ya){return interp(ya/1000,SLK,SLM)}
  var SITES=[
   {n:'Göbekli Tepe',la:37.223,lo:38.922,when:'built from ~9,500 BCE',f:'Older than Stonehenge by about 6,000 years, with carved T-pillars weighing up to 10 tonnes. The bold reading: it was built by survivors of an older, lost culture, possibly flooded out at the end of the ice age.',t:'It sits about 760 m above sea level, so rising seas never touched it. Digs find a hunter-gatherer toolkit, animal bones and feasting debris, but no metal, writing or older city beneath it.',v:'Real, astonishing and home-grown. It shows hunter-gatherers could build monuments. It doesn\'t point to a lost civilisation.',tag:'yes'},
   {n:'Doggerland',la:54.7,lo:2.5,when:'dry until ~8,000 years ago',f:'A whole lost country under the North Sea, joining Britain to Europe. People hunted and fished across it.',t:'Trawlers have pulled up mammoth bones, a 13,000-year-old harpoon point (Leman and Ower, 1931) and human remains. Seismic surveys have mapped its rivers and lakes. A tsunami from the Storegga slide off Norway about 8,150 years ago may have hit its last islands.',v:'Fully real. The textbook example of a drowned homeland. Slide to ~8,200 years ago and watch it vanish.',tag:'yes'},
   {n:'Atlit Yam',la:32.71,lo:34.94,when:'~9,000 years old',f:'A village swallowed by the sea.',t:'Found 8–12 m down off Israel: houses, wells, burials and a semicircle of standing stones from about 7000 BCE. It drowned as the sea rose a few metres per century.',v:'Real and documented. The kind of site a coastal-drowning story predicts. Ordinary farmers, not an advanced culture.',tag:'yes'},
   {n:'Cosquer Cave',la:43.203,lo:5.446,when:'painted 33,000–19,000 years ago',f:'Ice-age art that now opens beneath the sea.',t:'Its entrance is 37 m underwater near Marseille. Divers found horses, bison, penguins and seals painted when the shore lay kilometres away. Most of the cave is now flooded and lost.',v:'Real. Proof that the sea took ice-age art, and likely much more we will never see.',tag:'yes'},
   {n:'Pavlopetri',la:36.52,lo:22.98,when:'~3000–1000 BCE',f:'A sunken city of the Greek Bronze Age.',t:'Streets and buildings lie 3–4 m down. It sank long after the ice age ended, from earthquakes and the land sinking, not from melting ice.',v:'Real, but its drowning was local. It isn\'t evidence of ice-age flooding.',tag:'yes'},
   {n:'Yonaguni Monument',la:24.435,lo:123.011,when:'flooded ~10,000 years ago',f:'Giant underwater steps and terraces off Japan, claimed as a carved pyramid from a lost Pacific civilisation (Masaaki Kimura).',t:'The rock is layered sandstone that naturally splits into flat steps and right angles, and the same shapes appear on the island\'s cliffs. Geologists including Robert Schoch found no tool marks, carvings or debris.',v:'Most likely natural. It\'s possible people modified it, but nobody has shown it.',tag:'no'},
   {n:'Bimini Road',la:25.766,lo:-79.279,when:'stones ~3,000 years old',f:'Edgar Cayce predicted Atlantis would surface near Bimini in 1968, and that year divers found a straight "road" of limestone blocks 5 m down.',t:'Core samples show the blocks are beachrock, which forms in place and cracks into rectangles. Radiocarbon dates come out a few thousand years old. That\'s far too young for ice-age Atlantis, and the area was still flooding then.',v:'Natural beachrock. Not supported.',tag:'no'},
   {n:'Gulf of Khambhat',la:21.0,lo:72.5,when:'claimed ~9,500 years old',f:'In 2001 sonar off Gujarat showed grid-like shapes 20–40 m down, announced as two drowned cities, with dredged wood dated to ~7500 BCE.',t:'The objects were scooped up by dredging in strong tidal currents, so nobody knows which layer they came from. The sonar patterns can come from sand waves. No proper excavation has followed.',v:'Unresolved and weak. The shelf really was dry then, so it\'s worth a real survey.',tag:'maybe'},
   {n:'Sunda Shelf (Sundaland)',la:3.0,lo:107.5,when:'dry until ~11,000–7,000 years ago',f:'Stephen Oppenheimer\'s "Eden in the East": a lost subcontinent the size of India whose drowning seeded flood myths and spread farming.',t:'The shelf really was dry. Slide back and watch it appear. Genetic and archaeological work shows people lived around it, but nobody has found the early farming hub the idea needs underwater.',v:'Land: real. Advanced Sundaland culture: open, with no evidence yet.',tag:'open'},
   {n:'Gunung Padang',la:-6.994,lo:107.056,when:'claimed 25,000 years old',f:'A 2023 paper argued this Javan hilltop terrace hides chambers built up to 27,000 years ago, making it the oldest pyramid on Earth.',t:'The dates came from soil with no artifacts in it, so they show the age of the dirt, not of any building. The journal retracted the paper in 2024.',v:'Not supported. The terraces themselves are real and much younger.',tag:'no'},
   {n:'Beringia land bridge',la:65.5,lo:-169.0,when:'dry until ~11,000 years ago',f:'A grassland the size of a continent between Siberia and Alaska.',t:'Pollen, mammoth bones and DNA show people lived on it, possibly for thousands of years before moving into the Americas.',v:'Real. Slide past ~11,000 years ago to see the Bering Strait open.',tag:'yes'},
   {n:'Persian Gulf oasis',la:27.0,lo:51.0,when:'dry until ~8,000 years ago',f:'Archaeologist Jeffrey Rose\'s "Gulf Oasis": the whole Gulf was a river valley fed by springs, a refuge whose flooding pushed people onto the coasts, where settlements suddenly appear around 7,500 years ago.',t:'The basin floor is only ~100 m deep, so it really was dry land. Nobody has dug underwater sites there yet.',v:'Plausible and testable. Open.',tag:'open'},
   {n:'Black Sea',la:43.4,lo:34.0,when:'flood debated ~7,600 years ago',f:'Ryan and Pitman (1997) proposed the Mediterranean broke through the Bosporus about 7,600 years ago, flooding a freshwater lake and inspiring the Noah story.',t:'Shells and sediment show a switch from fresh to salt water. Whether it was a catastrophic flood or a gradual rise is still argued. Here it shows as an inland basin because the narrow Bosporus is too small for this map.',v:'A real switch from lake to sea. How violent it was is still unresolved.',tag:'maybe'},
   {n:'Stonehenge',la:51.179,lo:-1.826,when:'~3000–2000 BCE',f:'The classic alignment monument.',t:'By the time it was built, Britain had been an island for about 3,000 years.',v:'Good for comparison: built after the seas settled near today\'s level.',tag:'yes'},
   {n:'Giza & the Sphinx',la:29.979,lo:31.134,when:'~2500 BCE (mainstream)',f:'The Sphinx is a lion facing the equinox sunrise. Some date it to the Age of Leo, ~10,500 BCE, citing water erosion (Schoch, Bauval, Hancock).',t:'Quarry marks and tools tie it to the Fourth Dynasty. The weathering is disputed, and nothing from 10,500 BCE has been found nearby.',v:'Mainstream date stands. The early date is unresolved, with little support.',tag:'maybe'},
   {n:'Dwarka',la:22.24,lo:68.97,when:'structures ~1500 BCE (debated)',f:'Krishna\'s legendary city swallowed by the sea.',t:'Divers found stone blocks and anchors offshore. Dates and meaning are disputed, and the coast here also shifts with tectonics.',v:'Real underwater remains, historical rather than ice age. Unresolved.',tag:'maybe'}
  ];
  var ICE=[
    {name:'North American ice',lgm:21,gone:7,c:[-88,58],p:[[-150,62],[-140,59],[-132,55],[-126,49],[-120,47.5],[-112,48.5],[-104,47],[-97,44],[-92,41],[-88,38.5],[-84,39.3],[-80,41],[-74,40.6],[-69,41.6],[-65,43],[-58,45.5],[-52,48],[-55,52],[-60,56],[-63,60],[-66,66],[-72,73],[-82,77],[-96,80],[-118,78],[-128,72],[-138,69.5],[-148,67]]},
    {name:'Eurasian ice',lgm:21,gone:10,c:[22,64],p:[[-11,51.8],[-5,51.4],[0,52.6],[4,54.5],[9,54.6],[13,53.4],[20,52.6],[27,54],[32,56.5],[38,60.5],[45,64],[55,67.5],[66,71],[64,77],[50,80.5],[25,81],[12,79],[9,72],[2,66],[-6,62],[-12,58],[-11,54]]}
  ];
  var REG=null,IMG={},cur='global',ya=20000,sys='iau',ZOD=null,EXP=null;
  var cv=$('#map'),g=cv.getContext('2d');
  function loadImg(k){if(IMG[k])return Promise.resolve(IMG[k]);return new Promise(function(res,rej){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=im.width;c.height=im.height;var x=c.getContext('2d');x.drawImage(im,0,0);IMG[k]={w:im.width,h:im.height,d:x.getImageData(0,0,im.width,im.height).data};res(IMG[k])};im.onerror=rej;im.src='data/sea/'+REG[k].file})}
  var out=null;
  function render(){
    var R=REG[cur],I=IMG[cur];if(!I)return;
    if(cv.width!==I.w||cv.height!==I.h){cv.width=I.w;cv.height=I.h;out=null}
    if(!out)out=g.createImageData(I.w,I.h);
    var s=sea(ya),d=I.d,o=out.data;
    for(var i=0;i<d.length;i+=4){
      var code=d[i],el=d[i+1],dp=d[i+2],r,gg,b;
      if(code>0){var lmin=-(code-1);
        if(s>=lmin){var k=dp/255;r=8+10*(1-k);gg=30+40*(1-k);b=60+50*(1-k)}
        else{var e=(lmin-s)/40;r=224-30*Math.min(e,1);gg=165-40*Math.min(e,1);b=58}}
      else if(dp>0){r=29;gg=78;b=99}
      else{var h=el/255;r=48+90*h;gg=74+70*h;b=46+70*h}
      o[i]=r;o[i+1]=gg;o[i+2]=b;o[i+3]=255}
    g.putImageData(out,0,0);
    if($('#ice').checked)drawIce();
    drawSites();
  }
  function proj(la,lo){var R=REG[cur],I=IMG[cur];if(R.e>180&&lo<0)lo+=360;return[(lo-R.w)/(R.e-R.w)*(I.w-1),(R.n-la)/(R.n-R.s)*(I.h-1)]}
  function inReg(s){var R=REG[cur],lo=s.lo;if(R.e>180&&lo<0)lo+=360;return s.la<=R.n&&s.la>=R.s&&lo>=R.w&&lo<=R.e}
  function drawIce(){
    var ka=ya/1000;
    ICE.forEach(function(sh){if(ka<=sh.gone)return;var f=Math.min(1,(ka-sh.gone)/(sh.lgm-sh.gone));f=Math.pow(f,0.6);
      g.beginPath();sh.p.forEach(function(p,i){var lo=sh.c[0]+(p[0]-sh.c[0])*f,la=sh.c[1]+(p[1]-sh.c[1])*f;var q=proj(la,lo);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();
      g.fillStyle='rgba(235,245,255,.72)';g.fill();g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=Math.max(1,cv.width/700);g.stroke()});
  }
  var hits=[];
  function drawSites(){hits=[];var rad=Math.max(4,cv.width/180);SITES.forEach(function(s,i){if(!inReg(s))return;var q=proj(s.la,s.lo);hits.push([q[0],q[1],i]);
    g.beginPath();g.arc(q[0],q[1],rad,0,7);g.fillStyle=i===sel?'#ffb547':'#ff5d6c';g.fill();g.lineWidth=Math.max(1,rad/3);g.strokeStyle='#05080d';g.stroke();
    if(cur!=='global'){g.font=Math.round(rad*2.4)+'px monospace';g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=3;g.strokeText(s.n,q[0]+rad+3,q[1]+rad);g.fillText(s.n,q[0]+rad+3,q[1]+rad)}})}
  var sel=-1;
  cv.addEventListener('click',function(e){var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*cv.width/r.width,y=(e.clientY-r.top)*cv.height/r.height,best=null,bd=1e9;
    hits.forEach(function(h){var dd=Math.hypot(h[0]-x,h[1]-y);if(dd<bd){bd=dd;best=h}});if(best&&bd<cv.width/30)pick(best[2])});
  function depthAt(s){var I=IMG.global,R=REG.global;if(!I)return null;var lo=s.lo,x=Math.round((lo-R.w)/(R.e-R.w)*(I.w-1)),y=Math.round((R.n-s.la)/(R.n-R.s)*(I.h-1));var i=(y*I.w+x)*4;return{code:I.d[i]}}
  function pick(i){sel=i;var s=SITES[i];$('#site-pick').value=i;
    var tagc={yes:'v-yes',no:'v-no',maybe:'v-maybe',open:'v-open'}[s.tag],tagt={yes:'supported',no:'not supported',maybe:'unresolved',open:'open'}[s.tag];
    $('#site-info').innerHTML='<h3 style="margin-top:0">'+s.n+' <span class="tag '+tagc+'">'+tagt+'</span></h3><p class="readout" style="margin-top:0">'+s.when+'</p><p><b class="violet">The bold reading.</b> '+s.f+'</p><p><b class="cyan">The test.</b> '+s.t+'</p><p><b class="green">Verdict.</b> '+s.v+'</p>';
    render()}
  function zodAt(y){var L=ZOD&&ZOD[sys];if(!L)return'—';for(var i=0;i<L.length;i++)if(y>=L[i][1]&&y<L[i][2])return L[i][0];return'—'}
  var COL={Pisces:'#2b6c8f',Aquarius:'#2f8a9e',Capricornus:'#3b6e5a',Sagittarius:'#7a5a2a',Ophiuchus:'#5a4a7a',Scorpius:'#8a3a3a',Libra:'#6a6a3a',Virgo:'#4a7a4a',Leo:'#b07a1a',Cancer:'#3a5a8a',Gemini:'#7a4a6a',Taurus:'#8a5a3a',Aries:'#9a3a2a',Cetus:'#3a4a5a',Orion:'#5a5a8a'};
  var T0=-18050,T1=2026;
  function drawZ(){var el=$('#zt');el.innerHTML='';var L=ZOD[sys];L.forEach(function(z){var a=Math.max(z[1],T0),b=Math.min(z[2],T1);if(b<=a)return;var d=document.createElement('div');d.className='seg';d.style.left=((a-T0)/(T1-T0)*100)+'%';d.style.width=((b-a)/(T1-T0)*100)+'%';d.style.background=COL[z[0]]||'#345';d.textContent=(b-a)>700?z[0]:'';d.title=z[0]+': '+SS.yr(z[1])+' – '+SS.yr(z[2]);el.appendChild(d)});
    var yd=document.createElement('div');yd.className='yd';yd.style.left=((-10896-T0)/(T1-T0)*100)+'%';yd.style.width=((1193)/(T1-T0)*100)+'%';yd.title='Younger Dryas ~10,897–9,704 BCE';el.appendChild(yd);
    var c=document.createElement('div');c.className='cursor';c.id='zcur';el.appendChild(c);upd()}
  function upd(){var s=sea(ya),y=1950-ya;$('#ya').textContent=fmt(ya);$('#date').textContent=ya<76?'today':'≈ '+SS.yr(y);$('#sl').textContent=(s<0?'':'+')+s.toFixed(0)+' m';
    if(EXP){var a=EXP[Math.min(140,Math.round(-s))];$('#area').textContent=a.toFixed(1)+'M km²'}
    $('#age').textContent=zodAt(y);var c=$('#zcur');if(c)c.style.left=((y-T0)/(T1-T0)*100)+'%';render()}
  var sl=$('#slider');sl.addEventListener('input',function(){ya=+sl.value;upd()});
  SS.$$('[data-go]').forEach(function(b){b.onclick=function(){ya=+b.dataset.go;sl.value=ya;upd()}});
  var timer=null;$('#play').onclick=function(){if(timer){clearInterval(timer);timer=null;this.textContent='▶ Play';return}if(ya<=0)ya=20000;this.textContent='❚❚ Pause';var self=this;timer=setInterval(function(){ya=Math.max(0,ya-100);sl.value=ya;upd();if(ya<=0){clearInterval(timer);timer=null;self.textContent='▶ Play'}},60)};
  $('#ice').onchange=render;
  $('#sys-iau').onclick=function(){sys='iau';this.classList.add('on');$('#sys-eq').classList.remove('on');drawZ()};
  $('#sys-eq').onclick=function(){sys='equal';this.classList.add('on');$('#sys-iau').classList.remove('on');drawZ()};
  var ps=$('#site-pick');ps.innerHTML='<option value="-1">— choose a site —</option>'+SITES.map(function(s,i){return'<option value="'+i+'">'+s.n+'</option>'}).join('');
  ps.onchange=function(){var i=+ps.value;if(i<0)return;if(!inReg(SITES[i])){var k=Object.keys(REG).find(function(k){var R=REG[k];var lo=SITES[i].lo;if(R.e>180&&lo<0)lo+=360;return k!=='global'&&SITES[i].la<=R.n&&SITES[i].la>=R.s&&lo>=R.w&&lo<=R.e})||'global';setRegion(k).then(function(){pick(i)})}else pick(i)};
  function setRegion(k){cur=k;$('#region').value=k;return loadImg(k).then(render)}
  Promise.all([fetch('data/sea/regions.json').then(function(r){return r.json()}),fetch('data/zodiac_ages.json').then(function(r){return r.json()}),fetch('data/sea/exposed_mkm2.json').then(function(r){return r.json()})]).then(function(a){
    REG=a[0];ZOD=a[1];EXP=a[2];
    $('#region').innerHTML=Object.keys(REG).map(function(k){return'<option value="'+k+'">'+(k==='global'?'Whole Earth':REG[k].title)+'</option>'}).join('');
    $('#region').onchange=function(){setRegion(this.value)};
    loadImg('global').then(function(){drawZ()});
  });
})();
