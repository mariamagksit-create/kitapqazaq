const books = [
  {
    title: "Абай жолы",
    author: "Мұхтар Әуезов",
    genre: "Роман",
    image: "images/abai.jpg",
    icon: "📖",
    cover: "linear-gradient(135deg,#4b2e1f,#d6a354)"
  },
  {
    title: "Көшпенділер",
    author: "Ілияс Есенберлин",
    genre: "Тарихи",
    icon: "🐎",
    image: "images/koshpendiler.jpg",
    cover: "linear-gradient(135deg,#240046,#ff9e00)"
  },
  {
    title: "Менің атым Қожа",
    author: "Бердібек Соқпақбаев",
    genre: "Повесть",
    icon: "👦",
    image: "images/koja.jpg",
    cover: "linear-gradient(135deg,#1e90ff,#ffe066)"
  },
  {
    title: "Қара сөздер",
    author: "Абай Құнанбайұлы",
    genre: "Философия",
    icon: "🖋️",
    image: "images/karasozder.jpg",
    cover: "linear-gradient(135deg,#111,#8d6e63)"
  },
  {
    title: "Махаббат қызық мол жылдар",
    author: "Әзілхан Нұршайықов",
    genre: "Махаббат",
    icon: "💕",
    image: "images/mahabbat.jpg",
    cover: "linear-gradient(135deg,#ff4f81,#ffb6c1)"
  },
  {
    title: "Ақбілек",
    author: "Жүсіпбек Аймауытов",
    genre: "Роман",
    icon: "🌙",
    image: "images/aqbilek.jpg",
    cover: "linear-gradient(135deg,#2b1055,#b983ff)"
  },
  {
    title: "Ұшқан ұя",
    author: "Бауыржан Момышұлы",
    genre: "Естелік",
    icon: "🕊️",
    image: "images/ushkan.jpg",
    cover: "linear-gradient(135deg,#1b4332,#95d5b2)"
  },
  {
    title: "Ботагөз",
    author: "Сәбит Мұқанов",
    genre: "Роман",
    icon: "🌺",
     image: "images/botagoz.jpg",
    cover: "linear-gradient(135deg,#5f0f40,#fb8b24)"
  },
  {
    title: "Қыз Жібек",
    author: "Ғабит Мүсірепов",
    genre: "Эпос",
    icon: "👑",
    image: "images/zhibek.jpg",
    cover: "linear-gradient(135deg,#9d0208,#ffba08)"
  },
  {
    title: "Көксерек",
    author: "Мұхтар Әуезов",
    genre: "Әңгіме",
    icon: "🐺",
    image: "images/kokserek.jpg",
    cover: "linear-gradient(135deg,#0b132b,#5bc0be)"
  },

  {
    title: "Шыңырау",
    author: "Әбіш Кекілбаев",
    genre: "Философия",
    icon: "🕳️",
    image: "images/shynyray.jpg",
    cover: "linear-gradient(135deg,#001219,#ee9b00)"
  },
  {
    title: "Аласапыран",
    author: "Мұхтар Мағауин",
    genre: "Тарихи",
    icon: "⚔️",
    image: "images/alasapyran.jpg",
    cover: "linear-gradient(135deg,#3c096c,#ffba08)"
  },
  {
    title: "Қилы заман",
    author: "Мұхтар Әуезов",
    genre: "Тарихи",
    icon: "🔥",
    image: "images/zaman.jpg",
    cover: "linear-gradient(135deg,#540b0e,#e09f3e)"
  },
  {
    title: "Ай мен Айша",
    author: "Шерхан Мұртаза",
    genre: "Роман",
    icon: "🌙",
    image: "images/ai.jpg",
    cover: "linear-gradient(135deg,#0b132b,#f4d35e)"
  },
  {
    title: "Қызыл жебе",
    author: "Шерхан Мұртаза",
    genre: "Тарихи",
    icon: "🏹",
    image: "images/zhebe.jpg",
    cover: "linear-gradient(135deg,#780000,#fdf0d5)"
  },
  {
    title: "IT негіздері",
    author: "Оқу құралы",
    genre: "IT",
    icon: "💻",
    image: "images/it.jpg",
    cover: "linear-gradient(135deg,#001d3d,#00b4d8)"
  },
  {
    title: "Python бағдарламалау",
    author: "Оқу құралы",
    genre: "Бағдарламалау",
    icon: "🐍",
    image: "images/pyt.jpg",
    cover: "linear-gradient(135deg,#03045e,#90e0ef)"
  },
  {
    title: "Web дизайн",
    author: "Оқу құралы",
    genre: "Дизайн",
    icon: "🎨",
    image: "images/web.jpg",
    cover: "linear-gradient(135deg,#7209b7,#f72585)"
  },
  {
    title: "Жасанды интеллект",
    author: "Оқу құралы",
    genre: "AI",
    icon: "🤖",
    image: "images/aim.jpg",
    cover: "linear-gradient(135deg,#240046,#00f5d4)"
  },
  {
    title: "Қазақ ертегілері",
    author: "Халық ауыз әдебиеті",
    genre: "Ертегі",
    icon: "✨",
    image: "images/kazakh.jpg",
    cover: "linear-gradient(135deg,#2d6a4f,#ffd166)"
  }
  ,
{
  title: "Оян, қазақ!",
  author: "Міржақып Дулатов",
  genre: "Поэзия",
  icon: "☀️",
  image: "images/oyan.jpg",
  cover: "linear-gradient(135deg,#03045e,#00b4d8)"
},
{
  title: "Бақытсыз Жамал",
  author: "Міржақып Дулатов",
  genre: "Роман",
  icon: "🥀",
  image: "images/bakytsyz.jpg",
  cover: "linear-gradient(135deg,#370617,#e85d04)"
},
{
  title: "Дарабоз",
  author: "Қабдеш Жұмаділов",
  genre: "Тарихи",
  icon: "🐎",
  image: "images/daraboz.jpg",
  cover: "linear-gradient(135deg,#3c096c,#ffba08)"
},
{
  title: "Жусан иісі",
  author: "Сайын Мұратбеков",
  genre: "Әңгіме",
  icon: "🌿",
  image: "images/zhusan.jpg",
  cover: "linear-gradient(135deg,#606c38,#dda15e)"
}
,
{
  title: "Қалың мал",
  author: "Спандияр Көбеев",
  genre: "Роман",
  icon: "🌾",
  image: "images/kalyn.jpg",
  cover: "linear-gradient(135deg,#582f0e,#ffcc80)"
},
{
  title: "Гауһартас",
  author: "Дулат Исабеков",
  genre: "Повесть",
  icon: "💎",
  image: "images/gau.jpg",
  cover: "linear-gradient(135deg,#6a040f,#ffb3c1)"
},
{
  title: "Қарғын",
  author: "Дулат Исабеков",
  genre: "Роман",
  icon: "💭",
  image: "images/kargyn.jpg",
  cover: "linear-gradient(135deg,#1d3557,#a8dadc)"
},
{
  title: "Тағдыр",
  author: "Қабдеш Жұмаділов",
  genre: "Роман",
  icon: "🛤️",
  image: "images/tagdyr.jpg",
  cover: "linear-gradient(135deg,#081c15,#74c69d)"
},
{
  title: "Соңғы көш",
  author: "Қабдеш Жұмаділов",
  genre: "Тарихи",
  icon: "🏔️",
  image: "images/songy.jpg",
  cover: "linear-gradient(135deg,#22223b,#c9ada7)"
},
{
  title: "Ақиқат пен аңыз",
  author: "Әзілхан Нұршайықов",
  genre: "Деректі",
  icon: "🎖️",
  image: "images/akikat.jpg",
  cover: "linear-gradient(135deg,#14213d,#fca311)"
},
{
  title: "Үркер",
  author: "Әбіш Кекілбаев",
  genre: "Тарихи роман",
  icon: "⭐",
  image: "images/urker.jpg",
  cover: "linear-gradient(135deg,#03071e,#f48c06)"
},
{
  title: "Елең-алаң",
  author: "Әбіш Кекілбаев",
  genre: "Роман",
  icon: "🌌",
  image: "images/elen.jpg",
  cover: "linear-gradient(135deg,#10002b,#c77dff)"
},
{
  title: "Заманауи Қазақстан",
  author: "Жинақ",
  genre: "Танымдық",
  icon: "🇰🇿",
  image: "images/zamany.jpg",
  cover: "linear-gradient(135deg,#023047,#8ecae6)"
},
{
  title: "Кәсіпкерлік негіздері",
  author: "Оқу құралы",
  genre: "Бизнес",
  icon: "🚀",
  image: "images/kasip.jpg",
  cover: "linear-gradient(135deg,#3a0ca3,#ffb703)"
},
{
  title: "SMM құпиялары",
  author: "Оқу құралы",
  genre: "Маркетинг",
  icon: "📱",
  image: "images/smm.jpg",
  cover: "linear-gradient(135deg,#ff006e,#8338ec)"
},
{
  title: "Мотивация күші",
  author: "Жинақ",
  genre: "Мотивация",
  icon: "🔥",
  image: "images/motivation.jpg",
  cover: "linear-gradient(135deg,#ff7b00,#ffea00)"
},
{
  title: "Өзін-өзі дамыту",
  author: "Жинақ",
  genre: "Психология",
  icon: "🧠",
  image: "images/ozim.jpg",
  cover: "linear-gradient(135deg,#006466,#4d194d)"
},
{
  title: "Махаббат Елі",
  author: "Мұхтар Шаханов",
  genre: "Махаббат",
  icon: "🦅",
  image: "images/eli.jpg",
  cover: "linear-gradient(135deg,#283618,#dda15e)"
},
{
  title: "Өлеңдер жинағы",
  author: "Абай Құнанбайұлы",
  genre: "Поэзия",
  icon: "🌟",
  image: "images/abaiku.jpg",
  cover: "linear-gradient(135deg,#3a0ca3,#f72585)"
},
{
  title: "Екінші болма",
  author: "Қуаныш Шонбай",
  genre: "Роман",
  icon: "🐫",
  image: "images/ekinshi.jpg",
  cover: "linear-gradient(135deg,#6c584c,#dde5b6)"
}
];

