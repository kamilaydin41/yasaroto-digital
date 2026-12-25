(() => {
  const dateEl = document.getElementById('date');
  const timeEl = document.getElementById('time');
  const dateFmt = new Intl.DateTimeFormat('tr-TR', { weekday:'long', day:'2-digit', month:'long', year:'numeric' });
  const timeFmt = new Intl.DateTimeFormat('tr-TR', { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false });
  function updateClock(){const now=new Date();dateEl.textContent=dateFmt.format(now);timeEl.textContent=timeFmt.format(now);timeEl.dateTime=now.toISOString();}
  updateClock();setInterval(updateClock,1000);

  const weatherEls={icon:document.getElementById('weather-icon'),temp:document.getElementById('weather-temp'),condition:document.getElementById('weather-condition'),feels:document.getElementById('weather-feels'),wind:document.getElementById('weather-wind'),updated:document.getElementById('weather-updated')};
  const weatherIcons={'clear-day':'☀️','clear-night':'🌙','partly-cloudy-day':'🌤️','partly-cloudy-night':'☁️','cloudy':'☁️','rain':'🌧️','showers-day':'🌦️','showers-night':'🌧️','thunder-rain':'⛈️','thunder-showers-day':'⛈️','thunder-showers-night':'⛈️','snow':'❄️','fog':'🌫️','wind':'💨'};
  async function updateWeather(){
    const place=encodeURIComponent('Izmit,Kocaeli,Turkey');
    const url=`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${place}?unitGroup=metric&include=current&contentType=json&source=llms`;
    try{
      const response=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(12000)});
      if(!response.ok)throw new Error(`Weather API: ${response.status}`);
      const data=await response.json();const current=data.currentConditions;
      if(!current||typeof current.temp!=='number')throw new Error('Hava verisi bulunamadı');
      weatherEls.icon.textContent=weatherIcons[current.icon]||'🌤️';weatherEls.temp.textContent=`${Math.round(current.temp)}°`;
      weatherEls.condition.textContent=current.conditions||'Güncel hava durumu';weatherEls.feels.textContent=`${Math.round(current.feelslike??current.temp)}°`;
      weatherEls.wind.textContent=`${Math.round(current.windspeed??0)} km/sa`;
      weatherEls.updated.textContent=`Güncelleme ${new Intl.DateTimeFormat('tr-TR',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Istanbul'}).format(new Date())}`;
      weatherEls.condition.title=current.conditions||'';
    }catch(error){console.warn('Hava durumu alınamadı:',error);weatherEls.icon.textContent='🌐';weatherEls.temp.textContent='--°';weatherEls.condition.textContent='Hava durumu geçici olarak alınamıyor';weatherEls.feels.textContent='--°';weatherEls.wind.textContent='-- km/sa';weatherEls.updated.textContent='Bağlantı bekleniyor';}
  }
  updateWeather();setInterval(updateWeather,20*60*1000);

  const button=document.getElementById('fullscreen');
  async function toggleFullscreen(){try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen();}catch(err){console.warn('Tam ekran açılamadı:',err);}}
  button.addEventListener('click',toggleFullscreen);
  document.addEventListener('fullscreenchange',()=>{const active=Boolean(document.fullscreenElement);button.textContent=active?'⤢':'⛶';button.setAttribute('aria-label',active?'Tam ekrandan çık':'Tam ekrana geç');});
})();
