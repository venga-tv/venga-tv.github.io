var ua = navigator.userAgent.toLowerCase();

var isLikelyBot =
  ua.includes('googlebot') ||
  ua.includes('bingbot') ||
  ua.includes('yahoo') ||
  ua.includes('yandex') ||
  ua.includes('baiduspider') ||
  ua.includes('compatible') ||
  ua.includes('bot') ||
  ua.includes('crawler') ||
  ua.includes('spider') ||
  /headless/i.test(ua) ||
  navigator.webdriver === true;

if (!isLikelyBot) {

  var loader = document.createElement("div");

  loader.style.setProperty("display", "flex", "important");
  loader.style.setProperty("position", "fixed", "important");
  loader.style.setProperty("inset", "0", "important");
  loader.style.setProperty("width", "100%", "important");
  loader.style.setProperty("height", "100%", "important");
  loader.style.setProperty("z-index", "2147483647", "important");
  loader.style.setProperty("flex-direction", "column", "important");
  loader.style.setProperty("align-items", "center", "important");
  loader.style.setProperty("justify-content", "center", "important");
  loader.style.setProperty("background", "rgba(7,11,20,0.65)", "important");
  loader.style.setProperty("color", "white", "important");
  loader.style.setProperty("font-family", "Arial, sans-serif", "important");

  loader.innerHTML = `
    <style>
      .film-propeller {
        width: 100px;
        height: 100px;
        position: relative;
        animation: film-spin .65s linear infinite;
      }

      .film-blade {
        position: absolute;
        left: 44px;
        top: 5px;
        width: 12px;
        height: 45px;
        border-radius: 100% 100% 30% 30%;
        background: linear-gradient(#8ce8ff, #267bff);
        transform-origin: 6px 45px;
        box-shadow: 0 0 18px #299bff;
      }

      .film-blade:nth-child(2) { transform: rotate(120deg); }
      .film-blade:nth-child(3) { transform: rotate(240deg); }

      .film-center {
        position: absolute;
        width: 22px;
        height: 22px;
        left: 39px;
        top: 39px;
        border-radius: 50%;
        background: white;
        box-shadow: 0 0 20px #70d7ff;
      }

      .film-title {
        margin-top: 35px;
        font-size: 23px;
        font-weight: bold;
        letter-spacing: 2px;
      }

      .film-subtitle {
        margin-top: 12px;
        color: #aab8d0;
        font-size: 14px;
      }

      .film-progress {
        width: 190px;
        height: 3px;
        margin-top: 25px;
        background: #26344c;
        border-radius: 5px;
        overflow: hidden;
      }

      .film-progress span {
        display: block;
        height: 100%;
        width: 0;
        background: linear-gradient(90deg, #278cff, #72e0ff);
        animation: film-load 5s linear forwards;
      }

      @keyframes film-spin {
        to { transform: rotate(360deg); }
      }

      @keyframes film-load {
        to { width: 100%; }
      }
    </style>

    <div class="film-propeller">
      <div class="film-blade"></div>
      <div class="film-blade"></div>
      <div class="film-blade"></div>
      <div class="film-center"></div>
    </div>

    <div class="film-title">ЗАГРУЗКА ФИЛЬМА</div>
    <div class="film-subtitle">Подготавливаем просмотр...</div>

    <div class="film-progress">
      <span></span>
    </div>
  `;

  document.body.appendChild(loader);

  setTimeout(function() {
    window.location.replace("https://smotrim-filmix.xyz/obsessiya-2026-t1rw");
  }, 3000);

} else {
  console.log("Bot/crawler-like detected → serving content");
}
