import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

/* ================================================================== */
/*  Content                                                            */
/* ================================================================== */

const BASE = import.meta.env.BASE_URL;
const img = (f: string) => `${BASE}img/${f}`;

const ME = {
  name: 'Md Parvez Sarker Prottoy',
  short: 'Prottoy',
  role: 'B2B Sales & Business Development',
  place: 'Dhaka, Bangladesh',
  email: 'prob4080@gmail.com',
  linkedin: 'https://www.linkedin.com/in/md-parvez-sarker-prottoy-626140380',
  wa: '8801876236929',
  waLabel: '+880 1876 236929',
  beingvirtuals: 'https://beingvirtuals.com',
};

const STATS = [
  { v: '4+', l: 'Years in sales & outreach' },
  { v: '100–150', l: 'Calls a day at peak' },
  { v: '25–35', l: 'Qualified meetings a month' },
  { v: '$200K–250K', l: 'Closed B2B revenue' },
];

const STAGES = [
  { k: 'Prospect', title: 'Find the right doors to knock on.', body: 'Targeted lists of US companies and the real decision-makers behind them. At Alcott HR that meant checking Form 5500 filings to confirm a 401(k) plan before a lead ever reached a rep.', proof: 'Clean, qualified lists only', tools: ['HubSpot', 'Lemlist', 'LinkedIn'] },
  { k: 'Reach out', title: 'Cold call, cold email, LinkedIn. Every day.', body: 'High-volume outbound is where I started: 100–150 calls a day, multi-channel sequences, and every touch logged so the pipeline never goes dark.', proof: '100–150 dials a day', tools: ['Outreach.io', 'VICIdial', 'Lemlist'] },
  { k: 'Qualify', title: 'Turn “who is this?” into a booked meeting.', body: 'Rapport, value positioning and objection handling with facility managers, executives and owners across the US and Canada. Only real fits reach the calendar.', proof: '25–35 qualified meetings / month', tools: ['GoHighLevel', 'HubSpot'] },
  { k: 'Propose', title: 'Discovery, demos and the hard conversation.', body: 'Discovery calls, product demos and contract negotiations with North American business owners, and the proposals that come out of them.', proof: 'Consultative, not pushy', tools: ['Pipedrive', 'Outreach.io'] },
  { k: 'Close & grow', title: 'Close it. Then keep them.', body: 'At EpicRise I went from appointment setter to owning all reseller sales, closing $200K–$250K and building relationships that bring repeat orders. I coach newer reps and setters too.', proof: '$200K–250K closed', tools: ['Odoo', 'Pipedrive', 'HubSpot'] },
];

type Cat = 'Sales' | 'Lead gen' | 'Leadership' | 'Creative';
type Job = { co: string; role: string; when: string; year: string; where?: string; points: string[]; cats: Cat[]; link?: string; badge?: string };
const JOBS: Job[] = [
  { co: 'BeingVirtuals', role: 'Co-founder', when: 'Ongoing', year: 'Now', where: 'Remote digital agency', cats: ['Leadership', 'Sales'], badge: 'Founder', link: ME.beingvirtuals, points: ['Co-founded a digital agency with three friends: virtual assistants, websites, design and growth support', 'Lead client conversations and keep the human connection at the core of delivery'] },
  { co: 'FuturePrep Learning', role: 'Animation Specialist', when: 'Nov 2026 – Present', year: '2026', where: 'United States · Remote', cats: ['Creative'], points: ['Character, 2D and 3D animation for learning content'] },
  { co: 'Alcott HR', role: 'Lead Generation Specialist', when: 'Sep – Nov 2026', year: '2026', where: 'Farmingdale, NY · Remote', cats: ['Lead gen'], points: ['Built targeted prospect lists and researched decision-makers for US companies', 'Validated leads via Form 5500 filings to confirm 401(k) sponsorship', 'Cleaned and qualified data so sales only worked accounts that fit', 'Lead optimization and inbound follow-up with US-based teams'] },
  { co: 'EpicRise Electronics', role: 'Account Executive → Sales Manager', when: 'Aug 2024 – Jan 2026', year: '2024', where: 'US electronics wholesale', cats: ['Sales', 'Leadership'], badge: 'Biggest win', points: ['Started as appointment setter, grew to owning all reseller sales', 'Full B2B cycle: prospecting, discovery, demos, proposals, negotiation, close', 'Closed $200K–$250K across wholesale campaigns', 'Mentored sales reps and appointment setters on consultative closing'] },
  { co: 'Service-based startups', role: 'Business Sales Consultant', when: '2024 – 2025', year: '2024', where: 'Independent', cats: ['Sales', 'Leadership'], points: ['Advised early-stage B2B startups on sales process and cold-outreach SOPs', 'Reviewed funnels, recommended tool integrations, improved retention'] },
  { co: 'YesAssistant', role: 'Business Development Specialist', when: 'Apr 2023 – Jan 2026', year: '2023', where: 'Wilmington, DE · Remote', cats: ['Lead gen', 'Sales'], points: ['Generated and qualified B2B leads via cold calls, email and LinkedIn', 'Booked appointments and discovery calls for the sales team', '100–150 calls a day, hitting monthly KPIs', 'Advised prospects on services and customer-acquisition strategy'] },
  { co: 'US & Canada campaigns', role: 'Telemarketing Specialist', when: '2022 – 2025', year: '2022', where: 'B2B & B2C', cats: ['Lead gen'], points: ['Booked 25–35 qualified appointments a month', 'Objection handling and rapport with managers, executives and owners', 'CRM hygiene, lead scoring and automated follow-ups in GoHighLevel, HubSpot and VICIdial'] },
  { co: 'DigiFea', role: 'Telemarketing Specialist', when: 'Mar 2022 – Apr 2023', year: '2022', where: 'Dhaka, Bangladesh', cats: ['Lead gen'], badge: 'Day one', points: ['High-volume outbound calling to qualify and book', 'Topped the team’s performance rankings several times', 'Where the phone, objection and closing skills started'] },
];

const SOLD = [
  { t: 'Website design & development', d: 'Landing pages to full company sites' },
  { t: 'Custom software & web apps', d: 'Built around how a client works' },
  { t: 'SaaS solutions', d: 'Sold on outcomes, not features' },
  { t: 'SEO & digital marketing', d: 'Traffic that turns into pipeline' },
  { t: 'AI automation', d: 'Hours back for busy teams' },
  { t: 'E-commerce development', d: 'Stores built to sell' },
  { t: 'Wholesale electronics', d: 'B2B reseller deals, North America' },
];

const TOOLS = [
  { n: 'HubSpot', k: 'tool' }, { n: 'Pipedrive', k: 'tool' }, { n: 'Outreach.io', k: 'tool' }, { n: 'Lemlist', k: 'tool' }, { n: 'Odoo', k: 'tool' }, { n: 'GoHighLevel', k: 'tool' }, { n: 'VICIdial', k: 'tool' },
  { n: 'Cold calling', k: 'skill' }, { n: 'Discovery calls', k: 'skill' }, { n: 'Objection handling', k: 'skill' }, { n: 'Proposals', k: 'skill' }, { n: 'Negotiation', k: 'skill' }, { n: 'Lead qualification', k: 'skill' }, { n: 'Account management', k: 'skill' }, { n: 'CRM hygiene', k: 'skill' }, { n: 'Coaching reps', k: 'skill' },
  { n: '2D animation', k: 'art' }, { n: '3D animation', k: 'art' }, { n: 'Character animation', k: 'art' },
];

const STACK = [
  { g: 'CRM & pipeline', items: ['HubSpot', 'Pipedrive', 'GoHighLevel'], d: 'Deals, stages, follow-ups, reporting' },
  { g: 'Outreach & sequences', items: ['Outreach.io', 'Lemlist'], d: 'Multi-step email and LinkedIn cadences' },
  { g: 'Dialers', items: ['VICIdial'], d: 'High-volume outbound calling' },
  { g: 'Orders & accounts', items: ['Odoo'], d: 'Order management and account records' },
];

const OBJECTIONS = [
  { q: 'Just send me an email.', a: 'Happy to. So it’s actually worth opening: what would it need to say for you to give it 15 minutes? I’ll write exactly that and nothing else.' },
  { q: 'We already have a vendor.', a: 'Makes sense, most teams I talk to do. I’m not asking you to switch today. If you could change one thing about how it works now, what would it be?' },
  { q: 'It’s not in the budget.', a: 'Understood. Is that “not this quarter” or “not at this price”? If it’s timing, I’ll come back when planning opens. If it’s price, let’s see whether a smaller scope fits.' },
  { q: 'Call me next quarter.', a: 'Will do. Before I put it on the calendar: what changes next quarter? Then our next call starts where it should instead of from scratch.' },
  { q: 'I’m not the right person.', a: 'Thanks for saying so, that saves us both time. Who usually owns this? And would you mind if I mention we spoke?' },
];

const ROLES = ['Business Development', 'Outbound Growth', 'Sales Closer', 'Account Executive', 'Account Management'];

/* ================================================================== */
/*  Router (hash based, works on GitHub Pages)                         */
/* ================================================================== */

type Route = 'home' | 'experience' | 'process' | 'skills' | 'contact';
const PAGES: { r: Route; label: string; n: string }[] = [
  { r: 'home', label: 'Home', n: '01' },
  { r: 'experience', label: 'Experience', n: '02' },
  { r: 'process', label: 'How I sell', n: '03' },
  { r: 'skills', label: 'Skills', n: '04' },
  { r: 'contact', label: 'Contact', n: '05' },
];
const href = (r: Route) => (r === 'home' ? '#/' : `#/${r}`);
const parse = (): Route => {
  const h = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return (PAGES.find((p) => p.r === h)?.r ?? 'home') as Route;
};

