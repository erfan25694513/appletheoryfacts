// script.js (فارسی شده — فکت‌ها و پیام‌ها)

/*
  ساختار اصلی و منطق کد حفظ شده.
  فقط متن‌های نمایشی و فکت‌ها به فارسی ترجمه شده‌اند.
*/

const facts = {
  // دسته‌بندی علم
  astronomy: [
    "یک روز در زهره از یک سالش طولانی‌تر است.",
    "ستاره‌ها در کیهان بیشتر از دانه‌های شن روی زمین‌اند.",
    "ستاره‌های نوترونی می‌توانند تا ۶۰۰ دور در ثانیه بچرخند.",
    "مشتری ۹۵ قمر شناخته‌شده دارد؛ چهار قمر بزرگ آن در ۱۶۱۰ کشف شدند.",
    "یک میلیون کرهٔ زمین داخل خورشید جا می‌شوند.",
    "پروکسیما قنطورس نزدیک‌ترین ستاره به زمین بعد از خورشید است (۴.۲۴ سال نوری).",
    "سیاه‌چاله‌ها می‌توانند گذر زمان را کند کنند.",
    "قمر تایتان در زحل دریاچه‌ها و رودخانه‌هایی از متان دارد."
  ],
  biology: [
    "میتوکندری به نام نیروگاه سلول شناخته می‌شود.",
    "DNA انسان حدود ۶۰٪ با موز مشترک است.",
    "بدن انسان بیش از ۳۷ تریلیون سلول دارد.",
    "مغز حدود ۲۰٪ از انرژی بدن را مصرف می‌کند.",
    "انسان‌ها ۹۹.۹٪ DNA مشابه دارند.",
    "چشم انسان تقریباً ۱۰ میلیون رنگ را تمییز می‌دهد.",
    "بعضی باکتری‌ها در دمای بیش از ۱۲۱°C زنده می‌مانند.",
    "تاردیگرادها می‌توانند برای روزها در خلا فضا زنده بمانند."
  ],
  physics: [
    "نور هم ذره است هم موج.",
    "صفر مطلق نقطه‌ای است که حرکت اتم‌ها متوقف می‌شود.",
    "یک قاشق چای‌خوری از مادهٔ ستارهٔ نوترونی میلیاردها تن وزن دارد.",
    "زمان در میدان گرانشی قوی کندتر می‌گذرد (نسبیت).",
    "صدا در آب حدود ۴ برابر سریع‌تر از هوا حرکت می‌کند.",
    "صاعقه از سطح خورشید هم داغ‌تر است.",
    "درهم‌تنیدگی کوانتومی، ذرات را سریعاً به هم مرتبط می‌کند.",
    "سرعت نور در خلا ۲۹۹٬۷۹۲٬۴۵۸ متر بر ثانیه است."
  ],
  chemistry: [
    "بوی باران از ماده‌ای به نام ژئوسمین می‌آید.",
    "هیدروژن فراوان‌ترین عنصر در کیهان است.",
    "یک گرم طلا را می‌توان به سیمی بیش از ۲ کیلومتر کشید.",
    "الماس و گرافیت هر دو از کربن‌اند اما متفاوت عمل می‌کنند.",
    "آب در زمین به‌صورت طبیعی در سه حالت وجود دارد.",
    "هلیوم ابتدا در خورشید شناسایی شد.",
    "یک قطره آب شامل میلیاردها میلیارد اتم است.",
    "اسید سولفوریک بسیار خورنده است اما در باتری‌ها کاربرد دارد."
  ],
  "earth-science": [
    "هستهٔ زمین به اندازهٔ سطح خورشید داغ است.",
    "قاره‌ها هر سال چند سانتی‌متر حرکت می‌کنند.",
    "آتشفشان می‌تواند برای سال‌ها دمای جهانی را کاهش دهد.",
    "عمیق‌ترین نقطهٔ زمین گودال ماریانا است.",
    "قطب‌های مغناطیسی زمین هر چند صد هزار سال جابجا می‌شوند.",
    "بیش از ۹۹٪ گونه‌هایی که روزی زیسته‌اند منقرض شده‌اند."
  ],
  medical: [
    "قلب حدود ۱۰۰٬۰۰۰ بار در روز می‌تپد.",
    "مغز تقریباً ۸۶ میلیارد نورون دارد.",
    "معده هر ۳-۴ روز پوشش خود را بازسازی می‌کند.",
    "نوزادان ۲۷۰ استخوان دارند؛ بزرگسالان ۲۰۶.",
    "بینی می‌تواند بیش از یک تریلیون بو تشخیص دهد.",
    "کبد می‌تواند خود را حتی پس از برداشت ۷۵٪ بازسازی کند."
  ],

  // حیوانات و طبیعت
  mammals: [
    "نهنگ آبی بزرگ‌ترین حیوان شناخته‌شده است.",
    "گروهی از پانداها 'شرم' نامیده می‌شود.",
    "فیل‌ها از طریق پاهایشان ارتعاشات را می‌شنوند.",
    "خفاش‌ها تنها پستاندارانی‌اند که پرواز واقعی دارند.",
    "دلفین‌ها نام‌های خاص برای هم دارند (سوت منحصربه‌فرد).",
    "کوالا روزانه ۱۸-۲۲ ساعت می‌خوابد.",
    "زبان زرافه بلند و تیره است تا در برابر آفتاب محافظت شود."
  ],
  birds: [
    "کبوترها می‌توانند در تشخیص برخی سرطان‌ها کمک کنند.",
    "جغدها پرهایی برای پرواز بی‌صدا دارند.",
    "ترن قطبی هر سال بیش از ۴۰٬۰۰۰ مایل سفر می‌کند.",
    "مرغ مگس‌خوار می‌تواند به عقب پرواز کند.",
    "گروهی از فلامینگوها 'نمایش' نامیده می‌شود.",
    "پنگوئن‌ها تا ۲۰ دقیقه زیر آب نفس‌شان را نگه می‌دارند.",
    "کلاغ‌ها چهره‌ها را به خاطر می‌سپارند و می‌توانند کینه نگه دارند.",
    "سریع‌ترین پرنده در شیرجه سرعتی بیش از ۳۸۰ کیلومتر بر ساعت دارد."
  ],
  "marine-life": [
    "هشت‌پا سه قلب و خون آبی دارد.",
    "کوسه‌ها از درختان قدیمی‌ترند.",
    "گروهی از ژله‌ماهی‌ها را 'ضربه' می‌نامند.",
    "سمورهای دریایی دست در دست می‌خوابند تا جدا نشوند.",
    "هشت‌پای بزرگ می‌تواند رنگ و بافت پوستش را تغییر دهد.",
    "برخی ماهی‌های عمق دریا نور تولید می‌کنند.",
    "آواز نهنگ‌ها می‌تواند صدها مایل زیر آب سفر کند."
  ],
  insects: [
    "زنبورها با رقص محل گل‌ها را نشان می‌دهند.",
    "یک کلنی مورچه می‌تواند میلیون‌ها عضو داشته باشد.",
    "سنجاقک‌ها ۳۰۰ میلیون سال است وجود دارند.",
    "پروانه‌ها با پاهایشان بچشند.",
    "برخی سوسک‌ها چند صد برابر وزن خود را بلند می‌کنند.",
    "پشه‌ها به دی‌اکسید کربن افراد جذب می‌شوند.",
    "چراغ‌خوش‌ها در واقع نوعی سوسک‌اند."
  ],
  plants: [
    "درختان از طریق شبکه‌های قارچی زیرزمینی با هم صحبت می‌کنند.",
    "موز یک نوع توت است؛ توت‌فرنگی نیست.",
    "قدیمی‌ترین درخت شناخته‌شده بیش از ۵۰۰۰ سال عمر دارد.",
    "برخی گیاهان هزاران سال عمر می‌کنند.",
    "گیاهان شکارچی برای بسته شدن چند بار تحریک می‌شوند.",
    "بامبو می‌تواند در ۲۴ ساعت تا حدود یک متر رشد کند.",
    "بزرگ‌ترین موجود زنده شناخته‌شده یک قارچ بزرگ در اورگان است."
  ],
  ecosystems: [
    "جنگل‌های بارانی حدود ۴۰٪ اکسیژن جهان را تولید می‌کنند.",
    "یک تودهٔ ابر می‌تواند بیش از یک میلیون پوند وزن داشته باشد.",
    "صاعقه‌ها حدود ۱۰۰ بار در ثانیه زمین را می‌زنند.",
    "آمازون خود آب و هوایش را تولید می‌کند.",
    "صخره‌های مرجانی ۲۵٪ گونه‌های دریایی را پشتیبانی می‌کنند."
  ],

  // تاریخ و فرهنگ
  "ancient-history": [
    "کلئوپاترا نزدیک‌تر به فرود روی ماه زندگی کرده تا ساخت اهرام.",
    "دیوار بزرگ چین با چشم غیرمسلح از فضا دیده نمی‌شود.",
    "رومیان باستان گاهی ادرار را به‌عنوان دهان‌شویه به کار می‌بردند.",
    "کتابخانهٔ اسکندریه چند بار در تاریخ آسیب دید.",
    "مصر باستان از عسل به عنوان دارو و کالا استفاده می‌کرد.",
    "ماشین آنتیکیترا یک کامپیوتر آنالوگ یونانی بود."
  ],
  "modern-history": [
    "ناپلئون از میانگین زمان خودش کوتاه‌تر نبود.",
    "کلمهٔ 'سلام' به شکل امروزی از اوایل قرن نوزدهم آمده.",
    "آکسفورد از امپراتوری آزتک قدیمی‌تر است.",
    "کوتاه‌ترین جنگ تاریخ کمتر از یک ساعت بود.",
    "برج ایفل ابتدا قرار بود موقتی باشد.",
    "دیوار برلین در ۱۹۸۹ فرو ریخت."
  ],
  "world-cultures": [
    "بیش از ۷٬۰۰۰ زبان در جهان وجود دارد.",
    "ایسلند تقریباً پشه ندارد.",
    "ژاپن بیش از ۶٬۸۰۰ جزیره دارد.",
    "هلند یکی از متراکم‌ترین کشورهای اروپاست.",
    "بوتان از نظر انتشار کربن منفی است.",
    "واتیکان کوچک‌ترین کشور جهان است."
  ],
  archaeology: [
    "پمپئی به‌خوبی حفظ شده و نان‌های باستانی پیدا شده.",
    "استون‌هنج از برخی اهرام قدیمی‌تر است.",
    "سنگ روزتا کلید رمزگشایی هیروگلیف بود.",
    "ماچو پیچو بدون چرخ ساخته شده است.",
    "ارتش سفالین بیش از ۸٬۰۰۰ مجسمه دارد.",
    "گوبکلی‌تپه یکی از قدیمی‌ترین سایت‌های آیینی است."
  ],

  // فناوری و نوآوری
  computers: [
    "اولین باگ کامپیوتر یک پروانه واقعی بود.",
    "قدرت محاسبات یک گوشی امروز از آپولو ۱۱ بیشتر است.",
    "نماد '@' از دوران بازرگانی قدیمی آمده.",
    "اولین وب‌کم برای دیدن قهوه‌ساز ساخته شد.",
    "وای‌فای در مسیر پژوهش‌های اخترفیزیک یافت شد.",
    "اولین ماوس از چوب ساخته شد.",
    "بیش از ۴ میلیارد نفر از اینترنت استفاده می‌کنند."
  ],
  inventions: [
    "هواپیما قبل از نان تست اختراع شد.",
    "ولکرو از بذرهای چسبنده الهام گرفت.",
    "مایکروویو تصادفاً اختراع شد.",
    "حباب‌پوش اول قرار بود کاغذدیواری باشد.",
    "ارهٔ زنجیری ابتدائاً برای مصارف پزشکی طراحی شد.",
    "یادداشت‌های چسبناک نیز تصادفی خلق شدند."
  ],
  engineering: [
    "پل گلدن گیت رنگ نارنجی دارد برای دیده شدن در مه.",
    "برج خلیفه در باد تا چند متر تکان می‌خورد.",
    "بتن رومی پس از دو هزار سال هنوز مقاومت دارد.",
    "تونل مانش طولانی‌ترین تونل زیرآبی اروپا است.",
    "قفل‌های کانال پاناما کشتی را ۸۵ فوت بالا می‌برند.",
    "آسمان‌خراش‌ها برای ایمنی کمی تکان می‌خورند."
  ],
  "space-tech": [
    "ایستگاه فضایی هر ۹۰ دقیقه دور زمین می‌چرخد.",
    "GPS باید نسبیت را درنظر بگیرد تا دقیق بماند.",
    "هر لباس فضایی هزینه‌ای در حدود ۱۲ میلیون دلار دارد.",
    "هابِل بیش از ۳۰ سال فعال بوده است.",
    "مریخ‌نوردها قبل از پرتاب استریل می‌شوند.",
    "ارتباط با مریخ ممکن است تا ۲۴ دقیقه یک‌طرفه طول بکشد."
  ],

  // جغرافیا و سفر
  countries: [
    "روسیه ۱۱ منطقهٔ زمانی دارد.",
    "موناکو می‌تواند چند بار در پارک مرکزی نیویورک جا بگیرد.",
    "استرالیا از ماه وسیع‌تر است.",
    "کانادا بیشترین تعداد دریاچه را دارد.",
    "دریای مرده بسیار شورتر از اقیانوس است.",
    "قطب جنوب بزرگ‌ترین بیابان کرهٔ زمین است."
  ],
  landmarks: [
    "مجسمه آزادی هدیهٔ فرانسه به ایالات متحده بود.",
    "اورست هر سال کمی بلندتر می‌شود.",
    "برج پیزا هر سال کمی بیشتر خم می‌شود.",
    "آبشار نیاگارا به مرور عقب‌نشینی می‌کند.",
    "گرند کنیون لایه‌های دو میلیارد ساله سنگ را نشان می‌دهد.",
    "آیِرِس راک بیشتر زیر زمین است."
  ],
  weather: [
    "صاعقه بسیار داغ‌تر از خورشید است.",
    "یک طوفان انرژی معادل هزاران بمب را آزاد می‌کند.",
    "سردترین دما ثبت‌شده حدود -۸۹°C بود.",
    "قطرات باران شکل اشک ندارند.",
    "برف شفاف است و سفید دیده می‌شود.",
    "چشمِ طوفان معمولاً آرام است."
  ],

  // غذا و آشپزی
  cuisine: [
    "شکلات زمانی به‌عنوان پول استفاده می‌شد.",
    "سوشی در اصل برای نگهداری ماهی ساخته شد.",
    "پیتزا مارگاریتا برای یک ملکه ساخته شد.",
    "سیب‌زمینی سرخ‌کرده احتمالاً از بلژیک آمد.",
    "کچاپ زمانی به‌عنوان دارو فروخته می‌شد.",
    "ساندویچ از نام ارل آن گرفته شده."
  ],
  ingredients: [
    "بادام‌هندی روی میوه‌ای به‌نام سیبِ بادام‌هندی رشد می‌کند.",
    "وانیل بعد از زعفران دومین ادویهٔ گران‌قیمت است.",
    "هویج ابتدا بنفش بود.",
    "عسل هرگز فاسد نمی‌شود.",
    "بادام‌زمینی جزو حبوبات است.",
    "برگِ ریواس سمی است اما ساقه‌اش خوراکی."
  ],
  "cooking-history": [
    "گران‌ترین پیتزا دنیا ۱۲٬۰۰۰ دلار قیمت داشت.",
    "کوکی‌های شانس در سان‌فرانسیسکو اختراع شدند.",
    "بستنی مخروطی در ۱۹۰۴ معرفی شد.",
    "نان تست تجاری از ۱۹۲۸ رایج شد.",
    "شام‌های تلویزیونی برای استفاده از باقی‌مانده‌ها آمد.",
    "کوکا-کولا ابتدا سبز رنگ بود."
  ],

  // هنر و سرگرمی
  music: [
    "طولانی‌ترین آهنگ بیش از ۱۳ ساعت طول دارد.",
    "بتهوون حتی بعد از ناشنوایی هم می‌نوشت.",
    "قدیمی‌ترین ساز شناخته‌شده ۴۰٬۰۰۰ سال سن دارد.",
    "موزارت بیش از ۶۰۰ قطعه ساخت.",
    "گوش انسان صدها هزار صدا را تشخیص می‌دهد.",
    "موسیقی دوپامین ترشح می‌کند و حس خوب می‌دهد."
  ],
  movies: [
    "اولین سینما در حدود ۱۹۰۵ باز شد.",
    "کوتاه‌ترین فیلم نامزد اسکار کمتر از دو دقیقه بود.",
    "غرش شیر معروف MGM صدای ببر است.",
    "اولین فیلم با صدا در ۱۹۲۷ آمد.",
    "هیچکاک هرگز جایزهٔ بهترین کارگردانی نگرفت.",
    "گران‌ترین فیلم‌ها بودجه‌های میلیاردی داشتند."
  ],
  literature: [
    "پرفروش‌ترین کتاب تاریخ کتاب مقدس است.",
    "شکسپیر بیش از ۱۷۰۰ کلمه ساخت.",
    "طولانی‌ترین رمان میلیون‌ها کلمه دارد.",
    "کتاب اول هری پاتر جایی عجیب نوشته شده بود.",
    "اولین رمان شناخته‌شده 'داستان جنجی' است."
  ],
  art: [
    "مونا لیزا ابرو ندارد.",
    "ون گوگ در زمان حیاتش فقط چند اثر فروخته بود.",
    "گران‌ترین نقاشی صدها میلیون دلار فروخته شد.",
    "پیکاسو آثار بسیار زیادی خلق کرد.",
    "مجسمه آزادی ابتدا رنگ مسی داشت و بعدها سبز شد."
  ],

  // ورزش و بدن انسان
  sports: [
    "توپ گلف فرو رفتگی دارد تا بهتر پرواز کند.",
    "المپیک برای گرامی‌داشتن خدای زئوس آغاز شد.",
    "بسکتبال با استفاده از سبد هلو و توپ شروع شد.",
    "سریع‌ترین سرویس تنیس بیش از ۲۶۰ کیلومتر بر ساعت ثبت شده.",
    "طولانی‌ترین بازی بیسبال بیش از ۸ ساعت طول کشید.",
    "فاصلهٔ ماراتن ۴۲.۲ کیلومتر است."
  ],
  "human-body": [
    "قلب روزانه حدود ۱۰۰٬۰۰۰ بار می‌تپد.",
    "مغز حدود ۸۶ میلیارد نورون دارد.",
    "معده هر چند روز پوشش‌اش را تجدید می‌کند.",
    "نوزادان ۲۷۰ استخوان دارند، بزرگسالان ۲۰۶.",
    "بینی بیش از یک تریلیون بو تشخیص می‌دهد.",
    "کبد می‌تواند تا حد زیادی بازسازی شود.",
    "روزانه حدود ۱.۵ لیتر بزاق تولید می‌شود.",
    "چشم‌ها میلیون‌ها رنگ را تمییز می‌دهند."
  ],
  psychology: [
    "هر فرد روزانه حدود ۳۵٬۰۰۰ تصمیم می‌گیرد.",
    "مغز حدود ۲۰٪ انرژی بدن را مصرف می‌کند.",
    "انسان‌ها معمولاً تا ۱۵۰ رابطهٔ پایدار را مدیریت می‌کنند.",
    "رنگ قرمز می‌تواند حس قدرت و اعتماد به نفس را تقویت کند.",
    "لبخند زدن می‌تواند مغز را خوشحال‌تر کند.",
    "سردی و خستگی گاهی خلاقیت را افزایش می‌دهد.",
    "موسیقی ظرف چند ثانیه حالت روحی را بهتر می‌کند."
  ]
};

