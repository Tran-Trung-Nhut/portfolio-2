import { useCallback, useEffect, useRef, useState } from 'react';

const SECOND = 1000;
const MINUTE = 60 * SECOND;

// How often Neo Asis invites to the game: enough to be noticed, not enough to annoy
const FIRST_WAIT = 1.8 * SECOND;
const STAY = 20 * SECOND; // then the message leaves by itself
const WAIT_IF_IGNORED = 2 * MINUTE;
const WAIT_IF_CLOSED = 5 * MINUTE; // whoever closes it has noticed it
const TIMES_PER_VISIT = 3;
const RETRY = 2 * SECOND; // when it is a bad moment to appear or to leave

const STORAGE_KEY = 'neodawn-invite';

interface Progress {
  shown: number;
  wait: number;
}

const START: Progress = { shown: 0, wait: FIRST_WAIT };

// One visit = one tab, reloads included. Without storage a reload simply starts again
const readProgress = (): Progress => {
  try {
    return { ...START, ...JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}') };
  } catch {
    return START;
  }
};

export const wasInvited = () => readProgress().shown > 0;

const isGameInView = () => {
  const section = document.getElementById('neodawn');
  if (!section) return false;
  const { top, bottom } = section.getBoundingClientRect();
  return top < window.innerHeight / 2 && bottom > 0;
};

export const useNeodawnInvite = (isChatOpen: boolean) => {
  const [isInviting, setIsInviting] = useState(false);
  const [round, setRound] = useState(0);
  const progress = useRef<Progress>(START);
  const inviteRef = useRef<HTMLElement>(null);

  const save = useCallback((change: Partial<Progress>) => {
    progress.current = { ...progress.current, ...change };
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(progress.current));
    } catch {}
  }, []);

  const leave = useCallback((change: Partial<Progress>) => {
    save(change);
    setIsInviting(false);
  }, [save]);

  useEffect(() => {
    progress.current = readProgress();
  }, []);

  // Appears after a while, but never over the chat, over the game section or in a tab that nobody looks at
  useEffect(() => {
    const { shown, wait } = progress.current;
    if (isInviting || isChatOpen || shown >= TIMES_PER_VISIT) return;

    let timer: ReturnType<typeof setTimeout>;
    const appear = () => {
      if (document.hidden || isGameInView()) {
        timer = setTimeout(appear, RETRY);
        return;
      }
      save({ shown: shown + 1, wait: WAIT_IF_IGNORED });
      setRound(shown);
      setIsInviting(true);
    };
    timer = setTimeout(appear, wait);
    return () => clearTimeout(timer);
  }, [isInviting, isChatOpen, save]);

  // Leaves by itself, but not under the mouse of somebody who is about to click
  useEffect(() => {
    if (!isInviting) return;

    let timer: ReturnType<typeof setTimeout>;
    const expire = () => {
      if (document.hidden) timer = setTimeout(expire, STAY);
      else if (inviteRef.current?.matches(':hover, :focus-within')) timer = setTimeout(expire, RETRY);
      else leave({ wait: WAIT_IF_IGNORED });
    };
    timer = setTimeout(expire, STAY);

    const onScroll = () => {
      if (isGameInView()) leave({ wait: WAIT_IF_CLOSED });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [isInviting, leave]);

  return {
    isInviting,
    round,
    inviteRef,
    closeInvite: () => leave({ wait: WAIT_IF_CLOSED }),
    postponeInvite: () => leave({ wait: WAIT_IF_IGNORED }),
    endInvites: () => leave({ shown: TIMES_PER_VISIT }),
  };
};
