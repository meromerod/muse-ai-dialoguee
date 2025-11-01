require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, 'Welcome to Aarogya Bot! I can help you with basic healthcare information. Use /help to see available commands.');
});

bot.onText(/\/help/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, `
Available commands:
/start - Start the bot
/help - Show this help message
/emergency - Get emergency contact numbers
/tips - Get daily health tips
    `);
});

console.log('Bot is running...');
