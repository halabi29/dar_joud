import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const FACEBOOK_URL = 'https://www.facebook.com/DAR.joud';
const readPreference = (key, fallback) => {
  try { return localStorage.getItem(key) || fallback; }
  catch { return fallback; }
};

const copy = {
  ar: {
    brand: 'دار جود', subtitle: 'لتحفيظ القرآن وعلومه',
    nav: ['المسارات', 'عن الدار', 'الأسئلة الشائعة'],
    themeDark: 'تفعيل الوضع الداكن', themeLight: 'تفعيل الوضع الفاتح', switchLanguage: 'Switch to English',
    openMenu: 'فتح القائمة', closeMenu: 'إغلاق القائمة', skip: 'انتقل إلى المحتوى',
    heroEyebrow: 'رحلتك مع القرآن تبدأ من هنا', heroTitle: 'نورٌ يبدأ بآية، وأثرٌ يمتدّ إلى الحياة.',
    heroText: 'في دار جود، نرافق رحلتكم مع كتاب الله حفظاً وتلاوةً وتدبّراً، بخطوات راسخة وقلب مطمئن.',
    explore: 'اكتشف المسارات', join: 'سجّل اهتمامك', followers: 'متابع على فيسبوك',
    artLabel: 'تلاوة · تدبّر · ارتقاء', verse: 'وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِنْ مُدَّكِرٍ', verseRef: 'سورة القمر · ١٧',
    ribbon: ['حفظٌ بإتقان', 'تلاوةٌ بتدبّر', 'علومٌ تُنير الطريق'],
    pathsEyebrow: 'مساحات للنموّ', pathsTitle: 'مساراتٌ تُقرّبك من القرآن',
    pathsLead: 'رحلة متدرجة، تلتقي فيها المراجعة بالتعلّم، ويصبح لكل خطوة معنى.',
    paths: [
      { id: 'joud', title: 'جود', description: 'برنامج للتعرّف إلى القرآن الكريم، مع التشجيع على حفظه ومراجعته بخطوات ثابتة.', icon: 'sound' },
      { id: 'academy', title: 'الأكاديمية', description: 'مساحة تعليمية للتعرّف إلى القرآن وعلومه، وبناء فهم أوسع لكتاب الله.', icon: 'book' },
      { id: 'manarat', title: 'المنارات', description: 'مسار يضيء طريق التعلّم القرآني، ويشجّع على التلاوة الصحيحة والتدبّر.', icon: 'spark' },
      { id: 'meet', title: 'نلتقي لنرتقي', description: 'مساحة تجمع محبّي القرآن في رحلة تعلّم وتعاون، نحو صلة أعمق بكتاب الله.', icon: 'spark' },
    ],
    learnMore: 'تعرّف على هذا المسار', fillJoudForm: 'تعبئة استمارة جود', aboutEyebrow: 'منهجنا في التعلّم',
    aboutTitle: 'القرآن رحلة قربٍ، لا سباق إنجاز.',
    aboutText: 'نؤمن أن لكل شخص وتيرته الخاصة. لذلك نصمّم التجربة لتكون ميسّرة، مشجّعة، وقابلة للاستمرار — خطوةً بعد خطوة.',
    aboutPoints: ['تعلّم يناسب وتيرتك', 'مسار واضح من البداية', 'مساحة للمراجعة والتثبيت'], aboutAction: 'ابدأ بالتعرّف على المسارات',
    journeyEyebrow: 'بداية بسيطة', journeyTitle: 'ثلاث خطوات، وبابٌ مفتوح.',
    journey: [
      ['اختر ما يناسبك', 'تصفّح المسارات واختر المجال الذي تودّ البدء به.'],
      ['أرسل اهتمامك', 'أخبرنا بالمسار المناسب وسنجهّز لك خطوة التسجيل.'],
      ['ابدأ رحلتك', 'تعرّف على التفاصيل وجدول التعلّم قبل الانضمام.'],
    ],
    demoLabel: 'تجربة تفاعلية', demoTitle: 'شاهد تجربة التسجيل والدفع',
    demoText: 'استعرض واجهة نموذجية لاختيار المسار وطريقة الدفع. هذه تجربة شكلية فقط — لا تُرسل بيانات ولا تُجري أي معاملة.',
    demoAction: 'استعرض التجربة', demoOnly: 'نموذج توضيحي فقط',
    faqEyebrow: 'معلومات تهمّك', faqTitle: 'أسئلة شائعة',
    faq: [
      ['كيف أبدأ التسجيل؟', 'اختر المسار الذي يناسبك ثم أرسل طلب اهتمام تجريبي. عند تجهيز قنوات التواصل الرسمية، يمكن تحويل هذا النموذج إلى طلب تسجيل فعلي.'],
      ['هل هناك مواعيد أو رسوم منشورة؟', 'لم ندرج مواعيد أو رسوماً لعدم توفر معلومات رسمية مؤكدة عنها. يمكن إضافتها هنا بعد تزويدنا بالتفاصيل المعتمدة.'],
      ['هل يمكن الدفع من خلال الموقع؟', 'الواجهة الحالية للعرض فقط. لا يتم تحصيل أي مبلغ ولا إدخال أو إرسال بيانات دفع.'],
    ],
    facebookTitle: 'تابع أخبار الدار', facebookText: 'تابع صفحة دار جود على فيسبوك للاطلاع على آخر الإعلانات والمستجدات.',
    facebookAction: 'زيارة صفحة فيسبوك', footerText: 'دار جود لتحفيظ القرآن وعلومه', rights: 'جميع الحقوق محفوظة', backTop: 'إلى الأعلى',
    registerTitle: 'أرسل اهتمامك', registerText: 'اختر المجال الذي ترغب بالتعرّف عليه. هذا نموذج تجريبي ولن يرسل بياناتك.',
    name: 'الاسم (اختياري)', namePlaceholder: 'كيف نناديك؟', pathLabel: 'المسار الذي يهمّك', selectPath: 'اختر مساراً',
    makeRequest: 'تجهيز طلب تجريبي', privateHint: 'لن تُرسل أي معلومات؛ يبقى اختيارك في هذه الصفحة فقط.',
    close: 'إغلاق', requestReady: 'تم تجهيز الطلب التجريبي. لا يتم إرسال بياناتك؛ يلزم ربط قناة التواصل الرسمية لاستقبال الطلبات.',
    paymentTitle: 'تجربة واجهة الدفع', paymentText: 'اختبر تدفقاً توضيحياً من ثلاث خطوات. لا تدخل بيانات حقيقية.',
    step: 'الخطوة', of: 'من', choosePath: 'اختر المسار', payMethod: 'طريقة دفع تجريبية',
    card: 'بطاقة بنكية', transfer: 'تحويل بنكي', fees: 'الرسوم: تُحدّد من إدارة الدار', noCharge: 'لن يتم تحصيل أي مبلغ في هذه التجربة.',
    next: 'متابعة', back: 'رجوع', review: 'مراجعة الاختيار', selectedMethod: 'طريقة الدفع المختارة',
    simulate: 'محاكاة تأكيد الدفع', done: 'اكتملت المحاكاة بنجاح', doneText: 'هذه واجهة عرض فقط. لم تُحصّل أي رسوم ولم تُرسل أي بيانات.',
    retry: 'إعادة التجربة', dialog: 'نافذة حوارية', theme: 'تغيير المظهر',
    joudForm: {
      title: 'استمارة التسجيل', subtitle: 'قسم القرآن الكريم وعلومه · المعلومات الشخصية والدراسية', program: 'البرنامج',
      personal: 'البيانات الشخصية والعائلية', fullName: 'الاسم الكامل', education: 'المستوى العلمي', birthPlaceDate: 'مكان وتاريخ الولادة', occupation: 'المهنة', workplace: 'مكان العمل', workPhone: 'هاتف العمل',
      fatherName: 'اسم الأب', fatherEducation: 'المستوى العلمي للأب', fatherOccupation: 'مهنة الأب', motherName: 'اسم الأم وشهرتها', motherEducation: 'المستوى العلمي للأم', motherOccupation: 'مهنة الأم',
      spouseName: 'اسم الزوج وعائلته', spouseEducation: 'المستوى العلمي للزوج', spouseOccupation: 'مهنة الزوج',
      children: 'الأولاد وأعمارهم ومستواهم العلمي', childName: 'الاسم', childBirth: 'تاريخ الولادة', schoolYear: 'السنة الدراسية', institute: 'الكلية / المعهد', finalLevel: 'المستوى العلمي النهائي', notes: 'ملاحظات',
      addChild: 'إضافة صف', removeChild: 'حذف', childLimit: 'يمكن إضافة حتى ١٠ أبناء.',
      address: 'عنوان السكن ومعلومات الاتصال', region: 'المنطقة', street: 'الشارع', building: 'البناء', floor: 'الطابق', landline: 'الهاتف الأرضي', mobile: 'الخلوي',
      subjectsTitle: 'المادة التي أريد دراستها', subjects: ['حفظ', 'تجويد', 'تلاوة', 'سيرة', 'نجوم في فلك النبوة', 'فقه العبادات'],
      privacy: 'تُستخدم البيانات هنا محلياً فقط؛ لا يرسل الموقع الاستمارة إلى دار جود.', print: 'طباعة الاستمارة / حفظ PDF', close: 'إغلاق',
    },
  },
  en: {
    brand: 'Dar Joud', subtitle: 'Qur’an Memorization & Studies',
    nav: ['Learning paths', 'About us', 'FAQs'],
    themeDark: 'Enable dark mode', themeLight: 'Enable light mode', switchLanguage: 'التبديل إلى العربية',
    openMenu: 'Open menu', closeMenu: 'Close menu', skip: 'Skip to content',
    heroEyebrow: 'Your journey with the Qur’an begins here', heroTitle: 'A light that begins with a verse, an impact that lasts.',
    heroText: 'At Dar Joud, we accompany your journey with the Qur’an through memorization, recitation, and reflection — one thoughtful step at a time.',
    explore: 'Explore learning paths', join: 'Register your interest', followers: 'Facebook followers',
    artLabel: 'Recitation · Reflection · Growth', verse: 'And We have certainly made the Qur’an easy for remembrance, so is there any who will remember?', verseRef: 'Surah Al-Qamar · 17',
    ribbon: ['Memorize with care', 'Recite with reflection', 'Learn with purpose'],
    pathsEyebrow: 'Room to grow', pathsTitle: 'Learning paths closer to the Qur’an',
    pathsLead: 'A gradual journey where review meets learning and every step has meaning.',
    paths: [
      { id: 'joud', title: 'Joud', description: 'A program to discover the Qur’an and build a steady practice of memorization and review.', icon: 'sound' },
      { id: 'academy', title: 'The Academy', description: 'A learning space for exploring the Qur’an and its sciences and growing in understanding.', icon: 'book' },
      { id: 'manarat', title: 'Al-Manarat', description: 'A path that encourages clear recitation, thoughtful learning, and reflection on the Qur’an.', icon: 'spark' },
      { id: 'meet', title: 'We Meet to Rise', description: 'A welcoming space to learn together and grow closer to the Qur’an.', icon: 'spark' },
    ],
    learnMore: 'Explore this path', fillJoudForm: 'Fill in Joud’s form', aboutEyebrow: 'How we learn',
    aboutTitle: 'The Qur’an is a journey of closeness, not a race.',
    aboutText: 'Everyone learns at their own pace. We shape the experience to feel welcoming, encouraging, and sustainable — one step at a time.',
    aboutPoints: ['Learn at your own pace', 'A clear path from the start', 'Time to review and retain'], aboutAction: 'Explore the learning paths',
    journeyEyebrow: 'A simple beginning', journeyTitle: 'Three steps. An open door.',
    journey: [
      ['Choose a path', 'Explore the learning paths and decide where you would like to begin.'],
      ['Share your interest', 'Tell us which path interests you and prepare a registration request.'],
      ['Begin your journey', 'Review the details and schedule before joining.'],
    ],
    demoLabel: 'Interactive preview', demoTitle: 'Preview registration and payment',
    demoText: 'Try a sample flow for choosing a path and payment method. This is a visual demo only — it sends no data and processes no payment.',
    demoAction: 'Explore the demo', demoOnly: 'Demo only',
    faqEyebrow: 'Helpful information', faqTitle: 'Frequently asked questions',
    faq: [
      ['How do I get started?', 'Choose a learning path and submit a sample interest request. Once official contact channels are provided, this can become a real registration form.'],
      ['Are schedules or fees published?', 'We have not listed dates or fees because no confirmed official details were available. They can be added once provided.'],
      ['Can I pay through the website?', 'The current interface is a preview only. No payment is collected and no payment details are entered or sent.'],
    ],
    facebookTitle: 'Follow Dar Joud', facebookText: 'Follow Dar Joud on Facebook for announcements and updates.',
    facebookAction: 'Visit Facebook page', footerText: 'Dar Joud · Qur’an Memorization & Studies', rights: 'All rights reserved', backTop: 'Back to top',
    registerTitle: 'Share your interest', registerText: 'Choose a subject you would like to learn about. This demo form does not send your data.',
    name: 'Name (optional)', namePlaceholder: 'What should we call you?', pathLabel: 'Learning path', selectPath: 'Choose a path',
    makeRequest: 'Prepare demo request', privateHint: 'Nothing is sent; your selection stays on this page.',
    close: 'Close', requestReady: 'Your sample request is ready. No data was sent; an official contact channel is needed to receive requests.',
    paymentTitle: 'Payment interface preview', paymentText: 'Try a three-step sample flow. Do not enter real information.',
    step: 'Step', of: 'of', choosePath: 'Choose a learning path', payMethod: 'Sample payment method',
    card: 'Bank card', transfer: 'Bank transfer', fees: 'Fees: confirmed by Dar Joud administration', noCharge: 'No money will be collected in this demo.',
    next: 'Continue', back: 'Back', review: 'Review your selection', selectedMethod: 'Selected payment method',
    simulate: 'Simulate payment confirmation', done: 'Demo completed', doneText: 'This is only a preview. No fee was collected and no data was sent.',
    retry: 'Try again', dialog: 'Dialog', theme: 'Change appearance',
    joudForm: {
      title: 'Registration form', subtitle: 'Qur’an Department · Personal and study information', program: 'Program',
      personal: 'Personal and family information', fullName: 'Full name', education: 'Education level', birthPlaceDate: 'Place and date of birth', occupation: 'Occupation', workplace: 'Workplace', workPhone: 'Work phone',
      fatherName: 'Father’s name', fatherEducation: 'Father’s education', fatherOccupation: 'Father’s occupation', motherName: 'Mother’s name', motherEducation: 'Mother’s education', motherOccupation: 'Mother’s occupation',
      spouseName: 'Spouse’s name and family', spouseEducation: 'Spouse’s education', spouseOccupation: 'Spouse’s occupation',
      children: 'Children, ages, and education', childName: 'Name', childBirth: 'Date of birth', schoolYear: 'School year', institute: 'College / institute', finalLevel: 'Final education level', notes: 'Notes',
      addChild: 'Add a row', removeChild: 'Remove', childLimit: 'You can add up to 10 children.',
      address: 'Home address and contact information', region: 'Area', street: 'Street', building: 'Building', floor: 'Floor', landline: 'Landline', mobile: 'Mobile',
      subjectsTitle: 'Subjects I would like to study', subjects: ['Memorization', 'Tajweed', 'Recitation', 'Seerah', 'Stars in the Prophetic Sphere', 'Fiqh of worship'],
      privacy: 'Your information stays in this browser; the website does not send this form to Dar Joud.', print: 'Print form / Save as PDF', close: 'Close',
    },
  },
};

