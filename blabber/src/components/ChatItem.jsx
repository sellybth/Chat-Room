import React from 'react';
import './ChatItem.css';

export default function ChatItem({ chat, active, onClick }) {
  return (
    <button
      className={`chat-item ${active ? 'chat-item--active' : ''}`}
      onClick={onClick}
    >
      {/* Avatar */}
      <div className="ci-avatar-wrap">
        <div className="ci-avatar" style={{ background: chat.color }}>
          {chat.initials}
        </div>
        {chat.type === 'direct' && chat.status && (
          <span className={`ci-dot ci-dot--${chat.status}`} />
        )}
      </div>

      {/* Name only */}
      <span className="ci-name">{chat.name}</span>
    </button>
  );
}