const audios = [
  {
    title: "Абай жолы",
    author: "Мұхтар Әуезов",
    duration: "10 минут",
    image: "images/abai.jpg",
    audio: "audio/abai.mp3"
  },
  {
    title: "Көшпенділер",
    author: "Ілияс Есенберлин",
    duration: "58 минут",
    image: "images/koshpendiler.jpg",
    audio: "audio/koshpendiler (2).mp3"
  },
  {
    title: "Менің атым Қожа",
    author: "Бердібек Соқпақбаев",
    duration: "10 минут",
    image: "images/koja.jpg",
    audio: "audio/koja (2).mp3"
  },
  {
    title: "Қара сөздер",
    author: "Абай Құнанбайұлы",
    duration: "10 минут",
    image: "images/karasozder.jpg",
    audio: "audio/karasoz.mp3"
  },
  {
    title: "Махаббат қызық мол жылдар",
    author: "Әзілхан Нұршайықов",
    duration: "10 минут",
    image: "images/mahabbat.jpg",
    audio: "audio/mahabbat (2).mp3"
  },
  {
    title: "Ақбілек",
    author: "Жүсіпбек Аймауытов",
    duration: "10 минут",
    image: "images/aqbilek.jpg",
    audio: "audio/aqbilek.mp3"
  },
  {
    title: "Ботагөз",
    author: "Сәбит Мұқанов",
    duration: "10 минут",
    image: "images/botagoz.jpg",
    audio: "audio/botagoz.mp3"
  }
];
const bookGrid = document.getElementById("bookGrid");

