import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

/* ------------------------------------------------------------------ */
/*  Content (from the LinkedIn profile export)                         */
/* ------------------------------------------------------------------ */

const BASE = import.meta.env.BASE_URL;
const img = (f: string) => `${BASE}img/${f}`;

const ME = {
  first: 'Md Parvez Sarker',
  last: 'Prottoy',
  role: 'B2B Sales & Business Development',
  place: 'Dhaka, Bangladesh',
  email: 'prob4080@gmail.com',
  linkedin: 'https://www.linkedin.com/in/md-parvez-sarker-prottoy-626140380',
  whatsapp: 'https://wa.me/8801876236929',
  whatsappLabel: '+880 1876 236929',
  beingvirtuals: 'https://beingvirtuals.com',
};

const STATS = [
  { v: '3+', l: 'years in sales & outreach' },
  { v: '100–150', l: 'calls a day at peak' },
  { v: '25–35', l: 'qualified meetings a month' },
  { v: '$200K–250K', l: 'closed B2B revenue' },
];

const STAGES = [
  {
    k: 'Prospect',
    title: 'Find the right doors to knock on.',
    body: 'I build targeted lists of US companies and research the actual decision-makers. At Alcott HR that meant checking each company’s Form 5500 filings to confirm a 401(k) plan before it ever reached a rep.',
    proof: 'Clean, qualified lists only',
    tools: ['HubSpot', 'Lemlist', 'LinkedIn'],
  },
  {
    k: 'Reach out',
    title: 'Cold call, cold email, LinkedIn. Every day.',
    body: 'High-volume outbound is where I started. 100–150 calls a day, multi-channel sequences, and a habit of logging every touch so the pipeline never goes dark.',
    proof: '100–150 dials a day',
    tools: ['Outreach.io', 'VICIdial', 'Lemlist'],
  },
  {
    k: 'Qualify',
    title: 'Turn “who is this?” into a booked meeting.',
    body: 'Rapport, value positioning and objection handling with facility managers, executives and owners across the US and Canada. Only real fits go to the calendar.',
    proof: '25–35 qualified meetings / month',
    tools: ['GoHighLevel', 'HubSpot'],
  },
  {
    k: 'Propose',
    title: 'Discovery, demos, and the hard conversation.',
    body: 'I run discovery calls, product demos and contract negotiations with North American business owners, and write the proposals that come out of them.',
    proof: 'Consultative, not pushy',
    tools: ['Pipedrive', 'Outreach.io'],
  },
  {
    k: 'Close & grow',
    title: 'Close it. Then keep them.',
    body: 'At EpicRise I went from appointment setter to owning all reseller sales, closing $200K–$250K and building relationships that keep bringing repeat orders. I also coach new reps and setters.',
    proof: '$200K–250K closed',
    tools: ['Odoo', 'Pipedrive', 'HubSpot'],
  },
];

type Job = { co: string; role: string; when: string; where?: string; points: string[]; tag?: string; link?: string };
const JOBS: Job[] = [
  {
    co: 'BeingVirtuals',
    role: 'Co-founder',
    when: 'Ongoing',
    where: 'Remote digital agency',
    points: ['Co-founded a digital agency with three friends: virtual assistants, websites, design and growth support', 'Lead client conversations and keep the human connection at the core of delivery'],
    tag: 'Founder',
    link: ME.beingvirtuals,
  },
  {
    co: 'FuturePrep Learning',
    role: 'Animation Specialist',
    when: 'Nov 2026 – Present',
    where: 'United States · Remote',
    points: ['Character, 2D and 3D animation for learning content'],
    tag: 'Creative',
  },
  {
    co: 'Alcott HR',
    role: 'Lead Generation Specialist',
    when: 'Sep – Nov 2026',
    where: 'Farmingdale, NY · Remote',
    points: ['Built targeted prospect lists and researched decision-makers for US companies', 'Validated leads through Form 5500 filings to confirm 401(k) sponsorship', 'Cleaned and qualified data so sales only worked accounts that fit', 'Handled lead optimization and inbound follow-up with US teams'],
  },
  {
    co: 'EpicRise Electronics',
    role: 'Account Executive → Sales Manager',
    when: 'Aug 2024 – Jan 2026',
    where: 'US electronics wholesale',
    points: ['Started as appointment setter, grew to owning all reseller sales', 'Ran the full B2B cycle: prospecting, discovery, demos, proposals, negotiation, close', 'Closed $200K–$250K across wholesale campaigns', 'Mentored sales reps and appointment setters on consultative closing'],
    tag: 'Biggest win',
  },
  {
    co: 'YesAssistant',
    role: 'Business Development Specialist',
    when: 'Apr 2023 – Jan 2026',
    where: 'Wilmington, DE · Remote',
    points: ['Generated and qualified B2B leads via cold calls, email and LinkedIn', 'Booked appointments and discovery calls for the sales team', '100–150 calls a day, hitting monthly KPIs', 'Advised prospects on services and customer-acquisition strategy'],
  },
  {
    co: 'Service-based startups',
    role: 'Business Sales Consultant',
    when: '2024 – 2025',
    where: 'Independent',
    points: ['Advised early-stage B2B startups on sales process and cold-outreach SOPs', 'Reviewed funnels, recommended tool integrations, improved retention'],
  },
  {
    co: 'US & Canada campaigns',
    role: 'Telemarketing Specialist',
    when: '2022 – 2025',
    where: 'B2B & B2C',
    points: ['Booked 25–35 qualified appointments a month', 'Objection handling and rapport with managers, executives and owners', 'CRM hygiene, lead scoring and automated follow-ups'],
  },
  {
    co: 'DigiFea',
    role: 'Telemarketing Specialist',
    when: 'Mar 2022 – Apr 2023',
    where: 'Dhaka, Bangladesh',
    points: ['High-volume outbound calling to qualify and book', 'Topped the team’s performance rankings several times', 'Where the phone, objection and closing skills started'],
    tag: 'Day one',
  },
];

const SOLD = [
  { t: 'Website design & development', d: 'Landing pages to full company sites' },
  { t: 'Custom software & web apps', d: 'Built around how a client actually works' },
  { t: 'SaaS solutions', d: 'Subscriptions sold on outcomes, not features' },
  { t: 'SEO & digital marketing', d: 'Traffic that turns into pipeline' },
  { t: 'AI automation', d: 'Hours back for busy teams' },
  { t: 'E-commerce development', d: 'Stores that are built to sell' },
  { t: 'Wholesale electronics', d: 'B2B reseller deals across North America' },
];

const TOOLS = [
  { n: 'HubSpot', k: 'tool' },
  { n: 'Pipedrive', k: 'tool' },
  { n: 'Outreach.io', k: 'tool' },
  { n: 'Lemlist', k: 'tool' },
  { n: 'Odoo', k: 'tool' },
  { n: 'GoHighLevel', k: 'tool' },
  { n: 'VICIdial', k: 'tool' },
  { n: 'Cold calling', k: 'skill' },
  { n: 'Discovery calls', k: 'skill' },
  { n: 'Objection handling', k: 'skill' },
  { n: 'Proposals', k: 'skill' },
  { n: 'Negotiation', k: 'skill' },
  { n: 'Lead qualification', k: 'skill' },
  { n: 'Account management', k: 'skill' },
  { n: 'CRM hygiene', k: 'skill' },
  { n: 'Coaching reps', k: 'skill' },
  { n: '2D animation', k: 'art' },
  { n: '3D animation', k: 'art' },
  { n: 'Character animation', k: 'art' },
];

