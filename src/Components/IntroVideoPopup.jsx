import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './IntroVideoPopup.css';

const VIDEO_SRC = '/assets/videos/ak_khawahish.mp4';

export default function IntroVideoPopup() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const videoRef = useRef(null);

  const isDonatePage = pathname.replace(/\/$/, '') === '/donate';
  const [isOpen, setIsOpen] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  // Attempt unmuted autoplay on load; if blocked by browser policy, auto-unmute on first user gesture anywhere
  useEffect(() => {
    if (!isOpen || isDonatePage) return;
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    let gestureAttached = false;

    const unlockAudio = () => {
      if (cancelled || !video) return;
      video.muted = false;
      video.volume = 1;
      video.play().then(() => {
        if (!cancelled) setIsMuted(false);
      }).catch(() => {});
      detachGestureListeners();
    };

    const detachGestureListeners = () => {
      if (!gestureAttached) return;
      gestureAttached = false;
      window.removeEventListener('pointerdown', unlockAudio, true);
      window.removeEventListener('touchstart', unlockAudio, true);
      window.removeEventListener('keydown', unlockAudio, true);
    };

    const attachGestureListeners = () => {
      if (gestureAttached) return;
      gestureAttached = true;
      window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
      window.addEventListener('touchstart', unlockAudio, { capture: true, passive: true });
      window.addEventListener('keydown', unlockAudio, { capture: true });
    };

    const tryAutoplay = async () => {
      try {
        video.muted = false;
        video.volume = 1;
        await video.play();
        if (!cancelled) setIsMuted(false);
      } catch {
        // Browser blocked unmuted autoplay before first interaction — start muted and unmute on any gesture
        try {
          video.muted = true;
          await video.play();
          if (!cancelled) setIsMuted(true);
        } catch {
          if (!cancelled) setIsMuted(true);
        }
        if (!cancelled) attachGestureListeners();
      }
    };

    tryAutoplay();

    return () => {
      cancelled = true;
      detachGestureListeners();
    };
  }, [isOpen, isDonatePage]);

  // Allow closing with Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        const video = videoRef.current;
        if (video) video.pause();
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  function handleClose(event) {
    event?.stopPropagation();
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
    setIsOpen(false);
  }

  function handleToggleSound(event) {
    event.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.muted = false;
      video.volume = 1;
      setIsMuted(false);
      video.play().catch(() => {});
      return;
    }

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    if (!nextMuted) video.volume = 1;
    setIsMuted(nextMuted);
  }

  function handleVideoClick() {
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
    setIsOpen(false);
    navigate('/donate');
  }

  if (!isOpen || isDonatePage) return null;

  return (
    <div
      className="intro-video-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Campaign video — click to donate"
      onClick={handleClose}
    >
      <div className="intro-video-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="intro-video-close"
          onClick={handleClose}
          aria-label="Close video"
          title="Close"
        >
          <i className="bi bi-x-lg" aria-hidden="true"></i>
        </button>

        <div className="intro-video-player-wrap" onClick={handleVideoClick}>
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            playsInline
            autoPlay
            loop
            preload="auto"
            className="intro-video-element"
          />

          <button
            type="button"
            className={`intro-video-sound-btn ${isMuted ? 'is-muted' : ''}`}
            onClick={handleToggleSound}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            <i
              className={`bi ${isMuted ? 'bi-volume-mute-fill' : 'bi-volume-up-fill'}`}
              aria-hidden="true"
            ></i>
          </button>
        </div>

        <button
          type="button"
          className="intro-video-donate-bar"
          onClick={handleVideoClick}
        >
          <i className="bi bi-heart-fill me-2" aria-hidden="true"></i>
          <span>Click to Donate Now</span>
          <i className="bi bi-arrow-right ms-2" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  );
}