function Icon({ name, size = 20, className = '' }) {
  const paths = {
    book: <><path d="M12 7v14M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20"/></>,
    sound: <><path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10v4"/></>,
    spark: <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></>,
    moon: <path d="M20.9 13A8.6 8.6 0 0 1 11 3.1 8.8 8.8 0 1 0 20.9 13Z"/>,
    sun: <><circle cx="12" cy="12" r="3.7"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    heart: <path d="M20.8 8.6c0 5.4-8.8 10.1-8.8 10.1S3.2 14 3.2 8.6A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.8 2.2Z"/>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    facebook: <path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v4h4v-4h3l1-4h-4V9a1 1 0 0 1 1-1Z"/>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    card: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></>,
    transfer: <><path d="M4 7h15l-3-3m4 13H5l3 3"/><path d="M19 7v3M5 17v-3"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  };
  return <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.spark}</svg>;
}

function HeroArt({ t }) {
  return <div className="hero-art" aria-hidden="true">
    <div className="hero-art__halo" />
    <span className="hero-art__label"><i />{t.artLabel}</span>
    <svg className="hero-art__book" viewBox="0 0 500 510" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="arch" x1="250" y1="40" x2="250" y2="465" gradientUnits="userSpaceOnUse"><stop stopColor="#E8D4A6"/><stop offset="1" stopColor="#C7A56E"/></linearGradient>
        <linearGradient id="paper" x1="250" y1="235" x2="250" y2="398" gradientUnits="userSpaceOnUse"><stop stopColor="#FFFCF2"/><stop offset="1" stopColor="#F0E7D2"/></linearGradient>
      </defs>
      <circle cx="250" cy="265" r="220" fill="#668675" fillOpacity=".12"/>
      <path d="M70 452V213C70 112 147 36 250 36s180 76 180 177v239H70Z" fill="url(#arch)"/>
      <path d="M101 452V213c0-84 64-146 149-146s149 62 149 146v239H101Z" fill="#21483C"/>
      <path d="M130 452V217c0-69 48-120 120-120s120 51 120 120v235H130Z" fill="url(#paper)"/>
      <path d="M250 116v235m-93-118c24-15 53-19 93-11m-93 30c26-11 56-14 93-8m93-11c-24-15-53-19-93-11m93 30c-26-11-56-14-93-8" stroke="#B89967" strokeWidth="2" strokeLinecap="round"/>
      <path d="M160 450h180" stroke="#D7C49B" strokeWidth="4" strokeLinecap="round"/>
      <path d="m120 132 5 14 14 5-14 5-5 14-5-14-14-5 14-5 5-14Zm260 42 4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z" fill="#B99B65"/>
    </svg>
    <div className="hero-art__verse"><span>۞</span><p>{t.verse}</p><small>{t.verseRef}</small></div>
    <div className="hero-art__seal"><span>دار</span><strong>جود</strong><small>قرآن وعلوم</small></div>
    <span className="hero-art__spark hero-art__spark--one">✧</span><span className="hero-art__spark hero-art__spark--two">✦</span>
  </div>;
}

