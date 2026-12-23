import { useEffect, useRef, useState } from "react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import exampleImage from 'figma:asset/8612abf24941998004b1982e52ef3ce3e1d7c96e.png';
import demisGroupLogo from 'figma:asset/9ef30cbbb36527171096a315b3d8fa3debe92fe4.png';
import megafonLogo from 'figma:asset/269f6b59f11e8bb3a5566c861daffd93baa7e9ae.png';
import theBellLogo from 'figma:asset/9b3f214898bd9890e0e5854501049e49ad84aa39.png';
import neskuchneyeFinansyLogo from 'figma:asset/1ee2e27e5d21d3c0bfa9314f47977ff5ffe322da.png';
import skolkovoLogo from 'figma:asset/024f36a5c23e2b4ce7df59ca3d3251989ba210cf.png';
import eyLogo from 'figma:asset/e76d0c1ea3033767a2d59a6b843dbb5914eb89ff.png';
import sfEducationLogo from 'figma:asset/0b7359de5dbfcb418ff31a8646408125910ca23b.png';
import sberUniversityLogo from 'figma:asset/bc12fdebb14eab04e45c9cd6ab5beebdff5f8cf1.png';
import club500Logo from 'figma:asset/b64ac9b61926f3af31f8a20a2b8ed589c6757f9a.png';
import atlantyLogo from 'figma:asset/0c6d975376dd2fcf6ac4126fa20ec4c68863b1de.png';
import mriyaLogo from 'figma:asset/89224f476f5813596b79c3c105a4993a29d56895.png';
import skillzLogo from 'figma:asset/8649dd195d31a49276e49b6172bded115d4ffd24.png';
import globalUniversityLogo from 'figma:asset/73c1cf792d714cbac139bf4f9584b126df71ca0f.png';
import tochnoLogo from 'figma:asset/de6a3151e9036305e43c49f5860347cdfd00462e.png';
import rybakovPlayschoolLogo from 'figma:asset/a4a1d670e6ab4fa2c84630f483f433169a181972.png';
import cvetuikiLogo from 'figma:asset/40f174320cb80cf4bde3c6f050bb79fab9a44f26.png';
import barkinwoodLogo from 'figma:asset/63e60a11170b79d10e84bd8d5d108cb152f24247.png';
import villacarteGroupLogo from '../imports/big_48eae3194e45fd24eb34b4047d25d84c.png';

const telegramLink = "https://t.me/eugendrky?text=%D0%9F%D1%80%D0%B8%D0%B2%D0%B5%D1%82!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E%20%D0%BF%D0%BE%20%D0%BC%D0%B0%D1%80%D0%BA%D0%B5%D1%82%D0%B8%D0%BD%D0%B3%D1%83!";
const strategicLink = "https://t.me/eugendrky?text=%D0%97%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D1%81%D1%82%D1%80%D0%B0%D1%82%D0%B5%D0%B3%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9%20%D1%80%D0%B0%D0%B7%D0%B1%D0%BE%D1%80";

/* Единая ширина контента и отступы для всех секций */
const WRAP = "w-full relative z-10";
const SECTION_PAD = "relative overflow-hidden grain py-10 sm:py-14 px-6 sm:px-10 lg:px-16";

