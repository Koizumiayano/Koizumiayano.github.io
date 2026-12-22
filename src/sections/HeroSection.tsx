import { profile } from "../data/profile";
import { MediaImage } from "../components/ui/MediaImage";
import "../styles/hero.css";

export function HeroSection() {
  const handleScroll = () => {
    const about = document.getElementById("about");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    about?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <section
      id="hero"
      className="
        relative flex min-h-[85vh]
        flex-col justify-center
        py-section-sm
      "
    >
      {/* 背景の装飾 */}
      <div aria-hidden="true" className="hero-decorations">
        <span className="hero-dot hero-dot-1" />
        <span className="hero-dot hero-dot-2" />
        <span className="hero-dot hero-dot-3" />
        <span className="hero-curve" />
        <span className="hero-ring" />
      </div>

      {/* メインコンテンツ */}
      <div
        className="
          relative z-10 grid items-center
          gap-12 md:grid-cols-2
        "
      >
        {/* 写真 */}
        <div className="hero-photo mx-auto w-full max-w-md">

          {/* 背後の水色のブロブ */}
          <div
            aria-hidden="true"
            className="hero-blob-background"
          />

          {/* 本人写真 */}
          <div className="hero-blob-image">
            <MediaImage
                src="/images/profile/portrait.jpg"
                alt="プロフィール写真"
                loading="eager"
                className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* 右側のテキスト */}
        <div className="hero-copy">
          <h1
            className="
              hero-title
              font-bold leading-none
              tracking-tighter text-primary
            "
          >
            PORT
            <br />
            FOLIO<span className="text-accent">.</span>
          </h1>

          <div
            aria-hidden="true"
            className="my-6 h-1 w-12 bg-accent"
          />

          <p
            className="
              hero-tagline
              whitespace-pre-line
              text-body md:text-subheading
              font-medium leading-relaxed
            "
          >
            {profile.tagline}
          </p>
        </div>
      </div>

      {/* スクロールボタン */}
      <div className="relative z-10 mt-12 flex justify-center">
        <button
          type="button"
          onClick={handleScroll}
          aria-label="自己紹介セクションへスクロール"
          className="
            hero-scroll
            flex flex-col items-center gap-2
            rounded-button p-3 text-primary
          "
        >
          <span className="text-caption tracking-widest">
            SCROLL
          </span>

          <span
            aria-hidden="true"
            className="hero-scroll-arrow"
          >
            ↓
          </span>
        </button>
      </div>
    </section>
  );
}