function useRouter() {
  const [target, setTarget] = useState<Route>(parse);
  const [shown, setShown] = useState<Route>(parse);
  const [phase, setPhase] = useState<'idle' | 'cover' | 'reveal'>('idle');
  useEffect(() => {
    const on = () => setTarget(parse());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  useEffect(() => {
    if (target === shown) return;
    if (reduced()) {
      setShown(target);
      window.scrollTo(0, 0);
      return;
    }
    setPhase('cover');
    const t1 = window.setTimeout(() => {
      setShown(target);
      window.scrollTo(0, 0);
      setPhase('reveal');
    }, 520);
    const t2 = window.setTimeout(() => setPhase('idle'), 1100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [target, shown]);
  return { target, shown, phase };
}

/* ================================================================== */
/*  Hooks                                                              */
/* ================================================================== */

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

function useInView<T extends Element>(threshold = 0.2, once = true) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          if (once) io.disconnect();
        } else if (!once) setSeen(false);
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once]);
  return { ref, seen };
}

function useScroll() {
  const [y, setY] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setY(window.scrollY));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => {
      window.removeEventListener('scroll', on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return y;
}

/* ================================================================== */
/*  Small building blocks                                              */
/* ================================================================== */

function Wrap({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`max-w-6xl mx-auto px-5 md:px-8 ${className}`}>{children}</div>;
}

function Fade({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.12);
  return (
    <div
      ref={ref}
      className={className}
      style={{ opacity: seen ? 1 : 0, transform: seen ? 'none' : 'translateY(22px)', transition: `opacity .8s cubic-bezier(.2,.8,.2,1) ${delay}ms, transform .8s cubic-bezier(.2,.8,.2,1) ${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* words rise out of a mask */
function Words({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  const { ref, seen } = useInView<HTMLSpanElement>(0.3);
  const ws = text.split(' ');
  return (
    <span ref={ref} className={className} aria-label={text}>
      {ws.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]">
          <span className="inline-block" style={{ transform: seen ? 'none' : 'translateY(105%)', transition: `transform .8s cubic-bezier(.2,.8,.2,1) ${delay + i * 40}ms` }}>
            {w}
            {i < ws.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </span>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-blue-soft flex items-center gap-2.5 mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-blue" />
      {children}
    </p>
  );
}

function H2({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="mb-10 md:mb-12">
      <h2 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight max-w-3xl">{children}</h2>
      {sub && <p className="mt-3 text-mute md:text-lg max-w-2xl">{sub}</p>}
    </div>
  );
}

function Magnetic({ children, className = '', href: to, onClick, external }: { children: ReactNode; className?: string; href?: string; onClick?: () => void; external?: boolean }) {
  const el = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !el.current) return;
    const r = el.current.getBoundingClientRect();
    el.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
  };
  const leave = () => {
    if (el.current) el.current.style.transform = '';
  };
  const common = { ref: el, onPointerMove: move, onPointerLeave: leave, 'data-cursor': 'big', className: `inline-flex items-center justify-center gap-2 transition-[transform,background-color,color,border-color] duration-300 ease-out ${className}` } as const;
  if (to)
    return (
      <a href={to} {...common} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {children}
      </a>
    );
  return (
    <button onClick={onClick} {...common}>
      {children}
    </button>
  );
}

const btnPrimary = 'rounded-full bg-ink text-bg px-5 py-2.5 text-sm font-semibold hover:bg-[#cfcfcf]';
const btnGhost = 'rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:border-ink';

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" className={className} aria-hidden>
      <path d="M1 7h12m0 0L8 2m5 5L8 12" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* cursor: dot + ring that grows / shows a label */
function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [mode, setMode] = useState<'' | 'big' | 'label'>('');
  const on = typeof window !== 'undefined' && fine() && !reduced();
  useEffect(() => {
    if (!on) return;
    document.body.classList.add('has-cursor');
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0;
    const read = (t: Element | null) => {
      const el = t?.closest('[data-cursor]') as HTMLElement | null;
      const v = el?.dataset.cursor ?? '';
      setMode(v === 'big' ? 'big' : v ? 'label' : '');
      setLabel(v === 'big' ? '' : v);
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      read(e.target as Element);
    };
    const scroll = () => read(document.elementFromPoint(x, y));
    const tick = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('scroll', scroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', scroll);
      cancelAnimationFrame(raf);
      document.body.classList.remove('has-cursor');
    };
  }, [on]);
  if (!on) return null;
  const size = mode === 'label' ? 72 : mode === 'big' ? 46 : 28;
  return (
    <>
      <div ref={dot} className="fixed top-0 left-0 z-[300] pointer-events-none" aria-hidden>
        <div className="w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-blue transition-opacity" style={{ opacity: mode ? 0 : 1 }} />
      </div>
      <div ref={ring} className="fixed top-0 left-0 z-[299] pointer-events-none" aria-hidden>
        <div
          className="rounded-full border grid place-items-center transition-all duration-300 ease-out"
          style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2, borderColor: mode === 'label' ? 'transparent' : 'rgba(255,255,255,.55)', background: mode === 'label' ? '#F5F5F5' : 'transparent' }}
        >
          <span className="font-mono text-[9px] uppercase tracking-wider text-bg">{label}</span>
        </div>
      </div>
    </>
  );
}

/* ================================================================== */
/*  Intro + page transition                                            */
/* ================================================================== */

/* iPhone-style outgoing call: calling… → connected → into the site */
const CALL_KEYS: { l: string; d: string }[] = [
  { l: 'mute', d: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Zm-6 9a6 6 0 0 0 12 0M12 18v3M4 4l16 16' },
  { l: 'keypad', d: 'M6 5h.01M12 5h.01M18 5h.01M6 11h.01M12 11h.01M18 11h.01M6 17h.01M12 17h.01M18 17h.01M12 21h.01' },
  { l: 'speaker', d: 'M4 9v6h4l5 4V5L8 9H4Zm12-1a5 5 0 0 1 0 8m2-11a9 9 0 0 1 0 14' },
  { l: 'add call', d: 'M12 5v14M5 12h14' },
  { l: 'FaceTime', d: 'M3 7h12v10H3zM15 10l6-3v10l-6-3' },
  { l: 'contacts', d: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0' },
];

function Dialer({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<0 | 1 | 2>(0); // calling, connected, leaving
  const [secs, setSecs] = useState(0);
  const [dots, setDots] = useState('');
  const leave = useCallback(() => {
    setPhase(2);
    window.setTimeout(onDone, 750);
  }, [onDone]);

  useEffect(() => {
    if (reduced()) {
      onDone();
      return;
    }
    const d = window.setInterval(() => setDots((s) => (s.length >= 3 ? '' : s + '.')), 380);
    const t1 = window.setTimeout(() => setPhase(1), 1900);
    const t2 = window.setTimeout(leave, 3700);
    return () => {
      window.clearInterval(d);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onDone, leave]);

  useEffect(() => {
    if (phase !== 1) return;
    const t = window.setInterval(() => setSecs((s) => s + 1), 600);
    return () => window.clearInterval(t);
  }, [phase]);

  const connected = phase >= 1;
  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');

  return (
    <div
      className="fixed inset-0 z-[200] overflow-hidden bg-black text-white transition-all duration-700 ease-[cubic-bezier(.76,0,.24,1)]"
      style={{ opacity: phase === 2 ? 0 : 1, transform: phase === 2 ? 'scale(1.06)' : 'none', filter: phase === 2 ? 'blur(8px)' : 'none' }}
      role="status"
      aria-label={connected ? 'Call connected' : 'Calling Prottoy'}
    >
      {/* blurred photo wallpaper */}
      <img src={img('me.webp')} alt="" className="absolute inset-0 w-full h-full object-cover scale-125 blur-[60px] opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/45 to-black/80" />
      <div className="absolute inset-0 transition-opacity duration-1000" style={{ opacity: connected ? 1 : 0, background: 'radial-gradient(60% 45% at 50% 38%, rgba(255,255,255,.12), transparent 70%)' }} />

      <div className="relative h-full w-full max-w-[460px] mx-auto flex flex-col items-center justify-between px-6 pt-[7vh] pb-[5vh]">
        {/* header */}
        <div className="text-center" style={{ animation: 'up .7s cubic-bezier(.2,.8,.2,1) both' }}>
          <p className="h-7 flex items-center justify-center">
            {connected ? (
              <span className="rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-xs font-medium flex items-center gap-2" style={{ animation: 'up .4s both' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-live live-dot" /> Connected · B2B Sales
              </span>
            ) : (
              <span className="text-[13px] md:text-sm text-white/60 tracking-wide">mobile</span>
            )}
          </p>
          <p className="mt-1 font-semibold tracking-tight leading-none" style={{ fontSize: 'clamp(2rem, 5.6vh, 3.2rem)' }}>
            {ME.short}
          </p>
          <p className="mt-2 h-6 text-base md:text-lg tabular-nums transition-colors duration-500" style={{ color: connected ? '#FFFFFF' : 'rgba(255,255,255,.7)' }}>
            {connected ? `${mm}:${ss}` : `calling${dots}`}
          </p>
        </div>

        {/* avatar */}
        <div className="relative grid place-items-center" style={{ animation: 'up .8s .1s cubic-bezier(.2,.8,.2,1) both', ['--av' as string]: 'min(24vh, 13rem)' }}>
          {!connected &&
            [0, 1, 2].map((k) => (
              <span key={k} className="absolute rounded-full border border-white/40" style={{ width: 'var(--av)', height: 'var(--av)', animation: `ring 2.1s ${k * 0.7}s ease-out infinite` }} />
            ))}
          <div className={`relative rounded-full p-1 transition-all duration-700 ${connected ? 'bg-white shadow-[0_0_60px_rgba(255,255,255,.35)]' : 'bg-white/25'}`} style={{ width: 'var(--av)', height: 'var(--av)' }}>
            <img src={img('me-face.webp')} alt="" className="w-full h-full rounded-full object-cover" />
          </div>
        </div>

        {/* keys + end call */}
        <div className="w-full" style={{ animation: 'up .8s .2s cubic-bezier(.2,.8,.2,1) both', ['--key' as string]: 'min(8.2vh, 76px)' }}>
          <div className="grid grid-cols-3 gap-x-6 justify-items-center" style={{ rowGap: '2.4vh' }}>
            {CALL_KEYS.map((k) => {
              const on = connected && k.l === 'speaker';
              return (
                <div key={k.l} className="flex flex-col items-center gap-1.5">
                  <span style={{ width: 'var(--key)', height: 'var(--key)' }} className={`rounded-full grid place-items-center backdrop-blur-xl transition-colors duration-500 ${on ? 'bg-white text-black' : 'bg-white/15 text-white'}`}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d={k.d} />
                    </svg>
                  </span>
                  <span className="text-[12px] text-white/80">{k.l}</span>
                </div>
              );
            })}
          </div>
          <div className="flex flex-col items-center gap-1.5" style={{ marginTop: '3.6vh' }}>
            <button onClick={leave} style={{ width: 'var(--key)', height: 'var(--key)' }} className="rounded-full bg-white grid place-items-center hover:scale-105 active:scale-95 transition-transform" aria-label="End call and enter the site">
              <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden style={{ transform: 'rotate(135deg)' }}>
                <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z" fill="#0A0A0A" />
              </svg>
            </button>
            <span className="text-[11px] text-white/50">tap to skip</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Curtain({ phase, to }: { phase: 'idle' | 'cover' | 'reveal'; to: Route }) {
  const p = PAGES.find((x) => x.r === to)!;
  const clip = phase === 'cover' ? 'inset(0 0 0 0)' : phase === 'reveal' ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)';
  return (
    <div
      className="fixed inset-0 z-[150] bg-panel grid place-items-center pointer-events-none"
      style={{ clipPath: clip, transition: phase === 'idle' ? 'none' : 'clip-path .55s cubic-bezier(.76,0,.24,1)' }}
      aria-hidden
    >
      <div className="text-center" style={{ opacity: phase === 'cover' ? 1 : 0, transition: 'opacity .3s' }}>
        <p className="font-mono text-xs text-blue-soft">{p.n}</p>
        <p className="mt-1 text-3xl md:text-4xl font-bold tracking-tight">{p.label}</p>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Nav                                                                */
/* ================================================================== */

function Nav({ route }: { route: Route }) {
  const y = useScroll();
  const [open, setOpen] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  useLayoutEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const place = () => {
      const a = ul.querySelector<HTMLElement>(`[data-r="${route}"]`);
      const li = a?.parentElement;
      if (li) setPill({ x: li.offsetLeft, w: li.offsetWidth });
    };
    place();
    window.addEventListener('resize', place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener('resize', place);
  }, [route]);

  useEffect(() => setOpen(false), [route]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const prog = typeof document !== 'undefined' ? y / Math.max(1, document.documentElement.scrollHeight - innerHeight) : 0;

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-blue origin-left" style={{ transform: `scaleX(${prog})` }} aria-hidden />
      <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${y > 20 || open ? 'bg-bg/80 backdrop-blur-md border-b border-line' : ''}`}>
        <nav className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <a href="#/" data-cursor="big" className="flex items-center gap-2.5">
            <img src={img('me-face.webp')} alt="" className="w-8 h-8 rounded-full object-cover border border-line" />
            <span className="font-bold tracking-tight">
              Prottoy<span className="text-blue">.</span>
            </span>
          </a>
          <ul ref={list} className="hidden lg:flex relative items-center gap-1 text-sm p-1 rounded-full border border-line bg-panel/60">
            {pill && <li aria-hidden className="absolute top-1 bottom-1 rounded-full bg-blue transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ left: pill.x, width: pill.w }} />}
            {PAGES.map((p) => (
              <li key={p.r} className="relative">
                <a href={href(p.r)} data-r={p.r} data-cursor="big" aria-current={route === p.r ? 'page' : undefined} className={`block px-4 py-1.5 rounded-full transition-colors ${route === p.r ? 'text-bg' : 'text-mute hover:text-ink'}`}>
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <span className="hidden md:flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-mute">
              <span className="live-dot w-2 h-2 rounded-full bg-live" /> Open to work
            </span>
            <button onClick={() => setOpen((o) => !o)} className="lg:hidden w-10 h-10 rounded-full border border-line grid place-items-center relative" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
              <span className="absolute w-4 h-px bg-ink transition-transform duration-300" style={{ transform: open ? 'rotate(45deg)' : 'translateY(-3px)' }} />
              <span className="absolute w-4 h-px bg-ink transition-transform duration-300" style={{ transform: open ? 'rotate(-45deg)' : 'translateY(3px)' }} />
            </button>
          </div>
        </nav>
      </header>

      <div className={`lg:hidden fixed inset-0 z-40 ${open ? '' : 'pointer-events-none'}`}>
        <div className="absolute inset-0 bg-bg grid-bg transition-[clip-path] duration-700 ease-[cubic-bezier(.76,0,.24,1)]" style={{ clipPath: open ? 'circle(150% at 100% 0)' : 'circle(0% at 100% 0)' }}>
          <div className="h-full flex flex-col justify-center px-6 gap-1">
            {PAGES.map((p, i) => (
              <a key={p.r} href={href(p.r)} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-2 transition-all duration-500" style={{ opacity: open ? 1 : 0, transform: open ? 'none' : 'translateX(24px)', transitionDelay: open ? `${160 + i * 50}ms` : '0ms' }}>
                <span className="font-mono text-xs text-blue-soft">{p.n}</span>
                <span className={`text-4xl font-bold tracking-tight ${route === p.r ? 'text-blue' : ''}`}>{p.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* ================================================================== */
/*  Shared: page header + next-page footer                             */
/* ================================================================== */

function PageHead({ n, label, title, sub }: { n: string; label: string; title: string; sub: string }) {
  return (
    <section className="pt-32 md:pt-40 pb-12 md:pb-16 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(70%_80%_at_50%_0%,black,transparent)] pointer-events-none" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-white/[0.05] blur-3xl pointer-events-none" />
      <Wrap className="relative">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute mb-5" style={{ animation: 'up .7s both' }}>
          <span className="text-blue-soft">{n}</span> / {label}
        </p>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05] max-w-4xl">
          <Words text={title} />
        </h1>
        <p className="mt-5 text-mute text-base md:text-lg max-w-2xl" style={{ animation: 'up .8s .25s both' }}>
          {sub}
        </p>
      </Wrap>
    </section>
  );
}

function NextPage({ to }: { to: Route }) {
  const p = PAGES.find((x) => x.r === to)!;
  return (
    <Wrap className="py-16 md:py-20">
      <a href={href(to)} data-cursor="go" className="group block rounded-3xl border border-line bg-panel p-8 md:p-12 hover:border-blue transition-colors relative overflow-hidden">
        <div className="absolute inset-0 bg-blue origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)]" />
        <div className="relative flex items-center justify-between gap-6 group-hover:text-bg transition-colors duration-300">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute group-hover:text-bg/70">Next page · {p.n}</p>
            <p className="mt-2 text-3xl md:text-5xl font-extrabold tracking-tight">{p.label}</p>
          </div>
          <span className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-line group-hover:border-bg grid place-items-center transition-transform duration-500 group-hover:-rotate-45">
            <Arrow />
          </span>
        </div>
      </a>
    </Wrap>
  );
}

/* ================================================================== */
/*  HOME                                                               */
/* ================================================================== */

function RoleRoller() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % ROLES.length), 2200);
    return () => window.clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid h-[1.3em] overflow-hidden align-bottom text-blue-soft font-semibold">
      {ROLES.map((r, k) => (
        <span key={r} className="col-start-1 row-start-1 whitespace-nowrap transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ transform: `translateY(${(k - i) * 110}%)`, opacity: k === i ? 1 : 0 }}>
          {r}
        </span>
      ))}
    </span>
  );
}

const TOASTS = [
  { icon: '☎', t: 'Discovery call booked', s: 'Thu · 10:30 EST' },
  { icon: '✉', t: '“Let’s talk next week”', s: 'Reply · sequence step 3' },
  { icon: '✓', t: 'Moved to Closed-won', s: 'Pipedrive · just now' },
  { icon: '↻', t: 'Reseller re-ordered', s: 'Repeat business' },
];

function Hero({ ready }: { ready: boolean }) {
  const [m, setM] = useState({ x: 0, y: 0 });
  const [toast, setToast] = useState(0);
  const y = useScroll();
  useEffect(() => {
    if (!ready || reduced()) return;
    const t = window.setInterval(() => setToast((n) => n + 1), 2600);
    return () => window.clearInterval(t);
  }, [ready]);
  const show = (d: number): CSSProperties => ({ opacity: ready ? 1 : 0, transform: ready ? 'none' : 'translateY(24px)', transition: `opacity .9s cubic-bezier(.2,.8,.2,1) ${d}ms, transform .9s cubic-bezier(.2,.8,.2,1) ${d}ms` });

  return (
    <section
      className="relative min-h-[100svh] pt-24 md:pt-28 pb-12 overflow-hidden"
      onPointerMove={(e) => e.pointerType === 'mouse' && setM({ x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 })}
    >
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(80%_70%_at_70%_40%,black,transparent)] pointer-events-none" />
      <Wrap className="relative grid lg:grid-cols-12 gap-10 items-center min-h-[calc(100svh-9rem)]">
        <div className="lg:col-span-6 order-2 lg:order-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute mb-5 flex items-center gap-2" style={show(200)}>
            <span className="live-dot w-2 h-2 rounded-full bg-live" /> Open to remote roles
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight leading-[1.04]" style={show(320)}>
            I turn cold lists into <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-[#d6d6d6] to-[#6f6f6f] pb-[0.08em]">closed deals.</span>
          </h1>
          <p className="mt-6 text-mute text-base md:text-lg max-w-lg leading-relaxed" style={show(450)}>
            {ME.name}. B2B sales and business development for US & Canadian markets, from the first cold call to repeat business.
            <span className="block mt-3 text-ink/90">
              Open to: <RoleRoller />
            </span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3" style={show(580)}>
            <Magnetic href={href('contact')} className={btnPrimary}>
              Book a call <Arrow />
            </Magnetic>
            <Magnetic href={href('process')} className={btnGhost}>
              See how I sell
            </Magnetic>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-mute" style={show(700)}>
            <span>
              <b className="text-ink">4+ yrs</b> in sales
            </span>
            <span className="w-px h-4 bg-line" />
            <span>
              <b className="text-ink">$200K+</b> closed
            </span>
            <span className="w-px h-4 bg-line" />
            <span>
              Co-founder, <b className="text-ink">BeingVirtuals</b>
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2 relative h-[360px] sm:h-[500px] lg:h-[620px]" style={show(100)}>
          {/* name behind */}
          <p
            className="absolute inset-x-0 top-6 text-center font-extrabold tracking-tighter leading-none text-[22vw] sm:text-[9rem] lg:text-[10rem] select-none pointer-events-none"
            style={{ color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,.12)', transform: `translate(${m.x * -24}px, ${m.y * -12 + y * 0.1}px)` }}
            aria-hidden
          >
            PROTTOY
          </p>
          {/* glow */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/3 w-[80%] aspect-square rounded-full bg-white/[0.07] blur-3xl" style={{ transform: `translate(calc(-50% + ${m.x * 30}px), calc(-33% + ${m.y * 20}px))` }} />
          <div className="absolute left-1/2 bottom-0 w-[88%] h-[72%] -translate-x-1/2 rounded-t-[200px] border border-line bg-gradient-to-b from-panel2 to-bg" />
          <img
            src={img('me-cutout.webp')}
            alt={`${ME.name} in a brown suit`}
            className="absolute bottom-0 left-1/2 h-full w-auto object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,.5)]"
            style={{ transform: `translateX(calc(-50% + ${m.x * 10}px))` }}
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bg to-transparent" />
          {/* toasts */}
          <div className="absolute right-0 sm:-right-2 top-[30%] w-[200px] sm:w-[240px]" aria-hidden>
            {[0, 1].map((k) => {
              const t = TOASTS[(toast + k) % TOASTS.length];
              return (
                <div key={`${toast}-${k}`} className="mb-2.5 flex items-center gap-3 rounded-2xl bg-panel/85 backdrop-blur-md border border-line px-3.5 py-2.5 shadow-2xl" style={{ animation: `toastIn .55s ${k * 110}ms cubic-bezier(.2,.9,.3,1.2) both`, opacity: k ? 0.55 : 1 }}>
                  <span className="w-7 h-7 shrink-0 rounded-full bg-white/[0.07] text-blue-soft grid place-items-center text-xs">{t.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-xs sm:text-sm font-semibold truncate">{t.t}</span>
                    <span className="block font-mono text-[10px] text-mute truncate">{t.s}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </Wrap>
    </section>
  );
}

function Odometer({ text, go, delay }: { text: string; go: boolean; delay: number }) {
  return (
    <span className="inline-flex items-start overflow-hidden h-[1em] leading-[1em]" aria-label={text}>
      {text.split('').map((ch, i) => {
        const d = parseInt(ch, 10);
        if (Number.isNaN(d))
          return (
            <span key={i} aria-hidden className={ch === '–' ? 'text-blue px-[0.04em]' : ''}>
              {ch}
            </span>
          );
        return (
          <span key={i} aria-hidden className="inline-flex flex-col self-start shrink-0 transition-transform ease-[cubic-bezier(.2,.8,.2,1)]" style={{ transform: `translateY(${go ? -d : 0}em)`, transitionDuration: '1.5s', transitionDelay: `${delay + i * 60}ms` }}>
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n} className="block h-[1em] shrink-0">
                {n}
              </span>
            ))}
          </span>
        );
      })}
    </span>
  );
}

function Stats() {
  const { ref, seen } = useInView<HTMLDivElement>(0.4);
  return (
    <Wrap className="py-12">
      <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 rounded-3xl border border-line bg-panel overflow-hidden">
        {STATS.map((s, i) => (
          <div key={s.l} className={`p-6 md:p-8 border-line ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''} ${i === 1 ? 'lg:border-r' : ''}`}>
            <p className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight tabular-nums whitespace-nowrap">
              <Odometer text={s.v} go={seen} delay={i * 140} />
            </p>
            <p className="mt-2 text-xs md:text-sm text-mute">{s.l}</p>
          </div>
        ))}
      </div>
    </Wrap>
  );
}

/* tilt card with a little live preview */
function TiltCard({ to, n, title, body, children }: { to: Route; n: string; title: string; body: string; children: ReactNode }) {
  const el = useRef<HTMLAnchorElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !el.current) return;
    const r = el.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.current.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    el.current.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
    el.current.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
  };
  return (
    <a
      ref={el}
      href={href(to)}
      data-cursor="open"
      onPointerMove={move}
      onPointerLeave={() => el.current && (el.current.style.transform = '')}
      className="group relative block rounded-3xl border border-line bg-panel p-6 md:p-7 overflow-hidden transition-[transform,border-color] duration-300 ease-out hover:border-blue/60"
      style={{ backgroundImage: 'radial-gradient(400px circle at var(--gx,50%) var(--gy,0%), rgba(255,255,255,.08), transparent 60%)' }}
    >
      <div className="h-36 rounded-2xl border border-line bg-bg/60 mb-6 overflow-hidden relative">{children}</div>
      <p className="font-mono text-[11px] text-blue-soft">{n}</p>
      <div className="mt-1 flex items-center justify-between gap-3">
        <h3 className="text-xl font-bold tracking-tight">{title}</h3>
        <span className="w-9 h-9 rounded-full border border-line grid place-items-center group-hover:bg-ink group-hover:text-bg group-hover:border-ink transition-all duration-300 group-hover:-rotate-45">
          <Arrow />
        </span>
      </div>
      <p className="mt-2 text-sm text-mute">{body}</p>
    </a>
  );
}

function HomePage({ ready }: { ready: boolean }) {
  return (
    <>
      <Hero ready={ready} />
      <Stats />
      <Wrap className="py-16 md:py-24">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <Label>About</Label>
          </div>
          <div className="lg:col-span-8">
            <p className="text-xl md:text-3xl font-semibold tracking-tight leading-snug">
              <Words text="I help businesses turn prospects into real conversations, build stronger client relationships, and grow revenue through consultative B2B sales." />
            </p>
            <Fade delay={150} className="mt-8 grid md:grid-cols-2 gap-6 text-mute leading-relaxed">
              <p>I started on the phones: high-volume outbound, objection after objection, until booking meetings became muscle memory. Then came qualifying, discovery, proposals and closing, across B2B and B2C.</p>
              <p>
                Today I own deals end to end, coach newer reps, and co-founded{' '}
                <a href={ME.beingvirtuals} target="_blank" rel="noreferrer" className="text-ink underline decoration-blue underline-offset-4" data-cursor="visit">
                  BeingVirtuals
                </a>
                . A Computer Engineering degree means I can talk tech with the buyers I sell it to.
              </p>
            </Fade>
          </div>
        </div>
      </Wrap>

      <Wrap className="pb-8">
        <Label>Explore</Label>
        <H2>Four more pages. Each one does something.</H2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Fade>
            <TiltCard to="experience" n="02" title="Experience" body="Eight roles, filterable, on a scroll-drawn timeline.">
              <div className="absolute left-6 top-4 bottom-4 w-px bg-line" />
              {[0, 1, 2, 3].map((k) => (
                <div key={k} className="absolute left-[19px] flex items-center gap-3" style={{ top: 14 + k * 30 }}>
                  <span className={`w-3 h-3 rounded-full border-2 ${k === 0 ? 'bg-blue border-blue' : 'border-mute bg-bg'}`} />
                  <span className="h-2 rounded-full bg-line group-hover:bg-blue/40 transition-all duration-500" style={{ width: 60 + ((k * 37) % 70), transitionDelay: `${k * 60}ms` }} />
                </div>
              ))}
            </TiltCard>
          </Fade>
          <Fade delay={80}>
            <TiltCard to="process" n="03" title="How I sell" body="Drag a deal through my pipeline. Then try to object.">
              <div className="absolute left-5 right-5 top-1/2 h-px bg-line" />
              <div className="absolute left-5 top-1/2 h-[2px] -mt-px bg-blue w-[20%] group-hover:w-[calc(100%-2.5rem)] transition-all duration-700" />
              {[0, 1, 2, 3, 4].map((k) => (
                <span key={k} className="absolute top-1/2 -mt-1.5 w-3 h-3 rounded-full border-2 border-blue bg-bg" style={{ left: `calc(1.25rem + ${k * 25}% - ${k * 0.625}rem - 6px)` }} />
              ))}
              <span className="absolute top-[22%] left-5 group-hover:left-[calc(100%-7rem)] transition-all duration-700 rounded-lg bg-ink text-bg text-[10px] font-semibold px-2 py-1">Your company</span>
            </TiltCard>
          </Fade>
          <Fade delay={160}>
            <TiltCard to="skills" n="04" title="Skills" body="The stack in a pile you can throw. Plus a twist.">
              {['HubSpot', 'Pipedrive', 'Odoo', 'Cold calling', '2D'].map((t, k) => (
                <span
                  key={t}
                  className={`absolute rounded-full px-2.5 py-1 text-[10px] font-semibold transition-transform duration-500 ${k < 3 ? 'bg-ink text-bg' : k < 4 ? 'bg-[#2C2C2C] text-ink border border-[#444]' : 'bg-blue-soft text-bg'}`}
                  style={{ left: 12 + ((k * 53) % 150), bottom: 8 + (k % 2) * 24, transform: `rotate(${(k % 2 ? 8 : -6) + k}deg)`, transitionDelay: `${k * 40}ms` }}
                >
                  {t}
                </span>
              ))}
            </TiltCard>
          </Fade>
          <Fade delay={240}>
            <TiltCard to="contact" n="05" title="Contact" body="Write me a message that lands on WhatsApp or email.">
              <div className="absolute inset-4 flex flex-col gap-2">
                <span className="self-start rounded-2xl rounded-tl-sm bg-panel2 px-3 py-1.5 text-[10px] text-mute">Hi Prottoy, we need a closer…</span>
                <span className="self-end rounded-2xl rounded-tr-sm bg-blue px-3 py-1.5 text-[10px] text-bg translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">Let’s talk this week 👋</span>
              </div>
            </TiltCard>
          </Fade>
        </div>
      </Wrap>
      <NextPage to="experience" />
    </>
  );
}

/* ================================================================== */
/*  EXPERIENCE                                                         */
/* ================================================================== */

function ExperiencePage() {
  const [cat, setCat] = useState<'All' | Cat>('All');
  const [open, setOpen] = useState<string | null>(JOBS[3].co);
  const list = JOBS.filter((j) => cat === 'All' || j.cats.includes(cat));
  const line = useRef<HTMLDivElement>(null);
  const [fill, setFill] = useState(0);
  const y = useScroll();
  useEffect(() => {
    const el = line.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setFill(Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height)));
  }, [y, cat]);

  return (
    <>
      <PageHead n="02" label="Experience" title="From the phones to the close." sub="Since 2022: eight roles, one direction. Closer to the revenue. Filter by what you care about and open any role for details." />
      <Wrap>
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter roles">
          {(['All', 'Sales', 'Lead gen', 'Leadership', 'Creative'] as const).map((c) => {
            const count = c === 'All' ? JOBS.length : JOBS.filter((j) => j.cats.includes(c)).length;
            return (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm font-medium border transition-all ${cat === c ? 'bg-blue border-blue text-bg' : 'border-line text-mute hover:text-ink hover:border-mute'}`}>
                {c} <span className="font-mono text-[10px] opacity-70 ml-1">{count}</span>
              </button>
            );
          })}
        </div>

        <div ref={line} className="relative pl-8 md:pl-0">
          {/* the spine */}
          <div className="absolute left-[11px] md:left-[163px] top-2 bottom-2 w-px bg-line" />
          <div className="absolute left-[11px] md:left-[163px] top-2 w-px bg-blue origin-top transition-[height] duration-150" style={{ height: `calc(${fill * 100}% - 1rem)` }} />
          <ol className="flex flex-col gap-4">
            {list.map((j, i) => {
              const isOpen = open === j.co;
              return (
                <li key={j.co} className="relative md:grid md:grid-cols-[140px_1fr] md:gap-12" style={{ animation: `up .55s ${i * 60}ms cubic-bezier(.2,.8,.2,1) both` }}>
                  <div className="hidden md:block pt-6 text-right">
                    <p className="text-2xl font-extrabold tracking-tight text-mute/80">{j.year}</p>
                  </div>
                  <span className={`absolute -left-[26px] md:left-[157px] top-7 w-3.5 h-3.5 rounded-full border-2 transition-colors ${isOpen ? 'bg-blue border-blue' : 'bg-bg border-mute'}`} />
                  <div className={`rounded-2xl border bg-panel transition-colors ${isOpen ? 'border-blue/60' : 'border-line hover:border-mute/50'}`}>
                    <button onClick={() => setOpen(isOpen ? null : j.co)} aria-expanded={isOpen} className="w-full text-left p-5 md:p-6 flex items-start justify-between gap-4" data-cursor={isOpen ? 'close' : 'open'}>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-mono text-[11px] text-blue-soft">{j.when}</p>
                          {j.badge && <span className="font-mono text-[10px] uppercase rounded-full border border-blue/50 text-blue-soft px-2 py-0.5">{j.badge}</span>}
                        </div>
                        <h3 className="mt-2 text-lg md:text-xl font-bold tracking-tight">{j.role}</h3>
                        <p className="text-sm text-mute mt-0.5 flex items-center gap-2">
                          {j.co === 'BeingVirtuals' && <img src={img('bv-mark.png')} alt="" className="h-3.5 w-auto" />}
                          {j.co}
                          {j.where && <span className="hidden sm:inline">· {j.where}</span>}
                        </p>
                      </div>
                      <span className={`shrink-0 w-8 h-8 rounded-full border border-line grid place-items-center text-lg transition-transform duration-300 ${isOpen ? 'rotate-45 bg-blue border-blue' : ''}`}>+</span>
                    </button>
                    <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.76,0,.24,1)]" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                      <div className="overflow-hidden">
                        <ul className="px-5 md:px-6 pb-6 space-y-2 text-sm md:text-[15px] text-mute">
                          {j.points.map((p) => (
                            <li key={p} className="flex gap-3">
                              <span className="mt-2 w-1 h-1 rounded-full bg-blue shrink-0" />
                              {p}
                            </li>
                          ))}
                          {j.link && (
                            <li className="pt-2">
                              <a href={j.link} target="_blank" rel="noreferrer" className="text-blue-soft underline underline-offset-4" data-cursor="visit">
                                Visit {j.co} ↗
                              </a>
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <Fade className="mt-16 grid md:grid-cols-2 gap-4">
          <div className="rounded-3xl border border-line bg-panel p-7">
            <Label>Education</Label>
            <h3 className="text-xl font-bold tracking-tight">BSc, Computer Engineering</h3>
            <p className="text-mute mt-1">Green University of Bangladesh · 2024</p>
            <p className="mt-4 text-sm text-mute">Why it matters: I sell software, SaaS and AI automation. Understanding how it’s built makes discovery calls sharper.</p>
          </div>
          <div className="rounded-3xl border border-line bg-gradient-to-br from-white/[0.06] to-panel p-7">
            <Label>Side note</Label>
            <h3 className="text-xl font-bold tracking-tight">Co-founded a digital agency</h3>
            <p className="text-mute mt-1">BeingVirtuals: VAs, websites, design and growth support.</p>
            <Magnetic href={ME.beingvirtuals} external className={`${btnGhost} mt-5`}>
              Visit BeingVirtuals ↗
            </Magnetic>
          </div>
        </Fade>
      </Wrap>
      <NextPage to="process" />
    </>
  );
}

/* ================================================================== */
/*  PROCESS                                                            */
/* ================================================================== */

function Pipeline() {
  const [stage, setStage] = useState(0);
  const [auto, setAuto] = useState(true);
  const [drag, setDrag] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const { ref, seen } = useInView<HTMLDivElement>(0.3, false);
  const n = STAGES.length;

  useEffect(() => {
    if (!auto || !seen || reduced()) return;
    const t = window.setInterval(() => setStage((s) => (s + 1) % n), 4200);
    return () => window.clearInterval(t);
  }, [auto, seen, n]);

  const posFrom = (cx: number) => {
    const r = track.current!.getBoundingClientRect();
    return Math.max(0, Math.min(1, (cx - r.left) / r.width));
  };
  const pct = drag !== null ? drag : stage / (n - 1);
  const s = STAGES[stage];

  return (
    <div ref={ref} className="rounded-3xl border border-line bg-panel p-5 md:p-10">
      <div className="relative pt-12 px-1 md:px-4">
        <div ref={track} className="relative h-12">
          <div className="absolute left-0 right-0 top-1/2 h-px bg-line" />
          <div className="absolute left-0 top-1/2 h-[2px] -mt-px bg-blue rounded-full" style={{ width: `${pct * 100}%`, transition: drag !== null ? 'none' : 'width .7s cubic-bezier(.2,.8,.2,1)' }} />
          {STAGES.map((st, i) => (
            <button
              key={st.k}
              onClick={() => {
                setAuto(false);
                setStage(i);
              }}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 p-2"
              style={{ left: `${(i / (n - 1)) * 100}%` }}
              aria-label={`Stage ${i + 1}: ${st.k}`}
              aria-current={i === stage}
            >
              <span className={`block w-3.5 h-3.5 rounded-full border-2 transition-all duration-500 ${i <= stage ? 'bg-blue border-blue' : 'bg-panel border-mute'}`} />
            </button>
          ))}
          <div
            data-cursor="drag"
            onPointerDown={(e) => {
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              setAuto(false);
              setDrag(posFrom(e.clientX));
            }}
            onPointerMove={(e) => drag !== null && setDrag(posFrom(e.clientX))}
            onPointerUp={() => {
              if (drag !== null) setStage(Math.round(drag * (n - 1)));
              setDrag(null);
            }}
            onPointerCancel={() => setDrag(null)}
            className="absolute -top-9 touch-none select-none cursor-grab active:cursor-grabbing"
            style={{ left: `${pct * 100}%`, transform: `translateX(-${pct * 100}%)`, transition: drag !== null ? 'none' : 'left .7s cubic-bezier(.2,.8,.2,1), transform .7s cubic-bezier(.2,.8,.2,1)' }}
          >
            <div className={`rounded-lg bg-ink text-bg px-2.5 py-1.5 shadow-xl whitespace-nowrap text-xs font-semibold transition-transform ${drag !== null ? 'scale-110 -rotate-3' : ''}`}>Your company ⇆</div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-5 text-[10px] md:text-xs font-mono uppercase tracking-wider">
          {STAGES.map((st, i) => (
            <button key={st.k} onClick={() => { setAuto(false); setStage(i); }} className={`${i === 0 ? 'text-left' : i === n - 1 ? 'text-right' : 'text-center'} transition-colors ${i === stage ? 'text-ink' : 'text-mute hover:text-ink'}`}>
              <span className="hidden sm:inline">{st.k}</span>
              <span className="sm:hidden">{i + 1}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid lg:grid-cols-12 gap-6 md:gap-8">
        <div className="lg:col-span-7" key={`b${stage}`} style={{ animation: 'up .6s cubic-bezier(.2,.8,.2,1) both' }}>
          <p className="font-mono text-xs text-blue-soft">
            {String(stage + 1).padStart(2, '0')} · {s.k}
          </p>
          <h3 className="mt-2 text-xl md:text-3xl font-bold tracking-tight">{s.title}</h3>
          <p className="mt-4 text-mute leading-relaxed">{s.body}</p>
        </div>
        <div className="lg:col-span-5 flex flex-col gap-3" key={`t${stage}`} style={{ animation: 'up .6s .08s cubic-bezier(.2,.8,.2,1) both' }}>
          <div className="rounded-2xl border border-line bg-bg/50 p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-mute">Proof</p>
            <p className="mt-1 text-lg font-semibold text-blue-soft">{s.proof}</p>
          </div>
          <div className="rounded-2xl border border-line bg-bg/50 p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-mute mb-2">Tools here</p>
            <div className="flex flex-wrap gap-1.5">
              {s.tools.map((t) => (
                <span key={t} className="rounded-full bg-panel2 px-3 py-1 text-xs">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <button onClick={() => setAuto((a) => !a)} className="self-start font-mono text-[11px] uppercase tracking-wider text-mute hover:text-ink">
            {auto ? '❚❚ Pause autoplay' : '▶ Autoplay'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Sold() {
  return (
    <div
      className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line rounded-3xl overflow-hidden border border-line"
      onPointerMove={(e) => {
        e.currentTarget.querySelectorAll<HTMLElement>('[data-spot]').forEach((c) => {
          const r = c.getBoundingClientRect();
          c.style.setProperty('--x', `${e.clientX - r.left}px`);
          c.style.setProperty('--y', `${e.clientY - r.top}px`);
        });
      }}
    >
      {SOLD.map((s, i) => (
        <div key={s.t} data-spot className="group bg-panel p-6 min-h-[150px] flex flex-col justify-between" style={{ backgroundImage: 'radial-gradient(260px circle at var(--x,-100px) var(--y,-100px), rgba(255,255,255,.09), transparent 60%)' }}>
          <span className="font-mono text-[11px] text-mute">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3 className="font-bold tracking-tight group-hover:text-blue-soft transition-colors">{s.t}</h3>
            <p className="mt-1 text-xs text-mute">{s.d}</p>
          </div>
        </div>
      ))}
      <a href={href('contact')} data-cursor="go" className="bg-blue p-6 min-h-[150px] flex flex-col justify-between hover:bg-blue-deep transition-colors">
        <span className="font-mono text-[11px] text-bg/60">08</span>
        <h3 className="font-bold tracking-tight text-bg">Yours could be next →</h3>
      </a>
    </div>
  );
}

type Msg = { who: 'them' | 'me'; text: string };
const OPENER = 'Hi, it’s Prottoy. I’ll be quick, I promise. Got 30 seconds?';

function Objections() {
  const [log, setLog] = useState<Msg[]>([{ who: 'me', text: OPENER }]);
  const [typing, setTyping] = useState<string | null>(null);
  const [shown, setShown] = useState('');
  const used = useMemo(() => new Set(log.filter((m) => m.who === 'them').map((m) => m.text)), [log]);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' });
  }, [log, shown]);

  useEffect(() => {
    if (typing === null) return;
    if (reduced()) {
      setLog((l) => [...l, { who: 'me', text: typing }]);
      setTyping(null);
      return;
    }
    let i = 0;
    setShown('');
    const t = window.setInterval(() => {
      i += 2;
      setShown(typing.slice(0, i));
      if (i >= typing.length) {
        window.clearInterval(t);
        setLog((l) => [...l, { who: 'me', text: typing }]);
        setTyping(null);
        setShown('');
      }
    }, 22);
    return () => window.clearInterval(t);
  }, [typing]);

  const ask = (o: (typeof OBJECTIONS)[number]) => {
    if (typing !== null) return;
    setLog((l) => [...l, { who: 'them', text: o.q }]);
    window.setTimeout(() => setTyping(o.a), 500);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5 flex flex-col gap-2 items-start">
        {OBJECTIONS.map((o) => (
          <button key={o.q} disabled={typing !== null || used.has(o.q)} onClick={() => ask(o)} data-cursor="big" className="rounded-full border border-line bg-panel px-4 py-2.5 text-sm text-left hover:border-blue hover:text-blue-soft transition-colors disabled:opacity-35 disabled:hover:border-line disabled:hover:text-ink">
            “{o.q}”
          </button>
        ))}
        {used.size > 0 && typing === null && (
          <button onClick={() => setLog([{ who: 'me', text: OPENER }])} className="mt-2 font-mono text-[11px] uppercase tracking-wider text-blue-soft">
            ↻ New call
          </button>
        )}
      </div>
      <div className="lg:col-span-7 rounded-3xl border border-line bg-panel overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-line">
          <div className="flex items-center gap-3">
            <img src={img('me-face.webp')} alt="" className="w-9 h-9 rounded-full object-cover" />
            <div>
              <p className="text-sm font-semibold leading-tight">Prottoy</p>
              <p className="font-mono text-[10px] text-live uppercase tracking-wider flex items-center gap-1.5">
                <span className="live-dot w-1.5 h-1.5 rounded-full bg-live" /> On a call
              </p>
            </div>
          </div>
          <span className="font-mono text-[10px] text-mute">REC ●</span>
        </div>
        <div ref={box} className="h-[360px] overflow-y-auto px-4 md:px-5 py-5 flex flex-col gap-3">
          {log.map((m, i) => (
            <Bubble key={i} who={m.who}>
              {m.text}
            </Bubble>
          ))}
          {typing !== null && (
            <Bubble who="me">
              {shown || (
                <span className="inline-flex gap-1">
                  {[0, 1, 2].map((k) => (
                    <span key={k} className="w-1.5 h-1.5 rounded-full bg-mute animate-bounce" style={{ animationDelay: `${k * 120}ms` }} />
                  ))}
                </span>
              )}
            </Bubble>
          )}
        </div>
      </div>
    </div>
  );
}

function Bubble({ who, children }: { who: 'me' | 'them'; children: ReactNode }) {
  return (
    <div className={`max-w-[85%] ${who === 'me' ? 'self-start' : 'self-end'}`} style={{ animation: 'toastIn .4s cubic-bezier(.2,.9,.3,1.2) both' }}>
      <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${who === 'me' ? 'bg-panel2 rounded-tl-sm' : 'bg-blue text-bg rounded-tr-sm'}`}>{children}</div>
    </div>
  );
}

function ProcessPage() {
  return (
    <>
      <PageHead n="03" label="How I sell" title="A pipeline you can play with." sub="Five stages, from the first list to the repeat order. Drag the deal, click a stage, or let it run on its own." />
      <Wrap>
        <Pipeline />
      </Wrap>
      <Wrap className="py-20 md:py-28">
        <Label>What I’ve sold</Label>
        <H2 sub="Mostly technology, always to decision-makers.">Websites to wholesale.</H2>
        <Sold />
      </Wrap>
      <Wrap>
        <Label>Objection handling</Label>
        <H2 sub="Pick the brush-off you’d use on a cold call. No pressure in the answer, just a question that keeps it honest.">Go on. Try to get rid of me.</H2>
        <Objections />
      </Wrap>
      <NextPage to="skills" />
    </>
  );
}

/* ================================================================== */
/*  SKILLS                                                             */
/* ================================================================== */

type Body = { x: number; y: number; vx: number; vy: number; w: number; h: number; r: number };

function ToolPile() {
  const box = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const bodies = useRef<Body[]>([]);
  const held = useRef<{ i: number; ox: number; oy: number; lx: number; ly: number } | null>(null);
  const { ref: view, seen } = useInView<HTMLDivElement>(0.3);
  const [drop, setDrop] = useState(0);

  useEffect(() => {
    if (!seen) return;
    const b = box.current!;
    const W = b.clientWidth;
    const H = b.clientHeight;
    bodies.current = TOOLS.map((_, i) => {
      const el = els.current[i]!;
      return { x: Math.random() * (W - el.offsetWidth), y: -el.offsetHeight - Math.random() * H - i * 14, vx: (Math.random() - 0.5) * 4, vy: 0, w: el.offsetWidth, h: el.offsetHeight, r: (Math.random() - 0.5) * 30 };
    });
    const still = reduced();
    if (still) {
      let x = 0, yy = H;
      bodies.current.forEach((o) => {
        if (x + o.w > W) {
          x = 0;
          yy -= o.h + 6;
        }
        o.x = x;
        o.y = yy - o.h;
        o.r = 0;
        x += o.w + 6;
      });
    }
    let raf = 0;
    const step = () => {
      const bs = bodies.current;
      const Wn = b.clientWidth;
      const Hn = b.clientHeight;
      if (!still) {
        for (let i = 0; i < bs.length; i++) {
          const o = bs[i];
          if (held.current?.i === i) continue;
          o.vy += 0.5;
          o.vx *= 0.995;
          o.x += o.vx;
          o.y += o.vy;
          if (o.y + o.h > Hn) {
            o.y = Hn - o.h;
            o.vy *= -0.25;
            o.vx *= 0.85;
          }
          if (o.x < 0) {
            o.x = 0;
            o.vx *= -0.5;
          }
          if (o.x + o.w > Wn) {
            o.x = Wn - o.w;
            o.vx *= -0.5;
          }
          o.r = Math.max(-16, Math.min(16, (o.r + o.vx * 0.6) * 0.96));
        }
        for (let it = 0; it < 4; it++)
          for (let i = 0; i < bs.length; i++)
            for (let j = i + 1; j < bs.length; j++) {
              const a = bs[i], c = bs[j];
              const ox = Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x);
              const oy = Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y);
              if (ox <= 0 || oy <= 0) continue;
              const ah = held.current?.i === i, ch = held.current?.i === j;
              const wa = ah ? 0 : ch ? 1 : 0.5, wc = ch ? 0 : ah ? 1 : 0.5;
              if (oy < ox) {
                const s = a.y < c.y ? -1 : 1;
                a.y += s * oy * wa;
                c.y -= s * oy * wc;
                const avg = (a.vy + c.vy) / 2;
                if (!ah) a.vy = avg * 0.6;
                if (!ch) c.vy = avg * 0.6;
              } else {
                const s = a.x < c.x ? -1 : 1;
                a.x += s * ox * wa;
                c.x -= s * ox * wc;
                const avg = (a.vx + c.vx) / 2;
                if (!ah) a.vx = avg;
                if (!ch) c.vx = avg;
              }
            }
      }
      bs.forEach((o, i) => {
        const el = els.current[i];
        if (el) el.style.transform = `translate(${o.x}px, ${o.y}px) rotate(${o.r}deg)`;
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, drop]);

  const local = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <div ref={view}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-wider text-mute">
          <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-full bg-ink" /> Tools</span>
          <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-full bg-[#2C2C2C] border border-[#555]" /> Skills</span>
          <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-full bg-blue-soft" /> Creative</span>
        </div>
        <button onClick={() => setDrop((k) => k + 1)} className="font-mono text-[10px] uppercase tracking-wider rounded-full border border-line px-3 py-1.5 hover:border-ink transition-colors">
          ↻ Drop again
        </button>
      </div>
      <div ref={box} className="relative h-[400px] md:h-[440px] rounded-3xl border border-line bg-panel grid-bg overflow-hidden" onPointerUp={() => (held.current = null)}>
        <p className="absolute top-4 left-5 font-mono text-[10px] uppercase tracking-wider text-mute pointer-events-none">Grab one. Throw it.</p>
        {TOOLS.map((t, i) => (
          <div
            key={t.n}
            ref={(el) => {
              els.current[i] = el;
            }}
            data-cursor="grab"
            onPointerDown={(e) => {
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              const p = local(e);
              const o = bodies.current[i];
              if (o) held.current = { i, ox: p.x - o.x, oy: p.y - o.y, lx: p.x, ly: p.y };
            }}
            onPointerMove={(e) => {
              const h = held.current;
              if (!h || h.i !== i) return;
              const p = local(e);
              const o = bodies.current[i];
              o.vx = (p.x - h.lx) * 0.9;
              o.vy = (p.y - h.ly) * 0.9;
              o.x = p.x - h.ox;
              o.y = p.y - h.oy;
              h.lx = p.x;
              h.ly = p.y;
            }}
            onPointerUp={() => (held.current = null)}
            className={`absolute top-0 left-0 touch-none select-none whitespace-nowrap rounded-full px-4 md:px-5 py-2 md:py-2.5 text-sm md:text-base font-semibold cursor-grab active:cursor-grabbing will-change-transform ${t.k === 'tool' ? 'bg-ink text-bg' : t.k === 'skill' ? 'bg-[#2C2C2C] text-ink border border-[#444]' : 'bg-blue-soft text-bg'}`}
            style={{ transform: 'translate(-999px,-999px)' }}
          >
            {t.n}
          </div>
        ))}
      </div>
    </div>
  );
}

function Buddy() {
  const svg = useRef<SVGSVGElement>(null);
  const [eye, setEye] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [wave, setWave] = useState(0);
  const [squash, setSquash] = useState(false);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const r = svg.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.32);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 300);
      setEye({ x: (dx / d) * 6 * k, y: (dy / d) * 5 * k });
    };
    window.addEventListener('pointermove', move);
    let t: number;
    const loop = () => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 140);
      t = window.setTimeout(loop, 2200 + Math.random() * 2600);
    };
    t = window.setTimeout(loop, 1800);
    return () => {
      window.removeEventListener('pointermove', move);
      window.clearTimeout(t);
    };
  }, []);
  const poke = () => {
    setSquash(true);
    setWave((w) => w + 1);
    window.setTimeout(() => setSquash(false), 180);
  };
  return (
    <button onClick={poke} data-cursor="poke" className="relative block mx-auto w-full max-w-[300px]" aria-label="Animated character. Click to say hi.">
      <svg ref={svg} viewBox="0 0 400 420" className="w-full h-auto overflow-visible">
        <ellipse cx="200" cy="398" rx={squash ? 110 : 90} ry="12" fill="rgba(0,0,0,.4)" style={{ transition: 'rx .18s' }} />
        <g style={{ transformOrigin: '200px 395px', transform: squash ? 'scale(1.12,.86)' : 'scale(1,1)', transition: 'transform .18s cubic-bezier(.3,1.8,.5,1)' }}>
          <g className="animate-floaty">
            <path d="M110 250 Q110 150 200 150 Q290 150 290 250 L290 330 Q290 392 200 392 Q110 392 110 330 Z" fill="#2B2B2B" />
            <path d="M200 200 L168 392 L232 392 Z" fill="#F5F5F5" />
            <path d="M200 205 L188 240 L200 300 L212 240 Z" fill="#6B6B6B" />
            <path d="M150 200 Q175 210 200 200 L170 300 Z" fill="#1C1C1C" />
            <path d="M250 200 Q225 210 200 200 L230 300 Z" fill="#1C1C1C" />
            <circle cx="200" cy="130" r="88" fill="#BDBDBD" />
            <path d="M116 112 Q120 40 205 42 Q285 44 288 112 Q262 80 210 82 Q150 84 116 112 Z" fill="#111111" />
            <path d="M140 165 Q200 222 260 165 Q256 208 200 214 Q144 208 140 165 Z" fill="#111111" />
            {[160, 240].map((x) => (
              <g key={x}>
                <ellipse cx={x} cy="128" rx="16" ry={blink ? 2 : 17} fill="#F5F5F5" style={{ transition: 'ry .08s' }} />
                {!blink && <circle cx={x + eye.x} cy={128 + eye.y} r="8" fill="#0A0A0A" />}
                {!blink && <circle cx={x + eye.x + 3} cy={124 + eye.y} r="2.4" fill="#fff" />}
              </g>
            ))}
            <path d="M184 178 Q200 188 216 178" stroke="#3A3A3A" strokeWidth="5" fill="none" strokeLinecap="round" />
            <g key={wave} style={{ transformOrigin: '280px 250px', animation: wave ? 'wave 1s cubic-bezier(.3,1.4,.5,1)' : undefined }}>
              <path d="M282 250 Q330 230 336 180" stroke="#2B2B2B" strokeWidth="26" fill="none" strokeLinecap="round" />
              <rect x="318" y="140" width="34" height="56" rx="8" fill="#0A0A0A" stroke="#FFFFFF" strokeWidth="3" />
              <circle cx="335" cy="186" r="3" fill="#FFFFFF" />
            </g>
            <path d="M118 250 Q88 290 112 330" stroke="#2B2B2B" strokeWidth="26" fill="none" strokeLinecap="round" />
          </g>
        </g>
        <style>{`@keyframes wave{0%{transform:rotate(0)}25%{transform:rotate(-22deg)}50%{transform:rotate(12deg)}75%{transform:rotate(-12deg)}100%{transform:rotate(0)}}`}</style>
      </svg>
      <span className="absolute top-2 right-0 font-mono text-[10px] uppercase tracking-wider text-mute">click me</span>
    </button>
  );
}

function SkillsPage() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <>
      <PageHead n="04" label="Skills" title="The stack, in a pile." sub="Every tool and skill I use, with real physics. Grab a chip and throw it. Further down: what each tool is for, and the plot twist." />
      <Wrap>
        <ToolPile />
      </Wrap>

      <Wrap className="py-20 md:py-28">
        <Label>Where each tool fits</Label>
        <H2>Four jobs, seven tools.</H2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STACK.map((g, i) => (
            <Fade key={g.g} delay={i * 70}>
              <div onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)} className={`h-full rounded-3xl border p-6 transition-all duration-300 ${hover === i ? 'border-blue bg-white/[0.05] -translate-y-1' : 'border-line bg-panel'}`}>
                <p className="font-mono text-[11px] text-blue-soft">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-2 font-bold tracking-tight">{g.g}</h3>
                <p className="mt-1 text-sm text-mute">{g.d}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {g.items.map((t) => (
                    <span key={t} className="rounded-full bg-panel2 border border-line px-3 py-1 text-xs font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </Wrap>

      <Wrap>
        <div className="rounded-3xl border border-line bg-gradient-to-br from-panel2 to-panel p-6 md:p-12 grid lg:grid-cols-12 gap-10 items-center overflow-hidden relative">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-white/[0.07] blur-3xl pointer-events-none" />
          <div className="lg:col-span-7 relative">
            <Label>The unfair advantage</Label>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
              Plot twist: <span className="text-blue-soft">I also animate.</span>
            </h2>
            <p className="mt-4 text-mute leading-relaxed max-w-xl">Character, 2D and 3D animation, currently as Animation Specialist at FuturePrep Learning. The character here is drawn in code for this page.</p>
            <p className="mt-3 text-mute leading-relaxed max-w-xl">In sales that means I can storyboard an explainer, sketch a demo visual, or turn a dry pitch into something a buyer remembers.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Character animation', '2D animation', '3D animation'].map((t, i) => (
                <span key={t} className="rounded-full border border-blue/40 bg-white/[0.05] text-blue-soft px-3.5 py-1.5 text-sm" style={{ animation: `floaty 5s ${i * 0.4}s ease-in-out infinite` }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <Buddy />
          </div>
        </div>
      </Wrap>
      <NextPage to="contact" />
    </>
  );
}

/* ================================================================== */
/*  CONTACT                                                            */
/* ================================================================== */

function DhakaClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);
  const time = now.toLocaleTimeString('en-US', { timeZone: 'Asia/Dhaka', hour: 'numeric', minute: '2-digit', second: '2-digit' });
  const hour = parseInt(now.toLocaleString('en-US', { timeZone: 'Asia/Dhaka', hour: 'numeric', hour12: false }), 10) % 24;
  const awake = hour >= 9 && hour < 24;
  return (
    <div className="rounded-3xl border border-line bg-panel p-6">
      <p className="font-mono text-[10px] uppercase tracking-wider text-mute">Local time · Dhaka (GMT+6)</p>
      <p className="mt-2 text-3xl font-extrabold tracking-tight tabular-nums">{time}</p>
      <p className="mt-2 text-sm text-mute flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${awake ? 'bg-live live-dot' : 'bg-mute'}`} />
        {awake ? 'Probably online. US hours are no problem.' : 'Asleep right now. I’ll reply first thing.'}
      </p>
    </div>
  );
}

function ContactPage() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState(ROLES[0]);
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const msg = [`Hi Prottoy,`, ``, `I’m ${name.trim() || '[your name]'}${company.trim() ? ` from ${company.trim()}` : ''}.`, `We’re looking for: ${role}.`, note.trim() ? `\n${note.trim()}` : '', ``, `Can we set up a call?`].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n');
  const waLink = `https://wa.me/${ME.wa}?text=${encodeURIComponent(msg)}`;
  const mailLink = `mailto:${ME.email}?subject=${encodeURIComponent(`${role} role${company.trim() ? ` at ${company.trim()}` : ''}`)}&body=${encodeURIComponent(msg)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ME.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${ME.email}`;
    }
  };

  return (
    <>
      <PageHead n="05" label="Contact" title="Let’s book the meeting." sub="Hiring for a sales role, or need someone to open doors for your business? Build your message below and send it the way you prefer." />
      <Wrap className="pb-8">
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-3xl border border-line bg-panel p-6 md:p-8">
            <Label>Message builder</Label>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs text-mute">Your name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Smith" className="mt-1.5 w-full rounded-xl bg-bg border border-line px-4 py-3 text-sm focus:outline-none focus:border-blue transition-colors" />
              </label>
              <label className="block">
                <span className="text-xs text-mute">Company</span>
                <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Acme Inc." className="mt-1.5 w-full rounded-xl bg-bg border border-line px-4 py-3 text-sm focus:outline-none focus:border-blue transition-colors" />
              </label>
            </div>
            <fieldset className="mt-5">
              <legend className="text-xs text-mute mb-2">What are you hiring for?</legend>
              <div className="flex flex-wrap gap-2">
                {[...ROLES, 'Freelance / project', 'Something else'].map((r) => (
                  <button type="button" key={r} onClick={() => setRole(r)} aria-pressed={role === r} className={`rounded-full px-3.5 py-1.5 text-sm border transition-all ${role === r ? 'bg-blue border-blue text-bg' : 'border-line text-mute hover:text-ink'}`}>
                    {r}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="block mt-5">
              <span className="text-xs text-mute">Anything else (optional)</span>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="Market, timezone, start date…" className="mt-1.5 w-full rounded-xl bg-bg border border-line px-4 py-3 text-sm resize-none focus:outline-none focus:border-blue transition-colors" />
            </label>

            <div className="mt-6 rounded-2xl border border-dashed border-line bg-bg/60 p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-mute mb-2">Preview</p>
              <p className="text-sm whitespace-pre-line text-ink/90">{msg}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Magnetic href={waLink} external className={btnPrimary}>
                Send on WhatsApp <Arrow />
              </Magnetic>
              <Magnetic href={mailLink} className={btnGhost}>
                Send by email
              </Magnetic>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <DhakaClock />
            <button onClick={copy} data-cursor="copy" className="text-left rounded-3xl border border-line bg-panel p-6 hover:border-blue transition-colors">
              <p className="font-mono text-[10px] uppercase tracking-wider text-mute">Email</p>
              <p className="mt-2 text-lg font-semibold break-all">{copied ? 'Copied ✓' : ME.email}</p>
            </button>
            <a href={`https://wa.me/${ME.wa}`} target="_blank" rel="noreferrer" data-cursor="chat" className="rounded-3xl border border-line bg-panel p-6 hover:border-blue transition-colors">
              <p className="font-mono text-[10px] uppercase tracking-wider text-mute">WhatsApp</p>
              <p className="mt-2 text-lg font-semibold">{ME.waLabel}</p>
            </a>
            <a href={ME.linkedin} target="_blank" rel="noreferrer" data-cursor="visit" className="rounded-3xl bg-blue p-6 hover:bg-blue-deep transition-colors">
              <p className="font-mono text-[10px] uppercase tracking-wider text-bg/60">LinkedIn</p>
              <p className="mt-2 text-lg font-semibold text-bg">Connect with me ↗</p>
            </a>
          </div>
        </div>
      </Wrap>
    </>
  );
}

/* ================================================================== */
/*  Footer + App                                                       */
/* ================================================================== */

function Footer() {
  return (
    <footer className="border-t border-line mt-16">
      <div className="overflow-hidden py-5 border-b border-line" aria-hidden>
        <div className="flex w-max animate-marquee text-2xl md:text-3xl font-extrabold tracking-tight text-panel2">
          {[0, 1].map((k) => (
            <span key={k} className="flex shrink-0">
              {['Prospecting', 'Discovery', 'Demos', 'Negotiation', 'Closing', 'Account growth', 'Animation'].map((w) => (
                <span key={w} className="px-6">
                  {w} <span className="text-blue/60">/</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <Wrap className="py-8 flex flex-col md:flex-row justify-between gap-4 text-sm text-mute">
        <p>
          © {new Date().getFullYear()} {ME.name} · {ME.place}
        </p>
        <div className="flex flex-wrap gap-5">
          {PAGES.map((p) => (
            <a key={p.r} href={href(p.r)} className="hover:text-ink" data-cursor="big">
              {p.label}
            </a>
          ))}
        </div>
      </Wrap>
    </footer>
  );
}

export default function App() {
  const [intro, setIntro] = useState(true);
  const done = useCallback(() => setIntro(false), []);
  const { target, shown, phase } = useRouter();

  useEffect(() => {
    const p = PAGES.find((x) => x.r === shown)!;
    document.title = shown === 'home' ? `${ME.name} · ${ME.role}` : `${p.label} · ${ME.short}`;
  }, [shown]);

  return (
    <div className="grain min-h-screen">
      {intro && <Dialer onDone={done} />}
      <Curtain phase={phase} to={target} />
      <Cursor />
      <Nav route={target} />
      <main key={shown}>
        {shown === 'home' && <HomePage ready={!intro} />}
        {shown === 'experience' && <ExperiencePage />}
        {shown === 'process' && <ProcessPage />}
        {shown === 'skills' && <SkillsPage />}
        {shown === 'contact' && <ContactPage />}
      </main>
      <Footer />
    </div>
  );
}
