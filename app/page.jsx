'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Scene from "./scene";

gsap.registerPlugin(ScrollTrigger);

const services = [['01', 'Brand strategy'], ['02', 'Visual identity'], ['03', 'Motion design'], ['04', 'Web design'], ['05', 'Web development']];
const work = [
  { n: 'Aster Coffee', tag: 'E-commerce', y: '2026', bg: 'linear-gradient(135deg,#6B5BFF,#FF8FB1)' },
  { n: 'Halden Legal', tag: 'Brand and site', y: '2025', bg: 'linear-gradient(135deg,#2B3A8C,#7FD6E8)' },
  { n: 'Pixelbay', tag: 'SaaS product', y: '2025', bg: 'linear-gradient(135deg,#FFB38A,#FF8FB1)' },
  { n: 'Orchard Foods', tag: 'Motion and web', y: '2024', bg: 'linear-gradient(135deg,#9B6BFF,#6BE0C3)' },
];
const faqs = [
  ['How long does a project take?', 'Most projects run 8 to 12 weeks from kickoff to launch, depending on how quickly feedback comes back.'],
  ['Can I edit the site myself?', 'Yes. Every site ships with a simple CMS so you can change text, images and projects without code.'],
  ['Do you only do websites?', 'No. We also handle brand strategy, identity and motion, or just the part you are missing.'],
  ['How do we start?', 'Book a 30-minute call. We talk about your business and whether we are the right fit.'],
];
const labs = [[' 01', 'Shapes that react', 'The glass knot behind this page is live WebGL. It refracts the colours behind it, turns as you scroll and follows your mouse.'],
  [' 02', 'Motion with purpose', 'Every transition is timed and eased so the page feels like one continuous camera move.'],
  [' 03', 'Fast on real devices', 'Capped pixel ratio, paused when hidden and scaled down on phones.']];
const steps = [['Week 1', 'Scope', 'We map users, data and deadlines.'], ['Weeks 2-3', 'Design', 'Clickable prototypes before any code.'], ['Weeks 4-9', 'Build', 'Fortnightly releases to a live staging site.'], ['Week 10 on', 'Launch', 'Monitoring and support for 90 days.']];
const stats = [[48, 'products shipped'], [9, 'years in business'], [99, 'percent uptime']];
const marquee = '19% visitor-to-enquiry rate / 45% revenue growth / 9,000 users with no paid ads / 12 sites shipped / ';

