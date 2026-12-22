type TTelegramUser = {
  id: number;
  is_bot: boolean;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
};

type TTelegramChat = {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  type: "private" | "group" | "supergroup" | "channel";
};

type TTelegramMessage = {
  message_id: number;
  from?: TTelegramUser;
  chat: TTelegramChat;
  date: number;
  text?: string;
};

type TTelegramCallbackQuery = {
  id: string;
  from: TTelegramUser;
  message?: TTelegramMessage;
  chat_instance: string;
  data?: string;
};

type TTelegramUserMessage =
  | {
      update_id: number;
      message: TTelegramMessage;
    }
  | {
      update_id: number;
      callback_query: TTelegramCallbackQuery;
    };

type TTelegramKeyboard = {
  keyboard: { text: string }[][];
  resize_keyboard: true;
  one_time_keyboard?: boolean;
  is_persistent?: boolean;
  input_field_placeholder?: string;
  selective?: boolean;
};

type TTelegramInlineKeyboard = {
  inline_keyboard: { text: string; callback_data: string }[][];
};

type TTelegramRemoveKeyboard = { remove_keyboard: true };

type TTelegramForceReply = {
  force_reply: boolean;
  input_field_placeholder: string;
  selective: boolean;
};

type TTelegramPayload = {
  chat_id: number;
  message_id?: number;
  text?: string;
  reply_markup?:
    | TTelegramKeyboard
    | TTelegramInlineKeyboard
    | TTelegramRemoveKeyboard
    | TTelegramForceReply;
};

export type {
  TTelegramUserMessage,
  TTelegramPayload,
  TTelegramKeyboard,
  TTelegramInlineKeyboard,
  TTelegramRemoveKeyboard,
  TTelegramForceReply,
};