function renderBooks(list) {
  if (!bookGrid) return;

  bookGrid.innerHTML = "";

  list.forEach(book => {
    bookGrid.innerHTML += `
      <a href="book.html?book=${encodeURIComponent(book.title)}" class="book-card">
        <div class="book-cover">
          <img src="${book.image}" alt="${book.title}">
        </div>

        <h3>${book.title}</h3>
        <p>${book.author}</p>

        <div class="book-actions">
          <button class="heart-btn" onclick="saveBook(event, '${book.title}', '${book.author}', '${book.image}')">♡</button>
          <div class="book-rating">⭐ 4.9</div>
        </div>

        

        <div class="book-meta">
          <span>${book.genre}</span>
        
        </div>
      </a>
    `;
  });
}

function filterGenre(genre) {
  if (genre === "Барлығы") {
    renderBooks(books);
  } else {
    renderBooks(books.filter(book => book.genre === genre));
  }
}

renderBooks(books);

const audioGrid = document.getElementById("audioGrid");
const audioCount = document.getElementById("audioCount");

if (audioGrid) {
  audioGrid.innerHTML = "";

  audios.forEach((audio, index) => {
    audioGrid.innerHTML += `
      <div class="audio-card">
        <img src="${audio.image}" alt="${audio.title}">

        <div class="audio-info">
          <h3>${audio.title}</h3>
          <p>${audio.author}</p>

          <div class="audio-tags">
            <span>🎧 Аудио нұсқа</span>
            <span>Қолжетімді</span>
          </div>

          <div class="mini-player" id="miniPlayer${index}">
            <div class="mini-time">
              <span id="current${index}">00:00</span>
              <span id="duration${index}">00:00</span>
            </div>

            <div class="mini-progress" onclick="seekAudio(event, ${index})">
              <div id="progress${index}"></div>
            </div>
          </div>
        </div>

        <button class="audio-play" onclick="playAudioFromCard('${audio.audio}', this, ${index})">▶</button>
      </div>
    `;
  });
}

