"use client";

import { useEffect, useState } from "react";

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-1 bg-gray-200/50 z-50 pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#0e8340] via-[#15803d] to-[#22c55e] transition-[width] duration-150 ease-out shadow-sm"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

interface ShareButtonsProps {
  title: string;
  url?: string;
  showLabel?: boolean;
}

export function ShareButtons({ title, url: initialUrl, showLabel = true }: ShareButtonsProps) {
  const [currentUrl, setCurrentUrl] = useState(initialUrl || "");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!currentUrl && typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }
  }, [currentUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl || window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `${title}\n${currentUrl}`
  )}`;

  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    currentUrl
  )}`;

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    title
  )}&url=${encodeURIComponent(currentUrl)}`;

  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    currentUrl
  )}`;

  return (
    <div className="inline-flex items-center gap-1.5 p-1 sm:p-1.5 bg-[#f8faf8] border border-gray-200/90 rounded-full shadow-xs">
      {showLabel && (
        <div className="flex items-center gap-1.5 pl-2.5 pr-1.5 text-xs font-bold text-gray-700">
          <svg className="w-3.5 h-3.5 text-[#0e8340]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          <span className="hidden sm:inline">Share</span>
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on WhatsApp"
        aria-label="Share on WhatsApp"
        className="group relative w-8 h-8 rounded-full bg-white hover:bg-[#25D366] text-[#25D366] hover:text-white flex items-center justify-center transition-all duration-200 shadow-xs border border-gray-200/70 hover:border-[#25D366] hover:scale-105"
      >
        <svg className="w-4 h-4 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.539 1.791.78 2.791.78h.001c3.181 0 5.767-2.586 5.767-5.766 0-3.18-2.586-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.486-.481-4.945-1.314l-5.055 1.378 1.401-4.93c-.927-1.508-1.401-3.26-1.401-5.134 0-5.514 4.486-10 10-10s10 4.486 10 10z" />
        </svg>
      </a>

      {/* LinkedIn Button */}
      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on LinkedIn"
        aria-label="Share on LinkedIn"
        className="group relative w-8 h-8 rounded-full bg-white hover:bg-[#0A66C2] text-[#0A66C2] hover:text-white flex items-center justify-center transition-all duration-200 shadow-xs border border-gray-200/70 hover:border-[#0A66C2] hover:scale-105"
      >
        <svg className="w-3.5 h-3.5 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      </a>

      {/* Facebook Button */}
      <a
        href={facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on Facebook"
        aria-label="Share on Facebook"
        className="group relative w-8 h-8 rounded-full bg-white hover:bg-[#1877F2] text-[#1877F2] hover:text-white flex items-center justify-center transition-all duration-200 shadow-xs border border-gray-200/70 hover:border-[#1877F2] hover:scale-105"
      >
        <svg className="w-3.5 h-3.5 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24">
          <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.456 5 15.78 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z" />
        </svg>
      </a>

      {/* X (Twitter) Button */}
      <a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on X"
        aria-label="Share on X"
        className="group relative w-8 h-8 rounded-full bg-white hover:bg-black text-gray-800 hover:text-white flex items-center justify-center transition-all duration-200 shadow-xs border border-gray-200/70 hover:border-black hover:scale-105"
      >
        <svg className="w-3.5 h-3.5 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>

      {/* Copy Link Pill Button */}
      <button
        type="button"
        onClick={handleCopy}
        title="Copy article link to clipboard"
        aria-label="Copy article link"
        className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 cursor-pointer shadow-xs ${
          copied
            ? "bg-[#0e8340] text-white border border-[#0e8340] shadow-sm scale-105"
            : "bg-white hover:bg-gray-100 text-gray-800 border border-gray-200/80 hover:border-gray-300 hover:scale-105"
        }`}
      >
        {copied ? (
          <>
            <svg className="w-3.5 h-3.5 text-white animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            <span className="font-bold">Link Copied!</span>
          </>
        ) : (
          <>
            <svg className="w-3.5 h-3.5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}

interface FloatingShareDockProps {
  title: string;
}

export function FloatingShareDock({ title }: FloatingShareDockProps) {
  const [currentUrl, setCurrentUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }

    const handleScroll = () => {
      // Show dock after scrolling past 200px
      setVisible(window.scrollY > 220);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl || window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `${title}\n${currentUrl}`
  )}`;

  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    currentUrl
  )}`;

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    title
  )}&url=${encodeURIComponent(currentUrl)}`;

  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    currentUrl
  )}`;

  return (
    <aside
      aria-label="Quick share tools"
      className={`hidden 2xl:flex flex-col items-center gap-2.5 fixed left-6 top-1/2 -translate-y-1/2 z-30 p-2.5 bg-white/95 backdrop-blur-md rounded-full shadow-xl border border-gray-200/90 transition-all duration-300 ${
        visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 pointer-events-none"
      }`}
    >
      <div className="w-8 h-8 rounded-full bg-[#0e8340]/10 text-[#0e8340] flex items-center justify-center mb-1 text-[10px] font-bold uppercase tracking-wider">
        <svg className="w-4 h-4 text-[#0e8340]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
      </div>

      {/* WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on WhatsApp"
        className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center transition-transform hover:scale-110 shadow-sm"
      >
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.539 1.791.78 2.791.78h.001c3.181 0 5.767-2.586 5.767-5.766 0-3.18-2.586-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.486-.481-4.945-1.314l-5.055 1.378 1.401-4.93c-.927-1.508-1.401-3.26-1.401-5.134 0-5.514 4.486-10 10-10s10 4.486 10 10z" />
        </svg>
      </a>

      {/* LinkedIn */}
      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on LinkedIn"
        className="w-9 h-9 rounded-full bg-[#0A66C2] text-white flex items-center justify-center transition-transform hover:scale-110 shadow-sm"
      >
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      </a>

      {/* Facebook */}
      <a
        href={facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on Facebook"
        className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center transition-transform hover:scale-110 shadow-sm"
      >
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.456 5 15.78 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z" />
        </svg>
      </a>

      {/* X */}
      <a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on X"
        className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center transition-transform hover:scale-110 shadow-sm"
      >
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>

      {/* Copy */}
      <button
        type="button"
        onClick={handleCopy}
        title="Copy article link"
        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm ${
          copied ? "bg-[#0e8340] text-white scale-110" : "bg-gray-100 hover:bg-gray-200 text-gray-700"
        }`}
      >
        {copied ? (
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        )}
      </button>
    </aside>
  );
}

