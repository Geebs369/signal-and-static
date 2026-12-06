(function(){
  var b=document.querySelector('.navbtn'),n=document.querySelector('nav.top');
  if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
})();
window.SS={
  fmt:function(x,d){if(x==null||isNaN(x))return'—';d=d==null?0:d;return Number(x).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})},
  sci:function(x,d){if(!isFinite(x))return'∞';if(x===0)return'0';var e=Math.floor(Math.log10(Math.abs(x)));if(e>=-2&&e<6)return SS.fmt(x,d==null?2:d);return(x/Math.pow(10,e)).toFixed(d==null?2:d)+'×10^'+e},
  yr:function(y){y=Math.round(y);return y<=0?SS.fmt(1-y)+' BCE':SS.fmt(y)+' CE'},
  rng:function(seed){var s=seed>>>0||1;return function(){s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}},
  gauss:function(r){var u=r()||1e-9,v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)},
  $:function(s,el){return(el||document).querySelector(s)},
  $$:function(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s))}
};
