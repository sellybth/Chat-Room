import React, { useState } from 'react';
import { Play, Check, CheckCheck } from 'lucide-react';
import './MessageBubble.css';

const EMOJIS = ['👍','❤️','😂','😮','💀','🔥','🙌','😭'];

export default function MessageBubble({ msg, showSender, onReact }) {
  const [picker, setPicker] = useState(false);
  const isMe = msg.from === 'me';

  if (msg.type === 'system') {
    return (
      <div className="msg-system">
        <span>{msg.text}</span>
      </div>
    );
  }

  const StatusTick = () => {
    if (!isMe || !msg.status) return null;
    if (msg.status === 'seen')
      return <CheckCheck size={13} className="msg-tick msg-tick--seen" />;
    if (msg.status === 'delivered')
      return <CheckCheck size={13} className="msg-tick" />;
    return <Check size={13} className="msg-tick" />;
  };

  return (
    <div className={`msg-row ${isMe ? 'msg-row--me' : 'msg-row--them'}`}>

      {/* Their avatar */}
      {!isMe && (
        <div className="msg-avatar-col">
          {showSender && (
            <div className="msg-avatar" style={{ background: msg.color }}>
              {msg.initials?.[0]}
            </div>
          )}
        </div>
      )}

      <div className="msg-body">
        {/* Sender name */}
        {!isMe && showSender && (
          <span className="msg-sender">{msg.sender}</span>
        )}

        {/* Bubble + react trigger */}
        <div className="msg-bubble-row">
          {isMe && (
            <button className="msg-react-btn" onClick={() => setPicker(p => !p)}>+</button>
          )}

          <div className={`msg-bubble ${isMe ? 'msg-bubble--me' : 'msg-bubble--them'}`}>
            {msg.type === 'voice'
              ? <VoiceMsg duration={msg.duration} isMe={isMe} />
              : <p className="msg-text">{msg.text}</p>
            }
          </div>

          {!isMe && (
            <button className="msg-react-btn" onClick={() => setPicker(p => !p)}>+</button>
          )}
        </div>

        {/* Emoji picker */}
        {picker && (
          <div className={`msg-picker ${isMe ? 'msg-picker--me' : ''}`}>
            {EMOJIS.map(e => (
              <button key={e} className="msg-picker-btn"
                onClick={() => { onReact(msg.id, e); setPicker(false); }}>
                {e}
              </button>
            ))}
          </div>
        )}

        {/* Reactions */}
        {msg.reactions?.length > 0 && (
          <div className={`msg-reactions ${isMe ? 'msg-reactions--me' : ''}`}>
            {msg.reactions.map(r => (
              <button key={r.emoji} className="msg-reaction"
                onClick={() => onReact(msg.id, r.emoji)}>
                {r.emoji} <span>{r.count}</span>
              </button>
            ))}
          </div>
        )}

        {/* Time + tick */}
        <div className={`msg-meta ${isMe ? 'msg-meta--me' : ''}`}>
          <span className="msg-time">{msg.time}</span>
          <StatusTick />
        </div>
      </div>

      {/* My avatar */}
      {isMe && (
        <div className="msg-avatar-col">
          {showSender && (
            <div className="msg-avatar msg-avatar--me">Y</div>
          )}
        </div>
      )}
    </div>
  );
}

/* ── Voice message ─────────────────────────────── */
function VoiceMsg({ duration, isMe }) {
  const [playing, setPlaying] = useState(false);
  const bars = Array.from({ length: 26 }, (_, i) =>
    Math.max(4, Math.min(20, 4 + Math.sin(i * 0.8) * 7 + (i % 3) * 2))
  );

  return (
    <div className="voice">
      <button className="voice-play" onClick={() => setPlaying(p => !p)}>
        {playing ? '⏸' : <Play size={11} fill="white" color="white" />}
      </button>
      <div className="voice-wave">
        {bars.map((h, i) => (
          <div
            key={i}
            className={`voice-bar ${playing && i < 9 ? 'voice-bar--on' : ''}`}
            style={{ height: h + 'px' }}
          />
        ))}
      </div>
      <span className="voice-dur">{duration}</span>
    </div>
  );
}