function BtnLime({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 bg-lime-400 hover:bg-lime-300 text-black font-semibold rounded-full transition-all duration-200 hover:scale-[1.025] shadow-lg ${className}`}
    >
      {children}
    </a>
  );
}

/* Надзаголовок — светлый фон */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block mb-6 px-4 py-1.5 rounded-full border border-black/20 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-gray-600">
      {children}
    </span>
  );
}

/* Надзаголовок — тёмный фон: салатовая плашка */
function EyebrowDark({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block mb-6 px-4 py-1.5 rounded-lg bg-lime-400 text-black -rotate-2 text-xs sm:text-sm font-bold uppercase tracking-[0.14em]">
      {children}
    </span>
  );
}

/* Фоновые декоры: свечение, кольцо, дуга */
function Decor({ variant }: { variant: "glow" | "ring" | "arcs" | "glowL" }) {
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]">
      {variant === "glow" && (
        <>
          <div className="blob w-[620px] h-[620px] -top-40 -right-40" />
          <div className="blob w-[520px] h-[520px] bottom-[-200px] -left-48 opacity-70" />
        </>
      )}
      {variant === "glowL" && (
        <>
          <div className="blob w-[560px] h-[560px] top-10 -left-56 opacity-80" />
          <div className="blob w-[460px] h-[460px] -bottom-48 right-0 opacity-60" />
        </>
      )}
      {variant === "ring" && (
        <>
          <div className="blob w-[520px] h-[520px] -top-40 left-1/4 opacity-50" />
          <div className="ring-lime w-[420px] h-[420px] -right-40 -top-24 opacity-40" />
        </>
      )}
      {variant === "arcs" && (
        <>
          <div className="arc -top-[95%]" />
          <div className="arc -bottom-[95%]" />
        </>
      )}
    </div>
  );
}

/* Бегущая лента, как на референсе */
function Ribbon({ className = "", dark = true }: { className?: string; dark?: boolean }) {
  const word = "системный маркетинг";
  return (
    <div aria-hidden className={`absolute left-[-5%] w-[110%] py-3 whitespace-nowrap overflow-hidden pointer-events-none ${dark ? "bg-neutral-900 text-lime-400" : "bg-lime-400 text-black"} ${className}`}>
      <span className="ribbon-track inline-flex text-lg sm:text-xl font-medium tracking-wide">
        {Array.from({ length: 32 }).map((_, i) => (
          <span key={i} className="mx-6">{word}</span>
        ))}
      </span>
    </div>
  );
}

const journeySteps = [
  { label: "Первый контакт", sub: "реклама, рекомендация, контент" },
  { label: "Прогрев", sub: "вебинары, статьи, email" },
  { label: "Заявка", sub: "лид, запрос, встреча" },
  { label: "Продажа", sub: "закрытие, договор, оплата" },
  { label: "Удержание", sub: "LTV, повторные продажи" },
];

function ScrollMenu() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (e: Event) => {
      if (!menu.current?.contains(e.target as Node)) setOpen(false);
    };
    const close = () => setOpen(false);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      window.removeEventListener("resize", close);
    };
  }, [open]);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => {
      setVisible(window.scrollY > 120);
      if (window.scrollY <= 120) setOpen(false);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <nav ref={menu} aria-label="Разделы сайта"
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      className={`fixed top-2 md:top-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1rem)] max-w-[390px] md:max-w-max p-1 md:p-2 flex items-center gap-1 md:gap-5 rounded-full border border-white/15 bg-neutral-950/95 backdrop-blur-xl shadow-xl motion-safe:transition-transform duration-300 ${visible ? "translate-y-0" : "invisible -translate-y-[150%]"}`}>
      <button ref={toggle} type="button" aria-expanded={open} aria-controls="section-links"
        aria-label={open ? "Закрыть меню" : "Открыть меню"} onClick={() => setOpen(!open)}
        className="md:hidden shrink-0 flex items-center justify-center rounded-full w-11 h-11 text-white">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d={open ? "M5 5L19 19M19 5L5 19" : "M3 5H21M3 12H21M3 19H21"} />
        </svg>
      </button>
      <div id="section-links" onClick={() => setOpen(false)}
        className={`${open ? "flex" : "hidden"} absolute top-full mt-2 left-0 flex-col p-2 rounded-2xl bg-neutral-950 border border-white/15 shadow-xl md:static md:mt-0 md:flex md:flex-row md:items-center md:gap-3 md:border-0 md:bg-transparent md:shadow-none md:p-0 md:pl-3 text-sm font-medium`}>
        <a className="px-4 py-3 md:p-2 hover:text-lime-400" href="#specialization">Специализация</a>
        <a className="px-4 py-3 md:p-2 hover:text-lime-400" href="#services">Услуги</a>
        <a className="px-4 py-3 md:p-2 hover:text-lime-400" href="#cases">Кейсы</a>
      </div>
      <a href="#strategy" onClick={() => setOpen(false)} className="flex items-center justify-center flex-1 md:flex-none min-h-11 rounded-full bg-lime-400 hover:bg-lime-300 text-black font-semibold text-center text-[13px] min-[390px]:text-sm px-2 md:px-5 leading-tight md:py-3">Записаться на стратегический разбор</a>
    </nav>
  );
}

function usePageMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!("IntersectionObserver" in window)) return;
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (!reduced.matches) entry.target.classList.add("entered");
        reveal.unobserve(entry.target);
      }
    }, { threshold: 0 });
    const loop = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle("running", entry.isIntersecting);
    });
    document.querySelectorAll(".page-motion section:not(:first-of-type) > .z-10, .journey-track").forEach(el => reveal.observe(el));
    document.querySelectorAll(".hero-orbit, .ribbon-track").forEach(el => loop.observe(el));
    const glow = (event: PointerEvent) => {
      if (!fine.matches || reduced.matches || !(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLElement>(".page-motion .glass:not(span), #materials article, #materials a");
      if (!card || card.closest("[aria-hidden]")) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--gx", (event.clientX - rect.left) + "px");
      card.style.setProperty("--gy", (event.clientY - rect.top) + "px");
    };
    document.addEventListener("pointermove", glow, { passive: true });
    return () => {
      reveal.disconnect();
      loop.disconnect();
      document.removeEventListener("pointermove", glow);
    };
  }, []);
}

export default function App() {
  usePageMotion();
  return (
    <div className="page-motion min-h-screen bg-[#050505] text-white [overflow-wrap:anywhere]">

      <ScrollMenu />
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-end justify-start px-6 sm:px-10 lg:px-16 bg-[#050505] text-white overflow-hidden grain">
        <Decor variant="glow" />
        <div className={`relative z-10 ${WRAP} w-full flex flex-col lg:block pt-8 lg:pt-40 pb-12`}>
          <div aria-hidden className="hero-orbit relative order-last mx-auto mt-6 lg:mt-0 w-full max-w-[280px] aspect-square [container-type:inline-size] pointer-events-none lg:absolute lg:-right-10 lg:top-[10%] lg:w-[min(460px,calc(100vw-780px))] lg:max-w-none">
            <div className="ring-lime inset-0 opacity-80" />
            <span className="absolute bg-lime-400 text-black rounded-full px-[3.478cqw] py-[1.304cqw] text-[length:3.478cqw] leading-normal font-semibold" style={{ position: "absolute", left: "8%", top: "6%", transform: "rotate(-8deg)" }}>CAC</span>
            <span className="absolute glass bg-black/60 text-white rounded-full px-[3.478cqw] py-[1.304cqw] text-[length:3.478cqw] leading-normal font-semibold" style={{ position: "absolute", left: "52%", top: "2%", transform: "rotate(6deg)" }}>ROMI</span>
            <span className="absolute glass bg-black/60 text-white rounded-full px-[3.478cqw] py-[1.304cqw] text-[length:3.478cqw] leading-normal font-semibold" style={{ position: "absolute", left: "30%", top: "24%", transform: "rotate(-4deg)" }}>LTV</span>
            <span className="absolute bg-lime-400 text-black rounded-full px-[3.478cqw] py-[1.304cqw] text-[length:3.478cqw] leading-normal font-semibold" style={{ position: "absolute", left: "70%", top: "26%", transform: "rotate(9deg)" }}>CJM</span>
            <span className="absolute glass bg-black/60 text-white rounded-full px-[3.478cqw] py-[1.304cqw] text-[length:3.478cqw] leading-normal font-semibold" style={{ position: "absolute", left: "6%", top: "46%", transform: "rotate(5deg)" }}>CRM</span>
            <span className="absolute bg-lime-400 text-black rounded-full px-[3.478cqw] py-[1.304cqw] text-[length:3.478cqw] leading-normal font-semibold" style={{ position: "absolute", left: "44%", top: "48%", transform: "rotate(-7deg)" }}>воронка</span>
            <span className="absolute glass bg-black/60 text-white rounded-full px-[3.478cqw] py-[1.304cqw] text-[length:3.478cqw] leading-normal font-semibold" style={{ position: "absolute", left: "74%", top: "56%", transform: "rotate(4deg)" }}>лиды</span>
            <span className="absolute bg-lime-400 text-black rounded-full px-[3.478cqw] py-[1.304cqw] text-[length:3.478cqw] leading-normal font-semibold" style={{ position: "absolute", left: "20%", top: "70%", transform: "rotate(-5deg)" }}>SEO</span>
            <span className="absolute glass bg-black/60 text-white rounded-full px-[3.478cqw] py-[1.304cqw] text-[length:3.478cqw] leading-normal font-semibold" style={{ position: "absolute", left: "48%", top: "76%", transform: "rotate(6deg)" }}>аналитика</span>
          </div>
          <div className="flex items-center gap-3 mb-5 lg:mb-8">
                  <h1 className="text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-gray-400 max-w-3xl lg:max-w-[660px] min-[1360px]:max-w-3xl">Внешний директор по маркетингу</h1>
          </div>

          <p className="hero-copy text-[min(54px,calc(9.4vw-4.512px))] sm:text-[min(8.1vw,60px)] lg:text-[clamp(60px,5.3vw,72px)] min-[1360px]:text-7xl font-bold leading-[1.05] tracking-tight text-white mb-0">
            <span className="block">Помогаю продавать</span>
            <span className="block">сложные продукты</span>
            <span className="block text-lime-400">с длинным циклом</span>
            <span className="block">сделки</span>
          </p>

          <div className="my-5 lg:my-12 border-t border-white/15 w-full"></div>

          <div className="flex flex-col lg:flex-row lg:items-end gap-5 lg:gap-20">
            <p className="text-base sm:text-xl text-gray-400 leading-relaxed flex-1">
              Беру на себя управление командой и подрядчиками. Разбираюсь, какие каналы приводят клиентов, на каком этапе теряются заявки и как распределить рекламный бюджет.
            </p>
            <div className="flex flex-col gap-3 flex-shrink-0">
              <BtnLime href={telegramLink} className="px-3 sm:px-8 py-4 text-base sm:text-lg text-center">
                Записаться на консультацию
              </BtnLime>
              <p className="text-sm text-gray-400 text-center">Первая встреча длится 30 минут</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROBLEM / SOLUTION ─── */}
      <section className={`${SECTION_PAD} bg-[#050505] text-white`}>
        <Decor variant="glow" />
        <div className={WRAP}>
          <EyebrowDark>Управление маркетингом</EyebrowDark>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-7 sm:mb-10">
            Какие задачи я беру на себя
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-y-3 lg:grid-rows-[repeat(7,auto)]">
            <div className="glass p-5 sm:p-7 lg:p-8 rounded-[2rem] lg:grid lg:row-span-7 lg:grid-rows-subgrid">
              <p className="text-base font-semibold uppercase tracking-[0.12em] text-gray-400 mb-4 lg:mb-1">С чем ко мне обращаются</p>
              <div className="space-y-3 lg:contents lg:space-y-0">
                {[
                  "Как оценить работу всех подрядчиков?",
                  "Какие рекламные каналы окупаются?",
                  "Почему в этом месяце меньше заявок?",
                  "Кто будет контролировать работу команды?",
                  "Почему заявок много, а продаж мало?",
                  "Кто отвечает за общий результат?",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="text-gray-400 text-sm font-mono mt-0.5 flex-shrink-0 w-5">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-gray-300 text-base xl:text-lg leading-snug">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-lime-400 border border-transparent p-5 sm:p-7 lg:p-8 rounded-[2rem] lg:grid lg:row-span-7 lg:grid-rows-subgrid">
              <p className="text-base font-semibold uppercase tracking-[0.12em] text-black/50 mb-4 lg:mb-1">Как я решаю эти задачи</p>
              <div className="space-y-3 lg:contents lg:space-y-0">
                {[
                  "Свожу расходы, заявки и продажи в один отчёт",
                  "Сравниваю затраты на клиента и окупаемость",
                  "Сверяю расходы и заявки по каналам за месяц",
                  "Ставлю задачи команде и проверяю выполнение",
                  "Ищу причины отказов в записях звонков",
                  "Лично отвечаю за результат маркетинга",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <svg className="w-5 h-5 text-black flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <p className="text-black text-base xl:text-lg leading-snug font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12">
            <BtnLime href={telegramLink} className="px-8 py-4 text-base sm:text-lg">
              Обсудить задачи
            </BtnLime>
          </div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section className={`${SECTION_PAD} bg-[#050505] text-white`}>
        <Decor variant="glowL" />
        <div className={WRAP}>
          <EyebrowDark>Обо мне</EyebrowDark>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-7 sm:mb-10">
            Мой опыт в маркетинге
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              <ImageWithFallback
                src={exampleImage}
                alt="Евгений Дроздовский"
                className="w-full max-w-sm sm:max-w-full mx-auto aspect-[4/5] object-cover rounded-[2rem] shadow-2xl ring-1 ring-lime-400/30"
              />
            </div>

            <div>
              <div className="inline-block bg-lime-400 text-black text-sm font-semibold uppercase tracking-[0.12em] px-4 py-2 rounded-full mb-6">
                Евгений Дроздовский
              </div>

              <div className="space-y-5 text-base sm:text-lg text-gray-300 leading-relaxed">
                <p>Больше 11 лет руковожу маркетингом.</p>
                <p>С 2024 по 2025 год работал директором по маркетингу Глобального университета Рыбакова и МФТИ.</p>
                <p>С 2019 по 2023 год руководил маркетингом бизнес-клубов «Атланты» и Club500.</p>
                <p>Работал в образовательных проектах, медицине, B2B и рекламных агентствах.</p>
                <p>Руководил командами из 15 и более специалистов разных направлений.</p>
                <p>Запускал маркетинг с нуля и перестраивал работу команды по мере роста бизнеса.</p>
                <p>Окончил экономический университет ASEM по специальности «Маркетинг». Состою в EUA.</p>

                <div className="glass text-white p-6 rounded-2xl mt-6">
                  <p className="text-base sm:text-lg font-medium">
                    В работе использую искусственный интеллект. За решения по стратегии, бюджету и работе команды отвечаю лично.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <BtnLime href={telegramLink} className="px-8 py-4 text-base sm:text-lg w-full sm:w-auto">
                  Записаться на консультацию
                </BtnLime>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROJECTS ─── */}
      <section id="specialization" className={`scroll-mt-16 md:scroll-mt-10 ${SECTION_PAD} bg-lime-400 text-black pb-48 sm:pb-56`}>
        <div aria-hidden className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full border-[70px] border-black/10 pointer-events-none"></div>
        <div className={WRAP}>
          <span className="inline-block mb-6 px-4 py-1.5 rounded-lg bg-black text-lime-400 -rotate-2 text-xs sm:text-sm font-bold uppercase tracking-[0.14em]">Специализация</span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-7 sm:mb-10">
            С какими проектами работаю
          </h2>

          <div className="divide-y divide-black/15">
            {[
              { n: "01", title: "Бизнес-клубы", note: "членство, мероприятия, работа с сообществом" },
              { n: "02", title: "MBA, EMBA, магистратура", note: "образовательные программы с высоким чеком" },
              { n: "03", title: "Авторские образовательные программы", note: "до 5 млн ₽ за программу" },
              { n: "04", title: "Маркетинговый консалтинг", note: "B2B, проектные продажи" },
              { n: "05", title: "Частные школы и детские сады", note: "длительный выбор программы и места обучения" },
              { n: "06", title: "Программы с высоким чеком", note: "сложный продукт, требующий доверия" },
            ].map((item) => (
              <div
                key={item.n}
                className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-6 sm:py-7 hover:pl-2 transition-all duration-200"
              >
                <span className="text-sm text-black/40 font-mono flex-shrink-0 w-8">{item.n}</span>
                <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-black group-hover:text-white transition-colors duration-200 flex-1">
                  {item.title}
                </span>
                <span className="text-base text-black/60 sm:text-right">{item.note}</span>
              </div>
            ))}
          </div>

          <div className="mt-7 pt-5 border-t border-black/15">
            <p className="text-lg sm:text-xl text-black/70 leading-relaxed">
              В таких проектах клиенту нужно время, чтобы принять решение. Поэтому я планирую, что показать ему после первого контакта и как поддерживать связь до покупки.
            </p>
          </div>
        </div>
        <Ribbon className="bottom-24 sm:bottom-28 -rotate-3" />
        <Ribbon className="reverse-band bottom-6 rotate-2 opacity-90" />
      </section>

      {/* ─── WHAT UNITES MY EXPERIENCE + CUSTOMER JOURNEY ─── */}
      <section className={`${SECTION_PAD} bg-[#050505] text-white`}>
        <Decor variant="ring" />
        <div className={WRAP}>
          <EyebrowDark>Работа с воронкой</EyebrowDark>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Как клиент приходит к покупке
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 mb-7 sm:mb-10">
            Разбираю каждый этап, чтобы понять, где клиент останавливается и что мешает ему купить.
          </p>

          {/* Customer Journey */}
          <div className="mb-8 sm:mb-10 pb-2">
            <div className="journey-track flex flex-wrap justify-center items-start gap-y-5 lg:flex-nowrap w-full">
              {journeySteps.map((step, i) => (
                <div key={i} className={`flex items-center w-1/2 min-[420px]:w-1/3 md:w-1/5 lg:w-auto ${i < journeySteps.length - 1 ? "lg:flex-1" : ""}`}>
                  <div className="flex flex-col items-center shrink-0 w-full lg:w-[148px]">
                    <div className={`w-10 h-10 lg:w-14 lg:h-14 rounded-full flex items-center justify-center font-bold text-base shrink-0 mb-2 lg:mb-4 ${
                      i === 0
                        ? "bg-white text-black"
                        : i === journeySteps.length - 1
                        ? "bg-lime-400 text-black"
                        : "glass text-white"
                    }`}>
                      {i === 0 ? "A" : i === journeySteps.length - 1 ? "B" : String(i)}
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-white text-center leading-tight mb-1 text-balance">{step.label}</p>
                    <p className="text-[13px] sm:text-sm text-gray-400 text-center leading-snug px-1 text-balance">{step.sub}</p>
                  </div>
                  {i < journeySteps.length - 1 && (
                    <div className="journey-link hidden lg:flex items-center flex-1 relative" style={{ marginTop: -50 }}>
                      <div className="h-px bg-gradient-to-r from-gray-600 to-gray-500 w-full"></div>
                      <svg className="w-4 h-4 text-gray-500 absolute right-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-8">
              После первой продажи смотрю, какие клиенты возвращаются и как часто покупают снова.
            </p>
          </div>

          {/* Zones */}
          <div className="glass rounded-[2rem] p-5 sm:p-8 lg:p-10">
            <h3 id="responsibilities" className="text-base font-semibold uppercase tracking-[0.12em] text-gray-400 mb-8">Зоны ответственности</h3>
            <ol aria-labelledby="responsibilities" className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                "Определяю цели маркетинга",
                "Выбираю целевые сегменты",
                "Формулирую позиционирование",
                "Разрабатываю стратегию",
                "Планирую запуск продуктов",
                "Планирую бюджет",
                "Распределяю расходы по каналам",
                "Прогнозирую число заявок",
                "Контролирую стоимость привлечения клиента",
                "Оцениваю окупаемость маркетинга",
                "Формирую команду",
                "Распределяю ответственность",
                "Ставлю задачи подрядчикам",
                "Согласую с отделом продаж критерии целевой заявки",
                "Разбираю с командой отклонения от плана",
              ].map((item, i) => (
                <li key={item} className="flex items-start sm:flex-col gap-3 rounded-2xl bg-white/5 border border-white/10 p-4">
                  <span aria-hidden="true" className="font-mono text-sm text-lime-400 shrink-0 whitespace-nowrap w-[2ch]">{String(i + 1).padStart(2, "0")}</span>
                  <span lang="ru" className="text-base leading-snug text-gray-200 min-w-0 text-pretty hyphens-none">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="services" className={`scroll-mt-16 md:scroll-mt-10 ${SECTION_PAD} bg-[#050505] text-white`}>
        <Decor variant="glow" />
        <div className={WRAP}>
          <EyebrowDark>Что я делаю</EyebrowDark>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-7 sm:mb-10">Услуги</h2>

          <div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-5 mb-8">
              {[
                { title: "Запуск и продвижение продукта", items: [
                  "Маркетинговая стратегия", "Вывод продукта на рынок", "Стратегия коммуникаций",
                  "Брендбук и дизайн", "Презентации для продаж",
                ] },
                { title: "Привлечение клиентов", items: [
                  "Разработка сайта", "Запуск SEO-блога", "Контент-план",
                  "Привлечение заявок", "Анализ рекламных каналов",
                ] },
                { title: "Продажи и работа с командой", items: [
                  "Анализ воронки продаж", "Серии писем и вебинары",
                  "Консультации по маркетингу и бизнесу", "Менторство", "Личное наставничество",
                ] },
              ].map(({ title, items }) => (
                <div key={title} className="lg:grid lg:row-span-6 lg:grid-rows-subgrid lg:gap-y-2">
                  <h3 className="font-semibold text-lg text-lime-400 mb-3 lg:mb-1">{title}</h3>
                  <ul className="grid gap-2 sm:grid-cols-2 lg:contents">
                    {items.map(item => (
                      <li key={item} className="glass flex items-center gap-3 px-5 py-3 rounded-full">
                        <span aria-hidden="true" className="w-1.5 h-1.5 bg-lime-400 rounded-full shrink-0" />
                        <span className="text-base text-gray-200 leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <BtnLime href={telegramLink} className="px-8 py-4 text-base sm:text-lg">
              Обсудить сотрудничество
            </BtnLime>
          </div>
        </div>
      </section>

      {/* ─── COMPANIES ─── */}
      <section className={`${SECTION_PAD} bg-[#050505]`}>
        <div className={`${WRAP} bg-white text-black rounded-[2rem] p-8 sm:p-12 lg:p-14`}>
          <Eyebrow>Опыт</Eyebrow>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-7 sm:mb-10">Компании, где я работал</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {[
              { logo: globalUniversityLogo, alt: "Global University by Rybakov", zoom: true },
              { logo: club500Logo, alt: "Club 500", size: "scale-[0.74]" },
              { logo: atlantyLogo, alt: "Атланты" },
              { logo: mriyaLogo, alt: "MRIYA Resort & Spa" },
              { logo: skillzLogo, alt: "SKILLZ" },
              { logo: tochnoLogo, alt: "Точно" },
              { logo: rybakovPlayschoolLogo, alt: "Rybakov Playschool", size: "scale-[0.79]" },
              { logo: cvetuikiLogo, alt: "Цветники.ру", size: "scale-[0.75]" },
              { logo: barkinwoodLogo, alt: "Barkinwood" },
              { logo: villacarteGroupLogo, alt: "Villacarte Group", zoom: true },
            ].map((company, i) => (
              <div key={i} className="group flex items-center justify-center h-32 sm:h-40 p-4 overflow-hidden rounded-2xl border border-black/10 bg-white hover:border-lime-400 transition-colors">
                <ImageWithFallback
                  src={company.logo}
                  alt={company.alt}
                  className={`w-full h-full object-contain grayscale ${"zoom" in company && company.zoom ? "scale-[1.7]" : company.size ?? ""} group-hover:grayscale-0 transition-all duration-300`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CASES ─── */}
      <section id="cases" className={`scroll-mt-16 md:scroll-mt-10 ${SECTION_PAD} bg-[#050505] text-white`}>
        <Decor variant="ring" />
        <div className={WRAP}>
          <EyebrowDark>Портфолио</EyebrowDark>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-7 sm:mb-10">Кейсы</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {[
              {
                title: "Глобальный университет Рыбакова: запустить университет и его программы с нуля",
                link: "https://buildin.ai/share/b59d8770-ae59-453e-89bf-4acbd566d4e2?code=ETH9QT",
              },
              {
                title: "Антикризисный перезапуск маркетинга бизнес-клуба «Атланты»",
                link: "https://buildin.ai/share/d1fa95f1-2576-4ffa-983d-f13c7a616ba5?code=ETH9QT",
              },
              {
                title: "Бизнес-выезд в Карелию с Игорем Стояновым и клубом «Эквиум»",
                link: "https://buildin.ai/share/998a3afb-c8bf-48a6-a574-c4730e8798ce",
              },
              {
                title: "Построение комплексной маркетинговой системы для b2b-компании",
                link: "https://buildin.ai/share/6a7ff3b0-3a67-4964-8774-d4305fa43acf?code=ETH9QT",
              },
              {
                title: "MRIYA LIFE - Международный Форум Активного Долголетия",
                link: "https://buildin.ai/share/dfc29daa-c73e-4f07-a1f4-29f9be275445?code=ETH9QT",
              },
              {
                title: "Образовательная платформа. Как построить маркетинговую систему там, где её никогда не было",
                link: "https://buildin.ai/share/542da00c-58ed-4409-8ae9-32e543c0d0bb",
              },
            ].map((item, i) => (
              <div key={i} className="group glass rounded-[2rem] p-8 sm:p-10">
                <span className="text-sm text-gray-500 font-mono">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight mt-3 mb-6">
                  {item.title}
                </h3>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base font-semibold text-white border-b-2 border-lime-400 pb-0.5 hover:text-lime-400 transition-colors duration-200"
                >
                  Изучить кейс
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PARTNERS ─── */}
      <section className={`${SECTION_PAD} bg-[#050505] text-white`}>
        <Decor variant="arcs" />
        <div className={WRAP}>
          <EyebrowDark>Партнерство</EyebrowDark>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-7 sm:mb-10">
            Совместные вебинары и мероприятия
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { logo: demisGroupLogo, alt: "Demis Group" },
              { logo: megafonLogo, alt: "МегаФон" },
              { logo: theBellLogo, alt: "The Bell" },
              { logo: neskuchneyeFinansyLogo, alt: "Нескучные финансы" },
              { logo: skolkovoLogo, alt: "SKOLKOVO" },
              { logo: eyLogo, alt: "EY" },
              { logo: sfEducationLogo, alt: "SF EDUCATION" },
              { logo: sberUniversityLogo, alt: "СБЕР УНИВЕРСИТЕТ" },
            ].map((partner, i) => (
              <div key={i} className="group">
                <div className="bg-white p-6 sm:p-8 rounded-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center min-h-[150px] sm:min-h-[200px]">
                  <ImageWithFallback
                    src={partner.logo}
                    alt={partner.alt}
                    className="w-full max-h-20 sm:max-h-28 object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SYSTEM BUILDING ─── */}
      <section className={`${SECTION_PAD} bg-[#050505] text-white`}>
        <Decor variant="glowL" />
        <div className={WRAP}>
          <EyebrowDark>Формат работы</EyebrowDark>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            Что я делаю за <span className="text-lime-400">3 месяца</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 mb-7 sm:mb-10">
            Я выстраиваю работу отдела маркетинга так, чтобы через три месяца ваши специалисты могли вести её самостоятельно.
          </p>

          <div className="glass rounded-[2rem] p-8 sm:p-10 lg:p-12">
            <p className="text-lg sm:text-xl text-gray-300 mb-10">
              Начинаю со стратегии и бюджета. Затем разбираю, как заявки переходят в продажи и кто отвечает за каждый этап.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              {[
                "Определяю, сколько стоит привлечение клиента и какие каналы окупаются",
                "Настраиваю аналитику от первого контакта до оплаты",
                "Распределяю задачи и ответственность внутри команды",
                "Согласую задачи с подрядчиками и проверяю результаты",
                "Подбираю инструменты и автоматизирую повторяющиеся задачи",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-lime-400 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-black font-bold text-sm">{i + 1}</span>
                  </div>
                  <span className="text-white text-base sm:text-lg">{item}</span>
                </div>
              ))}
            </div>

            <div className="bg-lime-400 p-6 sm:p-8 rounded-2xl">
              <p className="text-black text-base sm:text-lg font-medium leading-relaxed">
                К концу третьего месяца ваша команда сможет оценивать результаты по каналам, планировать расходы и контролировать работу подрядчиков.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <BtnLime href={telegramLink} className="px-10 py-4 text-lg font-bold">
              Обсудить проект
            </BtnLime>
          </div>
        </div>
      </section>

      {/* ─── RESULTS ─── */}
      <section className={`${SECTION_PAD} bg-[#050505] text-white`}>
        <Decor variant="glow" />
        <div className={WRAP}>
          <EyebrowDark>Кейсы</EyebrowDark>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-7 sm:mb-10">Результаты для бизнеса</h2>

          <div className="grid gap-6 sm:gap-8">
            {[
              {
                title: "Как оценить окупаемость рекламы",
                problem: "Данные по заявкам из разных источников расходились. Руководству было трудно решить, на какие каналы выделить бюджет.",
                actions: [
                  "Внедрил сквозную аналитику",
                  "Настроил сбор данных по UTM-меткам",
                  "Синхронизировал CRM с рекламными кабинетами и коллтрекингом",
                  "Собрал в одном отчёте расходы на рекламу и данные о доходе от клиентов за всё время работы с ними",
                ],
                result: "Руководители в реальном времени видят стоимость привлечения клиента и окупаемость вложений по каналам. По этим данным можно решить, где сократить расходы.",
              },
              {
                title: "Как повысить конверсию заявок в продажи",
                problem: "Реклама приводила много заявок, но до покупки доходили единицы.",
                actions: [
                  "Провёл когортный анализ лидов",
                  "Прослушал звонки и встречи менеджеров",
                  "Определил, что общего в поведении клиентов, которые совершили покупку",
                  "Исключил неэффективные каналы и усилил те, которые приводили покупателей",
                ],
                result: "При той же стоимости заявки конверсия в продажу выросла в несколько раз.",
              },
              {
                title: "Как сократить срок сделки",
                problem: "На привлечение клиента уходило слишком много денег. От первого обращения до оплаты проходили недели.",
                actions: [
                  "Составил карту пути клиента",
                  "Определил, на каких этапах компания теряла клиентов",
                  "Подключил рассылки, вебинары, контент и повторную рекламу",
                  "Перестроил воронку в CRM и отключил неэффективные каналы",
                ],
                result: "Срок сделки сократился. Стоимость привлечения клиента снизилась, а окупаемость маркетинга выросла.",
              },
            ].map((cs, i) => (
              <div key={i} className="glass rounded-[2rem] p-8 lg:p-12">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-10 bg-lime-400 rounded-xl flex items-center justify-center text-black font-bold">
                    {i + 1}
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-white">{cs.title}</h3>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.12em] text-red-400 mb-3">Проблема</p>
                    <p className="text-base text-gray-300 leading-relaxed">{cs.problem}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gray-400 mb-3">Что я сделал</p>
                    <ul className="space-y-2">
                      {cs.actions.map((a, ai) => (
                        <li key={ai} className="flex items-start gap-2 text-base text-gray-300">
                          <div className="w-1.5 h-1.5 bg-lime-400 rounded-full mt-2 flex-shrink-0"></div>
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-lime-400/10 rounded-2xl p-5 border-l-4 border-lime-400">
                    <p className="text-sm font-semibold uppercase tracking-[0.12em] text-lime-400 mb-3">Результат</p>
                    <p className="text-base text-lime-100 leading-relaxed">{cs.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <BtnLime href={telegramLink} className="px-8 py-4 text-base sm:text-lg">
              Обсудить мою задачу
            </BtnLime>
          </div>
        </div>
      </section>

      {/* ─── CONTENT ─── */}
      <section className={`${SECTION_PAD} bg-[#050505] text-white`}>
        <Decor variant="ring" />
        <div className={WRAP}>
          <EyebrowDark>Материалы</EyebrowDark>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-7 sm:mb-10">Эфиры, мастер-классы и статьи</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "Использование искусственного интеллекта для ускорения бизнес-процессов",
                type: "Эфир",
                link: "https://vkvideo.ru/video-226857484_456239054",
                preview: "./media/team.webp",
              },
              {
                title: "Как собрать сильную маркетинговую команду: роли, найм и зоны ответственности",
                type: "Мастер-класс",
                link: "https://vkvideo.ru/video-226857484_456239044",
                preview: "./media/brand.webp",
              },
              {
                title: "Личный бренд в 2025 году - это не аватарка и не логотип",
                type: "Эфир",
                link: "https://t.me/shirmasters/1361",
                preview: "./media/ai.webp",
              },
              {
                title: "Marketing 360: контент-завод и воронки. Особенности маркетинга бизнес-клуба «Атланты»",
                type: "Статья",
                link: "https://vc.ru/marketing/671375-marketing-360-kontent-zavod-i-voronki-osobennosti-marketinga-biznes-kluba-atlanty?comments",
                preview: "./media/workshop.webp",
              },
              {
                title: "Маркетинг сообществ: инструменты и особенности продвижения",
                type: "Статья",
                link: "https://atlanty.ru/media/marketing-soobshchestv-instrumenty-i-osobennosti-prodvizheniya/",
                preview: "./media/community.webp",
              },
            ].map((content, i) => (
              <div key={i} className="group">
                <div className="glass rounded-[2rem] overflow-hidden h-full flex flex-col">
                  <a href={content.link} target="_blank" rel="noopener noreferrer" className="block relative aspect-video overflow-hidden">
                    <ImageWithFallback
                      src={content.preview}
                      alt={content.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {content.type !== "Статья" && (
                      <div className="absolute inset-0 flex items-end justify-end p-4 group-hover:bg-black/10 transition-colors duration-300">
                        <div className="w-10 h-10 bg-lime-400 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                          <svg className="w-5 h-5 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        </div>
                      </div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center bg-black/80 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {content.type}
                      </span>
                    </div>
                  </a>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <h3 className="text-base sm:text-lg font-bold text-white mb-4 leading-snug flex-1">
                      {content.title}
                    </h3>
                    <a
                      href={content.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-lime-400 hover:bg-lime-300 text-black px-5 py-2.5 rounded-full font-semibold transition-all duration-200 hover:scale-105 text-sm w-full justify-center"
                    >
                      <span>{content.type === "Статья" ? "Читать" : "Смотреть"}</span>
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
            <div className="glass rounded-[2rem] p-8 flex flex-col justify-center items-start gap-6 bg-black/40">
              <p className="text-xl sm:text-2xl font-bold text-white leading-snug">Хотите обсудить свой проект?</p>
              <BtnLime href={telegramLink} className="px-8 py-4 text-base sm:text-lg">
                Написать в Telegram
              </BtnLime>
            </div>
          </div>

        </div>
      </section>

      <section id="materials" aria-labelledby="materials-title" className={`${SECTION_PAD} bg-white text-black`}>
        <div className={WRAP}>
          <h2 id="materials-title" className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-10 sm:mb-14">Полезные материалы</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {[
              { title: "Шаблон для отслеживания показателей рекламы", format: "Excel", href: "https://drive.google.com/drive/folders/15MZBlJCQ_QajeKujvZ3aKGiun37Ee7TV?usp=sharing" },
              { title: "27 сервисов для SMM-специалистов", format: "PDF", href: "https://drive.google.com/file/d/1VnQG--UGG92DHmYZ_P3iK4KmdM1xrgUW/view?usp=sharing" },
              { title: "6 способов привлечь клиентов без бюджета на маркетинг", format: "PDF", href: "https://drive.google.com/file/d/19OWW2djVcTFE55CS5UYzXx6wMKxp3RHH/view?usp=share_link" },
              { title: "10 вещей, которые портят ваш маркетинг", format: "PDF", href: "https://drive.google.com/file/d/1x9O7YcGGiq-hUUeB68oD9NRryVbpEZpg/view?usp=share_link" },
            ].map(({ title, format, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                className="group flex flex-col items-start gap-6 rounded-[2rem] border border-black/15 bg-neutral-50 p-6 sm:p-8 transition-colors hover:border-lime-500 focus-visible:outline-2 focus-visible:outline-black">
                <span className="rounded-full bg-black text-white text-sm font-medium px-3 py-1">{format}</span>
                <h3 className="text-xl sm:text-2xl font-bold leading-tight flex-1">{title}</h3>
                <span className="inline-flex items-center gap-3 text-sm font-semibold">
                  <span className="flex items-center justify-center w-9 h-9 rounded-full bg-lime-400 transition-transform group-hover:scale-110" aria-hidden="true">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 19 19 5M6 5h13v13" /></svg>
                  </span>
                  {format === "Excel" ? "Открыть папку с шаблоном" : "Открыть PDF"}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STRATEGIC SESSION ─── */}
      <section id="strategy" className={`scroll-mt-16 md:scroll-mt-10 ${SECTION_PAD} bg-[#050505] text-white`}>
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-30">
          <Decor variant="arcs" />
          <Decor variant="glow" />
        </div>
        <div className={WRAP}>
          <EyebrowDark>Первый шаг</EyebrowDark>
          <p className="text-xl sm:text-2xl text-white mb-4">На встрече я разберу, где вы теряете клиентов и что стоит изменить в первую очередь.</p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-7 sm:mb-10">
            Стратегическая консультация
          </h2>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-14">
            <div>
              <p className="text-base sm:text-lg text-gray-200 mb-6">За 1,5 часа я разберу с вами четыре вопроса.</p>
              <div className="space-y-4">
                {[
                  "Как сейчас устроен ваш маркетинг?",
                  "Какие каналы приводят покупателей?",
                  "На каком этапе вы теряете потенциальных клиентов?",
                  "Какие изменения могут сильнее всего повлиять на продажи?",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-7 h-7 bg-lime-400 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-white text-base sm:text-lg leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass rounded-[2rem] p-8">
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                К концу встречи я составлю план действий. Объясню, какие задачи стоит решить сначала и как они повлияют на продажи. Вы сможете выполнить его со своей командой или продолжить работу со мной.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
            <div>
              <p className="text-base text-gray-300 uppercase tracking-[0.12em] font-medium mb-1">Стоимость</p>
              <p className="text-lime-400 text-4xl font-bold">15 000 ₽</p>
            </div>
            <BtnLime href={strategicLink} className="px-8 py-4 text-base sm:text-lg font-bold w-full sm:w-auto">
              Записаться на стратегический разбор
            </BtnLime>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className={`py-7 px-6 sm:px-10 lg:px-16 bg-[#050505] border-t border-lime-400/30 text-white`}>
        <div className={`${WRAP} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6`}>
          <div>
            <p className="font-bold text-xl">Евгений Дроздовский</p>
            <p className="text-gray-400 text-base mt-1">Внешний директор по маркетингу</p>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-3">
            <BtnLime href={telegramLink} className="px-6 py-3 text-base">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              Написать в Telegram
            </BtnLime>
            <p className="text-gray-400 text-sm sm:text-right text-pretty">&copy; Все права защищены. 2026 ИП Дроздовский. <span className="whitespace-nowrap">ИНН 772670999755</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
