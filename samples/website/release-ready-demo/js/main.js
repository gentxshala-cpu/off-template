(function(){
  // waveform for the sound track (deterministic, decorative)
  var d="",x,h,s=7;
  for(x=2;x<400;x+=4){s=(s*73+11)%97;h=3+(s/97)*13*(0.45+0.55*Math.abs(Math.sin(x/37)));d+="M"+x+" "+(17-h).toFixed(1)+"V"+(17+h).toFixed(1);}
  document.getElementById("wave").setAttribute("d",d);
  // dateline and two-city clock: real, from the reader's own clock
  try{
    document.getElementById("today").textContent=new Intl.DateTimeFormat("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date());
    var f=function(z){return new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:z}).format(new Date());};
    var c=document.getElementById("clock");
    var tick=function(){c.textContent="Porto "+f("Europe/Belgrade")+" · New York "+f("America/New_York");};
    tick();setInterval(tick,30000);
  }catch(e){}
})();