// ======= بقیهٔ کد (منطق اصلی) =======

let currentUser = localStorage.getItem("currentUser");
let sessionStartTime = Date.now();
let currentFact = "";
let isDarkMode = localStorage.getItem('darkMode') === 'true';

// Initialize dark mode
function initializeDarkMode() {
  if (isDarkMode) {
    document.body.classList.add('dark-mode');
    const dmToggle = document.getElementById('darkModeToggle');
    if (dmToggle) dmToggle.textContent = '☀️';
  }
}

// Toggle dark mode
function toggleDarkMode() {
  isDarkMode = !isDarkMode;
  document.body.classList.toggle('dark-mode');
  const dmToggle = document.getElementById('darkModeToggle');
  if (dmToggle) dmToggle.textContent = isDarkMode ? '☀️' : '🌙';
  localStorage.setItem('darkMode', isDarkMode);
}

function toggleForm(formType) {
  const loginF = document.getElementById("loginForm");
  const signupF = document.getElementById("signupForm");
  if (!loginF || !signupF) return;

  // پنهان کردن هردو سپس بازگشتِ فرم مربوطه
  loginF.classList.add("hidden");
  signupF.classList.add("hidden");

  const target = document.getElementById(formType + "Form");
  if (target) target.classList.toggle("hidden");
}

