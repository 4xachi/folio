import LoconativeScroll from "./vendor/loconative-scroll";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { copyText } from "./utils/index";
import { mapEach } from "./utils/dom";
// import Home from "./pages/home";
import Time from "./components/Time";

const toContactButtons = document.querySelectorAll(".contact-scroll");
const footer = document.getElementById("js-footer");
const scrollEl = document.querySelector("[data-scroll-container]");
const emailButton = document.querySelector("button.email");
const toCopyWrap = document.querySelector(".to-copy");
const toCopyText = document.querySelector(".to-copy span");
const certDisclosure = document.querySelector(".cert__disclosure");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;
// const body = document.body;
const time = new Time();

gsap.registerPlugin(ScrollTrigger);

const scroll = new LoconativeScroll({
  el: scrollEl,
  smooth: true,
  lerp: 0.06,
  tablet: {
    breakpoint: 768,
  },
});

setTimeout(() => {
  scroll.update();
}, 1000);

scroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy(scroll.el, {
  scrollTop(value) {
    return arguments.length
      ? scroll.scrollTo(value, 0, 0)
      : scroll.scroll.instance.scroll.y;
  },

  getBoundingClientRect() {
    return {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight,
    };
  },
});

export default class Home {
  constructor(scroll) {
    this.locomotive = scroll;
    this.heroTextAnimation();
    this.homeIntro();
    this.homeAnimations();
    this.homeActions();
  }

  homeActions() {
    mapEach(toContactButtons, (button) => {
      button.onclick = () => {
        this.locomotive.scrollTo(footer);
      };
    });

    emailButton.addEventListener("click", (e) => {
      copyText(e);
      toCopyText.textContent = "copied";
      if (toCopyWrap) {
        toCopyWrap.classList.add("is-copied");
      }

      setTimeout(() => {
        toCopyText.textContent = "Click To Copy";
        if (toCopyWrap) {
          toCopyWrap.classList.remove("is-copied");
        }
      }, 2000);
    });

    if (certDisclosure) {
      certDisclosure.addEventListener("toggle", () => {
        this.locomotive.update();
        ScrollTrigger.refresh();
        setTimeout(() => {
          this.locomotive.update();
          ScrollTrigger.refresh();
        }, 320);
      });
    }
  }

  homeIntro() {
    gsap.set(scrollEl, {
      autoAlpha: 1,
    });

    if (prefersReducedMotion) {
      gsap.set(".hero__title .overflow", { overflow: "unset" });
      return;
    }

    const tl = gsap.timeline();

    tl.from(".home__nav", {
      duration: 0.45,
      delay: 0.15,
      opacity: 0,
      yPercent: -100,
      ease: "power3.out",
    })
      .from(".hero__title [title-overflow]", {
        duration: 0.65,
        yPercent: 100,
        stagger: {
          amount: 0.18,
        },
        ease: "power3.out",
      })
      .from(
        ".hero__title .bottom__right",
        {
          duration: 0.75,
          yPercent: 60,
          opacity: 0,
          ease: "power3.out",
        },
        "<20%"
      )
      .set(".hero__title .overflow", { overflow: "unset" })
      .from(
        ".hero__title .mobile",
        {
          duration: 0.65,
          yPercent: 60,
          stagger: {
            amount: 0.18,
          },
          ease: "power3.out",
        },
        "-=1.0"
      );
  }

  homeAnimations() {
    gsap.to(".home__projects__line", { autoAlpha: 1 });

    if (prefersReducedMotion) {
      return;
    }

    gsap.utils.toArray(".home__projects__line").forEach((el) => {
      const line = el.querySelector("span");
      gsap.from(line, {
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          scroller: "[data-scroll-container]",
        },
        scaleX: 0,
      });
    });

    gsap.utils.toArray("[data-fade-in]").forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          scroller: "[data-scroll-container]",
        },
        duration: 0.7,
        yPercent: 40,
        opacity: 0,
        ease: "power3.out",
      });
    });

    if (window.innerWidth <= 768) {
      gsap.utils.toArray(".home__projects__project").forEach((el) => {
        const text = el.querySelector(".title__main");
        const meta = el.querySelector(".project__meta");
        gsap.from([text, meta].filter(Boolean), {
          scrollTrigger: {
            trigger: el,
            scroller: "[data-scroll-container]",
          },
          duration: 0.75,
          yPercent: 40,
          stagger: {
            amount: 0.12,
          },
          ease: "power3.out",
        });
      });

      const awardsTl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
        scrollTrigger: {
          trigger: ".home__awards",
          scroller: "[data-scroll-container]",
        },
      });
      awardsTl.from(".awards__title span", {
        duration: 0.7,
        opacity: 0,
        yPercent: 60,
        stagger: {
          amount: 0.15,
        },
      });
    }

    // Certificates section animations
    const certSection = document.querySelector(".home__certificates");
    if (certSection) {
      const certTitleSpans = certSection.querySelectorAll(".awards__title span");
      if (certTitleSpans.length) {
        gsap.from(certTitleSpans, {
          scrollTrigger: {
            trigger: certSection,
            scroller: "[data-scroll-container]",
            toggleActions: "play none none reverse",
            start: "top 85%",
          },
          duration: 0.7,
          opacity: 0,
          yPercent: 60,
          stagger: 0.1,
          ease: "power3.out",
        });
      }
    }
  }

  heroTextAnimation() {
    if (prefersReducedMotion) {
      return;
    }

    gsap.to(".hero__title__dash.desktop", {
      scrollTrigger: {
        trigger: ".hero__title",
        scroller: "[data-scroll-container]",
        scrub: true,
        start: "-8% 9%",
        end: "110% 20%",
      },
      scaleX: 4,
      ease: "none",
    });
  }
}

new Home(scroll);
