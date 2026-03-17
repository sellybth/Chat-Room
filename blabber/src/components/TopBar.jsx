import React from 'react';
import { Search, Video, Phone, MoreHorizontal } from 'lucide-react';
import './TopBar.css';

export default function TopBar({ chat }) {
  if (!chat) return null;

  const subtitle = chat.type === 'group'
    ? `${chat.members.length} members`
    : chat.isTyping
      ? 'typing…'
      : chat.status ?? 'offline';

  return (
    <header className="topbar">
      <div className="tb-left">
        <div className="tb-avatar" style={{ background: chat.color }}>
          {chat.initials}
        </div>
        <div className="tb-info">
          <h2 className="tb-name">{chat.name}</h2>
          <p className={`tb-sub ${chat.isTyping ? 'tb-sub--typing' : ''}`}>
            {subtitle}
          </p>
        </div>

        {/* stacked member avatars for groups */}
        {chat.type === 'group' && (
          <div className="tb-members">
            {chat.members.slice(0, 4).map((m, i) => (
              <div key={i} className="tb-member" style={{ zIndex: 10 - i }}>
                {m}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="tb-actions">
        <button className="tb-btn" title="Search"><Search size={16} /></button>
        <button className="tb-btn" title="More"><MoreHorizontal size={16} /></button>
      </div>
    </header>
  );
}