function Dialog({ title, children, onClose, closeLabel, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const dialog = ref.current;
    const focusableSelector = 'button:not(:disabled), input:not(:disabled), select:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])';
    (dialog?.querySelector('input:not(:disabled), select:not(:disabled), button:not(.dialog__close):not(:disabled)') || dialog)?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); return; }
      if (event.key !== 'Tab' || !dialog) return;
      const items = [...dialog.querySelectorAll(focusableSelector)];
      if (!items.length) { event.preventDefault(); dialog.focus(); return; }
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1).focus(); }
      if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('keydown', onKeyDown); previous?.focus?.(); };
  }, [onClose]);
  return <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section ref={ref} className={`dialog ${className}`} role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabIndex={-1}>
      <button className="icon-button dialog__close" type="button" aria-label={closeLabel} onClick={onClose}><Icon name="close" /></button>
      <h2 id="dialog-title">{title}</h2>{children}
    </section>
  </div>;
}

const emptyChild = () => ({ name: '', birth: '', year: '', institute: '', level: '', notes: '' });

function JoudRegistrationForm({ t, onClose, programTitle }) {
  const f = t.joudForm;
  const [values, setValues] = useState({});
  const [children, setChildren] = useState([emptyChild()]);
  const [subjects, setSubjects] = useState([]);
  const personalFields = [
    ['fullName', 'text'], ['education', 'text'], ['birthPlaceDate', 'text'], ['occupation', 'text'],
    ['workplace', 'text'], ['workPhone', 'tel'], ['fatherName', 'text'], ['fatherEducation', 'text'],
    ['fatherOccupation', 'text'], ['motherName', 'text'], ['motherEducation', 'text'], ['motherOccupation', 'text'],
    ['spouseName', 'text'], ['spouseEducation', 'text'], ['spouseOccupation', 'text'],
  ];
  const addressFields = [['region', 'text'], ['street', 'text'], ['building', 'text'], ['floor', 'text'], ['landline', 'tel'], ['mobile', 'tel']];
  const childFields = [['name', 'childName'], ['birth', 'childBirth'], ['year', 'schoolYear'], ['institute', 'institute'], ['level', 'finalLevel'], ['notes', 'notes']];
  const setValue = (key, value) => setValues((current) => ({ ...current, [key]: value }));
  const setChildValue = (index, key, value) => setChildren((current) => current.map((child, row) => row === index ? { ...child, [key]: value } : child));

  return <Dialog title={f.title} closeLabel={f.close} onClose={onClose} className="application-dialog">
    <div className="joud-form-intro"><p>{f.subtitle}</p><span><i />{f.program}: <strong>{programTitle}</strong></span></div>
    <form className="joud-form" onSubmit={(event) => { event.preventDefault(); window.print(); }}>
      <fieldset className="application-section">
        <legend>{f.personal}</legend>
        <div className="application-grid">{personalFields.map(([key, type]) => <label className={`application-field ${key === 'fullName' ? 'application-field--wide' : ''}`} key={key}>
          <span>{f[key]}</span><input type={type} name={key} value={values[key] || ''} onChange={(event) => setValue(key, event.target.value)} />
        </label>)}</div>
      </fieldset>

      <fieldset className="application-section children-section">
        <legend>{f.children}</legend>
        <div className="children-table-wrap"><table className="children-table"><thead><tr><th scope="col">#</th>{childFields.map(([, label]) => <th scope="col" key={label}>{f[label]}</th>)}<th className="children-actions-heading" scope="col">{f.removeChild}</th></tr></thead>
          <tbody>{children.map((child, index) => <tr key={index}><td>{index + 1}</td>{childFields.map(([key, label]) => <td key={key}><input type="text" aria-label={`${f[label]} ${index + 1}`} value={child[key]} onChange={(event) => setChildValue(index, key, event.target.value)} /></td>)}<td className="children-actions-cell"><button className="remove-child" type="button" disabled={children.length === 1} aria-label={`${f.removeChild} ${index + 1}`} onClick={() => setChildren((current) => current.filter((_, row) => row !== index))}>×</button></td></tr>)}</tbody>
        </table></div>
        <div className="children-controls"><span>{f.childLimit}</span><button type="button" className="text-link" disabled={children.length >= 10} onClick={() => setChildren((current) => current.length < 10 ? [...current, emptyChild()] : current)}>{f.addChild}<Icon name="spark" size={15}/></button></div>
      </fieldset>

      <fieldset className="application-section">
        <legend>{f.address}</legend>
        <div className="application-grid application-grid--address">{addressFields.map(([key, type]) => <label className="application-field" key={key}><span>{f[key]}</span><input type={type} name={key} value={values[key] || ''} onChange={(event) => setValue(key, event.target.value)} /></label>)}</div>
      </fieldset>

      <fieldset className="application-section subjects-section">
        <legend>{f.subjectsTitle}</legend>
        <div className="subject-options">{f.subjects.map((subject, index) => <label className="subject-option" key={subject}><input type="checkbox" checked={subjects.includes(index)} onChange={() => setSubjects((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])} /><span className="custom-check"><Icon name="check" size={13}/></span><span>{subject}</span></label>)}</div>
      </fieldset>

      <p className="application-privacy"><Icon name="shield" size={16}/>{f.privacy}</p>
      <div className="joud-form__actions"><button className="button button--outline" type="button" onClick={onClose}>{f.close}</button><button className="button button--primary" type="submit"><Icon name="book" size={16}/>{f.print}</button></div>
    </form>
  </Dialog>;
}

