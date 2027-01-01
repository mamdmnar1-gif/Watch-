import { useState } from 'react';
import { ArrowLeft, ArrowUpLeft, AudioLines, Check, ChevronDown, Clapperboard, Film, Menu, Mic2, Play, ShieldCheck, Sparkles, WandSparkles, X, Zap } from 'lucide-react';

const features = [
  { icon: WandSparkles, title: 'من الفكرة إلى السيناريو', text: 'حوّل وصفك البسيط إلى فكرة مرتبة وسيناريو واضح قابل للإنتاج.' },
  { icon: Film, title: 'مشاهد بأسلوبك', text: 'خطط لمشاهد سينمائية أو إعلانية أو محتوى قصير يناسب منصتك.' },
  { icon: AudioLines, title: 'صوت يكمّل الصورة', text: 'أضف التعليق الصوتي والموسيقى المناسبة ضمن سير عمل واحد.' },
  { icon: Zap, title: 'إنتاج أكثر سهولة', text: 'اجمع خطوات التخطيط والإعداد والمراجعة في مساحة إبداع واحدة.' },
];
const steps = [
  ['01', 'اكتب فكرتك', 'صف المشهد أو الرسالة التي تريد إيصالها بكلماتك.'],
  ['02', 'اختر الأسلوب', 'حدد نوع الفيديو والأبعاد والطابع البصري المناسب.'],
  ['03', 'جهّز مشروعك', 'احصل على خطة إنتاج منظمة تمهيداً لتوليد الفيديو.'],
];

