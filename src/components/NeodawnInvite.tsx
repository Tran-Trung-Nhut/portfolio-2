import type { KeyboardEvent } from 'react';
import Image from 'next/image';
import { FaPlay, FaTimes } from 'react-icons/fa';
import { nunito } from '@/shared/fonts';
import { NEODAWN_URL } from '@/shared/constants';
import neodawnArt from '@/assets/neodawn.jpg';

interface NeodawnInviteProps {
  isOpen: boolean;
  onClose: () => void;
  onAsk: () => void;
}

const NeodawnInvite = ({ isOpen, onClose, onAsk }: NeodawnInviteProps) => {
  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Escape') onClose();
  };

  return (
    <aside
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
        <p>
          Hi, I&apos;m Neo Asis! Nhựt made a game called <strong>Neodawn</strong>. Do you want to play it?
        </p>

        <div className="neodawn-invite-options">
          <a href={NEODAWN_URL} target="_blank" rel="noopener" className="neodawn-play" onClick={onClose}>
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