function validateInput(username, password) {
  if (!username || !password) {
    showMessage("لطفاً نام کاربری و رمز را وارد کنید.", "error");
    return false;
  }
  if (username.length < 3) {
    showMessage("نام کاربری باید حداقل ۳ حرف باشد.", "error");
    return false;
  }
  if (password.length < 6) {
    showMessage("رمز عبور باید حداقل ۶ کاراکتر باشد.", "error");
    return false;
  }
  return true;
}

function showMessage(message, type = "info") {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  messageDiv.textContent = message;
  document.body.appendChild(messageDiv);

  // اگر پیام لایه‌ای بزرگ ساخت، کلیک‌ها را مختل نکند
  messageDiv.style.pointerEvents = 'auto';

  setTimeout(() => {
    messageDiv.remove();
  }, 3000);
}

function signup() {
  const username = document.getElementById("signupUsername").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (!validateInput(username, password)) return;

  const users = JSON.parse(localStorage.getItem("users") || "{}");

  if (users[username]) {
    showMessage("نام کاربری قبلاً ثبت شده است.", "error");
    return;
  }

  users[username] = {
    password,
    stats: { factsGenerated: 0, timeSpent: 0 },
    favorites: []
  };
  localStorage.setItem("users", JSON.stringify(users));
  showMessage("ثبت‌نام انجام شد. لطفاً وارد شوید.", "success");

  document.getElementById("signupUsername").value = "";
  document.getElementById("signupPassword").value = "";
  const signupForm = document.getElementById("signupForm");
  if (signupForm) signupForm.classList.add("hidden");
}

