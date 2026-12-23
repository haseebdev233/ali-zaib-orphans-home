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
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  // Close popup when user navigates to donate page
  useEffect(() => {
    if (isDonatePage && isOpen) {
      setIsOpen(false);
    }
  }, [isDonatePage, isOpen]);

  // Attempt autoplay with sound on load; gracefully fall back to muted autoplay if blocked by browser policy
  useEffect(() => {
    if (!isOpen || isDonatePage) return;
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    const tryAutoplay = async () => {
      try {
        video.muted = false;
        setIsMuted(false);
        await video.play();
        if (!cancelled) setAutoplayBlocked(false);
      } catch {
        // Browser blocked unmuted autoplay without prior interaction — start muted so video still autoplays
        try {
          video.muted = true;
          setIsMuted(true);
          await video.play();
          if (!cancelled) setAutoplayBlocked(true);
        } catch {
          if (!cancelled) setAutoplayBlocked(true);
        }
      }
    };

    tryAutoplay();

    return () => {
      cancelled = true;
    };
  }, [isOpen, isDonatePage]);

  // Allow closing with Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose();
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
      setIsMuted(false);
      setAutoplayBlocked(false);
      video.play().catch(() => {});
      return;
    }

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      setAutoplayBlocked(false);
    }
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
            className={`intro-video-sound-btn ${autoplayBlocked || isMuted ? 'is-muted' : ''}`}
            onClick={handleToggleSound}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            title={isMuted ? 'Click for Sound' : 'Mute'}
          >
            <i
              className={`bi ${isMuted ? 'bi-volume-mute-fill' : 'bi-volume-up-fill'}`}
              aria-hidden="true"
            ></i>
            {(autoplayBlocked || isMuted) && <span>Tap for Sound</span>}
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
