// ============================================================
// MÜŞTEREK — hareket sistemi
// GSAP + ScrollTrigger + Lenis smooth scroll
// ============================================================
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduce =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;

function initLenis() {
  if (reduce) return;
  lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time: number) => {
    lenis?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Çapa linkleri için smooth scroll
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        lenis?.scrollTo(target as HTMLElement, { offset: -90 });
      }
    });
  });

  // Pencere için global erişim (header vs.)
  (window as any).__lenis = lenis;
}

// ---- Genel reveal animasyonları --------------------------------
function initReveals() {
  // Hareket azaltma: her şeyi anında görünür yap, ScrollTrigger kurma
  if (reduce) {
    gsap.set('[data-reveal]', { opacity: 1, y: 0 });
    gsap.set('[data-reveal-stagger] > *', { opacity: 1, y: 0 });
    gsap.set('[data-reveal-line] > *', { y: '0%' });
    return;
  }

  // Tekli / gruplu fade-up
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    const delay = parseFloat(el.dataset.revealDelay || '0');
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
      },
    });
  });

  // Stagger grupları: container'a [data-reveal-stagger], çocuklara değil
  gsap.utils.toArray<HTMLElement>('[data-reveal-stagger]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>(':scope > *');
    gsap.set(items, { opacity: 0, y: 30 });
    gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: { trigger: group, start: 'top 85%' },
    });
  });

  // Satır maskeli başlık reveal
  gsap.utils.toArray<HTMLElement>('[data-reveal-line]').forEach((el) => {
    const lines = el.querySelectorAll<HTMLElement>(':scope > *');
    gsap.to(lines, {
      y: '0%',
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 90%' },
    });
  });
}

// ---- Sayaçlar (kuruluş yılı vb.) -------------------------------
function initCounters() {
  gsap.utils.toArray<HTMLElement>('[data-counter]').forEach((el) => {
    const end = parseFloat(el.dataset.counter || '0');
    const dur = parseFloat(el.dataset.counterDuration || '2');
    // Yıl gibi değerler binlik ayraç almasın (2014, "2.014" değil)
    const plain = el.dataset.counterPlain !== undefined;
    const fmt = (n: number) =>
      plain ? String(Math.round(n)) : Math.round(n).toLocaleString('tr-TR');
    const obj = { v: 0 };
    const run = () =>
      gsap.to(obj, {
        v: end,
        duration: reduce ? 0 : dur,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = fmt(obj.v);
        },
      });
    if (reduce) {
      el.textContent = fmt(end);
      return;
    }
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: run });
  });
}

// ---- Parallax katmanları ---------------------------------------
function initParallax() {
  if (reduce) return;
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const speed = parseFloat(el.dataset.parallax || '0.2');
    gsap.fromTo(
      el,
      { yPercent: -speed * 50 },
      {
        yPercent: speed * 50,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('[data-parallax-wrap]') || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });
}

// ---- Hero giriş animasyonu -------------------------------------
function initHero() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;

  const img = hero.querySelector<HTMLElement>('[data-hero-img]');
  const lines = hero.querySelectorAll<HTMLElement>('[data-hero-line] > *');
  const meta = hero.querySelectorAll<HTMLElement>('[data-hero-meta]');

  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  if (lines.length) {
    tl.to(lines, { y: '0%', duration: 1.4, stagger: 0.14 }, 0.2);
  }
  if (meta.length) {
    tl.to(meta, { opacity: 1, y: 0, duration: 1, stagger: 0.15 }, 0.9);
  }

  // Scroll'da hero görseli parallax + koyulaşma
  if (img && !reduce) {
    gsap.to(img, {
      yPercent: 18,
      scale: 1.08,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });
  }
}

// ---- Yatay scroll galeri (öne çıkan tabaklar) ------------------
function initHorizontal() {
  const wrap = document.querySelector<HTMLElement>('[data-horizontal]');
  const track = wrap?.querySelector<HTMLElement>('[data-horizontal-track]');
  if (!wrap || !track) return;

  // Mobilde / reduced motion: doğal yatay kaydırma kalsın
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const getScroll = () => track.scrollWidth - window.innerWidth + 96;
    const tween = gsap.to(track, {
      x: () => -getScroll(),
      ease: 'none',
      scrollTrigger: {
        trigger: wrap,
        start: 'top top',
        end: () => '+=' + getScroll(),
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // İlerleme çizgisi
    const bar = wrap.querySelector<HTMLElement>('[data-horizontal-progress]');
    if (bar) {
      gsap.to(bar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => '+=' + getScroll(),
          scrub: true,
        },
      });
    }

    return () => tween.kill();
  });
}

// ---- Header scroll davranışı -----------------------------------
function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  ScrollTrigger.create({
    start: 'top -80',
    end: 99999,
    onUpdate: (self) => {
      if (self.scroll() > 80) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    },
    onToggle: (self) => {
      header.classList.toggle('is-scrolled', self.isActive);
    },
  });
  // İlk durum
  if (window.scrollY > 80) header.classList.add('is-scrolled');
}

// ---- Görsel açığa çıkma (clip-path) ----------------------------
function initImageReveals() {
  if (reduce) return;
  gsap.utils.toArray<HTMLElement>('[data-img-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(0 0 100% 0)' },
      {
        clipPath: 'inset(0 0 0% 0)',
        duration: 1.4,
        ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 85%' },
      }
    );
  });
}

export function initMotion() {
  const root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  initLenis();
  initHeader();
  initHero();
  initReveals();
  initImageReveals();
  initParallax();
  initCounters();
  initHorizontal();

  // İçerik/yazı tipi yüklendikten sonra konumları tazele
  ScrollTrigger.refresh();
  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
}