function login() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!validateInput(username, password)) return;

  const users = JSON.parse(localStorage.getItem("users") || "{}");

  if (!users[username] || users[username].password !== password) {
    showMessage("نام کاربری یا رمز اشتباه است.", "error");
    return;
  }

  currentUser = username;
  localStorage.setItem("currentUser", username);
  updateUIForLoggedInUser();

  document.getElementById("loginUsername").value = "";
  document.getElementById("loginPassword").value = "";
  const loginForm = document.getElementById("loginForm");
  if (loginForm) loginForm.classList.add("hidden");

  sessionStartTime = Date.now();
  showMessage(`خوش‌آمدی، ${username}!`, "success");
}

function updateUIForLoggedInUser() {
  const loginStatus = document.getElementById("loginStatus");
  if (loginStatus) loginStatus.textContent = `وارد شده: ${currentUser}`;

  const statsLink = document.getElementById("statsLink");
  const favLink = document.getElementById("favoritesLink");
  const histLink = document.getElementById("historyLink");
  const userControls = document.getElementById("userControls");

  if (statsLink) statsLink.style.display = "inline-block";
  if (favLink) favLink.style.display = "inline-block";
  if (histLink) histLink.style.display = "inline-block";
  if (userControls) userControls.style.display = "block";
}

function logout() {
  if (!currentUser) return;
  saveTimeSpent();
  localStorage.removeItem("currentUser");
  currentUser = null;
  const loginStatus = document.getElementById("loginStatus");
  if (loginStatus) loginStatus.textContent = "";

  const statsLink = document.getElementById("statsLink");
  const favLink = document.getElementById("favoritesLink");
  const histLink = document.getElementById("historyLink");
  const userControls = document.getElementById("userControls");

  if (statsLink) statsLink.style.display = "none";
  if (favLink) favLink.style.display = "none";
  if (histLink) histLink.style.display = "none";
  if (userControls) userControls.style.display = "none";

  const factActions = document.getElementById("factActions");
  if (factActions) factActions.classList.add("hidden");
  const favSection = document.getElementById("favoritesSection");
  const histSection = document.getElementById("historySection");
  if (favSection) favSection.classList.add("hidden");
  if (histSection) histSection.classList.add("hidden");

  showMessage("خروج با موفقیت انجام شد.", "success");
}

