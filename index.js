const TelegramBot = require("node-telegram-bot-api");
const axios = require('axios');
require('dotenv').config();

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });
const urlAmazon = 'https://6b1ndyhayd.execute-api.us-east-1.amazonaws.com/bot-order-report';

bot.on('message', async msg => {
  const {text, chat} = msg;
  try {
    await axios({
      url: urlAmazon,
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
