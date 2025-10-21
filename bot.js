const mineflayer = require('mineflayer');

// إعداد معلومات الدخول
const bot = mineflayer.createBot({
  host: 'tttyyyrr123.aternos.me', // عنوان السيرفر (غيّره إلى IP السيرفر)
  port: 41211,       // المنفذ الافتراضي
  username: 'Bot_ChatGPT', // اسم المستخدم للبوت
  version: false // يكتشف الإصدار تلقائيًا
});

// عند تسجيل الدخول
bot.once('spawn', () => {
  console.log('✅ البوت دخل السيرفر بنجاح!');
  bot.chat('مرحباً! أنا بوت Node.js 🤖');
});

// استقبال الرسائل من اللاعبين
bot.on('chat', (username, message) => {
  if (username === bot.username) return; // تجاهل رسائل البوت نفسه
  console.log(`<${username}> ${message}`);

  // رد بسيط على أمر
  if (message === 'مرحبا') {
    bot.chat(`أهلاً ${username}! 😄`
             
