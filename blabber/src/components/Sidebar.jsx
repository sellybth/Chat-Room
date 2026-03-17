import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Users, Phone, Search, Edit3, X } from 'lucide-react';
import { chats } from '../data/chats';
import ChatItem from './ChatItem';
import './Sidebar.css';

// All people you could start a new chat with
const ALL_PEOPLE = [
  { id: 3,  name: 'Ananya Kapote',   initials: 'AK', color: 'linear-gradient(135deg,#862249,#B44054)', status: 'online'  },
  { id: 4,  name: 'Ria Kate',      initials: 'RK', color: 'linear-gradient(135deg,#441142,#C6855A)', status: 'busy'    },
  
];

export default function Sidebar({ activeChatId, onSelectChat }) {
  const [search, setSearch]       = useState('');
  const [tab, setTab]             = useState('chats');
  const [newChatOpen, setNewChatOpen] = useState(false);
  const [newChatQuery, setNewChatQuery] = useState('');
  const popupRef  = useRef(null);
  const inputRef  = useRef(null);

  const groups  = chats.filter(c => c.type === 'group');
  const directs = chats.filter(c => c.type === 'direct');
  const filter  = (list) => list.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  // Focus input when popup opens
  useEffect(() => {
    if (newChatOpen) {
      setNewChatQuery('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [newChatOpen]);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setNewChatOpen(false);
      }
    };
    if (newChatOpen) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [newChatOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setNewChatOpen(false); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const filtered = ALL_PEOPLE.filter(p =>
    p.name.toLowerCase().includes(newChatQuery.toLowerCase())
  );

  const handleSelectNewChat = (person) => {
    onSelectChat(person.id);
    setNewChatOpen(false);
  };

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sb-header">
        <h1 className="sb-logo">blab<span>ber</span></h1>
        <div className="sb-new-wrap" ref={popupRef}>
          <button
            className={`sb-new-btn ${newChatOpen ? 'sb-new-btn--active' : ''}`}
            title="New chat"
            onClick={() => setNewChatOpen(p => !p)}
          >
            <Edit3 size={15} />
          </button>

          {/* New Chat Popup */}
          {newChatOpen && (
            <div className="nc-popup animate-scaleIn">
              <div className="nc-header">
                <span className="nc-title">New Message</span>
                <button className="nc-close" onClick={() => setNewChatOpen(false)}>
                  <X size={14} />
                </button>
              </div>

              <div className="nc-search-wrap">
                <Search size={13} className="nc-search-icon" />
                <input
                  ref={inputRef}
                  className="nc-search-input"
                  placeholder="Search by name…"
                  value={newChatQuery}
                  onChange={e => setNewChatQuery(e.target.value)}
                />
              </div>

              <div className="nc-list">
                {filtered.length === 0 && (
                  <p className="nc-empty">No people found</p>
                )}
                {filtered.map(person => (
                  <button
                    key={person.id}
                    className="nc-person"
                    onClick={() => handleSelectNewChat(person)}
                  >
                    <div className="nc-avatar-wrap">
                      <div className="nc-avatar" style={{ background: person.color }}>
                        {person.initials}
                      </div>
                      <span className={`nc-dot nc-dot--${person.status}`} />
                    </div>
                    <div className="nc-info">
                      <span className="nc-name">{person.name}</span>
                      <span className={`nc-status nc-status--${person.status}`}>{person.status}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="sb-search">
        <Search size={13} className="sb-search-icon" />
        <input
          className="sb-search-input"
          placeholder="Search conversations…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Groups */}
      <p className="sb-label"># &nbsp;Groups</p>
      <div className="sb-list">
        {filter(groups).map(c => (
          <ChatItem key={c.id} chat={c} active={c.id === activeChatId} onClick={() => onSelectChat(c.id)} />
        ))}
      </div>

      {/* DMs */}
      <p className="sb-label" style={{ marginTop: 8 }}>✉ &nbsp;Direct Messages</p>
      <div className="sb-list sb-list--scroll">
        {filter(directs).map(c => (
          <ChatItem key={c.id} chat={c} active={c.id === activeChatId} onClick={() => onSelectChat(c.id)} />
        ))}
      </div>

      {/* Bottom nav */}
      <nav className="sb-nav">
        <button className={`sb-nav-btn ${tab === 'chats' ? 'sb-nav-btn--active' : ''}`}
          onClick={() => setTab('chats')} title="Chats">
          <MessageSquare size={20} />
        </button>
        <button className={`sb-nav-btn ${tab === 'contacts' ? 'sb-nav-btn--active' : ''}`}
          onClick={() => setTab('contacts')} title="Contacts">
          <Users size={20} />
        </button>
        <button className="sb-nav-btn" title="Calls">
          <Phone size={20} />
        </button>
      </nav>

    </aside>
  );
}