export default function Home() {
  const root = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const cleanups = [];
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) { gsap.set('.loader', { display: 'none' }); return; }

      // Loader: letters rise, curtain lifts, hero follows
      gsap.timeline()
        .from('.ld-char', { yPercent: 110, duration: 0.8, ease: 'power4.out', stagger: 0.05 })
        .to('.loader', { yPercent: -100, duration: 1, ease: 'power4.inOut' }, '+=0.35')
        .from('.hero-char', { yPercent: 115, duration: 1.2, ease: 'power4.out', stagger: 0.04 }, '-=0.45')
        .from('.hero-fade', { opacity: 0, y: 20, duration: 0.8, stagger: 0.1 }, '-=0.7')
        .set('.loader', { display: 'none' });

      // Spinning asterisk tied to scroll
      gsap.to('.star', { rotation: 360, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true } });

      // Hero wordmark drifts up as you leave
      gsap.to('.hero-word', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

      // Intro statement: words light up
      gsap.to('.word', { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.intro', start: 'top 75%', end: 'bottom 50%', scrub: true } });

      // Services: colour fill sweeps up on hover
      root.current.querySelectorAll('.svc').forEach((row) => {
        const fill = row.querySelector('.fill'), label = row.querySelector('.lbl');
        const on = () => { gsap.to(fill, { scaleY: 1, duration: 0.45, ease: 'power3.out' }); gsap.to(label, { x: 28, color: '#F4F1FF', duration: 0.4 }); };
        const off = () => { gsap.to(fill, { scaleY: 0, duration: 0.45, ease: 'power3.out' }); gsap.to(label, { x: 0, color: '#14122B', duration: 0.4 }); };
        row.addEventListener('mouseenter', on); row.addEventListener('mouseleave', off);
        cleanups.push(() => { row.removeEventListener('mouseenter', on); row.removeEventListener('mouseleave', off); });
      });
      gsap.from('.svc', { opacity: 0, y: 40, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: '.svc-list', start: 'top 80%' } });

      // Work: pinned horizontal scroll with parallax visuals (desktop)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        const track = root.current.querySelector('.h-track');
        const dist = () => track.scrollWidth - window.innerWidth;
        const move = gsap.to(track, { x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: '.h-section', pin: true, scrub: 1, end: () => '+=' + dist(), invalidateOnRefresh: true } });
        gsap.utils.toArray('.vis').forEach((v) => gsap.fromTo(v, { xPercent: -12 }, { xPercent: 12, ease: 'none',
          scrollTrigger: { trigger: v.parentElement, containerAnimation: move, start: 'left right', end: 'right left', scrub: true } }));
        gsap.to('.h-bar', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.h-section', scrub: true, start: 'top top', end: () => '+=' + dist() } });
      });

      // 3D lab: text steps crossfade and the blob gets wilder while pinned
      const steps3 = gsap.utils.toArray('.lab-step');
      const lt = gsap.timeline({ scrollTrigger: { trigger: '.lab', start: 'top top', end: 'bottom bottom', scrub: true } });
      steps3.forEach((el, i) => { lt.fromTo(el, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.5 }, i * 1.5).to(el, { opacity: 0, y: -60, duration: 0.5 }, i * 1.5 + 1); });
      ScrollTrigger.create({ trigger: '.lab', start: 'top bottom', end: 'bottom top', scrub: true, onUpdate: (s) => { if (window.__ng) window.__ng.boost = Math.sin(s.progress * Math.PI) * 0.45; } });

      // Process rail + stats counters
      gsap.to('.rail-fill', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 75%', end: 'bottom 55%', scrub: true } });
      gsap.from('.step', { opacity: 0, y: 40, stagger: 0.15, duration: 0.8, scrollTrigger: { trigger: '.steps', start: 'top 80%' } });
      root.current.querySelectorAll('.stat').forEach((el) => {
        const o = { v: 0 };
        gsap.to(o, { v: +el.dataset.to, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true }, onUpdate: () => { el.textContent = Math.round(o.v); } });
      });

      // Metrics marquee, speeds up with scroll velocity
      const mq = gsap.to('.mq', { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
      ScrollTrigger.create({ onUpdate: (s) => gsap.to(mq, { timeScale: 1 + Math.abs(s.getVelocity()) / 400, duration: 0.2, overwrite: true }) });

      // FAQ accordion
      root.current.querySelectorAll('.faq').forEach((item) => {
        const body = item.querySelector('.fb'), plus = item.querySelector('.fp');
        const click = () => {
          const open = item.dataset.open === 'true';
          item.dataset.open = String(!open);
          gsap.to(body, { height: open ? 0 : 'auto', duration: 0.45, ease: 'power2.inOut' });
          gsap.to(plus, { rotation: open ? 0 : 45, duration: 0.3 });
        };
        item.querySelector('button').addEventListener('click', click);
      });

      // Footer headline + magnetic button
      gsap.from('.cta-char', { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.03, scrollTrigger: { trigger: '.cta', start: 'top 65%' } });
      const mag = root.current.querySelector('.magnetic');
      const xTo = gsap.quickTo(mag, 'x', { duration: 0.4, ease: 'power3' }), yTo = gsap.quickTo(mag, 'y', { duration: 0.4, ease: 'power3' });
      const mv = (e) => { const r = mag.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.4); yTo((e.clientY - r.top - r.height / 2) * 0.4); };
      const lv = () => { xTo(0); yTo(0); };
      mag.addEventListener('mousemove', mv); mag.addEventListener('mouseleave', lv);
      cleanups.push(() => { mag.removeEventListener('mousemove', mv); mag.removeEventListener('mouseleave', lv); });

      // Custom cursor (mouse devices only)
      if (window.matchMedia('(pointer: fine)').matches) {
        const cur = root.current.querySelector('.cursor'), lab = cur.querySelector('span');
        const cx = gsap.quickTo(cur, 'x', { duration: 0.25, ease: 'power3' }), cy = gsap.quickTo(cur, 'y', { duration: 0.25, ease: 'power3' });
        const mm2 = (e) => { cx(e.clientX); cy(e.clientY); };
        window.addEventListener('mousemove', mm2);
        const els = root.current.querySelectorAll('[data-cursor]');
        els.forEach((el) => {
          const a = () => { lab.textContent = el.dataset.cursor; gsap.to(cur, { scale: 1, duration: 0.3 }); };
          const b = () => gsap.to(cur, { scale: 0, duration: 0.3 });
          el.addEventListener('mouseenter', a); el.addEventListener('mouseleave', b);
          cleanups.push(() => { el.removeEventListener('mouseenter', a); el.removeEventListener('mouseleave', b); });
        });
        cleanups.push(() => window.removeEventListener('mousemove', mm2));
      }
    }, root);

    return () => { cleanups.forEach((f) => f()); ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  const chars = (s, cls) => s.split('').map((c, i) => <span key={i} className={`${cls} inline-block`}>{c === ' ' ? '\u00A0' : c}</span>);

  return (
    <>
    <Scene />
    <main ref={root} className="relative z-10">
      <div className="cursor pointer-events-none fixed top-0 left-0 z-[60] -ml-12 -mt-12 w-24 h-24 rounded-full bg-accent text-paper grid place-items-center text-sm scale-0"><span /></div>

      <div className="loader fixed inset-0 z-50 bg-ink text-paper grid place-items-center">
        <div className="line font-display font-bold text-[12vw] tracking-tighter">{chars('NORTHGRID', 'ld-char')}</div>
      </div>

      <nav className="fixed top-4 inset-x-4 md:inset-x-10 z-40 flex items-center justify-between px-6 py-3 rounded-full backdrop-blur-xl bg-white/40 border border-white/60 text-ink">
        <a href="#top" className="font-display text-xl font-bold flex items-center gap-2"><span className="star inline-block text-2xl">*</span>Northgrid</a>
        <div className="hidden md:flex gap-8 text-sm"><a href="#services">Services</a><a href="#work">Work</a><a href="#faq">FAQ</a></div>
        <a href="#contact" className="text-sm underline underline-offset-4">Book a call</a>
      </nav>

      <header id="top" className="hero min-h-screen flex flex-col justify-end px-7 pb-10 pt-32 overflow-hidden">
        <p className="hero-fade font-display text-[clamp(22px,3vw,40px)] max-w-[24ch] leading-tight mb-6">Your work is exceptional. Your website should be too.</p>
        <div className="hero-word line font-display font-bold tracking-tighter leading-[0.85] text-[clamp(64px,19.5vw,300px)] -ml-[0.04em]" aria-label="Northgrid">{chars('NORTHGRID', 'hero-char')}</div>
        <div className="hero-fade flex justify-between text-mute text-sm mt-6 border-t border-ink/20 pt-4"><span>Strategy / Identity / Motion / Web</span><span>Scroll</span></div>
      </header>

      <section className="intro py-40 px-7">
        <p className="max-w-5xl mx-auto font-display text-[clamp(28px,4.6vw,60px)] leading-[1.1] tracking-tight">
          {'The gap between how good you are and how good you look is costing you clients. We close it.'.split(' ').map((w, i) => <span key={i} className="word opacity-15 inline-block mr-[0.28em]">{w}</span>)}
        </p>
      </section>

      <section id="services" className="px-7 pb-32 max-w-6xl mx-auto">
        <h2 className="font-display text-sm uppercase tracking-widest text-mute mb-8">Services</h2>
        <div className="svc-list">
          {services.map(([n, t]) => (
            <div key={t} className="svc relative border-t border-ink/20 last:border-b overflow-hidden cursor-pointer" data-cursor="">
              <div className="fill absolute inset-0 bg-ink origin-bottom scale-y-0" />
              <div className="lbl relative flex items-baseline gap-6 py-7 font-display text-[clamp(32px,6vw,84px)] tracking-tight text-ink">
                <span className="text-base text-accent">{n}</span>{t}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="lab relative h-[300vh]">
        <div className="sticky top-0 h-screen flex items-center px-7 md:px-16">
          <div className="relative w-full max-w-md h-64">
            {labs.map(([k, t, d]) => (
              <div key={k} className="lab-step absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0 backdrop-blur-xl bg-white/35 border border-white/60 rounded-3xl p-8 shadow-[0_20px_60px_rgba(107,91,255,0.15)]">
                <span className="text-accent text-sm">{k}</span>
                <h2 className="font-display text-[clamp(36px,5vw,72px)] leading-none tracking-tight my-3">{t}</h2>
                <p className="text-mute">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="h-section bg-ink text-paper md:h-screen md:overflow-hidden relative">
        <h2 className="md:absolute md:top-10 md:left-12 z-10 px-7 pt-16 md:p-0 font-display text-sm uppercase tracking-widest text-paper/60">Selected work</h2>
        <div className="h-track flex md:h-full items-center gap-8 px-7 md:px-12 py-10 md:py-0 overflow-x-auto md:overflow-visible md:w-max">
          {work.map((w, i) => (
            <article key={w.n} data-cursor="View" className="shrink-0 w-[85vw] md:w-[46vw]">
              <div className="relative overflow-hidden rounded-2xl h-[50vh] md:h-[58vh]">
                <div className="vis absolute -inset-x-[15%] inset-y-0" style={{ background: w.bg }} />
                <span className="absolute bottom-4 left-5 font-display text-7xl text-paper/90">0{i + 1}</span>
              </div>
              <div className="flex justify-between items-baseline mt-5"><h3 className="font-display text-3xl md:text-4xl tracking-tight">{w.n}</h3><span className="text-paper/60 text-sm">{w.tag} / {w.y}</span></div>
            </article>
          ))}
          <div className="shrink-0 w-[8vw]" />
        </div>
        <div className="hidden md:block absolute bottom-10 left-12 right-12 h-0.5 bg-paper/20"><div className="h-bar h-full bg-accent origin-left scale-x-0" /></div>
      </section>

      <div className="py-8 border-b border-ink/20 overflow-hidden whitespace-nowrap font-display text-[clamp(28px,4vw,56px)]" aria-hidden="true">
        <div className="mq inline-block">{[0, 1].map((k) => <span key={k}>{marquee}</span>)}</div>
      </div>

      <section id="process" className="py-36 px-7">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-[clamp(34px,5vw,66px)] tracking-tight mb-16">How a project runs</h2>
          <div className="steps relative grid md:grid-cols-4 gap-10 pt-10">
            <div className="absolute top-0 left-0 w-full h-0.5 bg-ink/15"><div className="rail-fill h-full bg-accent origin-left scale-x-0" /></div>
            {steps.map(([w, t, d]) => (
              <div key={t} className="step"><span className="text-accent text-sm">{w}</span><h3 className="font-display text-3xl mt-2 mb-3">{t}</h3><p className="text-mute">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-7">
        <div className="max-w-6xl mx-auto grid grid-cols-3 gap-6 border-t border-ink/20 pt-10">
          {stats.map(([n, l]) => (
            <div key={l}><div className="font-display text-[clamp(44px,9vw,130px)] leading-none"><span className="stat" data-to={n}>0</span></div><div className="text-mute mt-2">{l}</div></div>
          ))}
        </div>
      </section>

      <section id="faq" className="py-36 px-7 max-w-4xl mx-auto">
        <h2 className="font-display text-sm uppercase tracking-widest text-mute mb-8">Questions</h2>
        {faqs.map(([q, a]) => (
          <div key={q} className="faq border-t border-ink/20 last:border-b" data-open="false">
            <button className="w-full flex justify-between items-center py-6 text-left font-display text-2xl md:text-3xl tracking-tight">{q}<span className="fp text-3xl text-accent">+</span></button>
            <div className="fb h-0 overflow-hidden"><p className="pb-6 text-mute max-w-[60ch]">{a}</p></div>
          </div>
        ))}
      </section>

      <section id="contact" className="cta bg-accent text-paper py-40 px-7 text-center">
        <div className="line font-display font-bold tracking-tighter leading-[0.9] text-[clamp(46px,11vw,170px)]">{chars('Let\u2019s talk.', 'cta-char')}</div>
        <a href="mailto:hello@northgrid.example" className="magnetic inline-block mt-14 bg-ink text-paper px-10 py-5 rounded-full font-medium">Book a 30-minute call</a>
      </section>
      <footer className="bg-ink text-paper/60 py-6 px-7 text-sm flex justify-between"><span>© 2026 Northgrid</span><span>Demo project, sample content</span></footer>
    </main>
    </>
  );
}