const modal = document.getElementById("loginModal");
const modalBtn = document.querySelector(".modal-btn");
const closeLogin = document.getElementById("closeLogin");

if (closeLogin && modal) {
  closeLogin.addEventListener("click", () => {
    modal.classList.remove("show");
  });
}

window.addEventListener("click", (e) => {
  if (modal && e.target === modal) {
    modal.classList.remove("show");
  }
});

if (modalBtn) {
  modalBtn.addEventListener("click", () => {
    const emailInput = document.querySelector(".auth-right input[type='email']");
    const email = emailInput ? emailInput.value : "user@mail.com";

    localStorage.setItem("currentUser", JSON.stringify({
      name: "Мариям",
      email: email,
      status: "Premium Reader"
    }));

    window.location.href = "profile.html";
  });
}

 /* AI CHAT — SMART LOCAL KITAPBOT */

const sendBtn = document.getElementById("sendBtn");
const chatInput = document.getElementById("chatInput");
const messages = document.getElementById("messages");
const aiSuggestBtn = document.getElementById("aiSuggestBtn");

function addMessage(text, type){
  if(!messages) return;

  messages.innerHTML += `
    <div class="${type === "user" ? "user-message" : "bot-message"}">
      ${text}
    </div>
  `;

  messages.scrollTop = messages.scrollHeight;
}

function normalizeMessage(text){
  return text
    .toLowerCase()
    .replace(/[.,!?]/g, "")
    .trim();
}

function findBooksByText(text){
  if(typeof books === "undefined") return [];

  return books.filter(book =>
    book.title.toLowerCase().includes(text) ||
    book.author.toLowerCase().includes(text) ||
    book.genre.toLowerCase().includes(text)
  );
}

function makeBookList(foundBooks){
  return foundBooks.slice(0, 5).map(book =>
    `📖 <b>${book.title}</b> — ${book.author} <br><span style="color:#aaa">Жанры: ${book.genre}</span>`
  ).join("<br><br>");
}

