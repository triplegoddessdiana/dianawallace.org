type AuthorPortraitProps = {
  priority?: boolean;
};

/**
 * Approved author portrait. AVIF and WebP are preferred; the JPG is the fallback.
 * The square crop lives at /about/diana-profile-square.* for avatar and small uses.
 */
export default function AuthorPortrait({ priority = false }: AuthorPortraitProps) {
  return (
    <div className="portrait arch">
      <picture>
        <source
          type="image/avif"
          srcSet="/about/diana-profile-640.avif 640w, /about/diana-profile.avif 900w"
          sizes="(max-width: 860px) 280px, 380px"
        />
        <source
          type="image/webp"
          srcSet="/about/diana-profile-640.webp 640w, /about/diana-profile.webp 900w"
          sizes="(max-width: 860px) 280px, 380px"
        />
        <img
          src="/about/diana-profile.jpg"
          srcSet="/about/diana-profile-640.jpg 640w, /about/diana-profile.jpg 900w"
          sizes="(max-width: 860px) 280px, 380px"
          alt="Poet Diana Wallace"
          width={900}
          height={1200}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
        />
      </picture>
    </div>
  );
}
