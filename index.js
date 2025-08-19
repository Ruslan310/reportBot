const TelegramBot = require("node-telegram-bot-api");
const axios = require('axios');
require('dotenv').config();

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

bot.on('message', async msg => {
  const {text, chat} = msg;
  try {
    await axios({
      url: process.env.BOT_URL,
      method: 'post',
      data: {
        message: {
          chat: {
            id: chat.id,
          },
          text: text,
        }
      },
    });
  } catch (e) {
    console.error('Error:', e.message);
  }
});
