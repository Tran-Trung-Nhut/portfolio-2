'use client';

import { useState, useEffect } from 'react';
import ChatbotWindow from '@/components/ChatbotWindow';
import NeoAsis from '@/components/NeoAsis';
import NeodawnInvite from '@/components/NeodawnInvite';
import { useNeodawnInvite, wasInvited } from '@/hooks/useNeodawnInvite';

const ChatbotButton = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { isInviting, round, inviteRef, closeInvite, postponeInvite, endInvites } = useNeodawnInvite(isOpen);

  const isOnline = true;

  // A new visitor gets the invitation to the game first, not both at once
  useEffect(() => {
    if (!wasInvited()) return;
    setShowTooltip(true);
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 15000);
    return () => clearTimeout(timer);
  }, []);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setShowTooltip(false);
      postponeInvite();
    }
  };

  return (
    <div className="chatbot-wrapper">
      <ChatbotWindow isOpen={isOpen} onClose={() => setIsOpen(false)} isOnline={isOnline} />
      <NeodawnInvite
        ref={inviteRef}
        isOpen={isInviting}
        round={round}
        onPlay={endInvites}
        onAsk={handleToggle}
        onClose={closeInvite}
      />

      <div className="chatbot-fab-container">
        {!isInviting && (
          <div className={`chatbot-tooltip ${showTooltip && !isOpen && isOnline ? 'visible' : ''}`}>
            Hi! Ask Neo Asis about Nhựt
          </div>
        )}
        <button
          type="button"
          className={`chatbot-fab ${isOpen ? 'active' : ''}`}
          aria-label={isOpen ? 'Close chat with Neo Asis' : 'Chat with Neo Asis'}
          aria-expanded={isOpen}
          onClick={handleToggle}
        >
          <NeoAsis variant="avatar" mood={isInviting ? 'happy' : 'greet'} />
          <span className={`chatbot-online-dot ${!isOnline ? 'offline' : ''}`}></span>
        </button>
      </div>
    </div>
  );
};

export default ChatbotButton;
