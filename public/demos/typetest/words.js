const WORDS = {
  uz: [
    "olma", "kitob", "maktab", "uy", "dunyo", "hayot", "sevgi", "doost",
    "inson", "vaqt", "ish", "sogliq", "baxt", "ozod", "kuch", "nur", "quyosh",
    "daryo", "tog", "yulduz", "osmon", "yer", "havo", "suv", "olov", "shamol",
    "gul", "daraxt", "ormon", "otloq", "qush", "baliq", "hayvon", "tabiat",
    "odamlar", "jamiyat", "oila", "ota", "ona", "bola", "aka", "uka", "opa", "singil",
    "oquvchi", "oqituvchi", "talaba", "professor", "shifokor", "muhandis",
    "kompyuter", "telefon", "internet", "dastur", "fayl", "malumot", "texnologiya",
    "kelajak", "tarix", "madaniyat", "til", "fan", "sanat", "musiqa", "rasm",
    "sport", "futbol", "basketbol", "suzish", "yugurish", "oyin", "galaba",
    "shahar", "qishloq", "mamlakat", "davlat", "Toshkent", "Samarqand",
    "Buxoro", "Fargona", "Namangan", "Andijon", "Xorazm",
    "mehnat", "harakat", "maqsad", "orzu", "umid", "sabr", "jasurlik",
    "bilim", "aql", "donishmandlik", "tajriba", "konikma", "mahorat",
    "rahmat", "iltimos", "salom", "xayr", "tez", "sekin", "baland",
    "past", "katta", "kichik", "yangi", "eski", "chiroyli", "ajoyib",
    "qiziqarli", "muhim", "zarur", "foydali", "qulay", "ishonch",
    "xurmat", "mehr", "samimiy", "adolat", "haqiqat", "ozodlik"
  ],
  ru: [
    "привет", "мир", "дом", "книга", "школа", "друг", "время", "жизнь", "любовь",
    "человек", "работа", "здоровье", "счастье", "свобода", "сила", "свет", "солнце",
    "река", "гора", "звезда", "небо", "земля", "воздух", "вода", "огонь", "ветер",
    "цветок", "дерево", "лес", "поле", "птица", "рыба", "животное", "природа",
    "люди", "общество", "семья", "отец", "мать", "ребёнок", "брат", "сестра",
    "ученик", "учитель", "студент", "профессор", "врач", "инженер",
    "компьютер", "телефон", "интернет", "программа", "файл", "данные", "технология",
    "будущее", "история", "культура", "язык", "наука", "искусство", "музыка",
    "спорт", "футбол", "баскетбол", "плавание", "бег", "игра", "победа",
    "город", "деревня", "страна", "государство", "Россия", "Москва",
    "труд", "движение", "цель", "мечта", "надежда", "терпение", "храбрость",
    "знание", "разум", "мудрость", "опыт", "умение", "мастерство",
    "спасибо", "пожалуйста", "извините", "пока", "здравствуйте"
  ],
  en: [
    "apple", "book", "school", "house", "street", "world", "life", "love", "friend",
    "person", "time", "work", "health", "happy", "free", "power", "light", "sun",
    "river", "mountain", "star", "sky", "earth", "air", "water", "fire", "wind",
    "flower", "tree", "forest", "field", "bird", "fish", "animal", "nature",
    "people", "society", "family", "father", "mother", "child", "brother", "sister",
    "student", "teacher", "professor", "doctor", "engineer", "developer",
    "computer", "phone", "internet", "program", "file", "data", "technology",
    "future", "history", "culture", "language", "science", "art", "music", "paint",
    "sport", "football", "basketball", "swim", "run", "game", "victory", "win",
    "city", "village", "country", "nation", "galaxy", "keyboard", "typing",
    "speed", "accuracy", "combo", "streak", "perfect", "dream", "hope",
    "courage", "wisdom", "knowledge", "skill", "master", "thank", "please",
    "sorry", "hello", "goodbye", "welcome", "amazing", "fast", "slow",
    "high", "low", "big", "small", "new", "old", "cool", "great",
    "space", "universe", "planet", "rocket", "orbit", "cosmos", "quantum",
    "code", "debug", "deploy", "server", "cloud", "build", "test", "launch"
  ]
};

function generateWordList(lang, count) {
  const pool = (WORDS[lang] || WORDS.en).filter(w => !w.includes(' '));
  const result = [];
  for (let i = 0; i < count; i++) {
    result.push(pool[Math.floor(Math.random() * pool.length)]);
  }
  return result;
}
