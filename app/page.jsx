'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { t: 'Web platforms', d: 'Customer portals, marketplaces and SaaS products that load fast and scale past your first thousand users.', tags: ['Next.js', 'API design', 'Auth and billing'] },
  { t: 'Internal tools', d: 'Dashboards and workflow apps that replace manual reports and copy-pasting between systems.', tags: ['Dashboards', 'Automation', 'Integrations'] },
  { t: 'AI features', d: 'Search, summaries and assistants added to products you already run, with clear cost limits.', tags: ['LLM integration', 'Document search', 'Evaluation'] },
  { t: 'Care plans', d: 'Monitoring, security updates and a named engineer on call after launch.', tags: ['Uptime', 'Patching', 'Support'] },
];
const steps = [
  ['Week 1', 'Scope', 'We map users, data and deadlines, then agree what ships first.'],
  ['Weeks 2-3', 'Design', 'Clickable prototypes you can test before any code is written.'],
  ['Weeks 4-9', 'Build', 'Fortnightly releases to a live staging site.'],
  ['Week 10 on', 'Launch', 'Monitoring, fixes and support for the first 90 days.'],
];
const statement = 'We build calm, fast software for teams that have outgrown spreadsheets and patched together apps.';
const stats = [[48, 'products shipped'], [9, 'years in business'], [99, 'percent uptime']];