if (audioCount) {
  audioCount.innerText = audios.length;
}
let currentAudio = null;
let currentAudioBtn = null;

function playAudioFromCard(src, btn){
  if(currentAudio && currentAudioBtn !== btn){
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudioBtn.innerText = "▶";
  }

  if(!currentAudio || currentAudioBtn !== btn){
    currentAudio = new Audio(src);
    currentAudioBtn = btn;
  }

  if(currentAudio.paused){
    currentAudio.play();
    btn.innerText = "⏸";
  }else{
    currentAudio.pause();
    btn.innerText = "▶";
  }

  currentAudio.onended = () => {
    btn.innerText = "▶";
  };
}
function seekAudio(event, index){
  if(!currentAudio || !currentAudio.duration) return;

  const bar = event.currentTarget;
  const percent = event.offsetX / bar.offsetWidth;

  currentAudio.currentTime = percent * currentAudio.duration;
}
/* REAL SEARCH FIX */

const searchInputReal = document.getElementById("searchInput");

function normalizeText(text){
  return text.toLowerCase().trim();
}

function searchBooks(){
  const query = normalizeText(searchInputReal.value);

  if(query === ""){
    renderBooks(books);
    return;
  }

  const result = books.filter(book =>
    normalizeText(book.title).includes(query) ||
    normalizeText(book.author).includes(query) ||
    normalizeText(book.genre).includes(query)
  );

  renderBooks(result);

  if(result.length === 0 && bookGrid){
    bookGrid.innerHTML = `
      <div style="
        grid-column:1/-1;
        padding:35px;
        border-radius:24px;
        background:rgba(255,255,255,.06);
        border:1px solid rgba(255,211,106,.2);
        color:#ffd36a;
        text-align:center;
        font-size:22px;
        font-weight:800;
      ">
        Ештеңе табылмады 😕
      </div>
    `;
  }

  const booksSection = document.getElementById("books");
  if(booksSection){
    booksSection.scrollIntoView({
      behavior:"smooth",
      block:"start"
    });
  }
}

if(searchInputReal){
  searchInputReal.addEventListener("input", searchBooks);
}