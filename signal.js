(function(){
  var RA='https://geebs369.github.io/realaether/';
  var $=SS.$,fmt=SS.fmt;
  var state={series:null,hits:[]};
  function j(u){return fetch(RA+u+'?t='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
  function t(u){return fetch(RA+u+'?t='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.text()})}
  function csv(txt){var L=txt.trim().split(/\r?\n/),h=L.shift().split(',');return L.map(function(l){var o={},a=[],cur='',q=false;for(var i=0;i<l.length;i++){var c=l[i];if(c=='"')q=!q;else if(c==','&&!q){a.push(cur);cur=''}else cur+=c}a.push(cur);h.forEach(function(k,i){o[k]=a[i]});return o})}
  function ago(ts){var s=Date.now()/1000-ts;if(s<90)return Math.round(s)+' s ago';if(s<5400)return Math.round(s/60)+' min ago';if(s<172800)return Math.round(s/3600)+' h ago';return Math.round(s/86400)+' d ago'}
  function when(ts){return new Date(ts*1000).toLocaleString('en-US',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})}
  function zone(){try{return new Intl.DateTimeFormat('en-US',{timeZoneName:'short'}).formatToParts(new Date()).filter(function(p){return p.type=='timeZoneName'})[0].value}catch(e){return''}}
  function setLed(ok,msg){var l=$('#feed-led');l.className='led'+(ok===true?'':ok===false?' off':' wait');$('#feed-status').textContent=msg}

  function load(){
    setLed(null,'Polling RealAether…');
    var jobs=[
      j('crrd/data/latest.json').then(crrd),
      j('crrd/data/hits_recent.json').then(hitwall),
      j('crrd/data/series.json').then(function(s){state.series=s;drawRate()}),
      t('logger/data/quakes.csv').then(quakes),
      t('logger/data/kp.csv').then(kp),
      j('logger/data/summary.json').then(function(s){$('#wind').textContent=s.wind&&s.wind.latest_kms?fmt(s.wind.latest_kms)+' km/s':'—'}),
      j('logger/data/space_events.json').then(space)
    ];
    Promise.allSettled(jobs).then(function(r){
      var bad=r.filter(function(x){return x.status=='rejected'}).length;
      if(bad==jobs.length)setLed(false,'No contact with RealAether. Showing case files only.');
      else setLed(true,'Live · '+(jobs.length-bad)+'/'+jobs.length+' feeds · '+new Date().toLocaleTimeString('en-US',{hour12:false})+' '+zone());
    });
  }
  function crrd(d){
    $('#c-hour').textContent=fmt(d.hits_hour);$('#c-24h').textContent=fmt(d.hits_24h);$('#c-total').textContent=fmt(d.hits_total);
    $('#c-last').textContent=d.last_hit?ago(d.last_hit):'—';
    $('#rng').textContent=d.rng_vn_ones!=null?(d.rng_vn_ones*100).toFixed(4)+'%':'—';
    var alive=d.collector_alive?'<span class="green">detector online</span>':'<span class="red">detector offline</span>';
    $('#board-note').innerHTML=alive+' · '+fmt(d.exposure_hours,0)+' hours of sky watched · '+fmt(d.frames_total)+' frames · sensor '+fmt(d.sensor_temp,0)+' °C. The noise-bit readout comes from the sensor\'s own static after debiasing: a fair coin would read 50%.';
  }
  var labels=['dot','track','squiggle','glitch'],tally={dot:0,track:0,squiggle:0,glitch:0};
  try{var saved=JSON.parse(localStorage.getItem('ss-hit-log')||'{}')}catch(e){saved={}}
  function hitwall(list){
    var box=$('#hits');box.innerHTML='';
    list.slice(0,16).forEach(function(h){
      var b=document.createElement('button');b.type='button';b.style.cssText='padding:4px;display:flex;flex-direction:column;align-items:center;gap:3px';
      var im=new Image();im.src=RA+'crrd/data/crops/'+h.crop;im.alt='Particle hit '+h.id;im.loading='lazy';im.style.cssText='width:100%;aspect-ratio:1;image-rendering:pixelated;border-radius:4px;background:#000;filter:brightness(2.4) contrast(1.3)';
      var cap=document.createElement('span');cap.className='readout';cap.style.fontSize='10px';
      function upd(){cap.textContent=saved[h.id]||(h.length>=6?'len '+h.length.toFixed(0)+' px':h.npx+' px')}
      upd();
      b.title='Hit '+h.id+' · '+when(h.ts)+' · '+h.npx+' pixels';
      b.onclick=function(){var cur=saved[h.id],i=labels.indexOf(cur);saved[h.id]=labels[(i+1)%labels.length];try{localStorage.setItem('ss-hit-log',JSON.stringify(saved))}catch(e){}upd();tallyUp()};
      b.appendChild(im);b.appendChild(cap);box.appendChild(b);
    });
    tallyUp();
  }
  function tallyUp(){var c={dot:0,track:0,squiggle:0,glitch:0};Object.keys(saved).forEach(function(k){c[saved[k]]=(c[saved[k]]||0)+1});
    $('#hit-tally').textContent='Your log (kept in this browser): '+labels.map(function(l){return l+' '+c[l]}).join(' · ')+'. Tap again to cycle the label.'}
  function quakes(txt){
    var q=csv(txt).map(function(r){return{t:+r.time_unix,m:+r.mag,p:r.place,u:r.url}}).sort(function(a,b){return b.t-a.t});
    var now=Date.now()/1000;$('#q24').textContent=q.filter(function(x){return now-x.t<86400&&x.m>=4.5}).length;
    $('#quakes').innerHTML=q.slice(0,40).map(function(x){var c=x.m>=6?'red':x.m>=5?'amber':'';return'<tr><td class="readout">'+when(x.t)+'</td><td class="'+c+'"><b>'+x.m.toFixed(1)+'</b></td><td><a href="'+x.u+'" rel="noopener">'+x.p.replace(/</g,'&lt;')+'</a></td></tr>'}).join('');
  }
  function kp(txt){var r=csv(txt),last=r[r.length-1];var v=+last.kp;var el=$('#kp');el.textContent=v.toFixed(2);el.className='big'+(v>=5?' red':v>=4?' amber':'')}
  function space(d){
    var ev=[];
    (d.arrivals||[]).forEach(function(e){ev.push({t:e.t,c:'amber',s:'CME shock arrived at Earth · '+e.note,l:e.link})});
    (d.storms||[]).forEach(function(e){ev.push({t:e.t,c:'red',s:'Geomagnetic storm · Kp '+e.kp_max+' · '+(e.note||''),l:e.link})});
    (d.predicted||[]).forEach(function(e){ev.push({t:e.t,c:'',s:e.note+(e.speed?' · '+e.speed+' km/s':''),l:e.link})});
    (d.xflares||[]).forEach(function(e){ev.push({t:e.t||0,c:'violet',s:'X-class flare '+(e.class||''),l:e.link})});
    (d.sep||[]).forEach(function(e){ev.push({t:e.t||0,c:'violet',s:'Solar energetic particle event',l:e.link})});
    ev.sort(function(a,b){return b.t-a.t});
    $('#space').innerHTML=ev.length?ev.slice(0,30).map(function(e){return'<div><span class="dim">'+when(e.t)+'</span> <span class="'+e.c+'">'+e.s+'</span>'+(e.l?' · <a href="'+e.l+'" rel="noopener">source</a>':'')+'</div>'}).join(''):'Quiet. No recent events logged.';
  }
  function week(){if(!state.series)return[];var h=state.series.hitrate||[],cut=Date.now()/1000-7*86400;return h.filter(function(x){return x.t>=cut&&x.exposure_h>0.9})}
  function drawRate(){
    var c=$('#rate-chart'),g=c.getContext('2d'),W=c.width,H=c.height,d=week();g.clearRect(0,0,W,H);if(d.length<3)return;
    var rates=d.map(function(x){return x.rate}),mean=rates.reduce(function(a,b){return a+b},0)/rates.length;
    var lo=Math.max(0,mean-1.96*Math.sqrt(mean)),hi=mean+1.96*Math.sqrt(mean);
    var mx=Math.max.apply(null,rates.concat([hi]))*1.1,t0=d[0].t,t1=d[d.length-1].t;
    function X(t){return 30+(W-40)*(t-t0)/(t1-t0||1)}function Y(v){return H-20-(H-30)*v/mx}
    g.fillStyle='rgba(255,181,71,.14)';g.fillRect(30,Y(hi),W-40,Y(lo)-Y(hi));
    g.strokeStyle='#ffb547';g.setLineDash([4,4]);g.beginPath();g.moveTo(30,Y(mean));g.lineTo(W-10,Y(mean));g.stroke();g.setLineDash([]);
    g.strokeStyle='#4fe3ff';g.lineWidth=1.4;g.beginPath();d.forEach(function(x,i){i?g.lineTo(X(x.t),Y(x.rate)):g.moveTo(X(x.t),Y(x.rate))});g.stroke();
    g.fillStyle='#86a0b5';g.font='11px monospace';g.fillText(Math.round(mx)+'/h',2,14);g.fillText('0',14,H-20);g.fillText('7 days ago',30,H-5);g.fillText('now',W-34,H-5);
  }
  $('#duty').onclick=function(){
    var out=$('#duty-out'),d=week();
    if(d.length<24){out.textContent='Not enough hourly data loaded yet. Try Refresh.';return}
    var last=d[d.length-1],prev=d.slice(0,-1),mean=prev.reduce(function(a,b){return a+b.rate},0)/prev.length;
    var sd=Math.sqrt(mean),z=(last.rate-mean)/sd;
    var within=prev.filter(function(x){return Math.abs(x.rate-mean)<=1.96*sd}).length/prev.length;
    var lines=['> Pulling '+prev.length+' full hours from the past week…','> Weekly average: '+mean.toFixed(1)+' hits/hour (random scatter ±'+sd.toFixed(1)+').',
      '> Latest full hour ('+when(last.t)+'): '+Math.round(last.rate)+' hits → '+(z>=0?'+':'')+z.toFixed(2)+' standard deviations.',
      '> Share of past hours inside the 95% band: '+(within*100).toFixed(0)+'% (pure chance predicts ~95%).'];
    var verdict=Math.abs(z)<2?'<span class="green">STATIC. Nothing unusual. This hour looks like ordinary random arrivals.</span>':Math.abs(z)<3.5?'<span class="amber">WORTH A LOOK. Unusual, but with 168 hours a week, a few hours this far out are expected by chance. Check for a light leak or a temperature swing before calling it anything.</span>':'<span class="red">ANOMALY. Far outside chance. First suspects: a light leak, a hot sensor, or a software change. Only after those are ruled out, the sky.</span>';
    if(within<0.85)lines.push('> Note: fewer hours sit inside the band than chance predicts, so the rate drifts. Air pressure and the solar cycle both nudge cosmic-ray counts, which is real physics, not a message.');
    out.innerHTML=lines.map(function(l){return'<div>'+l+'</div>'}).join('')+'<div style="white-space:normal;margin-top:6px">'+verdict+'</div>';
  };
  $('#refresh').onclick=load;load();setInterval(load,60000);

  // Wow! signal fit
  (function(){
    var codes='6EQUJ5',v=codes.split('').map(function(ch){return isNaN(+ch)?ch.charCodeAt(0)-55:+ch});
    var ts=v.map(function(_,i){return i*12+6});
    var best=null;
    for(var mu=20;mu<=52;mu+=0.25)for(var s=6;s<=30;s+=0.25){var num=0,den=0;ts.forEach(function(t,i){var f=Math.exp(-0.5*Math.pow((t-mu)/s,2));num+=f*v[i];den+=f*f});var a=num/den,err=0;ts.forEach(function(t,i){err+=Math.pow(v[i]-a*Math.exp(-0.5*Math.pow((t-mu)/s,2)),2)});if(!best||err<best.e)best={a:a,mu:mu,s:s,e:err}}
    var m=v.reduce(function(a,b){return a+b},0)/v.length,tot=v.reduce(function(a,b){return a+(b-m)*(b-m)},0),r2=1-best.e/tot;
    var c=$('#wow-chart'),g=c.getContext('2d'),W=c.width,H=c.height;
    function X(t){return 40+(W-60)*t/72}function Y(y){return H-26-(H-40)*y/34}
    g.strokeStyle='#1d3247';for(var y=0;y<=30;y+=10){g.beginPath();g.moveTo(40,Y(y));g.lineTo(W-20,Y(y));g.stroke();g.fillStyle='#86a0b5';g.font='11px monospace';g.fillText(y+'σ',8,Y(y)+4)}
    v.forEach(function(y,i){g.fillStyle='#4fe3ff';g.fillRect(X(i*12)+4,Y(y),X(12)-X(0)-8,Y(0)-Y(y));g.fillStyle='#ffb547';g.font='bold 14px monospace';g.fillText(codes[i],X(i*12+6)-5,H-8)});
    g.strokeStyle='#ff5d6c';g.lineWidth=2;g.beginPath();for(var t=0;t<=72;t+=0.5){var yy=best.a*Math.exp(-0.5*Math.pow((t-best.mu)/best.s,2));t?g.lineTo(X(t),Y(yy)):g.moveTo(X(t),Y(yy))}g.stroke();
    $('#wow-fit').innerHTML='Red curve: best bell-shaped beam fit · peak <b>'+best.a.toFixed(1)+'σ</b> at '+best.mu.toFixed(0)+' s · width (FWHM) <b>'+(2.355*best.s).toFixed(0)+' s</b> · fit quality R² = <b>'+r2.toFixed(3)+'</b>. A near-perfect bell is what a fixed point in the sky makes as Earth turns it through the beam. That rules out most nearby interference, but it says nothing about who or what sent it.';
  })();
})();
