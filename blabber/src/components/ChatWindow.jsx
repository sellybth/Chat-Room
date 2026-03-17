import React, { useState, useEffect, useRef } from 'react';
import { Paperclip, Mic, Send, Smile } from 'lucide-react';
import { messages as allMessages } from '../data/chats';
import MessageBubble from './MessageBubble';
import './ChatWindow.css';

const QUICK_EMOJIS = ['😂','❤️','🔥','👍','😭','🙌','💀','😮'];

export default function ChatWindow({ chat }) {
  const [msgList, setMsgList] = useState([]);
  const [input, setInput]     = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const bottomRef = useRef(null);

  // Load messages when active chat changes
  useEffect(() => {
    setMsgList(allMessages[chat.id] || []);
  }, [chat.id]);

  // Scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgList]);

  const sendMsg = () => {
    if (!input.trim()) return;
    const newMsg = {
      id: Date.now(),
      from: 'me',
      type: 'text',
      text: input.trim(),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      reactions: [],
      status: 'sent',
    };
    setMsgList(prev => [...prev, newMsg]);
    setInput('');
    setShowEmoji(false);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMsg(); }
  };

  const handleReact = (msgId, emoji) => {
    setMsgList(prev => prev.map(m => {
      if (m.id !== msgId) return m;
      const exists = m.reactions?.find(r => r.emoji === emoji);
      if (exists) {
        return { ...m, reactions: m.reactions.map(r => r.emoji === emoji ? { ...r, count: r.count + 1 } : r) };
      }
      return { ...m, reactions: [...(m.reactions || []), { emoji, count: 1 }] };
    }));
  };

  const showSender = (list, i) =>
    i === 0 || list[i].from !== list[i - 1].from || list[i].sender !== list[i - 1].sender;

  return (
    <div className="chatwin">

      {/* Messages */}
      <div className="chatwin__msgs">
        <div className="chatwin__divider"><span>Today</span></div>

        <div className="chatwin__list">
          {msgList.map((msg, i) => (
            <MessageBubble
              key={msg.id}
              msg={msg}
              showSender={showSender(msgList, i)}
              onReact={handleReact}
            />
          ))}

          {/* Typing indicator */}
          {chat.isTyping && (
            <div className="chatwin__typing animate-fadeUp">
              <div className="chatwin__typing-bubble">
                <span /><span /><span />
              </div>
              <p className="chatwin__typing-label">{chat.name.split(' ')[0]} is typing</p>
            </div>
          )}
        </div>

        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="chatwin__input-bar">
        {showEmoji && (
          <div className="chatwin__emoji-tray animate-scaleIn">
            {QUICK_EMOJIS.map(e => (
              <button key={e} className="chatwin__emoji-btn"
                onClick={() => { setInput(v => v + e); setShowEmoji(false); }}>
                {e}
              </button>
            ))}
          </div>
        )}

        <div className="chatwin__input-row">
          <button className="chatwin__icon-btn" title="Attach"><Paperclip size={17} /></button>

          <div className="chatwin__field-wrap">
            <input
              className="chatwin__field"
              placeholder="Type a message…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
            />
            <button
              className={`chatwin__emoji-toggle ${showEmoji ? 'active' : ''}`}
              onClick={() => setShowEmoji(p => !p)}
            >
              <Smile size={17} />
            </button>
          </div>

          <button
            className={`chatwin__send ${input.trim() ? 'chatwin__send--ready' : ''}`}
            onClick={sendMsg}
          >
            <Send size={16} />
          </button>
        </div>
      </div>

    </div>
  );
}
