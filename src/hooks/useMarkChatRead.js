import { useMutation } from "@tanstack/react-query";
import { messageSvc } from "#services";

export default function useMarkChatRead() {
  const markChatRead = async ({ chatId }) => {
    const response = await messageSvc.markChatRead({ chatId });
    return response.data;
  };

  return useMutation(["mark-chat-read"], markChatRead);
}

export { useMarkChatRead };