export default function App() {
  const [menu, setMenu] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [notice, setNotice] = useState('');
  const [style, setStyle] = useState('سينمائي');
  const [format, setFormat] = useState('عمودي 9:16');
  const [busy, setBusy] = useState(false);
  function prepare(e) {
    e?.preventDefault();
    if (!prompt.trim()) { setNotice('اكتب فكرة الفيديو أولاً.'); return; }
    setBusy(true);
    setNotice('تم تجهيز وصف مشروعك في هذه الصفحة. ربط محرك توليد الفيديو الفعلي هو الخطوة التقنية التالية.');
    window.setTimeout(() => setBusy(false), 700);
  }
  const closeMenu = () => setMenu(false);
  return <div className="site" dir="rtl">
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-icon"><WandSparkles size={20}/></span><span><b>VisionAI</b><small>STUDIO</small></span></a>
      <button className="mobile-menu" aria-label="فتح القائمة" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      <nav className={menu?'site-nav open':'site-nav'}>
        <a href="#features" onClick={closeMenu}>المميزات</a><a href="#how" onClick={closeMenu}>كيف يعمل</a><a href="#studio" onClick={closeMenu}>جرّب مساحة العمل</a>
        <a className="nav-cta" href="#studio" onClick={closeMenu}>ابدأ الآن <ArrowLeft size={15}/></a>
      </nav>
    </header>
    <main id="home">
      <section className="hero">
        <div className="hero-bg"/><div className="hero-content">
          <div className="eyebrow"><span className="live-dot"/> مساحة صناعة الفيديو بالذكاء الاصطناعي</div>
          <h1>فكرتك تستحق أن<br/><em>تتحول إلى مشهد.</em></h1>
          <p className="hero-lead">من أول سطر تكتبه إلى خطة فيديو متكاملة. اكتشف طريقة أكثر سهولة لتنظيم أفكارك وصناعة محتوى يلفت الانتباه.</p>
          <div className="hero-actions"><a className="button-primary" href="#studio">ابدأ بصناعة فكرتك <ArrowLeft size={17}/></a><a className="button-quiet" href="#how"><span className="play-circle"><Play size={13} fill="currentColor"/></span> اكتشف كيف يعمل</a></div>
          <div className="hero-proof"><span><Check size={14}/> واجهة عربية</span><span><Check size={14}/> يعمل من المتصفح</span><span><Check size={14}/> دون تثبيت تطبيق</span></div>
        </div>
        <div className="hero-visual" aria-label="تصميم توضيحي لمساحة صناعة الفيديو"><div className="visual-glow"/><div className="visual-window"><div className="window-top"><span/><span/><span/><b>VISIONAI / CREATIVE CANVAS</b></div><div className="preview-screen"><div className="preview-grid"/><div className="preview-sun"/><div className="preview-horizon"/><div className="preview-title">CREATE<br/><strong>YOUR STORY</strong></div><div className="preview-play"><Play size={18} fill="currentColor"/></div></div><div className="timeline"><div className="timeline-track"><i/><i/><i/></div><div className="timeline-meta"><span>SCENE 01</span><span>00:08 / 00:30</span></div></div></div><div className="floating-note note-one"><Sparkles size={15}/> فكرة تتحول إلى سيناريو</div><div className="floating-note note-two"><AudioLines size={15}/> صوت ومشهد في تناغم</div></div>
      </section>
      <section className="trust-strip"><span>مساحة واحدة لرحلة صناعة المحتوى</span><i/><b>IDEA</b><i/><b>STORY</b><i/><b>VIDEO</b><i/><b>CREATE</b></section>
      <section className="section features" id="features"><div className="section-intro"><span className="section-kicker">إبداع بلا تعقيد</span><h2>كل ما تحتاجه لتبدأ<br/>رحلة صناعة الفيديو.</h2><p>أدوات ذكية تساعدك على ترتيب الفكرة وتجهيز عناصر الفيديو في مكان واحد.</p></div><div className="feature-grid">{features.map((f,i)=><article className="feature-card" key={f.title}><div className={'feature-icon f'+i}><f.icon size={22}/></div><span className="feature-number">0{i+1}</span><h3>{f.title}</h3><p>{f.text}</p><ArrowUpLeft className="feature-arrow" size={19}/></article>)}</div></section>
      <section className="how-section" id="how"><div className="how-inner"><div><span className="section-kicker">بخطوات بسيطة</span><h2>ابدأ بفكرة.<br/><em>وانطلق منها.</em></h2><p>لا تحتاج إلى خبرة في المونتاج حتى تبدأ بتنظيم مشروعك الإبداعي.</p><a className="button-primary" href="#studio">جرّب مساحة العمل <ArrowLeft size={16}/></a></div><div className="steps">{steps.map(([n,t,d])=><div className="step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><Check size={17}/></div>)}</div></div></section>
      <section className="section studio-section" id="studio"><div className="studio-heading"><div><span className="section-kicker">مساحة التجربة</span><h2>ابدأ بتجهيز مشروعك.</h2><p>اكتب وصفاً أولياً، واختر الإعدادات المناسبة لفكرتك.</p></div><span className="preview-badge"><span/> معاينة تفاعلية</span></div><form className="studio-card" onSubmit={prepare}><label htmlFor="idea">ما الفيديو الذي تتخيله؟</label><textarea id="idea" maxLength={1200} value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="مثال: إعلان سينمائي لمنتج قهوة، يبدأ بلقطة قريبة لحبات البن ثم ينتقل إلى فنجان قهوة يتصاعد منه البخار..."/><div className="studio-controls"><div><label htmlFor="style">الأسلوب</label><div className="select-box"><select id="style" value={style} onChange={e=>setStyle(e.target.value)}><option>سينمائي</option><option>واقعي</option><option>إعلاني</option><option>أنيميشن</option><option>وثائقي</option></select><ChevronDown size={15}/></div></div><div><label htmlFor="format">أبعاد الفيديو</label><div className="select-box"><select id="format" value={format} onChange={e=>setFormat(e.target.value)}><option>عمودي 9:16</option><option>أفقي 16:9</option><option>مربع 1:1</option></select><ChevronDown size={15}/></div></div><button className="button-primary" type="submit" disabled={busy}>{busy?'جارٍ التجهيز...':'جهّز مشروعي'} <Sparkles size={16}/></button></div>{notice&&<div className="notice" role="status">{notice}<button type="button" onClick={()=>setNotice('')} aria-label="إغلاق"><X size={15}/></button></div>}<div className="studio-foot"><span><ShieldCheck size={14}/> هذه معاينة أولية؛ لا يتم إنشاء فيديو فعلي حالياً.</span><span>{prompt.length}/1200</span></div></form></section>
      <section className="closing"><div className="closing-icon"><Clapperboard size={26}/></div><span className="section-kicker">قصتك تبدأ هنا</span><h2>جاهز تحوّل فكرتك إلى إبداع؟</h2><p>ابدأ الآن في مساحة VisionAI Studio.</p><a className="button-primary" href="#studio">ابدأ الآن <ArrowLeft size={17}/></a></section>
    </main>
    <footer className="site-footer"><a className="brand" href="#home"><span className="brand-icon"><WandSparkles size={18}/></span><span><b>VisionAI</b><small>STUDIO</small></span></a><span>© 2027 VisionAI Studio. جميع الحقوق محفوظة.</span><a href="#home">العودة للأعلى ↑</a></footer>
  </div>;
}
