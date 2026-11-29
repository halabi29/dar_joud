import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const copy = {
  ar: {
    brand: 'جمعية جود', subtitle: 'رعاية الأسرة وتمكين المجتمع',
    nav: [['#home', 'الرئيسية'], ['#programs', 'برامجنا'], ['#about', 'رسالتنا'], ['#faq', 'أسئلة شائعة']],
    skip: 'انتقل إلى المحتوى', menuOpen: 'فتح القائمة', menuClose: 'إغلاق القائمة',
    language: 'EN', languageLabel: 'التبديل إلى الإنجليزية', darkLabel: 'تفعيل الوضع الداكن', lightLabel: 'تفعيل الوضع الفاتح',
    heroEyebrow: 'معًا من أجل أسرة أكثر أمانًا وعافية', heroTitle: 'جودٌ يبدأ من الأسرة، ويمتدّ أثره إلى المجتمع.',
    heroText: 'من التوعية والدعم النفسي إلى المساندة الإنسانية والمبادرات البيئية؛ تجمع برامج جود حول الأسرة، وتفتح مساحات للنمو والكرامة.',
    heroPrimary: 'اكتشف برامجنا', heroSecondary: 'تعرّف على رسالتنا', heroNote: 'برامج أسرية · صحية · إنسانية · بيئية',
    artCaption: 'مساحاتٌ تنمو فيها الأسرة', artTag: 'رعاية، معرفة، وأمل',
    introLabel: 'أثرٌ له وجوه كثيرة', introTitle: 'رعاية متكاملة، تنطلق من احتياجات الأسرة.',
    introText: 'تعمل جمعية جود عبر برامج متخصصة تعزز الوعي الأسري، وتساند الصحة النفسية والجسدية، وتلبي الاحتياجات، وتحافظ على البيئة والتراث.',
    principles: [
      ['01', 'وعيٌ يقرّبنا', 'معرفة ومساندة تساعد الأسرة على بناء علاقات أكثر استقرارًا.'],
      ['02', 'رعاية تحفظ الكرامة', 'دعم صحي ونفسي وإنساني يراعي احتياجات الأفراد والأسر.'],
      ['03', 'أثرٌ يدوم', 'مبادرات تعتني بالبيئة والتراث وتغرس المسؤولية تجاههما.'],
    ],
    programsLabel: 'برامج جود', programsTitle: 'لكل أسرة احتياج، ولكل احتياج مساحة.',
    programsText: 'تعرّف على البرامج التي تعمل مع الأسرة ومن أجلها في جوانب الحياة المختلفة.',
    programs: [
      { icon: 'home', name: 'بيت جود', label: 'تدريبي وتنموي', desc: 'تدريب وتأهيل وتنمية واستشارات للمقبلين على الزواج والمتزوجين، وللأسر المفككة أو المعرّضة للانفصال. ويعزز البرنامج الثقافة الأسرية عبر دورات تفاعلية داعمة.' },
      { icon: 'heart', name: 'سلامة جود', label: 'صحي ونفسي', desc: 'دعم صحي ونفسي للأسرة، مع اهتمام خاص بالنساء المطلقات أو المعنّفات وأطفالهن، عبر أطباء ومتخصصين ومستشارين نفسيين وأسريين.' },
      { icon: 'hands', name: 'أهل جود', label: 'إنساني', desc: 'مساندة الأسر والنساء وتمكينهم من خلال الدعم المادي والمساعدات العينية للأسر المستحقة، بما يعين على عيش كريم.' },
      { icon: 'leaf', name: 'تراث جود', label: 'بيئي وتراثي', desc: 'مبادرات ومشاريع للتوعية بالحفاظ على البيئة والتراث، والاهتمام بموارد الطبيعة بما ينسجم مع قيم الأسرة والمجتمع.' },
      { icon: 'book', name: 'دار جود', label: 'القرآن الكريم', desc: 'برنامج للتسميع القرآني؛ وتشير المادة التعريفية إلى حصول الطالبة على شهادة عند إتمام الجزء.', href: '/dar-joud/' },
    ],
    communityLabel: 'ومن مبادرات جود أيضًا', communityNames: ['لقمة جود', 'مساحة جود', 'صبايا جود'],
    communityNote: 'وردت هذه المبادرات في المادة التعريفية، من دون تفاصيل إضافية عن أنشطتها.',
    aboutLabel: 'رسالتنا', aboutTitle: 'حين تقوى الأسرة، ينمو المجتمع.',
    aboutText: 'تجمع برامج جمعية جود بين الوعي والرعاية والمساندة. من الأسرة المتماسكة إلى الصحة والعافية، ومن تلبية الاحتياجات إلى صون البيئة والتراث؛ لكل مبادرة دور في حياة أكثر كرامةً واستقرارًا.',
    aboutPoints: ['تعزيز الثقافة الأسرية والوعي', 'رعاية صحية ونفسية متخصصة', 'مساندة إنسانية وصون للبيئة والتراث'],
    faqLabel: 'معلومات تهمّك', faqTitle: 'أسئلة شائعة',
    faq: [
      ['ما المجالات التي تعمل فيها جمعية جود؟', 'تشمل البرامج التوعية الأسرية والتدريب، والدعم الصحي والنفسي، والمساعدة الإنسانية، والمبادرات البيئية والتراثية، إلى جانب برنامج دار جود للقرآن الكريم.'],
      ['من يستفيد من برنامج سلامة جود؟', 'يقدم البرنامج دعمًا صحيًا ونفسيًا للأسرة عمومًا، مع اهتمام خاص بالنساء المطلقات أو المعنّفات وأطفالهن.'],
      ['ما نوع المساعدة التي يقدمها أهل جود؟', 'يوفر البرنامج دعمًا ماديًا ومساعدات عينية للأسر المستحقة، بهدف تلبية احتياجات الأسرة والمرأة وتمكينهما.'],
      ['ماذا يقدم بيت جود؟', 'يقدم التدريب والتأهيل والتنمية والاستشارات للمقبلين على الزواج والمتزوجين، وللأسر المفككة أو المعرّضة للانفصال، من خلال دورات تفاعلية داعمة.'],
    ],
    footerText: 'رعاية تبدأ من الأسرة، وأثر يصل إلى المجتمع.', footerNav: 'روابط سريعة', copyright: 'جميع الحقوق محفوظة', top: 'العودة إلى الأعلى',
  },
  en: {
    brand: 'Joud Association', subtitle: 'Family care, stronger communities',
    nav: [['#home', 'Home'], ['#programs', 'Programs'], ['#about', 'Our mission'], ['#faq', 'FAQs']],
    skip: 'Skip to content', menuOpen: 'Open menu', menuClose: 'Close menu',
    language: 'عربي', languageLabel: 'Switch to Arabic', darkLabel: 'Enable dark mode', lightLabel: 'Enable light mode',
    heroEyebrow: 'Together for safer, healthier families', heroTitle: 'Care that starts with family and reaches the whole community.',
    heroText: 'From family awareness and mental health support to humanitarian assistance and environmental initiatives, Joud brings programs together around families and their wellbeing.',
    heroPrimary: 'Explore our programs', heroSecondary: 'Our mission', heroNote: 'Family · Health · Humanitarian · Environment',
    artCaption: 'Room for families to grow', artTag: 'Care, knowledge, and hope',
    introLabel: 'Many ways to make a difference', introTitle: 'Holistic care, shaped around family needs.',
    introText: 'Joud Association works through focused programs that strengthen family awareness, support physical and mental health, meet essential needs, and care for heritage and the environment.',
    principles: [
      ['01', 'Awareness that brings us closer', 'Knowledge and support help families build more stable relationships.'],
      ['02', 'Care that protects dignity', 'Health, mental health, and humanitarian support for people and families.'],
      ['03', 'An impact that lasts', 'Initiatives that care for the environment and heritage and encourage stewardship.'],
    ],
    programsLabel: 'Joud programs', programsTitle: 'Every family has needs. There is room for each one.',
    programsText: 'Explore the programs that work with families and for families across different parts of life.',
    programs: [
      { icon: 'home', name: 'Bayt Joud', label: 'Training & development', desc: 'Training, development, and counseling for people preparing for marriage, married couples, and families facing separation, through supportive interactive courses.' },
      { icon: 'heart', name: 'Salamat Joud', label: 'Health & mental health', desc: 'Health and mental health support for families, with particular care for divorced or abused women and their children, provided by doctors and specialists.' },
      { icon: 'hands', name: 'Ahl Joud', label: 'Humanitarian', desc: 'Financial and in-kind assistance for eligible families, helping meet the needs of women and families with dignity.' },
      { icon: 'leaf', name: 'Turath Joud', label: 'Environment & heritage', desc: 'Initiatives and projects that raise awareness about caring for the environment and preserving heritage and natural resources.' },
      { icon: 'book', name: 'Dar Joud', label: 'The Qur’an', desc: 'A Qur’an recitation program. The provided material says students receive a certificate upon completing a section.', href: '/dar-joud/' },
    ],
    communityLabel: 'Other Joud initiatives', communityNames: ['Loqmat Joud', 'Masahat Joud', 'Sabaya Joud'],
    communityNote: 'These initiatives are named in the source material, which does not include further activity details.',
    aboutLabel: 'Our mission', aboutTitle: 'When families thrive, communities grow.',
    aboutText: 'Joud Association brings together awareness, care, and practical support. From family wellbeing and health to meeting essential needs and preserving the environment and heritage, every initiative has a role in a more dignified, stable life.',
    aboutPoints: ['Stronger family awareness', 'Specialized health and mental health care', 'Humanitarian support and care for heritage'],
    faqLabel: 'Helpful information', faqTitle: 'Frequently asked questions',
    faq: [
      ['What areas does Joud Association work in?', 'Programs include family awareness and training, health and mental health support, humanitarian aid, environmental and heritage initiatives, and Dar Joud’s Qur’an program.'],
      ['Who can benefit from Salamat Joud?', 'The program offers health and mental health support to families, with particular care for divorced or abused women and their children.'],
      ['What assistance does Ahl Joud provide?', 'The program offers financial and in-kind assistance to eligible families to help meet their needs with dignity.'],
      ['What does Bayt Joud offer?', 'It provides training, development, and counseling for people preparing for marriage, married couples, and families at risk of separation.'],
    ],
    footerText: 'Care that starts with family and reaches the community.', footerNav: 'Quick links', copyright: 'All rights reserved', top: 'Back to top',
  },
};