const OBJECTIONS = [
  {
    q: 'Just send me an email.',
    a: 'Happy to. So it’s actually worth opening: what would it need to say for you to give it 15 minutes? I’ll write exactly that and nothing else.',
  },
  {
    q: 'We already have a vendor.',
    a: 'Makes sense, most teams I talk to do. I’m not asking you to switch today. If you could change one thing about how it works now, what would it be?',
  },
  {
    q: 'It’s not in the budget.',
    a: 'Understood. Is that “not this quarter” or “not at this price”? If it’s timing, I’ll come back when planning opens. If it’s price, let’s see whether a smaller scope fits.',
  },
  {
    q: 'Call me next quarter.',
    a: 'Will do. Before I put it on the calendar: what changes next quarter? Then our next call starts where it should instead of from scratch.',
  },
  {
    q: 'I’m not the right person.',
    a: 'Thanks for saying so, that saves us both time. Who usually owns this? And would you mind if I mention we spoke?',
  },
];

/* ------------------------------------------------------------------ */
/*  Hooks                                                              */
/* ------------------------------------------------------------------ */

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

function useIsDesktop() {
  const [d, setD] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 1024);
  useEffect(() => {
    const on = () => setD(window.innerWidth >= 1024);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return d;
}

/* ------------------------------------------------------------------ */
/*  Small parts                                                        */
/* ------------------------------------------------------------------ */

/* Words slide up out of a mask when the line scrolls in */
function Lines({ children, className = '', delay = 0 }: { children: string; className?: string; delay?: number }) {
  const { ref, seen } = useInView<HTMLSpanElement>(0.3);
  const words = children.split(' ');
  return (
    <span ref={ref} className={className} aria-label={children}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <span
            className="inline-block"
            style={{
              transform: seen ? 'none' : 'translateY(105%)',
              transition: `transform .9s cubic-bezier(.2,.8,.2,1) ${delay + i * 45}ms`,
            }}
          >
            {w === '*' ? '' : w}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </span>
  );
}

function Fade({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.12);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: seen ? 1 : 0,
        transform: seen ? 'none' : 'translateY(28px)',
        transition: `opacity .9s cubic-bezier(.2,.8,.2,1) ${delay}ms, transform .9s cubic-bezier(.2,.8,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Kicker({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="font-mono text-[11px] md:text-xs uppercase tracking-[0.2em] text-mute flex items-center gap-3 mb-6">
      <span className="text-copper">{n}</span>
      <span className="h-px w-10 bg-mute/40" />
      {children}
    </p>
  );
}

/* Buttons that lean toward the cursor */
function Magnetic({ children, className = '', href, onClick, external }: { children: ReactNode; className?: string; href?: string; onClick?: () => void; external?: boolean }) {
  const el = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !el.current) return;
    const r = el.current.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.current.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };
  const leave = () => {
    if (el.current) el.current.style.transform = '';
  };
  const common = {
    ref: el,
    onPointerMove: move,
    onPointerLeave: leave,
    className: `inline-flex items-center justify-center transition-[transform,background-color,color] duration-300 ease-out ${className}`,
    'data-cursor': 'big',
  } as const;
  if (href)
    return (
      <a href={href} {...common} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {children}
      </a>
    );
  return (
    <button onClick={onClick} {...common}>
      {children}
    </button>
  );
}

/* Ring cursor with a context label */
function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [mode, setMode] = useState<'' | 'big' | 'label'>('');
  useEffect(() => {
    if (!fine() || reduced()) return;
    document.body.classList.add('has-cursor');
    let x = innerWidth / 2,
      y = innerHeight / 2,
      rx = x,
      ry = y,
      raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = (e.target as Element).closest('[data-cursor]') as HTMLElement | null;
      const v = t?.dataset.cursor ?? '';
      if (v === 'big') {
        setMode('big');
        setLabel('');
      } else if (v) {
        setMode('label');
        setLabel(v);
      } else {
        setMode('');
        setLabel('');
      }
    };
    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      const el = document.elementFromPoint(x, y);
      if (el) move({ clientX: x, clientY: y, target: el } as unknown as PointerEvent);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      document.body.classList.remove('has-cursor');
    };
  }, []);
  if (typeof window !== 'undefined' && (!fine() || reduced())) return null;
  const size = mode === 'label' ? 84 : mode === 'big' ? 56 : 34;
  return (
    <>
      <div ref={dot} className="fixed top-0 left-0 z-[300] pointer-events-none" aria-hidden>
        <div className="w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-copper" style={{ opacity: mode ? 0 : 1 }} />
      </div>
      <div ref={ring} className="fixed top-0 left-0 z-[299] pointer-events-none mix-blend-difference" aria-hidden>
        <div
          className="rounded-full border border-cream grid place-items-center transition-all duration-300 ease-out"
          style={{
            width: size,
            height: size,
            marginLeft: -size / 2,
            marginTop: -size / 2,
            background: mode === 'label' ? '#F1EBE1' : 'transparent',
          }}
        >
          <span className="font-mono text-[10px] uppercase tracking-wider text-night">{label}</span>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Intro: the call connects                                           */
/* ------------------------------------------------------------------ */

function Dialer({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState(0); // 0 dialing, 1 connected, 2 leaving
  const [digits, setDigits] = useState('');
  useEffect(() => {
    if (reduced()) {
      onDone();
      return;
    }
    const target = 'Prottoy';
    let i = 0;
    const typer = window.setInterval(() => {
      i++;
      setDigits(target.slice(0, i));
      if (i >= target.length) window.clearInterval(typer);
    }, 110);
    const t1 = window.setTimeout(() => setPhase(1), 1500);
    const t2 = window.setTimeout(() => setPhase(2), 2300);
    const t3 = window.setTimeout(onDone, 3100);
    return () => {
      window.clearInterval(typer);
      [t1, t2, t3].forEach(window.clearTimeout);
    };
  }, [onDone]);

  const skip = () => {
    setPhase(2);
    window.setTimeout(onDone, 700);
  };

  return (
    <div
      className="fixed inset-0 z-[200] bg-night flex flex-col items-center justify-center transition-[clip-path] duration-[800ms] ease-[cubic-bezier(.76,0,.24,1)]"
      style={{ clipPath: phase === 2 ? 'circle(0% at 50% 45%)' : 'circle(150% at 50% 45%)' }}
      role="status"
      aria-label="Loading"
    >
      <div className="relative w-28 h-28">
        {phase === 0 &&
          [0, 1, 2].map((k) => (
            <span key={k} className="absolute inset-0 rounded-full border border-copper" style={{ animation: `ring 1.8s ${k * 0.6}s ease-out infinite` }} />
          ))}
        <img src={img('me-face.webp')} alt="" className="relative w-28 h-28 rounded-full object-cover border-2 border-copper" />
        <span
          className="absolute -bottom-1 -right-1 w-9 h-9 rounded-full grid place-items-center transition-colors duration-300"
          style={{ background: phase >= 1 ? '#9AD678' : '#D2894C' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
            <path
              d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z"
              fill="#131110"
            />
          </svg>
        </span>
      </div>
      <p className="mt-8 font-serif text-4xl md:text-5xl italic">
        {digits}
        <span className="animate-blink text-copper">|</span>
      </p>
      <p className="mt-3 font-mono text-xs uppercase tracking-[0.25em] text-mute">{phase === 0 ? 'Calling…' : 'Connected · 00:01'}</p>
      <button onClick={skip} className="absolute bottom-8 font-mono text-xs uppercase tracking-widest text-mute hover:text-cream">
        Skip intro
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Nav                                                                */
/* ------------------------------------------------------------------ */

const NAV = [
  { l: 'Pipeline', h: '#pipeline' },
  { l: 'Experience', h: '#experience' },
  { l: 'Toolkit', h: '#toolkit' },
  { l: 'Objections', h: '#objections' },
  { l: 'Animation', h: '#animation' },
];

function Nav() {
  const y = useScroll();
  const [open, setOpen] = useState(false);
  const [prog, setProg] = useState(0);
  useEffect(() => {
    const h = document.documentElement.scrollHeight - innerHeight;
    setProg(h > 0 ? y / h : 0);
  }, [y]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-copper origin-left" style={{ transform: `scaleX(${prog})` }} aria-hidden />
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${y > 60 ? 'bg-night/75 backdrop-blur-md border-b border-cream/5' : ''}`}>
        <nav className="max-w-[1500px] mx-auto flex items-center justify-between px-5 md:px-10 h-16 md:h-20">
          <a href="#top" className="font-serif text-2xl italic tracking-tight" data-cursor="big">
            Prottoy<span className="text-copper">.</span>
          </a>
          <ul className="hidden lg:flex items-center gap-8 text-sm text-cream/75">
            {NAV.map((n) => (
              <li key={n.h}>
                <a href={n.h} className="relative hover:text-cream transition-colors group" data-cursor="big">
                  {n.l}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-copper transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <span className="hidden md:flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cream/70">
              <span className="live-dot w-2 h-2 rounded-full bg-[#9AD678]" /> Open to remote roles
            </span>
            <Magnetic href="#contact" className="hidden sm:inline-flex rounded-full bg-cream text-night px-5 py-2.5 text-sm font-semibold hover:bg-copper">
              Book a call
            </Magnetic>
            <button
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden w-11 h-11 rounded-full border border-cream/20 grid place-items-center relative"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <span className="absolute w-4 h-px bg-cream transition-transform duration-300" style={{ transform: open ? 'rotate(45deg)' : 'translateY(-3px)' }} />
              <span className="absolute w-4 h-px bg-cream transition-transform duration-300" style={{ transform: open ? 'rotate(-45deg)' : 'translateY(3px)' }} />
            </button>
          </div>
        </nav>
      </header>

      <div className={`lg:hidden fixed inset-0 z-40 ${open ? '' : 'pointer-events-none'}`}>
        <div
          className="absolute inset-0 bg-espresso transition-[clip-path] duration-700 ease-[cubic-bezier(.76,0,.24,1)]"
          style={{ clipPath: open ? 'circle(150% at 100% 0)' : 'circle(0% at 100% 0)' }}
        >
          <div className="h-full flex flex-col justify-center px-7 gap-2">
            {[...NAV, { l: 'Contact', h: '#contact' }].map((n, i) => (
              <a
                key={n.h}
                href={n.h}
                onClick={() => setOpen(false)}
                className="font-serif text-5xl italic transition-all duration-500"
                style={{ opacity: open ? 1 : 0, transform: open ? 'none' : 'translateX(30px)', transitionDelay: open ? `${180 + i * 55}ms` : '0ms' }}
              >
                {n.l}
              </a>
            ))}
            <p className="mt-10 font-mono text-xs uppercase tracking-wider text-cream/60 flex items-center gap-2" style={{ opacity: open ? 1 : 0, transition: 'opacity .4s 600ms' }}>
              <span className="live-dot w-2 h-2 rounded-full bg-[#9AD678]" /> Open to remote roles
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

const ROLES = ['SDR', 'BDR', 'Account Executive', 'Business Development', 'Account Management'];

function RoleRoller() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % ROLES.length), 2200);
    return () => window.clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid h-[1.25em] overflow-hidden align-bottom text-copper">
      {ROLES.map((r, k) => (
        <span
          key={r}
          className="col-start-1 row-start-1 transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)] whitespace-nowrap"
          style={{ transform: `translateY(${(k - i) * 110}%)`, opacity: k === i ? 1 : 0 }}
        >
          {r}
        </span>
      ))}
    </span>
  );
}

