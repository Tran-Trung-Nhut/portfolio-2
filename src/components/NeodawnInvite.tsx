import type { KeyboardEvent, ReactNode, Ref } from 'react';
import Image from 'next/image';
import { FaPlay, FaTimes } from 'react-icons/fa';
import { nunito } from '@/shared/fonts';
import { NEODAWN_URL } from '@/shared/constants';
import neodawnArt from '@/assets/neodawn.jpg';

interface NeodawnInviteProps {
  ref: Ref<HTMLElement>;
  isOpen: boolean;
  round: number;
  onPlay: () => void;
  onAsk: () => void;
  onClose: () => void;
}

// One for each time that the message appears
const MESSAGES: ReactNode[] = [
  <>Hi, I&apos;m Neo Asis! Nhựt made a game called <strong>Neodawn</strong>. Do you want to play it?</>,
  <>Time for a short break? Come and play <strong>Neodawn</strong>, the game Nhựt made!</>,
  <>There are 21 heroes waiting in <strong>Neodawn</strong>. Which one will you pick?</>,
];

const NeodawnInvite = ({ ref, isOpen, round, onPlay, onAsk, onClose }: NeodawnInviteProps) => {
  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Escape') onClose();
  };

  return (
    <aside
      ref={ref}
      className={`neodawn-invite ${nunito.className} ${isOpen ? 'open' : ''}`}
      aria-label="Message from Neo Asis"
      inert={!isOpen}
      onKeyDown={handleKeyDown}
    >
      <Image src={neodawnArt} alt="" sizes="380px" className="neodawn-invite-art" />

      <button type="button" className="neodawn-invite-close" aria-label="Close message" onClick={onClose}>
        <FaTimes />
      </button>

      <div className="neodawn-invite-body">
        <p>{MESSAGES[round % MESSAGES.length]}</p>

        <div className="neodawn-invite-options">
          <a href={NEODAWN_URL} target="_blank" rel="noopener" className="neodawn-play" onClick={onPlay}>
            <FaPlay /> Play Neodawn
          </a>
          <button type="button" className="neodawn-invite-ask" onClick={onAsk}>
            Ask about Nhựt
          </button>
        </div>
      </div>
    </aside>
  );
};

export default NeodawnInvite;
