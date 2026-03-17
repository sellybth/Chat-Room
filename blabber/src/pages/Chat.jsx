import React, { useState } from 'react';
import { chats } from '../data/chats';
import Sidebar    from '../components/Sidebar';
import TopBar     from '../components/TopBar';
import ChatWindow from '../components/ChatWindow';
import './Chat.css';

export default function Chat() {
  const [activeChatId, setActiveChatId] = useState(1);

  const activeChat = chats.find(c => c.id === activeChatId);

  return (
    <div className="chat-page">
      <Sidebar activeChatId={activeChatId} onSelectChat={setActiveChatId} />

      <div className="chat-main">
        <TopBar chat={activeChat} />
        <ChatWindow chat={activeChat} key={activeChatId} />
      </div>
    </div>
  );
}