function Icon({ name, size = 21 }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1V10Z"/><path d="M8 21v-7h8v7"/></>,
    heart: <path d="M20.8 8.8c0 5.1-8.8 10-8.8 10s-8.8-4.9-8.8-10A4.8 4.8 0 0 1 12 6.3a4.8 4.8 0 0 1 8.8 2.5Z"/>,
    hands: <><path d="m8 13-3-3-3 3 6 7h5"/><path d="m16 13 3-3 3 3-6 7h-5"/><path d="m8 13 4-4 4 4-4 4-4-4Z"/><path d="m9 8 3-3 3 3"/></>,
    leaf: <><path d="M20.8 3.2C10 3.1 4.2 6.2 4.2 13a6 6 0 0 0 6 6c6.8 0 9.9-5.8 10.6-15.8Z"/><path d="M3 22c3.5-6.5 7.5-10.5 13-14"/></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z"/><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20M9 7h7"/></>,
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    moon: <path d="M20.8 13A8.8 8.8 0 0 1 11 3.2 8.8 8.8 0 1 0 20.8 13Z"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    sparkle: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></>,
    sunleaf: <><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1"/><circle cx="12" cy="12" r="4"/></>,
  };
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.sparkle}</svg>;
}

function Mark({ compact = false }) {
  return <span className={`brand-mark${compact ? ' brand-mark--compact' : ''}`} aria-hidden="true">
    <svg viewBox="0 0 48 48" fill="none"><path d="M24 38c-7.2-4.8-13-9-13-16.1A7.4 7.4 0 0 1 24 18a7.4 7.4 0 0 1 13 3.9C37 29 31.2 33.2 24 38Z"/><path d="M24 32V19m0 6c-3.4 0-5.7-1.4-7.2-4.1M24 28c2.7 0 4.8-1.1 6.3-3.3"/></svg>
  </span>;
}