function getBotReply(message){
  const text = normalizeMessage(message);

  if(text.length < 2){
    return "Сұрағыңызды толық жазыңызшы 😊 Мысалы: «маған махаббат туралы кітап ұсын» немесе «Абай туралы кітап бар ма?»";
  }

  if(text.includes("сәлем") || text.includes("салам") || text.includes("привет") || text.includes("hello")){
    return "Сәлем! Мен KitapBot көмекшісімін 🤖📚 Сізге кітап таңдауға, жанр табуға, автор бойынша іздеуге және платформаны түсіндіруге көмектесемін.";
  }

  if(text.includes("рахмет") || text.includes("спасибо")){
    return "Әрқашан көмектесуге дайынмын 😊📚 Тағы қандай кітап іздейміз?";
  }

  if(text.includes("сен кім") || text.includes("кімсің") || text.includes("бот")){
    return "Мен KitapBot — қазақ тіліндегі электронды кітаптар мен аудиокітаптарға арналған платформаның AI көмекшісімін 🤖";
  }

  if(text.includes("не істей") || text.includes("мүмкіндік") || text.includes("функция")){
    return "Бұл платформада электронды кітап оқу, аудиокітап тыңдау, жанр бойынша іздеу, кітаптарды таңдаулыға сақтау, пікір қалдыру және интерактивті ойындар ойнау мүмкіндігі бар ✨";
  }

  if(text.includes("pdf") || text.includes("оқу") || text.includes("ашу")){
    return "Кітапты оқу үшін кітап карточкасын басыңыз. Жеке кітап бетінде PDF нұсқасы ашылады 📖";
  }

  if(text.includes("аудио") || text.includes("тыңдау") || text.includes("mp3")){
    return "Аудиокітаптар бөлімінде аудио нұсқасы бар кітаптар көрсетіледі. Play батырмасын бассаңыз, аудио қосылады 🎧";
  }

  if(text.includes("ойын") || text.includes("викторина")){
    return "Ойындар бөлімінде 3 интерактивті ойын бар: кітап викторинасы, авторды тап және жанрды тап 🎮";
  }

  if(text.includes("профиль") || text.includes("сақталған") || text.includes("таңдаулы")){
    return "Ұнаған кітаптарды жүрек белгісі арқылы сақтап, профиль бетінде қайта көруге болады ❤️";
  }

  if(text.includes("махаббат")){
    return "Махаббат тақырыбы бойынша сізге мына кітаптарды ұсынамын:<br><br>💕 <b>Махаббат қызық мол жылдар</b><br>💕 <b>Қыз Жібек</b><br>💕 <b>Гауһартас</b><br><br>Бұл кітаптар сезім, адалдық және адам қарым-қатынасы туралы.";
  }

  if(text.includes("тарих") || text.includes("тарихи")){
    return "Тарихи бағыт бойынша ұсынымдар:<br><br>📜 <b>Көшпенділер</b><br>📜 <b>Дарабоз</b><br>📜 <b>Қызыл жебе</b><br>📜 <b>Аласапыран</b><br><br>Бұл шығармаларда елдік, тарихи оқиғалар және ұлттық рух кеңінен суреттеледі.";
  }

  if(text.includes("it") || text.includes("айти") || text.includes("python") || text.includes("web") || text.includes("бағдарламалау")){
    return "IT бағыты бойынша:<br><br>💻 <b>IT негіздері</b><br>🐍 <b>Python бағдарламалау</b><br>🎨 <b>Web дизайн</b><br>🤖 <b>Жасанды интеллект</b><br><br>Бұл кітаптар технология мен бағдарламалауды үйренуге көмектеседі.";
  }

  if(text.includes("ертегі") || text.includes("балалар")){
    return "Балаларға және жеңіл оқуға арналған кітап ретінде <b>Қазақ ертегілері</b> жинағын ұсынамын ✨";
  }

  if(text.includes("мотивация") || text.includes("даму") || text.includes("психология")){
    return "Өзін дамыту бағыты бойынша:<br><br>🔥 <b>Мотивация күші</b><br>🧠 <b>Өзін-өзі дамыту</b><br>🚀 <b>Кәсіпкерлік негіздері</b><br><br>Бұл кітаптар мақсат қоюға, ойды дамытуға және тұлғалық өсуге көмектеседі.";
  }

  if(text.includes("абай")){
    return "Абай бойынша платформада бірнеше материал бар:<br><br>📖 <b>Абай жолы</b> — Мұхтар Әуезов<br>🖋️ <b>Қара сөздер</b> — Абай Құнанбайұлы<br>🌟 <b>Өлеңдер жинағы</b> — Абай Құнанбайұлы";
  }

  const foundBooks = findBooksByText(text);

  if(foundBooks.length > 0){
    return `Сұрағыңыз бойынша мына кітаптар табылды:<br><br>${makeBookList(foundBooks)}`;
  }

  return "Мен бұл сұрақты нақты түсінбедім, бірақ сізге жанр бойынша көмектесе аламын 😊<br><br>Мысалы былай жазыңыз:<br>• маған махаббат туралы кітап ұсын<br>• тарихи кітап керек<br>• IT кітаптары бар ма?<br>• Абай туралы не бар?<br>• аудио кітап бар ма?";
}

function sendMessage(){
  if(!chatInput || !messages) return;

  const userText = chatInput.value.trim();
  if(userText === "") return;

  addMessage(userText, "user");
  chatInput.value = "";

  setTimeout(() => {
    const reply = getBotReply(userText);
    addMessage(reply, "bot");
  }, 500);
}

if(sendBtn){
  sendBtn.addEventListener("click", sendMessage);
}

if(chatInput){
  chatInput.addEventListener("keypress", (e) => {
    if(e.key === "Enter") sendMessage();
  });
}

if(aiSuggestBtn){
  aiSuggestBtn.addEventListener("click", () => {
    addMessage("Маған кітап ұсын", "user");

    setTimeout(() => {
      addMessage(
        "Бүгін сізге <b>Абай жолы</b>, <b>Көшпенділер</b> және <b>Махаббат қызық мол жылдар</b> кітаптарын ұсынамын 📚✨",
        "bot"
      );
    }, 500);
  });
}
/* SEARCH */