export default function Home() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        gsap.set('.loader', { display: 'none' });
        gsap.set('.word', { opacity: 1 });
        return;
      }

      const count = { n: 0 };
      const num = root.current.querySelector('.count');
      gsap.timeline()
        .to(count, { n: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => { num.textContent = Math.round(count.n); } })
        .to('.loader', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' })
        .from('.hero-line', { yPercent: 115, duration: 1.1, ease: 'power4.out', stagger: 0.12 }, '-=0.3')
        .from('.hero-fade', { opacity: 0, y: 18, duration: 0.8, stagger: 0.1 }, '-=0.6')
        .set('.loader', { display: 'none' });

      gsap.to('.marquee-track', { xPercent: -50, duration: 26, ease: 'none', repeat: -1 });

      const mag = root.current.querySelector('.magnetic');
      const xTo = gsap.quickTo(mag, 'x', { duration: 0.4, ease: 'power3' });
      const yTo = gsap.quickTo(mag, 'y', { duration: 0.4, ease: 'power3' });
      const move = (e) => { const r = mag.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.35); yTo((e.clientY - r.top - r.height / 2) * 0.35); };
      const leave = () => { xTo(0); yTo(0); };
      mag.addEventListener('mousemove', move);
      mag.addEventListener('mouseleave', leave);

      gsap.to('.word', { opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: '.statement', start: 'top 75%', end: 'bottom 45%', scrub: true } });

      root.current.querySelectorAll('.stat').forEach((el) => {
        const o = { v: 0 };
        gsap.to(o, { v: +el.dataset.to, duration: 1.8, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => { el.textContent = Math.round(o.v); } });
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        const track = root.current.querySelector('.h-track');
        const dist = () => track.scrollWidth - window.innerWidth;
        gsap.to(track, { x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: '.h-section', pin: true, scrub: 1, end: () => '+=' + dist(), invalidateOnRefresh: true } });
        gsap.to('.h-progress', { scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: '.h-section', scrub: true, start: 'top top', end: () => '+=' + dist() } });
      });

      gsap.to('.rail-fill', { scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: '.steps', start: 'top 75%', end: 'bottom 55%', scrub: true } });
      gsap.from('.step', { opacity: 0, y: 40, duration: 0.8, stagger: 0.15,
        scrollTrigger: { trigger: '.steps', start: 'top 80%' } });

      gsap.from('.contact-line', { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.12,
        scrollTrigger: { trigger: '#contact', start: 'top 65%' } });

      return () => { mag.removeEventListener('mousemove', move); mag.removeEventListener('mouseleave', leave); };
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={root}>
    
      <div className="loader fixed inset-0 z-50 bg-ink text-paper flex items-end justify-between p-8 md:p-12">
        <span className="font-display text-xl">Northgrid</span>
        <span className="font-display text-[22vw] leading-none"><span className="count">0</span></span>
      </div>

      <nav className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-7 py-5 backdrop-blur bg-paper/80">
        <a href="#top" className="font-display text-2xl font-bold tracking-tight">Northgrid</a>
        <div className="hidden md:flex gap-8 text-mute">
          <a href="#services" className="hover:text-ink">Services</a>
          <a href="#process" className="hover:text-ink">Process</a>
          <a href="#contact" className="hover:text-ink">Contact</a>
        </div>
        <a href="#contact" className="bg-accent text-white px-5 py-2.5 rounded-full text-sm font-medium">Start a project</a>
      </nav>

      <header id="top" className="min-h-screen flex flex-col justify-center pt-28 overflow-hidden">
        <div className="max-w-6xl mx-auto px-7 w-full">
          <h1 className="font-display font-bold tracking-tighter leading-[0.98] text-[clamp(46px,9.2vw,138px)] max-w-[12ch]" aria-label="Software that holds up as you grow.">
            <span className="line"><span className="hero-line block">Software</span></span>
            <span className="line"><span className="hero-line block">that holds up</span></span>
            <span className="line"><span className="hero-line block">as you grow.</span></span>
          </h1>
          <p className="hero-fade text-mute text-xl max-w-[46ch] mt-8">We design, build and run web platforms and internal tools for growing teams.</p>
          <div className="hero-fade mt-9">
            <a href="#contact" className="magnetic inline-block bg-accent text-white px-8 py-4 rounded-full font-medium">Book a 30-minute call</a>
          </div>
        </div>
        <div className="hero-fade mt-16 border-y border-ink/15 overflow-hidden whitespace-nowrap py-4" aria-hidden="true">
          <div className="marquee-track inline-block font-display text-3xl text-mute">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i}>React <b className="text-accent mx-5">/</b> Next.js <b className="text-accent mx-5">/</b> Node <b className="text-accent mx-5">/</b> TypeScript <b className="text-accent mx-5">/</b> PostgreSQL <b className="text-accent mx-5">/</b> AWS <b className="text-accent mx-5">/</b> Python <b className="text-accent mx-5">/</b> </span>
            ))}
          </div>
        </div>
      </header>

      <section className="statement py-36">
        <div className="max-w-5xl mx-auto px-7">
          <p className="font-display text-[clamp(30px,5vw,64px)] leading-[1.1] tracking-tight">
            {statement.split(' ').map((w, i) => <span key={i} className="word opacity-15 inline-block mr-[0.28em]">{w}</span>)}
          </p>
          <div className="grid grid-cols-3 gap-6 mt-20 border-t border-ink/15 pt-10">
            {stats.map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-[clamp(40px,7vw,96px)] leading-none"><span className="stat" data-to={n}>0</span></div>
                <div className="text-mute mt-2">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="h-section bg-ink text-paper md:h-screen md:overflow-hidden relative">
        <div className="md:absolute md:top-10 md:left-12 px-7 pt-16 md:p-0 z-10">
          <h2 className="font-display text-[clamp(34px,4vw,56px)] tracking-tight">What we build</h2>
        </div>
        <div className="h-track flex md:h-full items-center gap-6 md:gap-10 px-7 md:px-12 py-10 md:py-0 overflow-x-auto md:overflow-visible md:w-max">
          {services.map((s, i) => (
            <article key={s.t} className="shrink-0 w-[85vw] md:w-[38vw] md:h-[62vh] border border-paper/20 rounded-3xl p-8 md:p-10 flex flex-col justify-between">
              <div>
                <span className="text-accent font-display text-xl">0{i + 1}</span>
                <h3 className="font-display text-4xl md:text-5xl tracking-tight mt-4">{s.t}</h3>
                <p className="text-paper/70 mt-5 max-w-[40ch]">{s.d}</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-8">
                {s.tags.map((t) => <span key={t} className="border border-paper/25 rounded-full px-4 py-1.5 text-sm">{t}</span>)}
              </div>
            </article>
          ))}
          <div className="shrink-0 w-[10vw]" />
        </div>
        <div className="hidden md:block absolute bottom-10 left-12 right-12 h-0.5 bg-paper/20">
          <div className="h-progress h-full bg-accent origin-left scale-x-0" />
        </div>
      </section>

      <section id="process" className="py-36">
        <div className="max-w-6xl mx-auto px-7">
          <h2 className="font-display text-[clamp(34px,5vw,66px)] tracking-tight mb-20">How a project runs</h2>
          <div className="steps relative grid md:grid-cols-4 gap-10 pt-10">
            <div className="absolute top-0 left-0 w-full h-0.5 bg-ink/15"><div className="rail-fill h-full bg-accent origin-left scale-x-0" /></div>
            {steps.map(([w, t, d]) => (
              <div key={t} className="step">
                <span className="text-accent text-sm">{w}</span>
                <h3 className="font-display text-3xl mt-2 mb-3">{t}</h3>
                <p className="text-mute">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-ink text-paper py-40">
        <div className="max-w-6xl mx-auto px-7">
          <h2 className="font-display font-bold tracking-tighter leading-none text-[clamp(44px,9vw,132px)]">
            <span className="line"><span className="contact-line block">Tell us what</span></span>
            <span className="line"><span className="contact-line block">you need built.</span></span>
          </h2>
          <a href="mailto:hello@northgrid.example" className="inline-block mt-12 font-display text-2xl md:text-4xl underline underline-offset-8 decoration-accent">hello@northgrid.example</a>
        </div>
      </section>
      <footer className="bg-ink text-paper/60 border-t border-paper/15 py-6 px-7 text-sm flex justify-between"><span>© 2026 Northgrid</span><span>Demo project, sample content</span></footer>
    </main>
  );
}