function saveTimeSpent() {
  if (!currentUser) return;
  const users = JSON.parse(localStorage.getItem("users") || "{}");
  const elapsed = Date.now() - sessionStartTime;
  if (users[currentUser]) {
    users[currentUser].stats.timeSpent = (users[currentUser].stats.timeSpent || 0) + elapsed;
    localStorage.setItem("users", JSON.stringify(users));
  }
}

function generateFact() {
  if (!currentUser) {
    showMessage("برای دریافت فکت لطفاً وارد شوید.", "error");
    return;
  }

  const btnText = document.getElementById("btnText");
  const btnLoader = document.getElementById("btnLoader");
  const generateBtn = document.getElementById("generateBtn");

  if (btnText) btnText.classList.add("hidden");
  if (btnLoader) btnLoader.classList.remove("hidden");
  if (generateBtn) generateBtn.disabled = true;

  setTimeout(() => {
    const topic = document.getElementById("topicSelect").value;
    const topicFacts = topic === "any" ? Object.values(facts).flat() : facts[topic] || [];
    if (topicFacts.length === 0) {
      currentFact = "هیچ فکتی برای این دسته موجود نیست.";
    } else {
      currentFact = topicFacts[Math.floor(Math.random() * topicFacts.length)];
    }

    const factDisplay = document.getElementById("factDisplay");
    if (factDisplay) factDisplay.textContent = currentFact;

    const factActions = document.getElementById("factActions");
    if (factActions) factActions.classList.remove("hidden");

    updateFavoriteButton();

    addToHistory(currentFact, topic);

    const users = JSON.parse(localStorage.getItem("users") || "{}");
    if (users[currentUser]) {
      users[currentUser].stats.factsGenerated = (users[currentUser].stats.factsGenerated || 0) + 1;
      localStorage.setItem("users", JSON.stringify(users));
    }

    if (btnText) btnText.classList.remove("hidden");
    if (btnLoader) btnLoader.classList.add("hidden");
    if (generateBtn) generateBtn.disabled = false;
  }, 500);
}