const searchInput = document.getElementById("searchInput");

function searchAllBooks(value) {
  const query = value.toLowerCase().trim();

  if (!query) {
    renderBooks(books);
    return;
  }

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(query) ||
    book.author.toLowerCase().includes(query) ||
    book.genre.toLowerCase().includes(query)
  );

  renderBooks(filteredBooks);

  if (filteredBooks.length === 0 && bookGrid) {
    bookGrid.innerHTML = `
      <div style="
        grid-column:1/-1;
        padding:35px;
        border-radius:24px;
        background:rgba(255,255,255,.06);
        border:1px solid rgba(255,211,106,.18);
        color:#ffd36a;
        font-weight:800;
        text-align:center;
      ">
        Ештеңе табылмады 😕
      </div>
    `;
  }
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    searchAllBooks(searchInput.value);
  });
}

/* PREMIUM GAMES */

let gameScore = 0;
let activeGame = "quiz";
let activeQuestion = null;
let usedQuestionIndexes = [];

const quizQuestions = [
  { q:"Бұл роман қазақ халқының тұрмысын, Абай өмірін және XIX ғасырдағы қоғамды бейнелейді.", a:"Абай жолы", options:["Абай жолы","Көшпенділер","Қара сөздер","Ақбілек"] },
  { q:"Бұл шығармада мектеп оқушысы Қожаның қызықты өмірі суреттеледі.", a:"Менің атым Қожа", options:["Көксерек","Менің атым Қожа","Жусан иісі","Қалың мал"] },
  { q:"Қазақ хандығы, елдік күрес және тарихи оқиғалар кеңінен суреттелетін роман.", a:"Көшпенділер", options:["Ботагөз","Көшпенділер","Гауһартас","Өзін-өзі дамыту"] },
  { q:"Адам, қоғам, білім, мінез және рухани даму туралы философиялық еңбек.", a:"Қара сөздер", options:["Қара сөздер","Дарабоз","Қыз Жібек","SMM құпиялары"] },
  { q:"Соғыс жылдарындағы ауыл балаларының өмірі мен Аянның тағдыры суреттелетін шығарма.", a:"Жусан иісі", options:["Жусан иісі","Ақбілек","Ай мен Айша","Екінші болма"] },
  { q:"Қасқыр бөлтірігі арқылы адам мен табиғат арасындағы күрделі байланыс көрсетіледі.", a:"Көксерек", options:["Көксерек","Махаббат Елі","Қарғын","Python бағдарламалау"] },
  { q:"Қазақ қызының тағдыры мен қоғамдағы ауыр кезеңді суреттейтін психологиялық роман.", a:"Ақбілек", options:["Ақбілек","Қызыл жебе","Ұшқан ұя","Web дизайн"] },
  { q:"Ұлттық тәрбие, отбасы құндылығы және балалық шақ туралы естелік шығарма.", a:"Ұшқан ұя", options:["Ұшқан ұя","Қалың мал","Үркер","Бақытсыз Жамал"] },
  { q:"Қазақ халқының лиро-эпостық махаббат жыры.", a:"Қыз Жібек", options:["Қыз Жібек","Қарғын","Тағдыр","IT негіздері"] },
  { q:"Тұрар Рысқұловтың өмір жолын суреттейтін тарихи роман.", a:"Қызыл жебе", options:["Қызыл жебе","Аласапыран","Дарабоз","Қазақ ертегілері"] },
  { q:"Әлеуметтік желі, контент және маркетинг туралы пайдалы кітап.", a:"SMM құпиялары", options:["SMM құпиялары","Өлеңдер жинағы","Қилы заман","Гауһартас"] },
  { q:"Бағдарламалау тілін үйренуге арналған IT бағыттағы кітап.", a:"Python бағдарламалау", options:["Python бағдарламалау","Қара сөздер","Махаббат Елі","Қарғын"] },
  { q:"Балаларға арналған халық ауыз әдебиеті жинағы.", a:"Қазақ ертегілері", options:["Қазақ ертегілері","Ақбілек","Ақиқат пен аңыз","Шыңырау"] },
  { q:"Махаббат, студенттік өмір және адал сезім туралы роман.", a:"Махаббат қызық мол жылдар", options:["Махаббат қызық мол жылдар","Көксерек","Дарабоз","Web дизайн"] },
  { q:"Елдік, тарих және батырлық рухты көрсететін шығарма.", a:"Дарабоз", options:["Дарабоз","Өзін-өзі дамыту","Ботагөз","Қазақ ертегілері"] }
];