interface TableOfContentsProps {
  headings?: { id: string; text: string; level: number }[];
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  const [items, setItems] = useState<{ id: string; text: string; level: number }[]>(
    headings || []
  );
  const [activeId, setActiveId] = useState<string>("");
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (headings && headings.length > 0) return;

    // Auto extract from article body
    const article = document.querySelector("article");
    if (!article) return;

    const elements = article.querySelectorAll("h2, h3");
    const extracted: { id: string; text: string; level: number }[] = [];

    elements.forEach((el, index) => {
      if (!el.id) {
        el.id = `heading-${index}-${el.textContent?.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30)}`;
      }
      extracted.push({
        id: el.id,
        text: el.textContent || "",
        level: el.tagName === "H2" ? 2 : 3,
      });
    });

    if (extracted.length > 0) {
      setItems(extracted);
    }
  }, [headings]);

  useEffect(() => {
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-80px 0px -60% 0px" }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <div className="bg-[#f6faf7] border border-[#0e8340]/20 rounded-2xl p-5 mb-8 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-900 font-bold text-sm sm:text-base">
          <svg className="w-4 h-4 text-[#0e8340]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
          </svg>
          <span>Inside This Guide</span>
          <span className="text-xs font-normal text-gray-500">({items.length} sections)</span>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="text-xs font-semibold text-[#0e8340] hover:text-[#0b6e35] cursor-pointer"
        >
          {isOpen ? "Hide" : "Show"}
        </button>
      </div>

      {isOpen && (
        <nav className="mt-4 pt-3 border-t border-[#0e8340]/15 space-y-1.5 text-xs sm:text-sm">
          {items.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById(item.id);
                  if (target) {
                    const yOffset = -90;
                    const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
                    window.scrollTo({ top: y, behavior: "smooth" });
                    setActiveId(item.id);
                  }
                }}
                className={`flex items-start gap-2 py-1 px-2 rounded-lg transition-colors ${
                  item.level === 3 ? "pl-5 text-gray-600" : ""
                } ${
                  isActive
                    ? "bg-[#0e8340]/10 text-[#0e8340] font-bold"
                    : "text-gray-700 hover:text-[#0e8340] hover:bg-white/80"
                }`}
              >
                <span className="text-[#0e8340] font-mono text-[11px] font-semibold mt-0.5">
                  {idx + 1}.
                </span>
                <span className="flex-1">{item.text}</span>
              </a>
            );
          })}
        </nav>
      )}
    </div>
  );
}