function App() {
  const [language, setLanguage] = useState(() => readPreference('darjoud-language', 'ar') === 'en' ? 'en' : 'ar');
  const [theme, setTheme] = useState(() => readPreference('darjoud-theme', 'light') === 'dark' ? 'dark' : 'light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(-1);
  const [dialog, setDialog] = useState('');
  const [selectedPath, setSelectedPath] = useState('');
  const [requestReady, setRequestReady] = useState(false);
  const [paymentStep, setPaymentStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [paymentDone, setPaymentDone] = useState(false);
  const t = copy[language];
  const isArabic = language === 'ar';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#10231e' : '#f7f7f1');
    document.querySelector('meta[name="description"]')?.setAttribute('content', isArabic
      ? 'دار جود لتحفيظ القرآن وعلومه — رفيق رحلتك مع كتاب الله حفظاً وتلاوةً وتدبّراً.'
      : 'Dar Joud accompanies your journey with the Qur’an through memorization, recitation, and reflection.');
    document.title = isArabic ? 'دار جود | لتحفيظ القرآن وعلومه' : 'Dar Joud | Qur’an Memorization & Studies';
    try { localStorage.setItem('darjoud-language', language); localStorage.setItem('darjoud-theme', theme); } catch {}
  }, [language, theme, isArabic]);

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) { nodes.forEach((node) => node.classList.add('is-visible')); return; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [language]);

  const closeDialog = useCallback(() => { setDialog(''); setRequestReady(false); }, []);
  const openRegister = (path = '') => { setSelectedPath(path); setRequestReady(false); setDialog(path === 'joud' ? 'joud-form' : 'register'); };
  const openPayment = () => { setSelectedPath(''); setPaymentStep(1); setPaymentDone(false); setDialog('payment'); };
  const scrollTo = (id) => {
    setMenuOpen(false);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };
  const selectedTitle = t.paths.find((path) => path.id === selectedPath)?.title || '';

  return <div className="site-shell">
    <a className="skip-link" href="#main">{t.skip}</a>
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label={`${t.brand} — ${t.subtitle}`}>
          <span className="brand-mark" aria-hidden="true"><Icon name="book" size={25}/></span>
          <span className="brand-copy"><strong>{t.brand}</strong><small>{t.subtitle}</small></span>
        </a>
        <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} id="primary-navigation" aria-label={isArabic ? 'القائمة الرئيسية' : 'Main navigation'}>
          <a href="#paths" onClick={() => setMenuOpen(false)}>{t.nav[0]}</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>{t.nav[1]}</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>{t.nav[2]}</a>
          <button className="mobile-nav-cta" type="button" onClick={() => openRegister()}>{t.join}</button>
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" aria-label={theme === 'dark' ? t.themeLight : t.themeDark} title={theme === 'dark' ? t.themeLight : t.themeDark} onClick={() => setTheme((value) => value === 'dark' ? 'light' : 'dark')}><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
          <button className="language-button" type="button" aria-label={t.switchLanguage} onClick={() => setLanguage((value) => value === 'ar' ? 'en' : 'ar')}><Icon name="globe" size={17}/><span>{isArabic ? 'EN' : 'عربي'}</span></button>
          <button className="button button--small header-cta" type="button" onClick={() => openRegister()}>{t.join}<Icon name={isArabic ? 'chevron' : 'arrow'} size={15}/></button>
          <button className="icon-button menu-toggle" type="button" aria-label={menuOpen ? t.closeMenu : t.openMenu} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </div>
      </div>
    </header>

    <main id="main">
      <section className="hero container" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" />{t.heroEyebrow}</div>
          <h1>{t.heroTitle}</h1>
          <p className="hero-lead">{t.heroText}</p>
          <div className="hero-actions">
            <button className="button button--primary" type="button" onClick={() => scrollTo('paths')}>{t.explore}<Icon name={isArabic ? 'chevron' : 'arrow'} size={16}/></button>
            <button className="button button--outline" type="button" onClick={() => openRegister()}>{t.join}</button>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true"><span>ج</span><span>و</span><span>د</span><span className="avatar-heart"><Icon name="heart" size={13}/></span></div>
            <div className="proof-copy"><strong>{isArabic ? '٢٫٧ ألف' : '2.7k'}</strong><span>{t.followers}</span></div>
            <a className="proof-link" href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label={t.facebookAction}><Icon name={isArabic ? 'chevron' : 'arrow'} size={15}/></a>
          </div>
        </div>
        <HeroArt t={t}/>
        <button className="scroll-cue" type="button" onClick={() => scrollTo('paths')}><span />{t.explore}</button>
      </section>

      <div className="ribbon" aria-hidden="true"><div className="ribbon-track">{[...t.ribbon, ...t.ribbon].map((item, index) => <span key={`${language}-${index}`}><i>✦</i>{item}</span>)}</div></div>

      <section className="paths-section section-pad" id="paths">
        <div className="container">
          <div className="section-heading" data-reveal><div><div className="eyebrow"><span className="eyebrow-line" />{t.pathsEyebrow}</div><h2>{t.pathsTitle}</h2></div><p>{t.pathsLead}</p></div>
          <div className="path-grid">{t.paths.map((path, index) => <article className="path-card" data-reveal key={path.id} style={{ '--reveal-delay': `${index * 90}ms` }}>
            <div className="path-card__top"><span className="path-card__number">{isArabic ? ['٠١', '٠٢', '٠٣', '٠٤'][index] : `0${index + 1}`}</span><span className="path-card__icon"><Icon name={path.icon} size={24}/></span></div>
            <h3><button className="path-title-button" type="button" onClick={() => openRegister(path.id)}>{path.title}</button></h3><p>{path.description}</p>
            <button className="text-link" type="button" onClick={() => openRegister(path.id)}>{path.id === 'joud' ? t.fillJoudForm : t.learnMore}<Icon name={isArabic ? 'chevron' : 'arrow'} size={16}/></button>
            <span className="path-card__watermark" aria-hidden="true">{isArabic ? ['٠١', '٠٢', '٠٣', '٠٤'][index] : `0${index + 1}`}</span>
          </article>)}</div>
        </div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="container about-grid">
          <div className="about-art" data-reveal aria-hidden="true"><div className="about-art__frame"><span className="about-art__star">✧</span><div>اقرأ<br/><em>وارتقِ</em></div><small>{isArabic ? 'كلامٌ يضيء القلب' : 'Words that illuminate the heart'}</small><i className="about-ring about-ring--one"/><i className="about-ring about-ring--two"/></div><span className="about-stamp"><Icon name="book" size={20}/>{isArabic ? 'آية بعد آية' : 'Verse by verse'}</span></div>
          <div className="about-copy" data-reveal><div className="eyebrow"><span className="eyebrow-line" />{t.aboutEyebrow}</div><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p>
            <ul className="check-list">{t.aboutPoints.map((point) => <li key={point}><span><Icon name="check" size={15}/></span>{point}</li>)}</ul>
            <button className="button button--primary" type="button" onClick={() => scrollTo('paths')}>{t.aboutAction}<Icon name={isArabic ? 'chevron' : 'arrow'} size={16}/></button>
          </div>
        </div>
      </section>

      <section className="journey-section section-pad">
        <div className="container"><div className="center-heading" data-reveal><div className="eyebrow"><span className="eyebrow-line" />{t.journeyEyebrow}</div><h2>{t.journeyTitle}</h2></div>
          <div className="journey-grid">{t.journey.map(([title, text], index) => <article className="journey-step" data-reveal key={title} style={{ '--reveal-delay': `${index * 100}ms` }}><div className="journey-step__number">{isArabic ? ['١', '٢', '٣'][index] : index + 1}<span>0{index + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section className="demo-section section-pad" id="demo"><div className="container"><div className="demo-panel" data-reveal>
        <div className="demo-ornament" aria-hidden="true"><span>۞</span><span>۞</span><span>۞</span></div>
        <div className="demo-copy"><span className="demo-label"><i />{t.demoLabel}</span><h2>{t.demoTitle}</h2><p>{t.demoText}</p><button className="button button--light" type="button" onClick={openPayment}>{t.demoAction}<Icon name={isArabic ? 'chevron' : 'arrow'} size={16}/></button></div>
        <div className="demo-preview" aria-hidden="true"><div className="preview-dots"><i/><i/><i/></div><div className="preview-content"><span className="preview-shield"><Icon name="shield" size={21}/></span><span className="skeleton skeleton--wide"/><span className="skeleton"/><span className="preview-method"><Icon name="card" size={17}/>{t.payMethod}<Icon name="check" size={15}/></span><span className="skeleton skeleton--button"/></div><span className="preview-badge"><Icon name="check" size={13}/>{t.demoOnly}</span></div>
      </div></div></section>

      <section className="faq-section section-pad" id="faq"><div className="container faq-grid">
        <div className="faq-intro" data-reveal><div className="eyebrow"><span className="eyebrow-line" />{t.faqEyebrow}</div><h2>{t.faqTitle}</h2><span className="faq-ornament" aria-hidden="true">۞</span></div>
        <div className="faq-list" data-reveal>{t.faq.map(([question, answer], index) => <div className={`faq-item ${faqOpen === index ? 'faq-item--open' : ''}`} key={question}><button type="button" className="faq-question" aria-expanded={faqOpen === index} aria-controls={`faq-answer-${index}`} onClick={() => setFaqOpen((open) => open === index ? -1 : index)}><span>{question}</span><i aria-hidden="true">{faqOpen === index ? '−' : '+'}</i></button><div id={`faq-answer-${index}`} className="faq-answer" hidden={faqOpen !== index}><p>{answer}</p></div></div>)}</div>
      </div></section>

      <section className="connect-section"><div className="container connect-inner" data-reveal><span className="connect-mark"><Icon name="facebook" size={22}/></span><div className="connect-copy"><h2>{t.facebookTitle}</h2><p>{t.facebookText}</p></div><a className="button button--outline" href={FACEBOOK_URL} target="_blank" rel="noreferrer">{t.facebookAction}<Icon name={isArabic ? 'chevron' : 'arrow'} size={16}/></a></div></section>
    </main>

    <footer className="site-footer"><div className="container footer-main"><a className="brand" href="#top"><span className="brand-mark"><Icon name="book" size={25}/></span><span className="brand-copy"><strong>{t.brand}</strong><small>{t.subtitle}</small></span></a><p>{t.footerText}</p><button className="footer-top" type="button" onClick={() => scrollTo('top')}>{t.backTop}<span>↑</span></button></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {t.brand} · {t.rights}</span><span>{isArabic ? 'بنيت بمحبة لكتاب الله' : 'Made with care for the Qur’an'}</span></div></footer>

    {dialog === 'joud-form' && <JoudRegistrationForm t={t} onClose={closeDialog} programTitle={t.paths.find((path) => path.id === 'joud')?.title || 'جود'} />}

    {dialog === 'register' && <Dialog title={t.registerTitle} closeLabel={t.close} onClose={closeDialog}>
      {requestReady ? <div className="form-success" role="status"><span className="success-icon"><Icon name="check" size={24}/></span><p>{t.requestReady}</p><button className="button button--primary" type="button" onClick={closeDialog}>{t.close}</button></div> : <form className="interest-form" onSubmit={(event) => { event.preventDefault(); setRequestReady(true); }}>
        <p className="dialog-lead">{t.registerText}</p><label>{t.name}<input name="name" autoComplete="name" placeholder={t.namePlaceholder}/></label>
        <label>{t.pathLabel}<select required value={selectedPath} onChange={(event) => setSelectedPath(event.target.value)}><option value="" disabled>{t.selectPath}</option>{t.paths.map((path) => <option value={path.id} key={path.id}>{path.title}</option>)}</select></label>
        <p className="form-notice"><Icon name="shield" size={16}/>{t.privateHint}</p><button className="button button--primary button--full" type="submit">{t.makeRequest}<Icon name={isArabic ? 'chevron' : 'arrow'} size={16}/></button>
      </form>}
    </Dialog>}

    {dialog === 'payment' && <Dialog title={t.paymentTitle} closeLabel={t.close} onClose={closeDialog} className="payment-dialog">
      <p className="dialog-lead">{t.paymentText}</p><div className="step-indicator"><span>{t.step} {paymentDone ? 3 : paymentStep} {t.of} 3</span><div><i style={{ width: paymentDone ? '100%' : `${paymentStep * 33.33}%` }}/></div></div>
      {paymentDone ? <div className="payment-success" role="status"><span className="success-icon"><Icon name="check" size={25}/></span><h3>{t.done}</h3><p>{t.doneText}</p><button className="button button--outline" type="button" onClick={() => { setPaymentDone(false); setPaymentStep(1); }}>{t.retry}</button></div> : <>
        {paymentStep === 1 && <div className="payment-step"><label className="field-label" htmlFor="payment-path">{t.choosePath}</label><select className="form-select" id="payment-path" value={selectedPath} onChange={(event) => setSelectedPath(event.target.value)}><option value="" disabled>{t.selectPath}</option>{t.paths.map((path) => <option key={path.id} value={path.id}>{path.title}</option>)}</select><p className="fee-note"><Icon name="clock" size={16}/>{t.fees}</p><button className="button button--primary button--full" type="button" disabled={!selectedPath} onClick={() => setPaymentStep(2)}>{t.next}<Icon name={isArabic ? 'chevron' : 'arrow'} size={16}/></button></div>}
        {paymentStep === 2 && <div className="payment-step"><span className="field-label">{t.payMethod}</span><div className="method-options"><button type="button" className={`method-option ${paymentMethod === 'card' ? 'method-option--selected' : ''}`} aria-pressed={paymentMethod === 'card'} onClick={() => setPaymentMethod('card')}><Icon name="card" size={20}/><span>{t.card}</span><i><Icon name="check" size={14}/></i></button><button type="button" className={`method-option ${paymentMethod === 'transfer' ? 'method-option--selected' : ''}`} aria-pressed={paymentMethod === 'transfer'} onClick={() => setPaymentMethod('transfer')}><Icon name="transfer" size={20}/><span>{t.transfer}</span><i><Icon name="check" size={14}/></i></button></div><p className="safe-notice"><Icon name="shield" size={16}/>{t.noCharge}</p><div className="dialog-actions"><button className="button button--outline" type="button" onClick={() => setPaymentStep(1)}>{t.back}</button><button className="button button--primary" type="button" onClick={() => setPaymentStep(3)}>{t.next}<Icon name={isArabic ? 'chevron' : 'arrow'} size={16}/></button></div></div>}
        {paymentStep === 3 && <div className="payment-step"><h3 className="review-title">{t.review}</h3><div className="review-card"><div><span>{t.pathLabel}</span><strong>{selectedTitle}</strong></div><div><span>{t.selectedMethod}</span><strong>{paymentMethod === 'card' ? t.card : t.transfer}</strong></div><div><span>{isArabic ? 'الرسوم' : 'Fees'}</span><strong>{isArabic ? 'تُحدّد لاحقاً' : 'To be confirmed'}</strong></div></div><p className="safe-notice"><Icon name="shield" size={16}/>{t.noCharge}</p><div className="dialog-actions"><button className="button button--outline" type="button" onClick={() => setPaymentStep(2)}>{t.back}</button><button className="button button--primary" type="button" onClick={() => setPaymentDone(true)}>{t.simulate}<Icon name="check" size={16}/></button></div></div>}
      </>}
    </Dialog>}
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
