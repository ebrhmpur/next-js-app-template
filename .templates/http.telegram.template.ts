import axios from "axios";

const httpTelegramSetWebhook = async (
  telegramBotToken: string,
  webhookEndpoint: string,
) => {
  await axios.get(
    `https://api.telegram.org/bot${telegramBotToken}/setWebhook`,
    { params: { url: webhookEndpoint } },
  );
};

const httpTelegramSendMessage = async (
  telegramBotToken: string,
  payload: Object,
) => {
  await axios.post(
    `https://api.telegram.org/bot${telegramBotToken}/sendMessage`,
    payload,
  );
};

const httpTelegramChangeKeyboard = async (
  telegramBotToken: string,
  payload: Object,
) => {
  await axios.post(
    `https://api.telegram.org/bot${telegramBotToken}/editMessageReplyMarkup`,
    payload,
  );
};

// export {
// httpTelegramSetWebhook,
// httpTelegramSendMessage,
// httpTelegramChangeKeyboard
// };
