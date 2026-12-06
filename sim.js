(function(){
  var $=SS.$,fmt=SS.fmt,R=Math.random;
  // ---------- Glitch board ----------
  var G=[
   {t:'A hard speed limit',o:'Nothing outruns light: 299,792 km/s.',s:'A processor clock. Information can only move one cell per tick, so there is a maximum speed.',p:'Relativity derives the limit from the symmetry of space and time. It\'s tested to extreme precision, and it isn\'t a lag. Nothing slows down when a region gets "busy."',v:'Fits both readings. No test separates them.',tag:'open'},
   {t:'Pixels of space',o:'Physics may break down below the Planck length, 1.6×10⁻³⁵ m.',s:'The screen resolution of the universe.',p:'It\'s the scale where gravity and quantum effects collide and our theories stop working. That doesn\'t make it a pixel. Gamma-ray bursts show high- and low-energy light arriving together after billions of years, while some grainy-space models predicted a delay.',v:'No pixels found down to tested scales. Only some grid models are ruled out (see Experiment 02).',tag:'no'},
   {t:'True randomness',o:'Quantum events like radioactive decay can\'t be predicted, even in principle.',s:'A random-number generator call.',p:'Bell-test experiments (Nobel Prize, 2022) show no hidden local mechanism decides the outcome. Whether that randomness is "computed" is philosophy, not physics.',v:'Real randomness, untestable origin.',tag:'open'},
   {t:'Renders on demand',o:'Quantum systems lack definite properties until measured.',s:'Lazy loading. The world fills in detail only when someone looks.',p:'"Measured" means any interaction that leaves a record, not a mind. Standard quantum mechanics predicts every result without a renderer.',v:'Suggestive. Try Experiment 01.',tag:'open'},
   {t:'Fine-tuned settings',o:'Change some constants by a few percent and you get no stars, no chemistry, no us.',s:'Someone set the sliders.',p:'Rival explanations include a multiverse where we naturally find ourselves in a habitable bubble, deeper laws not yet known, or a selection effect. How fine the tuning really is gets debated.',v:'A real puzzle with several candidate answers. Not proof of a programmer.',tag:'maybe'},
   {t:'The holographic bound',o:'The most information a region can hold grows with its surface area, not its volume.',s:'Data compression. 3-D is stored as 2-D.',p:'It comes from black-hole thermodynamics (Bekenstein, Hawking) and the AdS/CFT correspondence, a tool that works in idealized universes. Our universe hasn\'t been shown to obey it in that form.',v:'Deep and strange, but a property of physics. Not evidence of hardware.',tag:'open'}
  ];
  var TAGC={yes:['v-yes','supported'],no:['v-no','not supported'],maybe:['v-maybe','unresolved'],open:['v-open','open']};
  var vote=localStorage.getItem('ss-glitch-vote');
  $('#glitches').innerHTML=G.map(function(g,i){return'<details class="card" style="cursor:default"><summary style="list-style:none"><span class="num">GLITCH '+(i+1)+'</span><h3>'+g.t+' <span class="tag '+TAGC[g.tag][0]+'">'+TAGC[g.tag][1]+'</span></h3><p>'+g.o+'</p></summary><p><b class="violet">Simulation reading.</b> '+g.s+'</p><p><b class="cyan">Physics reading.</b> '+g.p+'</p><p><b class="green">Verdict.</b> '+g.v+'</p><button type="button" data-vote="'+i+'"'+(vote==i?' class="on"':'')+'>★ Most convincing</button></details>'}).join('');
  SS.$$('[data-vote]').forEach(function(b){b.onclick=function(){SS.$$('[data-vote]').forEach(function(x){x.classList.remove('on')});b.classList.add('on');try{localStorage.setItem('ss-glitch-vote',b.dataset.vote)}catch(e){}}});

  // ---------- Quantum eraser ----------
  var qa=0.13,qw=0.33,qk=2*Math.PI/0.13;
  function eA(x){return Math.exp(-(x-qa)*(x-qa)/(2*qw*qw))}function eB(x){return Math.exp(-(x+qa)*(x+qa)/(2*qw*qw))}
  var hits=[],running=false,filt='all',runs=[],batch=null,lastFlash={};
  function sampleX(){for(;;){var x=R()*2-1,p=(eA(x)+eB(x))/2;if(R()<p)return x}}
  function fire(n){var e=+$('#qe-mode').value,delay=+$('#qe-delay').value,now=performance.now();
    for(var i=0;i<n;i++){var x=sampleX(),A=eA(x),B=eB(x),V=2*Math.sqrt(A*B)/(A+B),c=Math.cos(qk*x),u=R(),det;
      if(u<e){det=(R()<(1+V*c)/2)?1:2}else{det=(R()<A/(A+B))?3:4}
      var due=delay<1e-3?now:delay<10?now+delay*1000:Infinity;
      hits.push({x:x,y:R(),d:det,due:due});lastFlash[det]=now;
      if(batch){batch.n++;batch.h[Math.min(29,Math.floor((x+1)/2*30))]++}}}
  var sc=$('#qe-screen'),sg=sc.getContext('2d'),st=$('#qe-setup'),stg=st.getContext('2d');
  var COLS={1:'#4fe3ff',2:'#ff5d6c',3:'#5dffa8',4:'#b48cff'};
  function drawSetup(){var g=stg,W=st.width,H=st.height,now=performance.now();g.clearRect(0,0,W,H);g.lineWidth=2;g.font='13px monospace';
    function box(x,y,w,h,l,c,flash){g.fillStyle=flash?c:'#0b1a28';g.strokeStyle=c;g.fillRect(x,y,w,h);g.strokeRect(x,y,w,h);g.fillStyle=flash?'#021018':c;g.fillText(l,x+4,y+h/2+4)}
    function line(p,c){g.strokeStyle=c;g.beginPath();p.forEach(function(q,i){i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.stroke()}
    line([[20,125],[120,125]],'#4fe3ff');box(10,110,60,30,'laser','#ffb547');
    g.fillStyle='#86a0b5';g.fillRect(120,90,6,25);g.fillRect(120,135,6,25);g.fillText('slits A/B',100,80);
    line([[126,118],[200,118]],'#4fe3ff');line([[126,132],[200,132]],'#4fe3ff');box(200,105,60,40,'BBO','#ffb547');
    line([[260,112],[420,40]],'#4fe3ff');box(420,22,70,34,'D0',COLS[1],false);g.fillStyle='#86a0b5';g.fillText('signal twin lands first',500,44);
    line([[260,138],[400,170],[560,170]],'#86a0b5');line([[260,142],[400,215],[560,215]],'#86a0b5');
    box(560,155,40,30,'BS','#86a0b5');box(560,200,40,30,'BS','#86a0b5');
    line([[600,170],[660,170]],'#5dffa8');box(660,155,50,30,'D3',COLS[3],now-(lastFlash[3]||0)<120);
    line([[600,215],[660,215]],'#b48cff');box(660,200,50,30,'D4',COLS[4],now-(lastFlash[4]||0)<120);
    line([[580,155],[580,120],[740,120]],'#86a0b5');line([[580,230],[580,245],[760,245],[760,150]],'#86a0b5');
    box(740,105,40,30,'BS','#ffb547');line([[780,120],[820,120]],'#4fe3ff');line([[760,105],[760,80]],'#ff5d6c');
    box(820,105,50,30,'D1',COLS[1],now-(lastFlash[1]||0)<120);box(735,50,50,30,'D2',COLS[2],now-(lastFlash[2]||0)<120);
    g.fillStyle='#86a0b5';g.fillText('which-path',640,145);g.fillText('path erased',800,95);
    var d=+$('#qe-delay').value;g.fillStyle='#ffb547';g.fillText('idler delay: '+(d<1e-3?'8 ns':d<10?'1 s':'1 light-year'),300,240)}
  function drawScreen(){var g=sg,W=sc.width,H=sc.height,now=performance.now();g.clearRect(0,0,W,H);
    var bins=new Array(90).fill(0),pend=0,shown=0;
    hits.forEach(function(h){var tagged=now>=h.due;var show=filt==='all'||(tagged&&(filt==='12'?(h.d==1||h.d==2):h.d==+filt));if(!tagged&&filt!=='all')pend++;if(!show)return;shown++;
      var px=(h.x+1)/2*W;g.fillStyle=filt==='all'?(tagged?'rgba(134,160,181,.55)':'rgba(134,160,181,.35)'):COLS[h.d];if(shown<6000)g.fillRect(px,8+h.y*100,2,2);bins[Math.min(89,Math.floor((h.x+1)/2*90))]++});
    var mx=Math.max.apply(null,bins)||1;g.fillStyle=filt==='all'?'#86a0b5':(COLS[filt]||'#4fe3ff');if(filt==='12')g.fillStyle='#ffb547';
    bins.forEach(function(b,i){var h=b/mx*120;g.fillRect(i*W/90+1,H-10-h,W/90-2,h)});
    g.fillStyle='#86a0b5';g.font='12px monospace';g.fillText('screen D0 · showing: '+(filt==='all'?'all hits (what D0 sees on its own)':'hits paired with '+(filt==='12'?'D1+D2':'D'+filt)),8,H-130-8);
    var c={1:0,2:0,3:0,4:0};hits.forEach(function(h){if(now>=h.due)c[h.d]++});
    $('#qe-stats').innerHTML=fmt(hits.length)+' photons · tagged D1 '+c[1]+' · D2 '+c[2]+' · D3 '+c[3]+' · D4 '+c[4]+(pend?'<br><span class="amber">'+fmt(pend)+' twins still in flight. Their detector is not known yet.</span>'+(+$('#qe-delay').value>10?' <button type="button" id="qe-ff">Fast-forward 1 year</button>':''):'');
    var ff=$('#qe-ff');if(ff)ff.onclick=function(){hits.forEach(function(h){if(h.due===Infinity)h.due=0})};}
  function loop(){if(running)fire(25);drawSetup();drawScreen();requestAnimationFrame(loop)}
  $('#qe-go').onclick=function(){running=!running;this.textContent=running?'❚❚ Pause':'▶ Fire photons';if(running&&!batch)batch={mode:$('#qe-mode').value,n:0,h:new Array(30).fill(0)}};
  function endBatch(){if(batch&&batch.n>200){runs.push(batch);if(runs.length>2)runs.shift();chal()}batch=null}
  $('#qe-reset').onclick=function(){endBatch();hits=[];running=false;$('#qe-go').textContent='▶ Fire photons'};
  $('#qe-mode').onchange=function(){endBatch();hits=[];if(running)batch={mode:this.value,n:0,h:new Array(30).fill(0)}};
  SS.$$('#qe-filter button').forEach(function(b){b.onclick=function(){SS.$$('#qe-filter button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');filt=b.dataset.f}});
  function chi2p(x,k){if(x<=0)return 1;var z=(Math.pow(x/k,1/3)-(1-2/(9*k)))/Math.sqrt(2/(9*k));return 0.5*erfc(z/Math.SQRT2)}
  function erfc(x){var t=1/(1+0.5*Math.abs(x)),y=t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));return x>=0?y:2-y}
  function chal(){if(runs.length<2){$('#qe-chal').textContent='Batch logged ('+runs[0].n+' photons, mode '+modeName(runs[0].mode)+'). Now switch the mode and run another.';return}
    var a=runs[0],b=runs[1],K1=Math.sqrt(b.n/a.n),K2=Math.sqrt(a.n/b.n),x=0,k=0;for(var i=0;i<30;i++){var s=a.h[i]+b.h[i];if(s<5)continue;x+=Math.pow(K1*a.h[i]-K2*b.h[i],2)/s;k++}
    var p=chi2p(x,k-1);$('#qe-chal').innerHTML='Run 1: '+modeName(a.mode)+' ('+a.n+') vs Run 2: '+modeName(b.mode)+' ('+b.n+'). Difference test on the raw D0 screen: χ² = '+x.toFixed(1)+' on '+(k-1)+' dof, <b>p = '+p.toFixed(2)+'</b>. '+(a.mode===b.mode?'Same mode both times, so try switching.':p>0.01?'<span class="green">The D0 observer cannot tell what you chose. No message reached the past.</span>':'<span class="amber">A fluke at this sample size. Run more photons and it will fade.</span>')}
  function modeName(m){return m==='0.5'?'random':m==='1'?'always erase':'always record'}
  requestAnimationFrame(loop);

  // ---------- Lattice ----------
  var HC=1.97327e-7; // eV*m
  function latUpd(){var b=Math.pow(10,+$('#lat-b').value),E=HC/b;$('#lat-bv').textContent=SS.sci(b,1)+' m';$('#lat-e').textContent=SS.sci(E,1)+' eV';
    var s=$('#lat-s');if(E<3.2e20){s.textContent='RULED OUT';s.className='big red'}else if(b<1.6e-35){s.textContent='BELOW PLANCK';s.className='big violet'}else{s.textContent='ALLOWED';s.className='big green'}}
  $('#lat-b').oninput=latUpd;latUpd();
  function randDir(){var z=2*R()-1,t=2*Math.PI*R(),r=Math.sqrt(1-z*z);return[r*Math.cos(t),r*Math.sin(t),z]}
  function radec(ra,dec){ra*=Math.PI/180;dec*=Math.PI/180;return[Math.cos(dec)*Math.cos(ra),Math.cos(dec)*Math.sin(ra),Math.sin(dec)]}
  function randRot(){var q=[SS.gauss(R),SS.gauss(R),SS.gauss(R),SS.gauss(R)],n=Math.hypot.apply(null,q);q=q.map(function(v){return v/n});var w=q[0],x=q[1],y=q[2],z=q[3];
    return[[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]}
  function mul(M,v){return[M[0][0]*v[0]+M[0][1]*v[1]+M[0][2]*v[2],M[1][0]*v[0]+M[1][1]*v[1]+M[1][2]*v[2],M[2][0]*v[0]+M[2][1]*v[1]+M[2][2]*v[2]]}
  var ROTS=[];for(var i=0;i<80;i++)ROTS.push(randRot());
  function gen(mode,n){var ev=[],D=radec(100,-24),M=randRot(),Mt=[[M[0][0],M[1][0],M[2][0]],[M[0][1],M[1][1],M[2][1]],[M[0][2],M[1][2],M[2][2]]];
    while(ev.length<n){var v=randDir();
      if(mode==='auger'){if(R()*(1.065)>1+0.065*(v[0]*D[0]+v[1]*D[1]+v[2]*D[2]))continue}
      if(mode==='grid'){var u=mul(Mt,v),c4=(Math.pow(u[0],4)+Math.pow(u[1],4)+Math.pow(u[2],4)-1/3)/(2/3);if(R()>0.55+0.45*c4*c4)continue}
      ev.push(v)}return ev}
  function stats(ev){var m=[0,0,0];ev.forEach(function(v){m[0]+=v[0];m[1]+=v[1];m[2]+=v[2]});var dip=3*Math.hypot(m[0],m[1],m[2])/ev.length;
    var best=0;ROTS.forEach(function(M){var s=0;for(var i=0;i<ev.length;i++){var u=mul(M,ev[i]);s+=u[0]*u[0]*u[0]*u[0]+u[1]*u[1]*u[1]*u[1]+u[2]*u[2]*u[2]*u[2]}s=s/ev.length-0.6;if(Math.abs(s)>best)best=Math.abs(s)});
    return{dip:dip,cub:best}}
  var nullCache={};
  function nulls(n){if(nullCache[n])return nullCache[n];var a=[];for(var i=0;i<120;i++)a.push(stats(gen('iso',n)));return nullCache[n]=a}
  function drawSky(ev){var c=$('#lat-sky'),g=c.getContext('2d'),W=c.width,H=c.height;g.clearRect(0,0,W,H);
    function ham(lo,la){var d=Math.sqrt(1+Math.cos(la)*Math.cos(lo/2));return[W/2+(W/2-6)*Math.cos(la)*Math.sin(lo/2)/d,H/2-(H/2-6)*Math.sin(la)/d]}
    g.strokeStyle='#1d3247';var q;    g.beginPath();for(var la=-90;la<=90;la+=2){q=ham(Math.PI*0.9999,la*Math.PI/180);la==-90?g.moveTo(q[0],q[1]):g.lineTo(q[0],q[1])}for(la=90;la>=-90;la-=2){q=ham(-Math.PI*0.9999,la*Math.PI/180);g.lineTo(q[0],q[1])}g.closePath();g.fillStyle='#02060a';g.fill();g.stroke();
    ev.forEach(function(v){var lo=Math.atan2(v[1],v[0]),la=Math.asin(v[2]);var q=ham(lo,la);g.fillStyle='rgba(255,181,71,.8)';g.fillRect(q[0]-1,q[1]-1,2.2,2.2)})}
  $('#lat-go').onclick=function(){var mode=$('#lat-mode').value,n=+$('#lat-n').value,out=$('#lat-out');out.textContent='Generating and testing against 120 random skies…';
    setTimeout(function(){var ev=gen(mode,n);drawSky(ev);var s=stats(ev),N=nulls(n);
      var pd=(N.filter(function(x){return x.dip>=s.dip}).length+1)/(N.length+1),pc=(N.filter(function(x){return x.cub>=s.cub}).length+1)/(N.length+1);
      function v(p){return p<0.01?'<span class="red">detected</span>':p<0.05?'<span class="amber">hint</span>':'<span class="green">none</span>'}
      out.innerHTML=fmt(n)+' events · one-direction excess (dipole) '+(s.dip*100).toFixed(1)+'%, p = '+pd.toFixed(3)+' → '+v(pd)+' · cubic-grid imprint p = '+pc.toFixed(3)+' → '+v(pc)+'.'+(mode==='auger'?' A 6.5% dipole needs tens of thousands of events to see clearly. Auger needed ~30,000.':'')+' Sky shown in equatorial coordinates, full-sky coverage assumed.'},30)};

  // ---------- Double slit ----------
  var ds=$('#ds'),dg=ds.getContext('2d'),dots=[],dbins=new Array(180).fill(0),dsRun=false;
  function wl2rgb(l){var r=0,g=0,b=0;if(l<440){r=-(l-440)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=-(l-510)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=-(l-645)/65}else r=1;return'rgb('+Math.round(r*255)+','+Math.round(g*255)+','+Math.round(b*255)+')'}
  function P(){return{l:+$('#ds-l').value*1e-9,d:+$('#ds-d').value*1e-6,a:+$('#ds-a').value*1e-6,w:$('#ds-w').checked}}
  function I(x,p){var be=Math.PI*p.a*x/p.l,al=Math.PI*p.d*x/p.l,s=be===0?1:Math.sin(be)/be;return s*s*(p.w?1:Math.cos(al)*Math.cos(al))}
  function X(p){return 2.6*p.l/p.a}
  function dsLabels(){var p=P();$('#ds-lv').textContent=Math.round(p.l*1e9)+' nm';$('#ds-dv').textContent=Math.round(p.d*1e6)+' µm';$('#ds-av').textContent=Math.round(p.a*1e6)+' µm'}
  function dsReset(){dots=[];dbins=new Array(180).fill(0)}
  ['#ds-l','#ds-d','#ds-a','#ds-w'].forEach(function(s){$(s).addEventListener('input',function(){dsLabels();dsReset()})});
  $('#ds-c').onchange=function(){};
  function dsFire(n){var p=P(),Xm=X(p);for(var i=0;i<n;i++){for(;;){var u=R()*2-1;if(R()<I(u*Xm,p)){dots.push([u,R()]);dbins[Math.min(179,Math.floor((u+1)/2*180))]++;break}}}}
  function dsDraw(){var W=ds.width,H=ds.height,p=P(),col=wl2rgb(p.l*1e9);dg.fillStyle='#000';dg.fillRect(0,0,W,H);dg.fillStyle=col;
    var start=Math.max(0,dots.length-12000);for(var i=start;i<dots.length;i++){dg.globalAlpha=.75;dg.fillRect((dots[i][0]+1)/2*W,6+dots[i][1]*170,1.6,1.6)}dg.globalAlpha=1;
    var mx=Math.max.apply(null,dbins)||1;dg.globalAlpha=.85;dbins.forEach(function(b,i){var h=b/mx*150;dg.fillRect(i*W/180,H-8-h,W/180-.5,h)});dg.globalAlpha=1;
    if($('#ds-c').checked){var Xm=X(p),tot=0;dg.strokeStyle='#fff';dg.lineWidth=1.5;dg.beginPath();for(var x=0;x<=W;x+=2){var y=I(((x/W)*2-1)*Xm,p);x?dg.lineTo(x,H-8-y*150):dg.moveTo(x,H-8-y*150)}dg.stroke()}
    dg.fillStyle='#86a0b5';dg.font='12px monospace';dg.fillText('screen 1 m away · width ±'+(X(p)*1000).toFixed(0)+' mm'+(p.w?' · which-slit detector ON':''),8,H-165);
    $('#ds-n').textContent=fmt(dots.length)+' photons';}
  function dsLoop(){if(dsRun)dsFire(dots.length<300?2:dots.length<3000?10:40);dsDraw();requestAnimationFrame(dsLoop)}
  $('#ds-go').onclick=function(){dsRun=!dsRun;this.textContent=dsRun?'❚❚ Pause':'▶ Fire'};$('#ds-reset').onclick=dsReset;
  dsLabels();requestAnimationFrame(dsLoop);
})();