function buildAuthorQuestions(){
  return books.slice(0,15).map(book=>{
    const wrong = books.filter(b=>b.author !== book.author).slice(0,3).map(b=>b.author);
    return {
      q:`«${book.title}» кітабының авторы кім?`,
      a:book.author,
      options:[book.author,...wrong].sort(()=>Math.random()-0.5)
    };
  });
}

function buildGenreQuestions(){
  return books.slice(0,15).map(book=>{
    const genres = [...new Set(books.map(b=>b.genre).filter(g=>g !== book.genre))].slice(0,3);
    return {
      q:`«${book.title}» қай жанрға жатады?`,
      a:book.genre,
      options:[book.genre,...genres].sort(()=>Math.random()-0.5)
    };
  });
}

function getCurrentQuestions(){
  if(activeGame === "quiz") return quizQuestions;
  if(activeGame === "author") return buildAuthorQuestions();
  if(activeGame === "genre") return buildGenreQuestions();
  return quizQuestions;
}

function openGame(type){
  activeGame = type;
  gameScore = 0;
  usedQuestionIndexes = [];

  const box = document.getElementById("gamePlayground");
  const title = document.getElementById("gameTitle");
  const icon = document.getElementById("gameIcon");
  const score = document.getElementById("score");

  if(!box || !title || !icon || !score) return;

  box.classList.add("show");
  score.innerText = gameScore;

  if(type === "quiz"){
    title.innerText = "Кітап викторинасы";
    icon.innerText = "📚";
  }

  if(type === "author"){
    title.innerText = "Авторды тап";
    icon.innerText = "✍️";
  }

  if(type === "genre"){
    title.innerText = "Жанрды тап";
    icon.innerText = "🎭";
  }

  nextGameQuestion();
  box.scrollIntoView({behavior:"smooth"});
}

function closeGame(){
  const box = document.getElementById("gamePlayground");
  if(box) box.classList.remove("show");
}

function nextGameQuestion(){
  const questions = getCurrentQuestions();

  if(usedQuestionIndexes.length === questions.length){
   document.getElementById("gameQuestion").innerHTML = `
  <div class="question-main">Нәтижеңіз: ${gameScore}/${questions.length}</div>
  <div class="question-count">🎉 Ойын аяқталды</div>
`;
    document.getElementById("answerGrid").innerHTML = "";
    document.getElementById("gameResult").innerText = "Жарайсыз! Барлық 15 сұрақ аяқталды 🎉";
    return;
  }

  let randomIndex;
  do{
    randomIndex = Math.floor(Math.random() * questions.length);
  }while(usedQuestionIndexes.includes(randomIndex));

  usedQuestionIndexes.push(randomIndex);
  activeQuestion = questions[randomIndex];

  document.getElementById("gameQuestion").innerHTML = `
  <div class="question-main">${activeQuestion.q}</div>
  <div class="question-count">📖 Сұрақ ${usedQuestionIndexes.length} / ${questions.length}</div>
`;

  document.getElementById("gameResult").innerText = "";

  const answerGrid = document.getElementById("answerGrid");
  answerGrid.innerHTML = "";

  activeQuestion.options.forEach(option=>{
    answerGrid.innerHTML += `
      <button onclick='checkGameAnswer(${JSON.stringify(option)})'>${option}</button>
    `;
  });
}

function checkGameAnswer(selected){
  const result = document.getElementById("gameResult");
  const score = document.getElementById("score");

  if(selected === activeQuestion.a){
    gameScore++;
    result.innerText = "Дұрыс жауап! 🔥";
  }else{
    result.innerText = "Қате жауап 😭 Дұрысы: " + activeQuestion.a;
  }

  score.innerText = gameScore;
}