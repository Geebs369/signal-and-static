(function(){
  function tick(){var d=new Date();SS.$('#ship-clock').textContent=d.toLocaleTimeString('en-US',{hour12:false});
    var y=d.getUTCFullYear(),start=Date.UTC(y,0,1),end=Date.UTC(y+1,0,1);
    SS.$('#stardate').textContent=(y+(d-start)/(end-start)).toFixed(4);}
  tick();setInterval(tick,1000);
})();
