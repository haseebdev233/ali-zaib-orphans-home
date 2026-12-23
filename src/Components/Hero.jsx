import SiteImage from './SiteImage';
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

const INTERVAL_MS = 6000;
const TEXT_SWAP_MS = 260;

const SLIDE_STORIES = [
  {
    tagline: "Caring Orphans, Building Futures.",
    title: "Your Support Builds a Brighter Future",
    buttonText: "Donate Now",
    buttonTo: "/donate",
    buttonIcon: "bi-heart-fill",
  },
  {
    tagline: "A safe, loving home for every orphan child.",
    title: "Sponsor a Child's Education & Care",
    buttonText: "Sponsor an Orphan",
    buttonTo: "/sponsor-an-orphan",
    buttonIcon: "bi-person-heart",
  },
  {
    tagline: "Quality schooling, nutritious meals & healthcare.",
    title: "Together We Bring Hope to Life",
    buttonText: "Explore Our Services",
    buttonTo: "/programs",
    buttonIcon: "bi-grid-fill",
  },
  {
    tagline: "Every contribution transforms a young life.",
    title: "Be the Reason a Child Smiles Today",
    buttonText: "Support Our Mission",
    buttonTo: "/support-us",
    buttonIcon: "bi-hand-thumbs-up-fill",
  },
  {
    tagline: "Join hands with Ali Zaib Orphan Home.",
    title: "Become a Volunteer or Ambassador",
    buttonText: "Join Our Community",
    buttonTo: "/volunteer",
    buttonIcon: "bi-people-fill",
  },
];

function splitAccentTitle(title = "") {
  const match = title.match(/^(.*?)(\([^)]+\))(.*)$/);
  if (match) {
    return { before: match[1].trim(), accent: match[2].trim(), after: match[3].trim() };
  }
  const words = title.trim().split(/\s+/);
  if (words.length > 2) {
    return {
      before: words.slice(0, -2).join(" "),
      accent: words.slice(-2).join(" "),
      after: "",
    };
  }
  return { before: title, accent: "", after: "" };
}

function Hero({ content }) {
  const slides = content.heroSlides?.length
    ? content.heroSlides
    : [{ src: "/assets/hero-carousel/hero-01.jpeg", fit: "cover", position: "center center" }];
  const slideCount = slides.length;
  const currentFallback = "/assets/hero-carousel/hero-01.jpeg";

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(-1);
  const [isChanging, setIsChanging] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false
  );
  const saveData = navigator.connection?.saveData;
  const isSlowConnection = ['slow-2g', '2g'].includes(navigator.connection?.effectiveType);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (event) => setPrefersReducedMotion(event.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handler);
      return () => mediaQuery.removeEventListener('change', handler);
    }
    mediaQuery.addListener(handler);
    return () => mediaQuery.removeListener(handler);
  }, []);

  const shouldAnimate = !prefersReducedMotion && !saveData && !isSlowConnection;
  const visibleIndex = currentIndex % Math.max(1, slideCount);

  useEffect(() => {
    if (!shouldAnimate || slideCount < 2) return;
    let swapTimer;
    const timer = window.setTimeout(() => {
      setIsChanging(true);
      swapTimer = window.setTimeout(() => {
        setPrevIndex(visibleIndex);
        setCurrentIndex((visibleIndex + 1) % slideCount);
        setIsChanging(false);
      }, TEXT_SWAP_MS);
    }, INTERVAL_MS);
    return () => {
      window.clearTimeout(timer);
      if (swapTimer) window.clearTimeout(swapTimer);
    };
  }, [visibleIndex, shouldAnimate, slideCount]);

  const currentSlide = slides[visibleIndex] || slides[0];
  const storyFallback = SLIDE_STORIES[visibleIndex % SLIDE_STORIES.length];

  const slideTagline = currentSlide.tagline || (visibleIndex === 0 && content.heroIntro ? content.heroIntro : storyFallback.tagline);
  const slideTitle = currentSlide.title || (visibleIndex === 0 && content.heroTitle ? content.heroTitle : storyFallback.title);
  const slideButtonText = currentSlide.buttonText || storyFallback.buttonText;
  const slideButtonTo = currentSlide.buttonTo || storyFallback.buttonTo;
  const slideButtonIcon = currentSlide.buttonIcon || storyFallback.buttonIcon;

  const { before, accent, after } = splitAccentTitle(slideTitle);

  return (
    <section className={`az-hero ${shouldAnimate ? 'has-motion' : ''}`}>
      <div className="az-hero-slides" aria-hidden="true">
        {slides.map((item, idx) => {
          const isActive = idx === visibleIndex;
          const isPrevious = idx === prevIndex && !isActive;
          return (
            <div
              key={`${item.src}-${idx}`}
              className={`az-hero-slide ${isActive ? 'is-active' : ''} ${isPrevious ? 'is-previous' : ''}`}
            >
              <SiteImage
                source={item.src}
                fallback={currentFallback}
                alt=""
                aria-hidden="true"
                decoding="async"
                fetchPriority={idx === 0 ? "high" : "auto"}
                loading={idx <= 1 ? "eager" : "lazy"}
                width="1920"
                height="1080"
                sizes="100vw"
                className="az-hero-slide-img"
                style={{
                  objectFit: item.fit === "contain" ? "contain" : "cover",
                  objectPosition: item.position || "center center",
                }}
              />
            </div>
          );
        })}
      </div>

      <div className="az-hero-shade" aria-hidden="true" />

      <div className="container az-hero-container">
        <div className={`az-hero-copy ${isChanging ? 'is-changing' : ''}`}>
          {slideTagline && (
            <p className="az-hero-tagline">{slideTagline}</p>
          )}

          <h1 className="az-hero-title">
            {before}
            {accent && (
              <>
                {' '}
                <em className="az-hero-title-accent">{accent}</em>
              </>
            )}
            {after && ` ${after}`}
          </h1>

          <div className="az-hero-actions">
            <Link to={slideButtonTo} className="az-hero-donate-btn">
              <i className={`bi ${slideButtonIcon}`} aria-hidden="true"></i>
              <span>{slideButtonText}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