const TOASTS = [
  { icon: '☎', t: 'Discovery call booked', s: 'Thu · 10:30 EST' },
  { icon: '✉', t: 'Reply: “Let’s talk next week”', s: 'from cold sequence, step 3' },
  { icon: '✓', t: 'Deal moved to Closed-won', s: 'Pipedrive · just now' },
  { icon: '↻', t: 'Reseller re-ordered', s: 'repeat business' },
];

function Hero({ ready }: { ready: boolean }) {
  const y = useScroll();
  const [m, setM] = useState({ x: 0, y: 0 });
  const [toast, setToast] = useState(0);
  useEffect(() => {
    if (!ready || reduced()) return;
    const t = window.setInterval(() => setToast((n) => n + 1), 2600);
    return () => window.clearInterval(t);
  }, [ready]);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    setM({ x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 });
  };

  const show = (d: number): CSSProperties => ({
    opacity: ready ? 1 : 0,
    transform: ready ? 'none' : 'translateY(40px)',
    transition: `opacity 1s cubic-bezier(.2,.8,.2,1) ${d}ms, transform 1s cubic-bezier(.2,.8,.2,1) ${d}ms`,
  });

  return (
    <section id="top" className="relative h-[100svh] min-h-[680px] overflow-hidden" onPointerMove={onMove}>
      {/* warm side light, like the photo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(60% 70% at ${30 + m.x * 10}% 40%, rgba(210,137,76,.22), transparent 70%), radial-gradient(40% 50% at 85% 80%, rgba(233,196,106,.08), transparent 70%)`,
        }}
      />
      {/* giant name behind */}
      <div
        className="absolute inset-x-0 top-[16%] md:top-[12%] text-center select-none pointer-events-none"
        style={{ transform: `translate(${m.x * -30 - y * 0.3}px, ${m.y * -14 + y * 0.15}px)` }}
        aria-hidden
      >
        <p
          className="font-serif font-black italic leading-none tracking-[-0.04em] text-[34vw] md:text-[26vw] whitespace-nowrap"
          style={{
            ...show(150),
            color: 'transparent',
            WebkitTextStroke: '1.5px rgba(241,235,225,.16)',
            backgroundImage: 'linear-gradient(180deg, rgba(210,137,76,.55), rgba(210,137,76,0) 70%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
          }}
        >
          Prottoy
        </p>
      </div>

      {/* portrait */}
      <div
        className="absolute bottom-[26%] sm:bottom-0 left-[58%] sm:left-1/2 h-[56%] sm:h-[78%] md:h-[88%] aspect-[714/1433] pointer-events-none"
        style={{
          transform: `translate(calc(-50% + ${m.x * 14}px), ${y * 0.08}px)`,
          ...{ opacity: ready ? 1 : 0, transition: 'opacity 1.2s ease 200ms' },
        }}
      >
        <img src={img('me-cutout.webp')} alt="Md Parvez Sarker Prottoy in a brown suit" className="w-full h-full object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,.6)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-night to-transparent" />
      </div>

      {/* floating pipeline toasts */}
      <div className="absolute right-4 md:right-[8%] top-[24%] md:top-[28%] w-[210px] md:w-[270px] hidden sm:block" style={show(900)} aria-hidden>
        {[0, 1].map((k) => {
          const t = TOASTS[(toast + k) % TOASTS.length];
          return (
            <div
              key={`${toast}-${k}`}
              className="mb-3 flex items-center gap-3 rounded-2xl bg-coal/80 backdrop-blur-md border border-cream/10 px-4 py-3 shadow-2xl"
              style={{ animation: 'toastIn .6s cubic-bezier(.2,.9,.3,1.2) both', animationDelay: `${k * 120}ms`, opacity: k === 1 ? 0.55 : 1, transform: k === 1 ? 'scale(.94)' : undefined }}
            >
              <span className="w-8 h-8 shrink-0 rounded-full bg-copper/20 text-copper grid place-items-center text-sm">{t.icon}</span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold truncate">{t.t}</span>
                <span className="block font-mono text-[10px] text-mute truncate">{t.s}</span>
              </span>
            </div>
          );
        })}
      </div>
      <style>{`@keyframes toastIn{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1}}`}</style>

      {/* copy */}
      <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-night via-night/85 to-transparent sm:hidden pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 px-5 md:px-10 pb-8 md:pb-12">
        <div className="max-w-[1500px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl relative z-10">
            <p className="font-mono text-[11px] md:text-xs uppercase tracking-[0.2em] text-cream/70 mb-4" style={show(300)}>
              {ME.first} {ME.last}
            </p>
            <h1 className="font-serif text-[11vw] md:text-6xl lg:text-7xl leading-[0.95] tracking-tight" style={show(450)}>
              I turn cold lists
              <br />
              into <em className="text-copper">closed deals.</em>
            </h1>
          </div>
          <div className="relative z-10 md:max-w-xs md:text-right" style={show(650)}>
            <p className="text-cream/75 text-sm md:text-base bg-night/40 md:bg-transparent backdrop-blur-sm md:backdrop-blur-0 rounded-xl p-3 md:p-0 -m-3 md:m-0">
              B2B sales and business development for US & Canadian markets. Looking for remote <RoleRoller /> roles.
            </p>
            <div className="mt-5 flex md:justify-end gap-3">
              <Magnetic href="#contact" className="rounded-full bg-copper text-night px-6 py-3 font-semibold hover:bg-cream">
                Let’s talk
              </Magnetic>
              <Magnetic href="#pipeline" className="rounded-full border border-cream/30 px-6 py-3 hover:bg-cream hover:text-night">
                How I sell ↓
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Odometer stats                                                     */
/* ------------------------------------------------------------------ */

function Odometer({ text, go, delay }: { text: string; go: boolean; delay: number }) {
  return (
    <span className="inline-flex items-start overflow-hidden h-[1em] leading-[1em]" aria-label={text}>
      {text.split('').map((ch, i) => {
        const d = parseInt(ch, 10);
        if (Number.isNaN(d))
          return (
            <span key={i} aria-hidden className={ch === '–' ? 'px-[0.04em] text-copper' : ''}>
              {ch}
            </span>
          );
        return (
          <span key={i} aria-hidden className="inline-flex flex-col self-start shrink-0 transition-transform ease-[cubic-bezier(.2,.8,.2,1)]" style={{ transform: `translateY(${go ? -d : 0}em)`, transitionDuration: '1.6s', transitionDelay: `${delay + i * 70}ms` }}>
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n} className="block h-[1em] leading-[1em] shrink-0">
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
  const { ref, seen } = useInView<HTMLDivElement>(0.35);
  return (
    <section className="px-5 md:px-10 py-16 md:py-24 border-y border-cream/10 bg-coal">
      <div ref={ref} className="max-w-[1500px] mx-auto grid grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.45fr] gap-y-12 gap-x-6">
        {STATS.map((s, i) => (
          <div key={s.l} className={`lg:border-l lg:border-cream/10 lg:pl-8 first:border-0 first:pl-0 ${i === STATS.length - 1 ? 'col-span-2 lg:col-span-1' : ''}`}>
            <p className="font-serif text-[2.6rem] sm:text-6xl lg:text-[4.4vw] 2xl:text-7xl tracking-tight tabular-nums whitespace-nowrap">
              <Odometer text={s.v} go={seen} delay={i * 150} />
            </p>
            <p className="mt-3 font-mono text-[11px] md:text-xs uppercase tracking-wider text-mute">{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  About                                                              */
/* ------------------------------------------------------------------ */

function About() {
  return (
    <section className="px-5 md:px-10 py-24 md:py-36">
      <div className="max-w-[1500px] mx-auto grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3">
          <Kicker n="01">About</Kicker>
        </div>
        <div className="lg:col-span-9">
          <p className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.12] tracking-tight">
            <Lines>I help businesses turn prospects into meaningful conversations, build stronger client relationships, and generate revenue through</Lines>{' '}
            <em className="text-copper">
              <Lines delay={600}>consultative B2B sales.</Lines>
            </em>
          </p>
          <Fade delay={200} className="mt-12 grid md:grid-cols-2 gap-8 text-cream/70 text-lg leading-relaxed max-w-4xl">
            <p>
              I started on the phones: high-volume outbound, objection after objection, until booking meetings became muscle memory. From there I moved into
              qualifying, running discovery, writing proposals and closing, across both B2B and B2C.
            </p>
            <p>
              Today I own deals end to end, coach newer reps, and co-founded <a href={ME.beingvirtuals} target="_blank" rel="noreferrer" className="text-cream underline decoration-copper underline-offset-4" data-cursor="visit">BeingVirtuals</a>.
              I also have a Computer Engineering degree, so I can talk tech with the buyers I sell it to.
            </p>
          </Fade>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Pipeline (drag the deal)                                           */
/* ------------------------------------------------------------------ */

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

  const posFrom = (clientX: number) => {
    const r = track.current!.getBoundingClientRect();
    return Math.max(0, Math.min(1, (clientX - r.left) / r.width));
  };

  const pct = drag !== null ? drag : stage / (n - 1);
  const s = STAGES[stage];

  return (
    <section id="pipeline" className="px-5 md:px-10 py-24 md:py-36 bg-espresso relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-copper/10 blur-3xl pointer-events-none" />
      <div ref={ref} className="relative max-w-[1500px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 mb-14 md:mb-20">
          <div className="lg:col-span-3">
            <Kicker n="02">How I sell</Kicker>
          </div>
          <h2 className="lg:col-span-9 font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight">
            <Lines>Drag a deal through</Lines> <em className="text-copper"><Lines delay={300}>my pipeline.</Lines></em>
          </h2>
        </div>

        {/* track */}
        <div className="relative px-2 md:px-6">
          <div ref={track} className="relative h-24">
            <div className="absolute left-0 right-0 top-1/2 h-px bg-cream/15" />
            <div className="absolute left-0 top-1/2 h-[3px] -mt-px bg-copper rounded-full" style={{ width: `${pct * 100}%`, transition: drag !== null ? 'none' : 'width .7s cubic-bezier(.2,.8,.2,1)' }} />
            {STAGES.map((st, i) => (
              <button
                key={st.k}
                onClick={() => {
                  setAuto(false);
                  setStage(i);
                }}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group"
                style={{ left: `${(i / (n - 1)) * 100}%` }}
                aria-label={`Stage ${i + 1}: ${st.k}`}
                aria-current={i === stage}
              >
                <span className={`w-4 h-4 rounded-full border-2 transition-all duration-500 ${i <= stage ? 'bg-copper border-copper' : 'bg-espresso border-cream/30 group-hover:border-cream'}`} />
                <span className={`absolute top-7 whitespace-nowrap font-mono text-[10px] md:text-xs uppercase tracking-wider transition-colors ${i === 0 ? 'left-0' : i === n - 1 ? 'right-0' : ''} ${i === stage ? 'text-cream' : 'text-mute hidden md:block'}`}>{st.k}</span>
              </button>
            ))}
            {/* the deal card */}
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
              className="absolute -top-10 md:-top-12 touch-none select-none cursor-grab active:cursor-grabbing"
              style={{ left: `${pct * 100}%`, transform: `translateX(-${pct * 100}%)`, transition: drag !== null ? 'none' : 'left .7s cubic-bezier(.2,.8,.2,1), transform .7s cubic-bezier(.2,.8,.2,1)' }}
            >
              <div className={`rounded-xl bg-cream text-night px-3 py-2 shadow-2xl whitespace-nowrap transition-transform ${drag !== null ? 'scale-110 -rotate-3' : ''}`}>
                <p className="font-mono text-[9px] uppercase text-night/50 leading-none">Deal</p>
                <p className="text-xs md:text-sm font-semibold leading-tight">Your company</p>
              </div>
              <div className="w-px h-4 bg-cream" style={{ marginLeft: `${pct * 100}%` }} />
            </div>
          </div>
        </div>

        {/* stage detail */}
        <div className="mt-16 md:mt-20 grid lg:grid-cols-12 gap-8 md:gap-12 min-h-[300px]">
          <div className="lg:col-span-2 font-serif text-[7rem] md:text-[10rem] leading-none text-copper/80 tabular-nums" key={`n${stage}`} style={{ animation: 'stageIn .7s cubic-bezier(.2,.8,.2,1)' }}>
            {String(stage + 1).padStart(2, '0')}
          </div>
          <div className="lg:col-span-6" key={`b${stage}`} style={{ animation: 'stageIn .7s .08s cubic-bezier(.2,.8,.2,1) both' }}>
            <h3 className="font-serif text-3xl md:text-5xl leading-tight tracking-tight">{s.title}</h3>
            <p className="mt-5 text-cream/75 text-lg leading-relaxed max-w-2xl">{s.body}</p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-4" key={`t${stage}`} style={{ animation: 'stageIn .7s .16s cubic-bezier(.2,.8,.2,1) both' }}>
            <div className="rounded-2xl border border-cream/10 bg-night/40 p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-mute">Proof</p>
              <p className="mt-1 font-serif text-2xl italic text-brass">{s.proof}</p>
            </div>
            <div className="rounded-2xl border border-cream/10 bg-night/40 p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-mute mb-3">Tools at this stage</p>
              <div className="flex flex-wrap gap-2">
                {s.tools.map((t) => (
                  <span key={t} className="rounded-full bg-cream/10 px-3 py-1 text-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <button onClick={() => setAuto((a) => !a)} className="self-start font-mono text-[11px] uppercase tracking-wider text-mute hover:text-cream">
              {auto ? '❚❚ Pause autoplay' : '▶ Resume autoplay'}
            </button>
          </div>
        </div>
      </div>
      <style>{`@keyframes stageIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Experience: horizontal scroll on desktop                           */
/* ------------------------------------------------------------------ */

function JobCard({ j, i }: { j: Job; i: number }) {
  return (
    <article className="relative shrink-0 w-full lg:w-[440px] rounded-[28px] border border-cream/10 bg-coal p-7 md:p-9 flex flex-col overflow-hidden group hover:border-copper/50 transition-colors duration-500">
      <span className="absolute -right-4 -top-8 font-serif text-[9rem] leading-none text-cream/[0.04] select-none" aria-hidden>
        {String(i + 1).padStart(2, '0')}
      </span>
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-copper">{j.when}</p>
        {j.tag && <span className="font-mono text-[10px] uppercase tracking-wider rounded-full border border-brass/50 text-brass px-2.5 py-0.5">{j.tag}</span>}
      </div>
      <h3 className="mt-6 font-serif text-3xl md:text-4xl leading-tight tracking-tight">{j.role}</h3>
      <p className="mt-2 text-cream/85 font-semibold flex items-center gap-2">
        {j.co === 'BeingVirtuals' && <img src={img('bv-mark.png')} alt="" className="h-4 w-auto" />}
        {j.link ? (
          <a href={j.link} target="_blank" rel="noreferrer" className="underline decoration-copper underline-offset-4" data-cursor="visit">
            {j.co} ↗
          </a>
        ) : (
          j.co
        )}
      </p>
      {j.where && <p className="font-mono text-[11px] text-mute mt-1">{j.where}</p>}
      <ul className="mt-6 space-y-2.5 text-cream/70">
        {j.points.map((p) => (
          <li key={p} className="flex gap-3">
            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-copper shrink-0" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function Experience() {
  const desktop = useIsDesktop();
  const sec = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  const [x, setX] = useState(0);

  useLayoutEffect(() => {
    if (!desktop) return;
    const measure = () => {
      const w = rail.current?.scrollWidth ?? 0;
      setH(w - innerWidth + innerHeight);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [desktop]);

  useEffect(() => {
    if (!desktop) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const s = sec.current;
        const r = rail.current;
        if (!s || !r) return;
        const top = s.getBoundingClientRect().top;
        const max = r.scrollWidth - innerWidth;
        const p = Math.max(0, Math.min(1, -top / Math.max(1, s.offsetHeight - innerHeight)));
        setX(-p * max);
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => {
      window.removeEventListener('scroll', on);
      cancelAnimationFrame(raf);
    };
  }, [desktop, h]);

  const header = (
    <div className="shrink-0 w-full lg:w-[520px] flex flex-col justify-center lg:pr-10">
      <Kicker n="03">Experience</Kicker>
      <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight">
        From the phones <em className="text-copper">to the close.</em>
      </h2>
      <p className="mt-6 text-cream/65 text-lg max-w-md">Four years, eight roles, one direction: closer to the revenue.</p>
      {desktop && <p className="mt-10 font-mono text-[11px] uppercase tracking-wider text-mute">Keep scrolling →</p>}
    </div>
  );

  if (!desktop)
    return (
      <section id="experience" className="px-5 md:px-10 py-24">
        {header}
        <div className="mt-12 flex flex-col gap-4">
          {JOBS.map((j, i) => (
            <Fade key={j.co + j.role} delay={60}>
              <JobCard j={j} i={i} />
            </Fade>
          ))}
        </div>
      </section>
    );

  return (
    <section id="experience" ref={sec} style={{ height: h || '300vh' }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <div ref={rail} className="flex items-stretch gap-5 pl-10 pr-[10vw] will-change-transform" style={{ transform: `translate3d(${x}px,0,0)` }}>
          {header}
          {JOBS.map((j, i) => (
            <JobCard key={j.co + j.role} j={j} i={i} />
          ))}
          <div className="shrink-0 w-[440px] rounded-[28px] border border-dashed border-cream/20 p-9 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-copper">Education</p>
              <h3 className="mt-6 font-serif text-3xl leading-tight">BSc, Computer Engineering</h3>
              <p className="mt-2 text-cream/80 font-semibold">Green University of Bangladesh</p>
              <p className="font-mono text-[11px] text-mute mt-1">2024</p>
            </div>
            <div>
              <p className="font-serif text-4xl italic text-cream/90">Next: your team?</p>
              <a href="#contact" className="mt-4 inline-block text-copper underline underline-offset-4" data-cursor="big">
                Start the conversation →
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-10 right-10 h-px bg-cream/10">
          <div className="h-full bg-copper" style={{ width: `${Math.min(100, (-x / Math.max(1, (rail.current?.scrollWidth ?? 1) - innerWidth)) * 100)}%` }} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  What I've sold: spotlight grid                                     */
/* ------------------------------------------------------------------ */

function Sold() {
  return (
    <section className="px-5 md:px-10 py-24 md:py-36">
      <div className="max-w-[1500px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-3">
            <Kicker n="04">What I’ve sold</Kicker>
          </div>
          <h2 className="lg:col-span-9 font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight">
            <Lines>Mostly tech. Always</Lines> <em className="text-copper"><Lines delay={250}>to decision-makers.</Lines></em>
          </h2>
        </div>
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-cream/10 rounded-[28px] overflow-hidden border border-cream/10"
          onPointerMove={(e) => {
            const grid = e.currentTarget;
            grid.querySelectorAll<HTMLElement>('[data-spot]').forEach((c) => {
              const r = c.getBoundingClientRect();
              c.style.setProperty('--x', `${e.clientX - r.left}px`);
              c.style.setProperty('--y', `${e.clientY - r.top}px`);
            });
          }}
        >
          {SOLD.map((s, i) => (
            <div
              key={s.t}
              data-spot
              className="relative bg-night p-7 md:p-9 min-h-[220px] flex flex-col justify-between group overflow-hidden"
              style={{ backgroundImage: 'radial-gradient(300px circle at var(--x,-100px) var(--y,-100px), rgba(210,137,76,.16), transparent 60%)' }}
            >
              <span className="font-mono text-xs text-mute">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-serif text-2xl md:text-3xl leading-tight tracking-tight group-hover:text-copper transition-colors duration-300">{s.t}</h3>
                <p className="mt-2 text-sm text-cream/55">{s.d}</p>
              </div>
            </div>
          ))}
          <a href="#contact" data-cursor="big" className="relative bg-copper text-night p-7 md:p-9 min-h-[220px] flex flex-col justify-between hover:bg-cream transition-colors">
            <span className="font-mono text-xs">08</span>
            <h3 className="font-serif text-2xl md:text-3xl leading-tight italic">Yours could be next →</h3>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Toolkit: a pile of chips with physics                              */
/* ------------------------------------------------------------------ */

type Body = { x: number; y: number; vx: number; vy: number; w: number; h: number; r: number };

function ToolPile() {
  const box = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const bodies = useRef<Body[]>([]);
  const held = useRef<{ i: number; ox: number; oy: number; lx: number; ly: number } | null>(null);
  const { ref: viewRef, seen } = useInView<HTMLDivElement>(0.3);
  const [dropKey, setDropKey] = useState(0);

  useEffect(() => {
    if (!seen) return;
    const b = box.current!;
    const W = b.clientWidth;
    const H = b.clientHeight;
    bodies.current = TOOLS.map((_, i) => {
      const el = els.current[i]!;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      return { x: Math.random() * (W - w), y: -h - Math.random() * H * 1.2 - i * 18, vx: (Math.random() - 0.5) * 4, vy: 0, w, h, r: (Math.random() - 0.5) * 30 };
    });
    if (reduced()) {
      // static arrangement
      let x = 0,
        y = H;
      bodies.current.forEach((bd) => {
        if (x + bd.w > W) {
          x = 0;
          y -= bd.h + 6;
        }
        bd.x = x;
        bd.y = y - bd.h;
        bd.r = 0;
        x += bd.w + 6;
      });
    }
    let raf = 0;
    const step = () => {
      const bs = bodies.current;
      const Wn = b.clientWidth;
      const Hn = b.clientHeight;
      if (!reduced()) {
        for (let i = 0; i < bs.length; i++) {
          const o = bs[i];
          if (held.current?.i === i) continue;
          o.vy += 0.55;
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
          o.r += o.vx * 0.6;
          o.r *= 0.96;
          o.r = Math.max(-18, Math.min(18, o.r));
        }
        for (let it = 0; it < 4; it++) {
          for (let i = 0; i < bs.length; i++)
            for (let j = i + 1; j < bs.length; j++) {
              const a = bs[i];
              const c = bs[j];
              const ox = Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x);
              const oy = Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y);
              if (ox <= 0 || oy <= 0) continue;
              const ah = held.current?.i === i;
              const ch = held.current?.i === j;
              const wa = ah ? 0 : ch ? 1 : 0.5;
              const wc = ch ? 0 : ah ? 1 : 0.5;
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
      }
      for (let i = 0; i < bs.length; i++) {
        const el = els.current[i];
        if (el) el.style.transform = `translate(${bs[i].x}px, ${bs[i].y}px) rotate(${bs[i].r}deg)`;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, dropKey]);

  const local = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <section id="toolkit" className="px-5 md:px-10 py-24 md:py-36 bg-coal">
      <div ref={viewRef} className="max-w-[1500px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 mb-10">
          <div className="lg:col-span-3">
            <Kicker n="05">Toolkit</Kicker>
          </div>
          <div className="lg:col-span-9 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight">
              The stack, <em className="text-copper">in a pile.</em>
            </h2>
            <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-wider text-mute">
              <span className="flex items-center gap-2">
                <i className="w-2.5 h-2.5 rounded-full bg-cream" /> Tools
              </span>
              <span className="flex items-center gap-2">
                <i className="w-2.5 h-2.5 rounded-full bg-copper" /> Skills
              </span>
              <span className="flex items-center gap-2">
                <i className="w-2.5 h-2.5 rounded-full bg-brass" /> Creative
              </span>
            </div>
          </div>
        </div>
        <div
          ref={box}
          className="relative h-[460px] md:h-[520px] rounded-[28px] border border-cream/10 bg-night overflow-hidden"
          onPointerUp={() => (held.current = null)}
        >
          <p className="absolute top-5 left-6 font-mono text-[11px] uppercase tracking-wider text-mute pointer-events-none">Grab one. Throw it.</p>
          <button
            onClick={() => setDropKey((k) => k + 1)}
            className="absolute top-4 right-4 z-10 font-mono text-[11px] uppercase tracking-wider rounded-full border border-cream/20 px-3 py-1.5 hover:bg-cream hover:text-night transition-colors"
          >
            ↻ Drop again
          </button>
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
                if (!o) return;
                held.current = { i, ox: p.x - o.x, oy: p.y - o.y, lx: p.x, ly: p.y };
              }}
              onPointerMove={(e) => {
                // pointer capture routes moves here; forward to the box handler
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
              className={`absolute top-0 left-0 touch-none select-none whitespace-nowrap rounded-full px-5 md:px-7 py-3 md:py-4 font-semibold text-base md:text-xl cursor-grab active:cursor-grabbing will-change-transform ${
                t.k === 'tool' ? 'bg-cream text-night' : t.k === 'skill' ? 'bg-copper text-night' : 'bg-brass text-night font-serif italic'
              }`}
              style={{ transform: 'translate(-999px,-999px)' }}
            >
              {t.n}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Objection handler                                                  */
/* ------------------------------------------------------------------ */

type Msg = { who: 'them' | 'me'; text: string };

function Objections() {
  const [log, setLog] = useState<Msg[]>([{ who: 'me', text: 'Hi, it’s Prottoy. I’ll be quick, I promise. Got 30 seconds?' }]);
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
    window.setTimeout(() => setTyping(o.a), 550);
  };

  return (
    <section id="objections" className="px-5 md:px-10 py-24 md:py-36">
      <div className="max-w-[1500px] mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <Kicker n="06">Objection handling</Kicker>
          <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight">
            Go on. <em className="text-copper">Try to get rid of me.</em>
          </h2>
          <p className="mt-6 text-cream/65 text-lg max-w-md">
            Pick the brush-off you’d use on a cold call. This is how I’d answer: no pressure, just a question that keeps the conversation honest.
          </p>
          <div className="mt-8 flex flex-col gap-2 items-start">
            {OBJECTIONS.map((o) => (
              <button
                key={o.q}
                disabled={typing !== null || used.has(o.q)}
                onClick={() => ask(o)}
                data-cursor="big"
                className="rounded-full border border-cream/20 px-5 py-3 text-left hover:bg-cream hover:text-night transition-colors disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-cream"
              >
                “{o.q}”
              </button>
            ))}
            {used.size === OBJECTIONS.length && typing === null && (
              <button
                onClick={() => setLog([{ who: 'me', text: 'Hi, it’s Prottoy. I’ll be quick, I promise. Got 30 seconds?' }])}
                className="mt-2 font-mono text-[11px] uppercase tracking-wider text-copper"
              >
                ↻ Start a new call
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[32px] border border-cream/10 bg-coal overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-cream/10">
              <div className="flex items-center gap-3">
                <img src={img('me-face.webp')} alt="" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-semibold leading-tight">Prottoy</p>
                  <p className="font-mono text-[10px] text-[#9AD678] uppercase tracking-wider flex items-center gap-1.5">
                    <span className="live-dot w-1.5 h-1.5 rounded-full bg-[#9AD678]" /> On a call
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-mute tabular-nums">REC ●</span>
            </div>
            <div ref={box} className="h-[420px] md:h-[480px] overflow-y-auto px-5 md:px-7 py-6 flex flex-col gap-3 [scrollbar-width:thin]">
              {log.map((m, i) => (
                <Bubble key={i} who={m.who}>
                  {m.text}
                </Bubble>
              ))}
              {typing !== null && (
                <Bubble who="me">
                  {shown || <span className="inline-flex gap-1">{[0, 1, 2].map((k) => <span key={k} className="w-1.5 h-1.5 rounded-full bg-night/50 animate-bounce" style={{ animationDelay: `${k * 120}ms` }} />)}</span>}
                </Bubble>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Bubble({ who, children }: { who: 'me' | 'them'; children: ReactNode }) {
  return (
    <div className={`max-w-[85%] ${who === 'me' ? 'self-start' : 'self-end'}`} style={{ animation: 'toastIn .45s cubic-bezier(.2,.9,.3,1.2) both' }}>
      <p className={`font-mono text-[10px] uppercase tracking-wider mb-1 ${who === 'me' ? 'text-copper' : 'text-mute text-right'}`}>{who === 'me' ? 'Prottoy' : 'Prospect'}</p>
      <div className={`rounded-3xl px-5 py-3.5 text-[15px] md:text-base leading-relaxed ${who === 'me' ? 'bg-cream text-night rounded-tl-md' : 'bg-espresso text-cream rounded-tr-md'}`}>{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Animation edge: a little character that watches you               */
/* ------------------------------------------------------------------ */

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
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.42;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 300);
      setEye({ x: (dx / d) * 7 * k, y: (dy / d) * 6 * k });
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
    <button onClick={poke} data-cursor="poke" className="relative block mx-auto w-full max-w-[420px]" aria-label="Animated character. Click to say hi.">
      <svg ref={svg} viewBox="0 0 400 420" className="w-full h-auto overflow-visible">
        <ellipse cx="200" cy="398" rx={squash ? 110 : 90} ry="12" fill="rgba(0,0,0,.35)" style={{ transition: 'rx .18s' }} />
        <g style={{ transformOrigin: '200px 395px', transform: squash ? 'scale(1.12,.86)' : 'scale(1,1)', transition: 'transform .18s cubic-bezier(.3,1.8,.5,1)' }}>
          <g className="animate-floaty" style={{ transformOrigin: '200px 395px' }}>
            {/* body: a little phone handset-ish blob in a suit */}
            <path d="M110 250 Q110 150 200 150 Q290 150 290 250 L290 330 Q290 392 200 392 Q110 392 110 330 Z" fill="#3A2C22" />
            <path d="M200 200 L168 392 L232 392 Z" fill="#F1EBE1" />
            <path d="M200 205 L188 240 L200 300 L212 240 Z" fill="#D2894C" />
            <path d="M150 200 Q175 210 200 200 L170 300 Z" fill="#2B221C" />
            <path d="M250 200 Q225 210 200 200 L230 300 Z" fill="#2B221C" />
            {/* head */}
            <circle cx="200" cy="130" r="88" fill="#C98E64" />
            <path d="M116 112 Q120 40 205 42 Q285 44 288 112 Q262 80 210 82 Q150 84 116 112 Z" fill="#1E1714" />
            <path d="M140 160 Q200 226 260 160 Q256 205 200 214 Q144 205 140 160 Z" fill="#1E1714" />
            {/* eyes */}
            {[160, 240].map((x) => (
              <g key={x}>
                <ellipse cx={x} cy="128" rx="17" ry={blink ? 2 : 19} fill="#F1EBE1" style={{ transition: 'ry .08s' }} />
                {!blink && <circle cx={x + eye.x} cy={128 + eye.y} r="8.5" fill="#131110" />}
                {!blink && <circle cx={x + eye.x + 3} cy={124 + eye.y} r="2.5" fill="#fff" />}
              </g>
            ))}
            <path d="M178 176 Q200 192 222 176" stroke="#F1EBE1" strokeWidth="5" fill="none" strokeLinecap="round" />
            {/* waving arm holding a phone */}
            <g key={wave} style={{ transformOrigin: '280px 250px', animation: wave ? 'wave 1s cubic-bezier(.3,1.4,.5,1)' : undefined }}>
              <path d="M282 250 Q330 230 336 180" stroke="#3A2C22" strokeWidth="26" fill="none" strokeLinecap="round" />
              <rect x="318" y="140" width="34" height="56" rx="8" fill="#131110" stroke="#D2894C" strokeWidth="3" />
              <circle cx="335" cy="186" r="3" fill="#D2894C" />
            </g>
            <path d="M118 250 Q88 290 112 330" stroke="#3A2C22" strokeWidth="26" fill="none" strokeLinecap="round" />
          </g>
        </g>
        <style>{`@keyframes wave{0%{transform:rotate(0)}25%{transform:rotate(-22deg)}50%{transform:rotate(12deg)}75%{transform:rotate(-12deg)}100%{transform:rotate(0)}}`}</style>
      </svg>
      <span className="absolute top-6 right-2 md:right-0 font-mono text-[10px] uppercase tracking-wider text-mute">click me</span>
    </button>
  );
}

function AnimationEdge() {
  return (
    <section id="animation" className="px-5 md:px-10 py-24 md:py-36 bg-espresso relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(50% 60% at 75% 50%, rgba(233,196,106,.12), transparent 70%)' }} />
      <div className="relative max-w-[1500px] mx-auto grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <Kicker n="07">The unfair advantage</Kicker>
          <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight">
            Plot twist: <em className="text-brass">I also animate.</em>
          </h2>
          <p className="mt-6 text-cream/70 text-lg leading-relaxed max-w-xl">
            Character, 2D and 3D animation, currently as Animation Specialist at FuturePrep Learning. That little guy on the right is drawn in code for this page.
          </p>
          <p className="mt-4 text-cream/70 text-lg leading-relaxed max-w-xl">
            In sales it means I can storyboard an explainer, sketch a demo visual, or turn a dry pitch into something a buyer actually remembers.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-3 max-w-lg">
            {['Character', '2D', '3D'].map((t, i) => (
              <div key={t} className="rounded-2xl border border-cream/10 bg-night/40 p-4 text-center" style={{ animation: `floaty 5s ${i * 0.4}s ease-in-out infinite` }}>
                <p className="font-serif italic text-2xl text-brass">{t}</p>
                <p className="font-mono text-[10px] uppercase text-mute mt-1">animation</p>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6">
          <Buddy />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact                                                            */
/* ------------------------------------------------------------------ */

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ME.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${ME.email}`;
    }
  };
  const words = ['Let’s', 'book', 'the', 'meeting.'];
  return (
    <footer id="contact" className="relative px-5 md:px-10 pt-24 md:pt-36 pb-10 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(60% 50% at 50% 100%, rgba(210,137,76,.22), transparent 70%)' }} />
      <div className="relative max-w-[1500px] mx-auto">
        <Kicker n="08">Contact</Kicker>
        <h2 className="font-serif text-[15vw] md:text-[10vw] leading-[0.9] tracking-[-0.03em]">
          {words.map((w, i) => (
            <span key={w} className={i === 3 ? 'italic text-copper' : ''}>
              <Lines delay={i * 90}>{w}</Lines>{' '}
            </span>
          ))}
        </h2>

        <div className="mt-14 md:mt-20 grid md:grid-cols-3 gap-4">
          <button onClick={copy} data-cursor="copy" className="group text-left rounded-[28px] border border-cream/10 bg-coal p-7 md:p-8 hover:border-copper transition-colors">
            <p className="font-mono text-[11px] uppercase tracking-wider text-mute">Email</p>
            <p className="mt-6 font-serif text-2xl md:text-3xl break-all">{copied ? 'Copied ✓' : ME.email}</p>
            <p className="mt-2 font-mono text-[10px] text-mute">click to copy</p>
          </button>
          <a href={ME.whatsapp} target="_blank" rel="noreferrer" data-cursor="chat" className="rounded-[28px] bg-copper text-night p-7 md:p-8 hover:bg-cream transition-colors">
            <p className="font-mono text-[11px] uppercase tracking-wider text-night/60">WhatsApp</p>
            <p className="mt-6 font-serif text-2xl md:text-3xl">{ME.whatsappLabel}</p>
            <p className="mt-2 font-mono text-[10px] text-night/60">fastest reply</p>
          </a>
          <a href={ME.linkedin} target="_blank" rel="noreferrer" data-cursor="visit" className="rounded-[28px] border border-cream/10 bg-coal p-7 md:p-8 hover:border-copper transition-colors">
            <p className="font-mono text-[11px] uppercase tracking-wider text-mute">LinkedIn</p>
            <p className="mt-6 font-serif text-2xl md:text-3xl">Connect with me ↗</p>
            <p className="mt-2 font-mono text-[10px] text-mute">md-parvez-sarker-prottoy</p>
          </a>
        </div>

        <div className="mt-24 overflow-hidden border-y border-cream/10 py-5" aria-hidden>
          <div className="flex w-max animate-marquee font-serif italic text-4xl md:text-6xl text-cream/25">
            {[0, 1].map((k) => (
              <span key={k} className="flex shrink-0">
                {['Prospecting', 'Discovery', 'Demos', 'Negotiation', 'Closing', 'Account growth', 'Animation'].map((w) => (
                  <span key={w} className="px-8">
                    {w} <span className="text-copper not-italic">✦</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-mute">
          <p>
            © {new Date().getFullYear()} {ME.first} {ME.last} · {ME.place} · Remote worldwide
          </p>
          <a href="#top" className="hover:text-cream" data-cursor="big">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */

export default function App() {
  const [intro, setIntro] = useState(true);
  const done = useCallback(() => setIntro(false), []);
  return (
    <div className="grain">
      {intro && <Dialer onDone={done} />}
      <Cursor />
      <Nav />
      <main>
        <Hero ready={!intro} />
        <Stats />
        <About />
        <Pipeline />
        <Experience />
        <Sold />
        <ToolPile />
        <Objections />
        <AnimationEdge />
      </main>
      <Contact />
    </div>
  );
}
