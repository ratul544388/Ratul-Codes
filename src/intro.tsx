import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CodeXml } from "lucide-react";
import { siWix, siShopify, siSquarespace, siReact, siNextdotjs, siJavascript, siWordpress, siWebflow } from "simple-icons";

const about = "I’m Ratul, a web designer and developer based in Bangladesh. At Ratul Codes, I work directly with you from the first sketch to launch, then show you how to manage your site.";
const platforms = [
  ["Wix Studio", siWix], ["Shopify", siShopify], ["Squarespace", siSquarespace],
  ["React", siReact], ["Next.js", siNextdotjs], ["JavaScript", siJavascript],
  ["WordPress", siWordpress], ["Webflow", siWebflow],
] as const;

function TechnologyMarquee() {
  return (
    <div className="technology-marquee" aria-label="Technologies I work with">
      <div className="marquee-track">
        {[0, 1].map(copy => (
          <ul className="marquee-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
            {platforms.map(([name, icon]) => (
              <li key={name}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={icon.path} /></svg>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function Introduction() {
  const root = useRef<HTMLDivElement>(null);
  const portrait = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const scene = gsap.context(() => {
        const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
        entrance.from(".hero-letter", {
          yPercent: 60, opacity: 0, duration: .85, stagger: .035, clearProps: "transform,opacity",
        });
        entrance.from(".hero-role, .hero-copy, .portrait-reveal", {
          y: 14, opacity: 0, duration: .8, stagger: .08, clearProps: "transform,opacity",
        }, .25);
        if (portrait.current) {
          gsap.fromTo(portrait.current, { y: 16 }, {
            y: () => -Math.min(72, window.innerHeight * .09), ease: "none",
            scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
          });
        }
        const aboutSection = root.current!.querySelector<HTMLElement>("#about")!;
        const panel = aboutSection.querySelector<HTMLElement>(".about-panel")!;
        gsap.fromTo(".reveal-text .letter", { opacity: .24 }, {
          opacity: 1, duration: 1, stagger: .11, ease: "none",
          scrollTrigger: {
            trigger: aboutSection, start: "top top",
            end: () => "+=" + Math.max(1, aboutSection.offsetHeight - panel.offsetHeight),
            scrub: true, invalidateOnRefresh: true
          },
        });
      }, root);
      return () => scene.revert();
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={root}>
      <section className="hero" id="home" aria-label="Ratul Codes">
        <div className="hero-arc" aria-hidden="true" />
        <div className="hero-layout">
          <h1 className="hero-title" aria-label="Ratul Codes">
            {"RATUL CODES".split("").map((ch, i) => (
              <span key={i} className="hero-letter" aria-hidden="true">{ch === " " ? "\u00a0" : ch}</span>
            ))}
          </h1>
          <p className="hero-role" aria-label="Web designer"><span>WEB</span><span>DESIGNER</span></p>
          <div className="hero-portrait" ref={portrait}>
            <div className="portrait-reveal">
              <img src="/images/ratul-portrait.png" alt="Ratul, web designer and developer" width="1114" height="1412" fetchPriority="high" />
            </div>
          </div>
          <div className="hero-copy">
            <p className="hero-availability"><span aria-hidden="true" /> Available for new projects</p>
            <p className="hero-description">I build custom websites that make it easy for your customers to book, buy, or get in touch.</p>
            <a className="button primary hero-cta" href="#contact">Contact Me</a>
          </div>
        </div>
        <TechnologyMarquee />
      </section>
      <section id="about" aria-labelledby="about-title" className="about">
        <div className="wrap about-panel flex flex-col justify-center gap-[clamp(1.5rem,3vw,3rem)]">
          <h2 id="about-title" className="flex items-center gap-3 text-[clamp(1.1rem,1.45vw,1.32rem)] font-semibold tracking-[-0.034em]">
            <CodeXml className="size-[1.55em] text-brand" strokeWidth={1.6} aria-hidden="true" /> About Me
          </h2>
          <p className="reveal-text text-balance font-medium tracking-[-0.052em] leading-[1.13]">
            <span className="sr-only">{about}</span>
            <span aria-hidden="true">
              {about.split(" ").map((word, i) => (
                <span className="inline" key={i}>{word.split("").map((ch, j) => <span className="letter" key={j}>{ch}</span>)}{" "}</span>
              ))}
            </span>
          </p>
        </div>
      </section>
    </div>
  );
}
