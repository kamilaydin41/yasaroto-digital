(function () {
  'use strict';

  var dateEl = document.getElementById('date');
  var timeEl = document.getElementById('time');

  /*
   * TV compatibility:
   * - No Intl, arrow functions, async/await, template strings,
   *   optional chaining, nullish coalescing or AbortSignal.timeout.
   * - Fixed Turkey time (UTC+3), independent of the TV timezone setting.
   */
  function pad2(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function updateClock() {
    var now = new Date();
    var turkeyTime = new Date(now.getTime() + (3 * 60 * 60 * 1000));
    var days = [
      'Pazar', 'Pazartesi', 'Salı', 'Çarşamba',
      'Perşembe', 'Cuma', 'Cumartesi'
    ];
    var months = [
      'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
      'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
    ];

    var dateText = pad2(turkeyTime.getUTCDate()) + ' ' +
      months[turkeyTime.getUTCMonth()] + ' ' +
      turkeyTime.getUTCFullYear() + ' ' +
      days[turkeyTime.getUTCDay()];

    var timeText = pad2(turkeyTime.getUTCHours()) + ':' +
      pad2(turkeyTime.getUTCMinutes()) + ':' +
      pad2(turkeyTime.getUTCSeconds());

    if (dateEl) {
      dateEl.innerHTML = dateText;
    }
    if (timeEl) {
      timeEl.innerHTML = timeText;
      if (timeEl.setAttribute) {
        timeEl.setAttribute('datetime',
          turkeyTime.getUTCFullYear() + '-' +
          pad2(turkeyTime.getUTCMonth() + 1) + '-' +
          pad2(turkeyTime.getUTCDate()) + 'T' + timeText + '+03:00');
      }
    }
  }

  // Render immediately, then update once per second.
  updateClock();
  window.setInterval(updateClock, 1000);

  var weatherEls = {
    icon: document.getElementById('weather-icon'),
    temp: document.getElementById('weather-temp'),
    condition: document.getElementById('weather-condition'),
    feels: document.getElementById('weather-feels'),
    wind: document.getElementById('weather-wind'),
    updated: document.getElementById('weather-updated')
  };

  var weatherIcons = {
    'clear-day': '☀️',
    'clear-night': '🌙',
    'partly-cloudy-day': '🌤️',
    'partly-cloudy-night': '☁️',
    'cloudy': '☁️',
    'rain': '🌧️',
    'showers-day': '🌦️',
    'showers-night': '🌧️',
    'thunder-rain': '⛈️',
    'thunder-showers-day': '⛈️',
    'thunder-showers-night': '⛈️',
    'snow': '❄️',
    'fog': '🌫️',
    'wind': '💨'
  };

  function setText(element, value) {
    if (element) {
      element.innerHTML = value;
    }
  }

  function showWeatherError() {
    setText(weatherEls.icon, '🌐');
    setText(weatherEls.temp, '--°');
    setText(weatherEls.condition, 'Hava durumu geçici olarak alınamıyor');
    setText(weatherEls.feels, '--°');
    setText(weatherEls.wind, '-- km/sa');
    setText(weatherEls.updated, 'Bağlantı bekleniyor');
  }

  function showWeather(data) {
    var current = data && data.currentConditions;
    var icon;
    var temp;
    var feels;
    var wind;
    var now = new Date();
    var turkeyTime = new Date(now.getTime() + (3 * 60 * 60 * 1000));

    if (!current || typeof current.temp !== 'number') {
      showWeatherError();
      return;
    }

    icon = weatherIcons[current.icon] || '🌤️';
    temp = Math.round(current.temp);
    feels = typeof current.feelslike === 'number' ?
      Math.round(current.feelslike) : temp;
    wind = typeof current.windspeed === 'number' ?
      Math.round(current.windspeed) : 0;

    setText(weatherEls.icon, icon);
    setText(weatherEls.temp, temp + '°');
    setText(weatherEls.condition, current.conditions || 'Güncel hava durumu');
    setText(weatherEls.feels, feels + '°');
    setText(weatherEls.wind, wind + ' km/sa');
    setText(weatherEls.updated,
      'Güncelleme ' + pad2(turkeyTime.getUTCHours()) + ':' +
      pad2(turkeyTime.getUTCMinutes()));
  }

  function updateWeather() {
    var place = encodeURIComponent('Izmit,Kocaeli,Turkey');
    var url = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/' +
      place + '?unitGroup=metric&include=current&contentType=json&source=llms';
    var request;

    // XMLHttpRequest is used instead of fetch for older Smart TV browsers.
    if (window.XMLHttpRequest) {
      try {
        request = new XMLHttpRequest();
        request.open('GET', url, true);
        request.timeout = 15000;
        request.onreadystatechange = function () {
          var data;
          if (request.readyState !== 4) {
            return;
          }
          if (request.status >= 200 && request.status < 300) {
            try {
              data = JSON.parse(request.responseText);
              showWeather(data);
            } catch (error) {
              showWeatherError();
            }
          } else {
            showWeatherError();
          }
        };
        request.ontimeout = showWeatherError;
        request.onerror = showWeatherError;
        request.send(null);
      } catch (error) {
        showWeatherError();
      }
    } else {
      showWeatherError();
    }
  }

  updateWeather();
  window.setInterval(updateWeather, 20 * 60 * 1000);

  // Fullscreen is optional; unsupported TVs simply keep showing the board.
  var button = document.getElementById('fullscreen');

  function toggleFullscreen() {
    var root = document.documentElement;
    try {
      if (root.requestFullscreen) {
        if (!document.fullscreenElement) {
          root.requestFullscreen();
        } else if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      } else if (root.webkitRequestFullscreen) {
        root.webkitRequestFullscreen();
      } else if (root.webkitRequestFullScreen) {
        root.webkitRequestFullScreen();
      }
    } catch (error) {
      // Fullscreen is not required for the display to work.
    }
  }

  if (button && button.addEventListener) {
    button.addEventListener('click', toggleFullscreen, false);
  } else if (button && button.attachEvent) {
    button.attachEvent('onclick', toggleFullscreen);
  }

  function updateFullscreenButton() {
    if (!button) {
      return;
    }
    var active = !!(document.fullscreenElement ||
      document.webkitFullscreenElement);
    button.innerHTML = active ? '⤢' : '⛶';
    button.setAttribute('aria-label',
      active ? 'Tam ekrandan çık' : 'Tam ekrana geç');
  }

  if (document.addEventListener) {
    document.addEventListener('fullscreenchange', updateFullscreenButton, false);
    document.addEventListener('webkitfullscreenchange', updateFullscreenButton, false);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) {
        updateClock();
      }
    }, false);
  }
})();
