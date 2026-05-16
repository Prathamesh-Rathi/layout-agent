import { useState } from 'react';
import { sendChatMessage } from '../utils/api.js';
import initialLayout from '../data/initialLayout.json';

export function useLayoutAgent() {
  const [layout, setLayout] = useState(initialLayout);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm your layout agent. Try saying: \"Convert to 9:16\", \"Move the headline to the top\", or \"Make the discount badge bigger\".",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    const newUserMsg = { role: 'user', content: text };
    setMessages((prev) => [...prev, newUserMsg]);
    setLoading(true);
    setError(null);

    try {
      const data = await sendChatMessage(
        text,
        layout,
        messages.slice(-6)
      );

      setLayout(data.updatedLayout);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.explanation },
      ]);
    } catch (err) {
      const errMsg =
        err.response?.data?.error || 'Something went wrong. Please try again.';
      setError(errMsg);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `Error: ${errMsg}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const resetLayout = () => {
    setLayout(initialLayout);
    setMessages([
      {
        role: 'assistant',
        content: 'Layout reset to original. What would you like to change?',
      },
    ]);
    setError(null);
  };

  return { layout, messages, loading, error, sendMessage, resetLayout };
}