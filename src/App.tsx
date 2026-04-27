import { type CSSProperties, type FormEvent, type MouseEvent, useEffect, useState } from "react";
import {
  ArrowRight,
  Banknote,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronRight,
  CircleCheck,
  CreditCard,
  FileText,
  Gavel,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Images,
  Landmark,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";

type NavItem = {
  label: string;
  path: string;
};

type Project = {
  title: string;
  text: string;
  path: string;
  action: string;
  image: string;
  icon: LucideIcon;
};

const navItems: NavItem[] = [
  { label: "O fundacji", path: "/o-fundacji" },
  { label: "Wolontariat", path: "/wolontariat" },
  { label: "Wesprzyj nas", path: "/wesprzyj-nas" },
  { label: "Współpraca", path: "/wspolpraca" },
  { label: "Projekt antyrakowy", path: "/projekt-antyrakowy" },
  { label: "Pomoc dla ofiar wojny", path: "/pomoc-dla-ofiar-wojny" },
  { label: "Aukcja", path: "/aukcja" },
  { label: "Imprezy charytatywne", path: "/imprezy-charytatywne" },
  { label: "Duchowość", path: "/duchowosc" },
  { label: "Warsztaty artystyczne", path: "/warsztaty-artystyczne" },
];

const primaryNavItems = navItems.slice(0, 5);
const moreNavItems = navItems.slice(5);

const routePaths = new Set(["/", ...navItems.map((item) => item.path)]);

const hashRedirects: Record<string, string> = {
  "#main": "/",
  "#o-fundacji": "/o-fundacji",
  "#wolontariat": "/wolontariat",
  "#wesprzyj": "/wesprzyj-nas",
  "#wspolpraca": "/wspolpraca",
  "#projekt-antyrakowy": "/projekt-antyrakowy",
  "#pomoc-wojna": "/pomoc-dla-ofiar-wojny",
  "#aukcja": "/aukcja",
  "#imprezy": "/imprezy-charytatywne",
  "#duchowosc": "/duchowosc",
  "#warsztaty": "/warsztaty-artystyczne",
};

const heroImage =
  "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1600&q=82";

const supportAreas = [
  {
    title: "Edukacja i rozwój",
    text: "Warsztaty, korepetycje, spotkania i bezpieczne miejsca do nauki dla dzieci, młodzieży i dorosłych.",
    icon: GraduationCap,
  },
  {
    title: "Aktywność społeczna",
    text: "Łączymy osoby, szkoły, parafie, firmy i lokalnych liderów wokół działań, które mają widoczny efekt.",
    icon: UsersRound,
  },
  {
    title: "Pomoc w kryzysie",
    text: "Szybkie zbiórki, paczki, wsparcie psychiczne i praktyczna pomoc dla rodzin dotkniętych chorobą lub wojną.",
    icon: HandHeart,
  },
  {
    title: "Kultura i duchowość",
    text: "Tworzymy spokojne przestrzenie spotkania: modlitwa, rozmowa, sztuka, muzyka i działania wspólnotowe.",
    icon: BookOpen,
  },
];

const featuredProjects: Project[] = [
  {
    title: "Opieka w chorobie nowotworowej",
    text: "Profilaktyka, konsultacje, transport i spokojna obecność dla rodzin w trakcie leczenia.",
    path: "/projekt-antyrakowy",
    action: "Poznaj zakres pomocy",
    image:
      "https://images.unsplash.com/photo-1579154341098-e4e158cc7f55?auto=format&fit=crop&w=1200&q=82",
    icon: HeartPulse,
  },
  {
    title: "Rodziny po doświadczeniu wojny",
    text: "Paczki, materiały szkolne i pomoc w codziennym powrocie do stabilności.",
    path: "/pomoc-dla-ofiar-wojny",
    action: "Zobacz potrzeby",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=82",
    icon: HandHeart,
  },
  {
    title: "Aukcja rzeczy z historią",
    text: "Przekazane przedmioty, usługi i spotkania zamieniają się w finansowanie konkretnych działań.",
    path: "/aukcja",
    action: "Weź udział",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=82",
    icon: Gavel,
  },
];

const impactMetrics = [
  { value: "86", label: "akcji społecznych i edukacyjnych" },
  { value: "1240", label: "osób objętych pomocą lub warsztatami" },
  { value: "73", label: "wolontariuszy w stałym kontakcie" },
  { value: "19", label: "kampanii z partnerami i darczyńcami" },
];

const currentActions = [
  {
    date: "maj",
    title: "Zbiórka szkolna i terapeutyczna",
    text: "Kompletujemy pakiety edukacyjne, materiały plastyczne i dofinansowanie konsultacji.",
  },
  {
    date: "czerwiec",
    title: "Koncert i spotkanie darczyńców",
    text: "Kameralne wydarzenie z raportem z działań, aukcją i rozmowami o kolejnych projektach.",
  },
  {
    date: "lipiec",
    title: "Letnie warsztaty twórcze",
    text: "Cykl zajęć artystycznych dla dzieci i młodzieży potrzebujących bezpiecznego rytmu wakacji.",
  },
];

const testimonials = [
  {
    quote:
      "Najważniejsze było dla nas to, że pomoc przyszła spokojnie i konkretnie. Wiedzieliśmy, kto odpowiada za akcję i na co idą środki.",
    name: "Rodzina objęta programem wsparcia",
  },
  {
    quote:
      "Fundacja umie połączyć serce z porządkiem organizacyjnym. To dla partnerów ogromna różnica.",
    name: "Partner lokalnej kampanii",
  },
];

function getInitialPath() {
  if (typeof window === "undefined") {
    return "/";
  }

  const hashPath = hashRedirects[window.location.hash];
  if (hashPath) {
    window.history.replaceState({}, "", hashPath);
    return hashPath;
  }

  return routePaths.has(window.location.pathname) ? window.location.pathname : "/";
}

function App() {
  const [currentPath, setCurrentPath] = useState(getInitialPath);

  useEffect(() => {
    function handlePopState() {
      setCurrentPath(routePaths.has(window.location.pathname) ? window.location.pathname : "/");
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [currentPath]);

  function navigate(path: string) {
    if (path === currentPath) {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      return;
    }

    window.history.pushState({}, "", path);
    setCurrentPath(path);
  }

  function handleShellClick(event: MouseEvent<HTMLDivElement>) {
    const anchor = (event.target as HTMLElement).closest("a");
    if (!anchor) {
      return;
    }

    const url = new URL(anchor.href);
    if (url.pathname === window.location.pathname && url.hash) {
      return;
    }

    if (url.origin !== window.location.origin || !routePaths.has(url.pathname)) {
      return;
    }

    event.preventDefault();
    navigate(url.pathname);
  }

  return (
    <div onClick={handleShellClick}>
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>
      <SiteHeader currentPath={currentPath} />
      <main id="main">{renderPage(currentPath)}</main>
      <SiteFooter />
      <MobileDonationBar />
    </div>
  );
}

function renderPage(path: string) {
  switch (path) {
    case "/o-fundacji":
      return <FoundationPage />;
    case "/wolontariat":
      return <VolunteerPage />;
    case "/wesprzyj-nas":
      return <DonatePage />;
    case "/wspolpraca":
      return <CollaborationPage />;
    case "/projekt-antyrakowy":
      return <CancerProjectPage />;
    case "/pomoc-dla-ofiar-wojny":
      return <WarHelpPage />;
    case "/aukcja":
      return <AuctionPage />;
    case "/imprezy-charytatywne":
      return <EventsPage />;
    case "/duchowosc":
      return <SpiritualityPage />;
    case "/warsztaty-artystyczne":
      return <WorkshopsPage />;
    default:
      return <HomePage />;
  }
}

function SiteHeader({ currentPath }: { currentPath: string }) {
  const [open, setOpen] = useState(false);
  const moreActive = moreNavItems.some((item) => item.path === currentPath);

  useEffect(() => {
    setOpen(false);
  }, [currentPath]);

  return (
    <header className="site-header">
      <div className="header-shell">
        <a className="brand" href="/" aria-label="Fundacja Harmoniusz, strona główna">
          <span className="brand-mark" aria-hidden="true">
            H
          </span>
          <span>
            <span className="brand-name">Harmoniusz</span>
            <span className="brand-detail">Fundacja edukacji i aktywności społecznej</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Główna nawigacja">
          {primaryNavItems.map((item) => (
            <a
              key={item.path}
              href={item.path}
              aria-current={currentPath === item.path ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
          <details className="more-menu">
            <summary aria-current={moreActive ? "page" : undefined}>Więcej</summary>
            <div className="more-menu-panel">
              {moreNavItems.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  aria-current={currentPath === item.path ? "page" : undefined}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </details>
        </nav>

        <a className="donation-button header-donation" href="/wesprzyj-nas">
          <HandHeart aria-hidden="true" size={18} strokeWidth={1.8} />
          Przekaż darowiznę
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Zamknij menu" : "Otwórz menu"}
          aria-controls="mobile-menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" size={23} /> : <Menu aria-hidden="true" size={23} />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        aria-label="Nawigacja mobilna"
      >
        {navItems.map((item) => (
          <a key={item.path} href={item.path} aria-current={currentPath === item.path ? "page" : undefined}>
            {item.label}
          </a>
        ))}
        <a className="donation-button mobile-menu-donation" href="/wesprzyj-nas">
          Przekaż darowiznę
        </a>
      </nav>
    </header>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <MissionStrip />
      <HowWeHelp />
      <FeaturedProjects />
      <HomeDonationPrompt />
      <AuctionPreview />
      <EventsPreview />
      <TrustSection />
    </>
  );
}

function FoundationPage() {
  return (
    <>
      <PageHero
        kicker="O fundacji"
        title="Relacja, edukacja i pomoc prowadzone w sposób przejrzysty."
        text="Harmoniusz rozwija inicjatywy edukacyjne, społeczne, charytatywne i duchowe. Każde działanie ma mieć jasny cel, opiekuna i widoczny rezultat."
      />
      <FoundationSection />
      <TrustSection />
    </>
  );
}

function VolunteerPage() {
  return (
    <>
      <PageHero
        kicker="Wolontariat"
        title="Dołącz wtedy, gdy możesz dać czas, talent albo spokojną obecność."
        text="Wolontariat w Harmoniuszu jest prowadzony przez koordynatora. Zgłoszenie jest krótkie, a pierwsze zadanie dobieramy do Twoich możliwości."
        ctaLabel="Dołącz do wolontariatu"
        ctaPath="/wolontariat"
      />
      <VolunteerSection />
    </>
  );
}

function DonatePage() {
  return (
    <>
      <PageHero
        kicker="Wesprzyj nas"
        title="Najprostszy sposób pomocy: darowizna jednorazowa albo stała."
        text="Ta podstrona prowadzi darczyńcę bez rozpraszania: kwota, częstotliwość, metoda płatności i potwierdzenie e-mail."
        ctaLabel="Przejdź do formularza"
        ctaPath="#wesprzyj"
      />
      <DonationSection />
    </>
  );
}

function CollaborationPage() {
  return (
    <>
      <PageHero
        kicker="Współpraca"
        title="Partnerstwa dla firm, instytucji, sponsorów i mediów."
        text="Proponujemy współpracę opartą na konkretnym celu: finansowanie programu, patronat, usługi, wsparcie komunikacyjne albo wspólną akcję społeczną."
      />
      <CollaborationSection />
    </>
  );
}

function CancerProjectPage() {
  return (
    <>
      <PageHero
        kicker="Projekt antyrakowy"
        title="Pomoc, profilaktyka i obecność w czasie leczenia."
        text="Dedykowana kampania dla osób i rodzin mierzących się z diagnozą nowotworową. Komunikacja ma być emocjonalna, ale konkretna i wiarygodna."
        ctaLabel="Wesprzyj projekt"
        ctaPath="/wesprzyj-nas"
      />
      <CancerProjectSection />
    </>
  );
}

function WarHelpPage() {
  return (
    <>
      <PageHero
        kicker="Pomoc dla ofiar wojny"
        title="Pilne potrzeby, paczki, wsparcie rodzin i raporty z działań."
        text="Podstrona porządkuje pomoc humanitarną: co jest potrzebne, komu pomagamy i jak darczyńca może zareagować od razu."
        ctaLabel="Pomóż teraz"
        ctaPath="/wesprzyj-nas"
      />
      <WarHelpSection />
    </>
  );
}

function AuctionPage() {
  return (
    <>
      <PageHero
        kicker="Aukcja"
        title="Licytuj, przekaż przedmiot albo zaproponuj usługę."
        text="Aukcja ma osobną podstronę, bo jest jedną z ważnych ścieżek finansowania pomocy. Tutaj pokazujemy oferty, zasady i najbliższe terminy."
        ctaLabel="Weź udział w aukcji"
        ctaPath="/aukcja"
      />
      <AuctionSection />
    </>
  );
}

function EventsPage() {
  return (
    <>
      <PageHero
        kicker="Imprezy charytatywne"
        title="Wydarzenia, które zbierają społeczność wokół konkretnej pomocy."
        text="Zapowiedzi, krótkie podsumowania i możliwość dołączenia jako uczestnik, wolontariusz albo partner wydarzenia."
      />
      <EventsSection />
    </>
  );
}

function SpiritualityPage() {
  return (
    <>
      <PageHero
        kicker="Duchowość"
        title="Ciszej prowadzona przestrzeń spotkania, rozmowy i intencji."
        text="Duchowość pozostaje częścią tej samej identyfikacji, ale ma spokojniejszy rytm i mniej ekspresyjny układ."
      />
      <SpiritualitySection />
    </>
  );
}

function WorkshopsPage() {
  return (
    <>
      <PageHero
        kicker="Warsztaty artystyczne"
        title="Sztuka jako narzędzie rozwoju, rozmowy i bezpieczeństwa."
        text="Podstrona warsztatów opisuje dla kogo są zajęcia, jakie są terminy i jak zapisać uczestnika lub zgłosić wolontariusza."
      />
      <WorkshopsSection />
    </>
  );
}

function Hero() {
  return (
    <section className="hero section-band" aria-labelledby="hero-title">
      <div className="hero-copy reveal">
        <p className="kicker">Pomoc, edukacja, obecność</p>
        <h1 id="hero-title">Edukacja, pomoc i wspólnota, które działają.</h1>
        <p className="hero-lead">
          Fundacja Harmoniusz łączy edukację, aktywność społeczną, wolontariat i wsparcie
          humanitarne. Każda darowizna finansuje konkretne działania, które można nazwać,
          policzyć i opisać.
        </p>
        <div className="hero-actions" aria-label="Najważniejsze działania">
          <a className="donation-button hero-donation" href="/wesprzyj-nas">
            <HandHeart aria-hidden="true" size={20} strokeWidth={1.8} />
            Przekaż darowiznę
            <ArrowRight aria-hidden="true" size={18} strokeWidth={1.8} />
          </a>
          <a className="secondary-button" href="/wolontariat">
            Dołącz jako wolontariusz
          </a>
        </div>
        <div className="hero-trust-bar" aria-label="Obszary zaufania">
          <span>Wsparcie online</span>
          <span>Wolontariat</span>
          <span>Projekty społeczne</span>
        </div>
      </div>

      <div className="hero-visual reveal delay-1">
        <img
          src={heroImage}
          alt="Wolontariusze przygotowujący posiłki i paczki pomocowe podczas lokalnej akcji"
          width="1500"
          height="1000"
        />
      </div>
    </section>
  );
}

function PageHero({
  kicker,
  title,
  text,
  ctaLabel = "Przekaż darowiznę",
  ctaPath = "/wesprzyj-nas",
}: {
  kicker: string;
  title: string;
  text: string;
  ctaLabel?: string;
  ctaPath?: string;
}) {
  return (
    <section className="page-hero section-band">
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      <p>{text}</p>
      <a className="donation-button page-hero-cta" href={ctaPath}>
        {ctaLabel}
        <ArrowRight aria-hidden="true" size={18} />
      </a>
    </section>
  );
}

function MissionStrip() {
  return (
    <section className="mission-strip" aria-label="Misja fundacji">
      <p>
        Nasza misja: budować przestrzeń, w której edukacja, kultura, duchowość i pomoc
        społeczna pracują razem dla osób potrzebujących wsparcia, relacji i sprawczości.
      </p>
      <a href="/o-fundacji">
        Poznaj fundację
        <ChevronRight aria-hidden="true" size={18} />
      </a>
    </section>
  );
}

function HowWeHelp() {
  return (
    <section className="section section-asymmetric" aria-labelledby="jak-pomagamy">
      <SectionIntro
        kicker="Jak pomagamy"
        title="Mniej deklaracji, więcej dobrze poprowadzonych działań."
        text="Projektujemy pomoc tak, aby osoba potrzebująca wiedziała, z kim rozmawia, co otrzyma i kiedy może liczyć na kolejny krok."
      />
      <div className="help-layout">
        {supportAreas.map((area, index) => {
          const Icon = area.icon;
          return (
            <article className="help-item reveal" style={{ "--delay": `${index * 80}ms` } as CSSProperties} key={area.title}>
              <Icon aria-hidden="true" size={25} strokeWidth={1.7} />
              <div>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function FeaturedProjects() {
  return (
    <section className="section projects-section" aria-labelledby="projekty-title">
      <SectionIntro
        kicker="Projekty wyróżnione"
        title="Najpilniejsze obszary wsparcia są widoczne od razu."
        text="Każdy projekt ma jasny cel, koordynatora, potrzebę finansową i krótką drogę do działania."
      />
      <div className="project-grid">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.title} project={project} featured={index === 0} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const Icon = project.icon;

  return (
    <article className={`project-card ${featured ? "project-card-featured" : ""}`}>
      <div className="project-image">
        <img src={project.image} alt="" loading="lazy" width="1200" height="800" aria-hidden="true" />
      </div>
      <div className="project-content">
        <Icon aria-hidden="true" size={24} strokeWidth={1.7} />
        <h3>{project.title}</h3>
        <p>{project.text}</p>
        <a href={project.path}>
          {project.action}
          <ArrowRight aria-hidden="true" size={17} />
        </a>
      </div>
    </article>
  );
}

function HomeDonationPrompt() {
  return (
    <section className="section home-donation-prompt" aria-labelledby="home-donation-title">
      <div>
        <p className="kicker">Wesprzyj nas</p>
        <h2 id="home-donation-title">Darowizna jest najkrótszą drogą od intencji do działania.</h2>
      </div>
      <div className="home-donation-panel">
        <span>Najczęściej wybierane kwoty: 20 zł, 50 zł, 100 zł, 200 zł.</span>
        <a className="donation-button" href="/wesprzyj-nas">
          Przekaż darowiznę
          <ArrowRight aria-hidden="true" size={18} />
        </a>
      </div>
    </section>
  );
}

function DonationSection() {
  return (
    <section className="section donation-section" id="wesprzyj" aria-labelledby="donation-title">
      <div className="donation-lead">
        <p className="kicker">Wesprzyj nas</p>
        <h2 id="donation-title">Przekaż darowiznę</h2>
        <p>
          To najważniejsza ścieżka pomocy na stronie. Wybierz kwotę, częstotliwość i metodę.
          Formularz jest przygotowany pod BLIK, szybki przelew i płatność online.
        </p>
        <ul className="donation-uses" aria-label="Na co przeznaczamy środki">
          <li>
            <Check aria-hidden="true" size={18} />
            pakiety edukacyjne, materiały i transport
          </li>
          <li>
            <Check aria-hidden="true" size={18} />
            konsultacje, warsztaty i wsparcie rodzin
          </li>
          <li>
            <Check aria-hidden="true" size={18} />
            pilne akcje humanitarne i raportowanie działań
          </li>
        </ul>
      </div>
      <DonationForm />
    </section>
  );
}

function DonationForm() {
  const [amount, setAmount] = useState<20 | 50 | 100 | 200 | "custom">(50);
  const [customAmount, setCustomAmount] = useState("");
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [method, setMethod] = useState<"blik" | "transfer" | "online">("blik");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "ready">("idle");

  const resolvedAmount = amount === "custom" ? Number(customAmount) || 0 : amount;
  const canSubmit = resolvedAmount > 0 && status !== "submitting";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) {
      return;
    }
    setStatus("submitting");
    window.setTimeout(() => setStatus("ready"), 650);
  }

  return (
    <form className="donation-form" onSubmit={handleSubmit} aria-describedby="payment-note">
      <div>
        <span className="form-label">Kwota darowizny</span>
        <div className="amount-grid" role="group" aria-label="Wybierz kwotę darowizny">
          {[20, 50, 100, 200].map((value) => (
            <button
              key={value}
              type="button"
              className={amount === value ? "is-selected" : ""}
              aria-pressed={amount === value}
              onClick={() => setAmount(value as 20 | 50 | 100 | 200)}
            >
              {value} zł
            </button>
          ))}
          <button
            type="button"
            className={amount === "custom" ? "is-selected" : ""}
            aria-pressed={amount === "custom"}
            onClick={() => setAmount("custom")}
          >
            Inna kwota
          </button>
        </div>
      </div>

      {amount === "custom" && (
        <label className="field">
          <span>Wpisz kwotę</span>
          <input
            type="number"
            min="1"
            inputMode="numeric"
            value={customAmount}
            onChange={(event) => setCustomAmount(event.target.value)}
            placeholder="np. 150"
          />
        </label>
      )}

      <fieldset className="segmented-field">
        <legend>Częstotliwość</legend>
        <button
          type="button"
          className={frequency === "once" ? "is-selected" : ""}
          aria-pressed={frequency === "once"}
          onClick={() => setFrequency("once")}
        >
          Jednorazowo
        </button>
        <button
          type="button"
          className={frequency === "monthly" ? "is-selected" : ""}
          aria-pressed={frequency === "monthly"}
          onClick={() => setFrequency("monthly")}
        >
          Co miesiąc
        </button>
      </fieldset>

      <fieldset className="payment-methods">
        <legend>Metoda płatności</legend>
        <PaymentChoice active={method === "blik"} icon={Banknote} label="BLIK" onClick={() => setMethod("blik")} />
        <PaymentChoice
          active={method === "transfer"}
          icon={Landmark}
          label="Szybki przelew"
          onClick={() => setMethod("transfer")}
        />
        <PaymentChoice
          active={method === "online"}
          icon={CreditCard}
          label="Płatność online"
          onClick={() => setMethod("online")}
        />
      </fieldset>

      <div className="payment-trust" aria-label="Bezpieczeństwo i szybkość wpłaty">
        <span>
          <ShieldCheck aria-hidden="true" size={17} strokeWidth={1.8} />
          Bezpieczna płatność
        </span>
        <span>
          <Banknote aria-hidden="true" size={17} strokeWidth={1.8} />
          BLIK
        </span>
        <span>
          <Landmark aria-hidden="true" size={17} strokeWidth={1.8} />
          Szybki przelew
        </span>
      </div>

      <label className="field">
        <span>Adres e-mail do potwierdzenia</span>
        <input
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="twoj@email.pl"
          required
        />
        <small>Minimalny formularz, bez zakładania konta. Integracja płatności może zostać podłączona w tym miejscu.</small>
      </label>

      <button className="donation-submit" type="submit" disabled={!canSubmit}>
        {status === "submitting"
          ? "Przygotowujemy płatność"
          : resolvedAmount
            ? `Przekaż ${resolvedAmount} zł`
            : "Przekaż darowiznę"}
        <ArrowRight aria-hidden="true" size={19} />
      </button>

      <p className="payment-note" id="payment-note" aria-live="polite">
        {status === "ready"
          ? `Gotowe: następny krok to bezpieczne okno płatności dla metody ${
              method === "blik" ? "BLIK" : method === "transfer" ? "szybki przelew" : "płatność online"
            }.`
          : "Po kliknięciu darczyńca przejdzie bezpośrednio do operatora płatności."}
      </p>
    </form>
  );
}

function PaymentChoice({
  active,
  icon: Icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: LucideIcon;
  label: string;
  onClick: () => void;
}) {
  return (
    <button type="button" className={active ? "is-selected" : ""} aria-pressed={active} onClick={onClick}>
      <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
      {label}
    </button>
  );
}

function FoundationSection() {
  return (
    <section className="section foundation-section" id="o-fundacji" aria-labelledby="foundation-title">
      <div className="foundation-copy">
        <SectionIntro
          kicker="O fundacji"
          title="Harmoniusz działa tam, gdzie relacja i organizacja muszą iść razem."
          text="Tworzymy programy edukacyjne, społeczne i charytatywne dla osób potrzebujących wsparcia. Nasze działania opieramy na współpracy lokalnej, przejrzystym celu i obecności koordynatorów."
        />
        <div className="values-list" aria-label="Wartości fundacji">
          {["Godność", "Odpowiedzialność", "Przejrzystość", "Wspólnota"].map((value) => (
            <span key={value}>{value}</span>
          ))}
        </div>
      </div>
      <div className="transparency-panel">
        <ShieldCheck aria-hidden="true" size={30} strokeWidth={1.6} />
        <h3>Przejrzystość i zaufanie</h3>
        <p>
          Każda większa akcja powinna mieć opis celu, listę potrzeb, osobę kontaktową i krótkie
          podsumowanie po zakończeniu. To standard, który buduje spokój darczyńców.
        </p>
        <div className="document-row">
          <span>
            <FileText aria-hidden="true" size={18} />
            Sprawozdania
          </span>
          <span>
            <CircleCheck aria-hidden="true" size={18} />
            Raporty akcji
          </span>
          <span>
            <Mail aria-hidden="true" size={18} />
            Stały kontakt
          </span>
        </div>
      </div>
    </section>
  );
}

function VolunteerSection() {
  return (
    <section className="section split-section" id="wolontariat" aria-labelledby="volunteer-title">
      <div>
        <SectionIntro
          kicker="Wolontariat"
          title="Daj czas, talent albo spokojną obecność."
          text="Do wolontariatu zapraszamy osoby pełnoletnie, studentów, nauczycieli, artystów, specjalistów, rodziców i lokalnych liderów. Ważniejsze od doświadczenia jest rzetelne zaangażowanie."
        />
        <div className="action-list">
          <ActionPoint title="Jak dołączyć" text="Wypełnij krótki formularz. Koordynator oddzwoni i zaproponuje najbliższą akcję lub obszar stałej pomocy." />
          <ActionPoint title="Obszary działania" text="Edukacja, warsztaty, logistyka zbiórek, wydarzenia charytatywne, wsparcie rodzin, komunikacja i dokumentacja." />
          <ActionPoint title="Co zyskujesz" text="Realny wpływ, opiekę koordynatora, doświadczenie społeczne i miejsce, w którym można pomagać bez chaosu." />
        </div>
      </div>
      <VolunteerForm />
    </section>
  );
}

function VolunteerForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("edukacja");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form className="quiet-form" onSubmit={handleSubmit}>
      <h3>Dołącz do wolontariatu</h3>
      <label className="field">
        <span>Imię i nazwisko</span>
        <input value={name} onChange={(event) => setName(event.target.value)} required />
      </label>
      <label className="field">
        <span>E-mail</span>
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
      </label>
      <label className="field">
        <span>Obszar, który Cię interesuje</span>
        <select value={area} onChange={(event) => setArea(event.target.value)}>
          <option value="edukacja">Edukacja i korepetycje</option>
          <option value="wydarzenia">Wydarzenia charytatywne</option>
          <option value="warsztaty">Warsztaty artystyczne</option>
          <option value="logistyka">Logistyka pomocy</option>
        </select>
      </label>
      <button type="submit" className="secondary-submit">
        Dołącz do wolontariatu
      </button>
      <p aria-live="polite" className="form-status">
        {sent ? "Dziękujemy. Koordynator wolontariatu skontaktuje się z Tobą." : "Odpowiadamy możliwie szybko po zebraniu najbliższych zgłoszeń."}
      </p>
    </form>
  );
}

function CollaborationSection() {
  return (
    <section className="section collaboration-section" id="wspolpraca" aria-labelledby="collaboration-title">
      <SectionIntro
        kicker="Współpraca"
        title="Dla firm, sponsorów, mediów i partnerów lokalnych."
        text="Szukamy partnerstw, które są konkretne: finansowanie programu, patronat wydarzenia, przekazanie usług, wsparcie komunikacyjne albo wspólna akcja dla społeczności."
      />
      <div className="collaboration-layout">
        <div className="partner-blocks">
          <ActionPoint title="Firmy i sponsorzy" text="Pakiety partnerskie, raport po akcji, widoczność marki i jasny cel społeczny." icon={BriefcaseBusiness} />
          <ActionPoint title="Media i patronaty" text="Historie z realnym wpływem, materiały prasowe, zapowiedzi wydarzeń i podsumowania." icon={Images} />
          <ActionPoint title="Instytucje i szkoły" text="Wspólne warsztaty, projekty edukacyjne, wolontariat uczniowski i działania lokalne." icon={Landmark} />
        </div>
        <PartnerForm />
      </div>
    </section>
  );
}

function PartnerForm() {
  const [organization, setOrganization] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form className="quiet-form partner-form" onSubmit={handleSubmit}>
      <h3>Porozmawiajmy o partnerstwie</h3>
      <label className="field">
        <span>Nazwa firmy lub organizacji</span>
        <input value={organization} onChange={(event) => setOrganization(event.target.value)} required />
      </label>
      <label className="field">
        <span>E-mail lub telefon</span>
        <input value={contact} onChange={(event) => setContact(event.target.value)} required />
      </label>
      <label className="field">
        <span>Krótko o pomyśle</span>
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={4} />
      </label>
      <button type="submit" className="secondary-submit">
        Wyślij propozycję współpracy
      </button>
      <p aria-live="polite" className="form-status">
        {sent ? "Wiadomość jest przygotowana do obsługi przez zespół fundacji." : "Najlepiej opisać cel, termin i rodzaj możliwego wsparcia."}
      </p>
    </form>
  );
}

function CancerProjectSection() {
  return (
    <CampaignSection
      id="projekt-antyrakowy"
      kicker="Projekt antyrakowy"
      title="Profilaktyka, opieka i pomoc w czasie leczenia."
      text="Projekt łączy edukację zdrowotną, wsparcie psychiczne, transport, konsultacje i pomoc rodzinom, które mierzą się z diagnozą nowotworową."
      image="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1300&q=82"
      alt="Osoba w gabinecie medycznym trzymająca dłoń pacjenta"
      needs={["dofinansowanie konsultacji", "transport na badania", "pakiety wsparcia dla rodzin"]}
      cta="Wesprzyj projekt antyrakowy"
    />
  );
}

function WarHelpSection() {
  return (
    <CampaignSection
      id="pomoc-wojna"
      kicker="Pomoc dla ofiar wojny"
      title="Pomoc humanitarna z jasną listą potrzeb."
      text="Wspieramy rodziny dotknięte wojną przez paczki, materiały szkolne, pomoc w adaptacji i zbiórki finansowe kierowane na najbardziej pilne potrzeby."
      image="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1300&q=82"
      alt="Dziecko siedzące przy stole podczas zajęć edukacyjnych"
      needs={["żywność i środki higieniczne", "materiały edukacyjne", "pomoc psychologiczna i logistyczna"]}
      cta="Pomóż teraz"
      reverse
    />
  );
}

function CampaignSection({
  id,
  kicker,
  title,
  text,
  image,
  alt,
  needs,
  cta,
  reverse = false,
}: {
  id: string;
  kicker: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  needs: string[];
  cta: string;
  reverse?: boolean;
}) {
  return (
    <section className={`section campaign-section ${reverse ? "is-reverse" : ""}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="campaign-image">
        <img src={image} alt={alt} loading="lazy" width="1300" height="900" />
      </div>
      <div className="campaign-copy">
        <p className="kicker">{kicker}</p>
        <h2 id={`${id}-title`}>{title}</h2>
        <p>{text}</p>
        <div className="needs-list" aria-label="Najważniejsze potrzeby">
          {needs.map((need) => (
            <span key={need}>
              <Check aria-hidden="true" size={17} />
              {need}
            </span>
          ))}
        </div>
        <a className="donation-button inline-donation" href="/wesprzyj-nas">
          {cta}
          <ArrowRight aria-hidden="true" size={18} />
        </a>
      </div>
    </section>
  );
}

function AuctionPreview() {
  return (
    <section className="section auction-preview" aria-labelledby="auction-preview-title">
      <div className="auction-banner">
        <div>
          <p className="kicker">Aukcja</p>
          <h2 id="auction-preview-title">Przedmiot, usługa albo talent mogą sfinansować realną pomoc.</h2>
          <p>
            Na osobnej podstronie aukcji można sprawdzić aktualne oferty, zgłosić przedmiot albo zostać partnerem wydarzenia.
          </p>
        </div>
        <a className="donation-button auction-cta" href="/aukcja">
          Przejdź do aukcji
          <ArrowRight aria-hidden="true" size={18} />
        </a>
      </div>
    </section>
  );
}

function AuctionSection() {
  return (
    <section className="section auction-section" id="aukcja" aria-labelledby="auction-title">
      <div className="auction-banner">
        <div>
          <p className="kicker">Aukcja</p>
          <h2 id="auction-title">Przedmiot, usługa albo talent mogą sfinansować realną pomoc.</h2>
          <p>
            Darczyńcy mogą licytować oferty albo przekazać własny przedmiot, voucher, obraz, konsultację lub usługę.
          </p>
        </div>
        <a className="donation-button auction-cta" href="/wesprzyj-nas">
          Wesprzyj aukcję
          <ArrowRight aria-hidden="true" size={18} />
        </a>
      </div>
      <div className="auction-list">
        {[
          ["Kolacja dobroczynna", "Spotkanie dla czterech osób, dochód na pakiety edukacyjne."],
          ["Obraz lokalnej artystki", "Praca przekazana na rzecz projektu antyrakowego."],
          ["Konsultacja ekspercka", "Voucher od partnera dla osoby lub firmy."],
        ].map(([title, text]) => (
          <article key={title}>
            <Gavel aria-hidden="true" size={22} />
            <h3>{title}</h3>
            <p>{text}</p>
            <a href="/wspolpraca">Zgłoś przedmiot lub ofertę</a>
          </article>
        ))}
      </div>
    </section>
  );
}

function EventsPreview() {
  return (
    <section className="section events-preview" aria-labelledby="events-preview-title">
      <SectionIntro
        kicker="Wydarzenia"
        title="Najbliższe akcje mają osobną przestrzeń, bez przeładowywania strony głównej."
        text="Na podstronie wydarzeń pokazujemy kalendarz, zapowiedzi, podsumowania i możliwość dołączenia jako partner."
      />
      <a className="secondary-button" href="/imprezy-charytatywne">
        Zobacz wydarzenia
      </a>
    </section>
  );
}

function EventsSection() {
  return (
    <section className="section events-section" id="imprezy" aria-labelledby="events-title">
      <SectionIntro
        kicker="Imprezy charytatywne"
        title="Wydarzenia, które zbierają ludzi wokół konkretnego celu."
        text="Koncerty, spotkania, warsztaty i aukcje planujemy tak, aby uczestnik od razu wiedział, komu pomaga i jaki jest następny krok."
      />
      <div className="timeline">
        {currentActions.map((action) => (
          <article key={action.title}>
            <time>{action.date}</time>
            <div>
              <h3>{action.title}</h3>
              <p>{action.text}</p>
              <a href="/wspolpraca">Dołącz lub zostań partnerem</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SpiritualitySection() {
  return (
    <section className="section spirituality-section" id="duchowosc" aria-labelledby="spirituality-title">
      <div className="spirituality-panel">
        <p className="kicker">Duchowość</p>
        <h2 id="spirituality-title">Spokojna przestrzeń rozmowy, intencji i spotkania.</h2>
        <p>
          Ten obszar ma ciszej prowadzony rytm: spotkania wspierające, modlitwa, rozmowy,
          intencje, krótkie rekolekcje i wydarzenia, które pomagają odzyskać sens w trudnym czasie.
        </p>
        <div className="reflection-list">
          <span>spotkania wspólnotowe</span>
          <span>intencje i rozmowa</span>
          <span>terminarz wydarzeń</span>
        </div>
        <a className="secondary-button" href="/wspolpraca">
          Dołącz lub dowiedz się więcej
        </a>
      </div>
    </section>
  );
}

function WorkshopsSection() {
  return (
    <section className="section workshops-section" id="warsztaty" aria-labelledby="workshops-title">
      <div>
        <SectionIntro
          kicker="Warsztaty artystyczne"
          title="Sztuka jako bezpieczny język rozmowy i rozwoju."
          text="Warsztaty dla dzieci, młodzieży i dorosłych obejmują plastykę, muzykę, rękodzieło, działania sceniczne i pracę w małych grupach."
        />
        <a className="secondary-button" href="/wolontariat">
          Zapisz się
        </a>
      </div>
      <div className="workshop-gallery" aria-label="Przykładowe obszary warsztatów">
        <figure>
          <img src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=900&q=82" alt="Materiały plastyczne na stole warsztatowym" loading="lazy" />
          <figcaption>Plastyka i rękodzieło</figcaption>
        </figure>
        <figure>
          <img src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=900&q=82" alt="Instrument muzyczny używany podczas warsztatów" loading="lazy" />
          <figcaption>Muzyka i rytm</figcaption>
        </figure>
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section className="section trust-section" aria-labelledby="trust-title">
      <div className="metrics" aria-label="Wpływ fundacji w liczbach">
        {impactMetrics.map((metric) => (
          <div key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>

      <div className="trust-layout">
        <SectionIntro
          kicker="Zaufanie"
          title="Wpływ powinien być widoczny dla darczyńców i spokojny dla rodzin."
          text="Komunikujemy cel zbiórki, przebieg działań i rezultat. Dzięki temu wsparcie finansowe nie ginie w ogólnikach."
        />
        <div className="testimonial-stack">
          {testimonials.map((testimonial) => (
            <blockquote key={testimonial.name}>
              <p>„{testimonial.quote}”</p>
              <cite>{testimonial.name}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer" id="kontakt">
      <div className="footer-cta">
        <p className="kicker">Najważniejsze działanie</p>
        <h2>Przekaż darowiznę i pomóż zamienić plan w konkretną akcję.</h2>
        <a className="donation-button footer-donation" href="/wesprzyj-nas">
          Przekaż darowiznę
          <ArrowRight aria-hidden="true" size={18} />
        </a>
      </div>
      <div className="footer-grid">
        <div>
          <h3>Fundacja Harmoniusz</h3>
          <p>Fundacja na rzecz rozwoju edukacji i aktywności społecznej „Harmoniusz”.</p>
        </div>
        <address>
          <span>
            <Mail aria-hidden="true" size={18} />
            kontakt@harmoniusz.org
          </span>
          <span>
            <Phone aria-hidden="true" size={18} />
            +48 512 407 186
          </span>
          <span>
            <MapPin aria-hidden="true" size={18} />
            Polska
          </span>
        </address>
        <nav aria-label="Szybkie linki w stopce">
          {navItems.slice(0, 6).map((item) => (
            <a key={item.path} href={item.path}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

function MobileDonationBar() {
  return (
    <aside className="mobile-donation-bar" aria-label="Szybka darowizna">
      <span>Pomoc od 20 zł</span>
      <a href="/wesprzyj-nas">Przekaż darowiznę</a>
    </aside>
  );
}

function SectionIntro({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return (
    <div className="section-intro">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function ActionPoint({
  title,
  text,
  icon: Icon = CircleCheck,
}: {
  title: string;
  text: string;
  icon?: LucideIcon;
}) {
  return (
    <article className="action-point">
      <Icon aria-hidden="true" size={21} strokeWidth={1.7} />
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}

export default App;
