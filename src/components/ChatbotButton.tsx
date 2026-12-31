'use client';

import { useState, useEffect } from 'react';
import ChatbotWindow from '@/components/ChatbotWindow';
import NeoAsis from '@/components/NeoAsis';
import NeodawnInvite from '@/components/NeodawnInvite';

const INVITE_KEY = 'neodawn-invite-answered';
const INVITE_DELAY_MS = 1800;

// The browser can refuse storage. Then the invitation simply comes back after a reload
const isInviteAnswered = () => {
  try {
    return sessionStorage.getItem(INVITE_KEY) === '1';
  } catch {
    return false;
  }
};

const rememberInviteAnswered = () => {
  try {
    sessionStorage.setItem(INVITE_KEY, '1');
  } catch {}
};

const ChatbotButton = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [invite, setInvite] = useState<'waiting' | 'shown' | 'answered'>('waiting');

  const isOnline = true;
  const isInviting = invite === 'shown';

  // A new visitor gets the invitation to the game, everyone else the short tooltip
  useEffect(() => {
    if (isInviteAnswered()) {
      setInvite('answered');
      setShowTooltip(true);
      const timer = setTimeout(() => setShowTooltip(false), 15000);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => setInvite((prev) => (prev === 'waiting' ? 'shown' : prev)), INVITE_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const answerInvite = () => {
    rememberInviteAnswered();
    setInvite('answered');
  };

  // Whoever scrolls to the game on the home page has found it, and the invitation would only cover it
  useEffect(() => {
    if (!isInviting) return;
    const onScroll = () => {
      const section = document.getElementById('neodawn');
      if (section && section.getBoundingClientRect().top < window.innerHeight / 2) answerInvite();
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isInviting]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setShowTooltip(false);
      answerInvite();
    }
  };

  return (
    <div className="chatbot-wrapper">
      <ChatbotWindow isOpen={isOpen} onClose={() => setIsOpen(false)} isOnline={isOnline} />
      <NeodawnInvite isOpen={isInviting} onClose={answerInvite} onAsk={handleToggle} />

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