function toggleFavorite() {
  if (!currentUser || !currentFact) return;

  const users = JSON.parse(localStorage.getItem("users") || "{}");
  const userFavorites = users[currentUser].favorites || [];

  const factIndex = userFavorites.indexOf(currentFact);
  if (factIndex === -1) {
    userFavorites.push(currentFact);
    showMessage("به علاقه‌مندی‌ها اضافه شد.", "success");
  } else {
    userFavorites.splice(factIndex, 1);
    showMessage("از علاقه‌مندی‌ها حذف شد.", "info");
  }

  users[currentUser].favorites = userFavorites;
  localStorage.setItem("users", JSON.stringify(users));
  updateFavoriteButton();

  const favSection = document.getElementById("favoritesSection");
  if (favSection && !favSection.classList.contains("hidden")) {
    displayFavorites();
  }
}

function updateFavoriteButton() {
  if (!currentUser || !currentFact) return;

  const users = JSON.parse(localStorage.getItem("users") || "{}");
  const userFavorites = users[currentUser].favorites || [];
  const isFavorited = userFavorites.includes(currentFact);

  const favoriteBtn = document.getElementById("favoriteBtn");
  if (favoriteBtn) favoriteBtn.textContent = isFavorited ? "💔 حذف از علاقه‌مندی" : "❤️ علاقه‌مند";
}