function HeroArt({ t }) {
  return <div className="hero-art" role="img" aria-label={t.artCaption}>
    <div className="hero-art__glow" />
    <div className="hero-art__orbit hero-art__orbit--one" />
    <div className="hero-art__orbit hero-art__orbit--two" />
    <div className="hero-art__sun" />
    <div className="hero-art__land hero-art__land--back" />
    <div className="hero-art__land hero-art__land--front" />
    <div className="hero-art__plant hero-art__plant--one"><i /><i /><i /><b /></div>
    <div className="hero-art__plant hero-art__plant--two"><i /><i /><i /><b /></div>
    <div className="hero-art__house"><div className="hero-art__roof" /><div className="hero-art__house-body"><span /><span /><b /></div></div>
    <div className="hero-art__label"><Icon name="sparkle" size={16} /><span>{t.artTag}</span></div>
    <span className="hero-art__star hero-art__star--one">✦</span><span className="hero-art__star hero-art__star--two">✧</span>
  </div>;
}

function App() {
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem('joud-language') === 'en' ? 'en' : 'ar'; } catch { return 'ar'; }
  });
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('joud-theme') === 'dark' ? 'dark' : 'light'; } catch { return 'light'; }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const t = copy[language];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    root.dataset.theme = theme;
    try {
      localStorage.setItem('joud-language', language);
      localStorage.setItem('joud-theme', theme);
    } catch { /* Preferences remain available for this visit. */ }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === 'dark' ? '#14231e' : '#f7f7f2';
    document.title = language === 'ar' ? 'جمعية جود | أثر يبدأ من الأسرة' : 'Joud Association | Care starts with family';
  }, [language, theme]);

  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [language]);

  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <a className="skip-link" href="#main">{t.skip}</a>
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label={t.brand} onClick={closeMenu}>
          <Mark />
          <span className="brand-copy"><strong>{t.brand}</strong><small>{t.subtitle}</small></span>
        </a>
        <nav className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}>
          {t.nav.map(([href, label]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? t.lightLabel : t.darkLabel} title={theme === 'dark' ? t.lightLabel : t.darkLabel}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={19} />
          </button>
          <button className="language-button" type="button" onClick={() => { setLanguage(language === 'ar' ? 'en' : 'ar'); closeMenu(); }} aria-label={t.languageLabel}>
            <Icon name="sunleaf" size={17} /><span>{t.language}</span>
          </button>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? t.menuClose : t.menuOpen} aria-expanded={menuOpen}>
            <Icon name={menuOpen ? 'close' : 'menu'} size={21} />
          </button>
        </div>
      </div>
    </header>

    <main id="main">
      <section className="hero container" id="home">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow"><span className="eyebrow-dot" />{t.heroEyebrow}</p>
          <h1>{t.heroTitle}</h1>
          <p className="hero-lead">{t.heroText}</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#programs">{t.heroPrimary}<Icon name="arrow" size={18} /></a>
            <a className="button button--quiet" href="#about">{t.heroSecondary}<Icon name="chevron" size={17} /></a>
          </div>
          <div className="hero-note"><span><Icon name="heart" size={15} /></span>{t.heroNote}</div>
        </div>
        <div className="hero-visual-wrap" data-reveal style={{ '--reveal-delay': '120ms' }}>
          <HeroArt t={t} />
        </div>
        <a className="scroll-cue" href="#intro" aria-label={language === 'ar' ? 'تابع إلى الأسفل' : 'Scroll to discover'}><span /><Icon name="chevron" size={14} /></a>
      </section>

      <section className="intro-section section-pad" id="intro">
        <div className="container">
          <div className="section-heading section-heading--intro" data-reveal>
            <div><p className="eyebrow"><span className="eyebrow-dot" />{t.introLabel}</p><h2>{t.introTitle}</h2></div>
            <p>{t.introText}</p>
          </div>
          <div className="principle-grid">
            {t.principles.map(([number, title, text], index) => <article className="principle-card" data-reveal key={number} style={{ '--reveal-delay': `${index * 90}ms` }}>
              <span className="principle-number">{number}</span><span className="principle-rule" /><h3>{title}</h3><p>{text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="programs-section section-pad" id="programs">
        <div className="container">
          <div className="section-heading section-heading--programs" data-reveal>
            <div><p className="eyebrow"><span className="eyebrow-dot" />{t.programsLabel}</p><h2>{t.programsTitle}</h2></div>
            <p>{t.programsText}</p>
          </div>
          <div className="program-grid">
            {t.programs.map((program, index) => {
              const Card = program.href ? 'a' : 'article';
              return <Card className={`program-card${program.href ? ' program-card--link' : ''}`} href={program.href} data-reveal key={program.name} style={{ '--reveal-delay': `${(index % 3) * 80}ms` }}>
              <div className="program-card__top"><span className="program-icon"><Icon name={program.icon} size={23} /></span><span className="program-label">{program.label}</span></div>
              <h3>{program.name}</h3><p>{program.desc}</p>
              <span className={`program-card__line${program.href ? ' program-card__line--link' : ''}`}>{program.href && <Icon name="arrow" size={15} />}</span>
              </Card>;
            })}
          </div>
          <aside className="community-strip" data-reveal>
            <div className="community-strip__icon"><Icon name="sparkle" size={22} /></div>
            <div className="community-strip__copy"><strong>{t.communityLabel}</strong><p>{t.communityNote}</p></div>
            <div className="community-tags">{t.communityNames.map((name) => <span key={name}>{name}</span>)}</div>
          </aside>
        </div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="container about-grid">
          <div className="about-art" data-reveal aria-hidden="true">
            <div className="about-art__halo" /><div className="about-art__frame"><Mark compact /><span className="about-art__stem about-art__stem--one" /><span className="about-art__stem about-art__stem--two" /><span className="about-art__stem about-art__stem--three" /></div>
            <span className="about-art__dot about-art__dot--one" /><span className="about-art__dot about-art__dot--two" /><span className="about-art__dot about-art__dot--three" />
          </div>
          <div className="about-copy" data-reveal style={{ '--reveal-delay': '110ms' }}>
            <p className="eyebrow"><span className="eyebrow-dot" />{t.aboutLabel}</p><h2>{t.aboutTitle}</h2><p className="about-lead">{t.aboutText}</p>
            <ul>{t.aboutPoints.map((item) => <li key={item}><span><Icon name="chevron" size={14} /></span>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="faq-section section-pad" id="faq">
        <div className="container faq-grid">
          <div className="faq-intro" data-reveal><p className="eyebrow"><span className="eyebrow-dot" />{t.faqLabel}</p><h2>{t.faqTitle}</h2><div className="faq-ornament" aria-hidden="true"><span>✳</span><span>✦</span><span>✧</span></div></div>
          <div className="faq-list" data-reveal style={{ '--reveal-delay': '100ms' }}>
            {t.faq.map(([question, answer], index) => <article className={`faq-item${openFaq === index ? ' faq-item--open' : ''}`} key={question}>
              <h3><button type="button" id={`faq-button-${index}`} aria-expanded={openFaq === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><i aria-hidden="true">{openFaq === index ? '−' : '+'}</i></button></h3>
              <div className="faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-button-${index}`} hidden={openFaq !== index}><p>{answer}</p></div>
            </article>)}
          </div>
        </div>
      </section>
    </main>

    <footer className="site-footer">
      <div className="container footer-main">
        <a className="brand brand--footer" href="#home"><Mark /><span className="brand-copy"><strong>{t.brand}</strong><small>{t.subtitle}</small></span></a>
        <p>{t.footerText}</p>
        <div className="footer-links"><span>{t.footerNav}</span>{t.nav.slice(1).map(([href, label]) => <a href={href} key={href}>{label}</a>)}</div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {t.brand}. {t.copyright}.</span><a href="#home"><Icon name="arrow" size={15} />{t.top}</a></div>
    </footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
