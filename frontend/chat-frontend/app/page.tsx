'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Pusher from 'pusher-js';

type Message = { id:number; user:string; content:string; created_at:string };

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [user] = useState('Student'); // static name for now

  // Load existing messages
  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/messages`)
      .then(res => setMessages(res.data.reverse()));
  }, []);

  // Subscribe to Pusher channel
  useEffect(() => {
    const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER,
    });

    const channel = pusher.subscribe('chat');
    channel.bind('MessageSent', (data: { message: Message }) => {
      setMessages(prev => [...prev, data.message]);
    });

    return () => { pusher.unsubscribe('chat'); };
  }, []);

  const sendMessage = async () => {
    if (!text) return;
    await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/messages`, {
      user,
      content: text,
    });
    setText('');
  };

  return (
    <main className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Real-Time Chat</h1>
      <div className="border p-3 h-80 overflow-y-auto mb-4 bg-gray-50">
        {messages.map(m => (
          <p key={m.id}>
            <strong>{m.user}:</strong> {m.content}
          </p>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          className="flex-1 border px-2 py-1"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Type message..."
        />
        <button
          className="bg-blue-500 text-white px-4 py-1 rounded"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </main>
  );
}
