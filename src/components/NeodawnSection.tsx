import Image from 'next/image';
import { FaPlay } from 'react-icons/fa';
import { NEODAWN_MODES, NEODAWN_URL } from '@/shared/constants';
import neodawnArt from '@/assets/neodawn.jpg';

const NeodawnSection = () => {
  return (
    <section className="neodawn" id="neodawn" aria-labelledby="neodawn-title">
      <div className="neodawn-panel">
        <a
          href={NEODAWN_URL}
          target="_blank"
          rel="noopener"
          className="neodawn-art"
          aria-label="Play Neodawn"
        >
          <Image
            src={neodawnArt}
            alt="Neodawn: four heroes in front of a pagoda on an island at sunset"
            sizes="(max-width: 1200px) 100vw, 60vw"
            placeholder="blur"
          />
        </a>

        <div className="neodawn-body">
          <h2 id="neodawn-title" className="neodawn-title">
            I made a game. Come and play it!
          </h2>

          <p className="neodawn-desc">
            Neodawn is a 3D action and strategy game that runs right in your browser. Pick one of
            21 heroes, build your base and fight across eight islands, alone or with friends.
          </p>

          <ul className="neodawn-modes">
            {NEODAWN_MODES.map((mode) => (
              <li key={mode.name}>
                <strong>{mode.name}</strong>
                <span>{mode.description}</span>
              </li>
            ))}
          </ul>

          <div className="neodawn-cta">
            <a href={NEODAWN_URL} target="_blank" rel="noopener" className="neodawn-play">
              <FaPlay /> Play Neodawn
            </a>
            <p>Free, with no download or sign-up. Works on computers and phones.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NeodawnSection;