function shareFact() {
  if (!currentFact) return;

  navigator.clipboard.writeText(currentFact).then(() => {
    showMessage("فکت در کلیپ‌بورد کپی شد.", "success");
  }).catch(() => {
    showMessage("کپی موفقیت‌آمیز نبود.", "error");
  });
}

function toggleFavorites() {
  const favoritesSection = document.getElementById("favoritesSection");
  if (favoritesSection.classList.contains("hidden")) {
    displayFavorites();
    favoritesSection.classList.remove("hidden");
  } else {
    favoritesSection.classList.add("hidden");
  }
}

function displayFavorites(searchTerm = "") {
  if (!currentUser) return;

  const users = JSON.parse(localStorage.getItem("users") || "{}");
  const userFavorites = (users[currentUser] && users[currentUser].favorites) || [];
  const favoritesList = document.getElementById("favoritesList");

  if (!favoritesList) return;

  if (userFavorites.length === 0) {
    favoritesList.innerHTML = "<p>هیچ فکت محبوبی ندارید. از تولید فکت شروع کنید!</p>";
    return;
  }

  const filteredFavorites = userFavorites.filter(fact =>
    fact.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (filteredFavorites.length === 0 && searchTerm) {
    favoritesList.innerHTML = "<p>هیچ فکتی با جستجوی شما یافت نشد.</p>";
    return;
  }

  favoritesList.innerHTML = filteredFavorites.map((fact, index) => {
    const originalIndex = userFavorites.indexOf(fact);
    return `
      <div class="favorite-item">
        <p>${fact}</p>
        <button onclick="removeFavorite(${originalIndex})" class="remove-btn">🗑️</button>
      </div>
    `;
  }).join("");
}

function removeFavorite(index) {
  const users = JSON.parse(localStorage.getItem("users") || "{}");
  if (!users[currentUser]) return;
  users[currentUser].favorites.splice(index, 1);
  localStorage.setItem("users", JSON.stringify(users));
  displayFavorites();
  updateFavoriteButton();
  showMessage("حذف شد.", "info");
}

function addToHistory(fact, topic) {
  if (!currentUser) return;

  const users = JSON.parse(localStorage.getItem("users") || "{}");
  if (!users[currentUser]) return;

  if (!users[currentUser].history) {
    users[currentUser].history = [];
  }

  const historyItem = {
    fact: fact,
    topic: topic,
    timestamp: new Date().toLocaleString()
  };

  users[currentUser].history.unshift(historyItem);
  if (users[currentUser].history.length > 50) {
    users[currentUser].history = users[currentUser].history.slice(0, 50);
  }

  localStorage.setItem("users", JSON.stringify(users));
}

function toggleHistory() {
  const historySection = document.getElementById("historySection");
  if (historySection.classList.contains("hidden")) {
    displayHistory();
    historySection.classList.remove("hidden");
    const favSection = document.getElementById("favoritesSection");
    if (favSection) favSection.classList.add("hidden");
  } else {
    historySection.classList.add("hidden");
  }
}

function displayHistory(searchTerm = "") {
  if (!currentUser) return;

  const users = JSON.parse(localStorage.getItem("users") || "{}");
  const userHistory = (users[currentUser] && users[currentUser].history) || [];
  const historyList = document.getElementById("historyList");

  if (!historyList) return;

  if (userHistory.length === 0) {
    historyList.innerHTML = "<p>هیچ تاریخی وجود ندارد. فکت تولید کنید!</p>";
    return;
  }

  const filteredHistory = userHistory.filter(item =>
    item.fact.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.topic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (filteredHistory.length === 0 && searchTerm) {
    historyList.innerHTML = "<p>هیچ تاریخی مطابق جستجوی شما نیست.</p>";
    return;
  }

  historyList.innerHTML = filteredHistory.map((item, index) => `
    <div class="favorite-item">
      <div>
        <p style="margin-bottom:5px;">${item.fact}</p>
        <small style="opacity:0.7;">📂 ${item.topic} • 🕒 ${item.timestamp}</small>
      </div>
      <button onclick="addHistoryToFavorites('${item.fact.replace(/'/g, "\\'")}', ${index})" class="action-btn" style="margin-left:10px; padding:5px 10px;">❤️</button>
    </div>
  `).join("");
}

function addHistoryToFavorites(fact, index) {
  const users = JSON.parse(localStorage.getItem("users") || "{}");
  if (!users[currentUser]) return;
  const userFavorites = users[currentUser].favorites || [];

  if (!userFavorites.includes(fact)) {
    userFavorites.push(fact);
    users[currentUser].favorites = userFavorites;
    localStorage.setItem("users", JSON.stringify(users));
    showMessage("به علاقه‌مندی‌ها اضافه شد.", "success");
  } else {
    showMessage("قبلاً در علاقه‌مندی‌هاست.", "info");
  }
}

// ======= Event listeners =======

document.addEventListener("DOMContentLoaded", () => {
  const genBtn = document.getElementById("generateBtn");
  const favBtn = document.getElementById("favoriteBtn");
  const shareBtn = document.getElementById("shareBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const dmToggle = document.getElementById("darkModeToggle");
  const favSearch = document.getElementById("favoritesSearch");
  const histSearch = document.getElementById("historySearch");

  if (genBtn) genBtn.addEventListener("click", generateFact);
  if (favBtn) favBtn.addEventListener("click", toggleFavorite);
  if (shareBtn) shareBtn.addEventListener("click", shareFact);
  if (logoutBtn) logoutBtn.addEventListener("click", logout);
  if (dmToggle) dmToggle.addEventListener("click", toggleDarkMode);
  if (favSearch) favSearch.addEventListener("input", (e) => displayFavorites(e.target.value));
  if (histSearch) histSearch.addEventListener("input", (e) => displayHistory(e.target.value));

  // Allow Enter key in forms
  const loginPass = document.getElementById("loginPassword");
  const signupPass = document.getElementById("signupPassword");
  if (loginPass) loginPass.addEventListener("keydown", (e) => { if (e.key === "Enter") login(); });
  if (signupPass) signupPass.addEventListener("keydown", (e) => { if (e.key === "Enter") signup(); });

  // Keyboard: Enter for generate when not focused on input
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.tagName !== "INPUT") {
      e.preventDefault();
      if (currentUser) generateFact();
    }
  });

  // Hide auth forms when clicking outside
  document.addEventListener("click", (e) => {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const targetText = e.target && e.target.textContent ? e.target.textContent : "";

    if (loginForm && signupForm) {
      if (!loginForm.contains(e.target) && !signupForm.contains(e.target) &&
          !targetText.includes("ورود") && !targetText.includes("ثبت نام") &&
          !targetText.includes("Login") && !targetText.includes("Sign Up")) {
        loginForm.classList.add("hidden");
        signupForm.classList.add("hidden");
      }
    }
  });

  // Save time on unload
  window.addEventListener("beforeunload", saveTimeSpent);

  // Initialize UI based on current user and dark mode
  initializeDarkMode();
  if (currentUser) updateUIForLoggedInUser();
});

// Expose functions globally if needed in HTML onclick attributes
window.toggleForm = toggleForm;
window.signup = signup;
window.login = login;
window.toggleFavorites = toggleFavorites;
window.removeFavorite = removeFavorite;
window.toggleHistory = toggleHistory;
window.addHistoryToFavorites = addHistoryToFavorites;
