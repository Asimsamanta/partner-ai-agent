import { ChatResponse, MessageType } from '../types/chat';

export async function sendChatMessage(
  message: string,
  history: MessageType[]
): Promise<ChatResponse> {
  const formattedHistory = history.map((m) => ({
    sender: m.sender,
    text: m.text,
  }));

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      history: formattedHistory,
    }),
  });

  if (!response.ok) {
    throw new Error(`Server returned HTTP ${response.status}`);
  }

  const data: ChatResponse = await response.json();
  return data;
}
