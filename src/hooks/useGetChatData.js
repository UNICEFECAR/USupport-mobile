import { useQuery } from "@tanstack/react-query";

import { messageSvc } from "#services";

export default function useGetChatData(chatId, onSuccess = () => {}) {
  const fetchChatData = async () => {
    const { data } = await messageSvc.getChatData(chatId);
    const formattedData = {
      chatId: data.chat_id,
      clientDetailId: data.client_detail_id,
      providerDetailId: data.provider_detail_id,
      messages: data.messages || [],
      clientHasRead: !!data.client_has_read,
      providerHasRead: !!data.provider_has_read,
    };
    const nonSystemMessages = formattedData.messages.filter(
      (x) => x.type !== "system"
    );
    return {
      ...formattedData,
      nonSystemMessages,
    };
  };
  const query = useQuery(["chat-data", chatId], fetchChatData, {
    enabled: !!chatId,
    onSuccess,
  });

  return query;
}

export { useGetChatData };
