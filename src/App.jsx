import { useState } from 'react';
import { Activity, AudioLines, Bell, Bot, Check, ChevronDown, CircleHelp, Clapperboard, Clock3, Film, FolderOpen, Gauge, ImagePlus, LayoutDashboard, Menu, Mic2, MoreHorizontal, Play, Plus, Rocket, Settings2, Sparkles, WandSparkles, X } from 'lucide-react';

const starters = [
  { icon: Film, title: 'فيديو سينمائي', desc: 'حوّل فكرتك إلى مشاهد سينمائية', tag: 'الأكثر استخداماً' },
  { icon: AudioLines, title: 'فيديو قصير للسوشيال', desc: 'محتوى عمودي جاهز للنشر', tag: '9:16' },
  { icon: Mic2, title: 'تعليق صوتي', desc: 'نص وصوت متناسقان لفيديوك', tag: 'صوت AI' },
];
const nav = [{ icon: LayoutDashboard, label: 'نظرة عامة' }, { icon: Clapperboard, label: 'إنشاء فيديو' }, { icon: FolderOpen, label: 'مشاريعي' }, { icon: Activity, label: 'التحليلات' }];

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [active, setActive] = useState('نظرة عامة');
  const [format, setFormat] = useState('عمودي 9:16');
  const [style, setStyle] = useState('سينمائي');
  const [notice, setNotice] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  function start() {
    if (!prompt.trim()) { setNotice('اكتب وصفاً للفيديو أولاً حتى نجهّز مشروعك.'); return; }
    setBusy(true); setNotice('تم تجهيز مسودة مشروعك محلياً. ربط محرك توليد الفيديو سيأتي في المرحلة التالية.');
    window.setTimeout(() => setBusy(false), 900);
  }
  return <div className="app-shell">
    <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark"><WandSparkles size={21}/></div><div><b>VisionAI</b><small>CREATIVE STUDIO</small></div><button className="icon-btn mobile-close" onClick={()=>setMenuOpen(false)}><X size={18}/></button></div>
      <div className="workspace"><div className="workspace-avatar">V</div><div><b>مساحة عملي</b><small>الخطة التجريبية</small></div><ChevronDown size={15}/></div>
      <div className="nav-caption">القائمة الرئيسية</div>
      <nav>{nav.map(item=><button key={item.label} onClick={()=>{setActive(item.label);setMenuOpen(false)}} className={active===item.label?'nav-item selected':'nav-item'}><item.icon size={18}/><span>{item.label}</span>{item.label==='مشاريعي'&&<em>0</em>}</button>)}</nav>
      <div className="nav-caption tools-caption">أدوات الإبداع</div>
      <button className="nav-item" onClick={()=>setNotice('مكتبة القوالب ستكون متاحة ضمن المرحلة التالية.')}><ImagePlus size={18}/>القوالب الذكية</button>
      <button className="nav-item" onClick={()=>setNotice('إعدادات الصوت قيد التطوير.')}><AudioLines size={18}/>استوديو الصوت</button>
      <div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={17}/></div><b>أطلق العنان لإبداعك</b><p>مساحة واحدة لأفكار فيديو بلا حدود.</p><button onClick={()=>setNotice('ستُضاف الخطط والاشتراكات بعد تحديد مزود التوليد وتكاليفه.')}>استكشف المزايا <span>←</span></button></div><button className="nav-item" onClick={()=>setNotice('إعدادات الحساب قيد التطوير.')}><Settings2 size={18}/>الإعدادات</button><button className="nav-item" onClick={()=>setNotice('مركز المساعدة قيد التطوير.')}><CircleHelp size={18}/>المساعدة والدعم</button><div className="profile"><div className="profile-avatar">م</div><div><b>المبدع</b><small>حساب تجريبي</small></div><MoreHorizontal size={19}/></div></div>
    </aside>
    {menuOpen&&<button className="scrim" aria-label="إغلاق القائمة" onClick={()=>setMenuOpen(false)}/>} 
    <main className="main">
      <header className="topbar"><div className="top-left"><button className="icon-btn menu-toggle" onClick={()=>setMenuOpen(true)}><Menu size={20}/></button><span className="breadcrumb">مساحة العمل <i>/</i> <b>{active}</b></span></div><div className="top-actions"><span className="status-pill"><span/> النظام جاهز</span><button className="icon-btn" aria-label="الإشعارات" onClick={()=>setNotice('لا توجد إشعارات جديدة.')}><Bell size={18}/></button><div className="top-avatar">م</div></div></header>
      <div className="content">
        <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> مساحة الإبداع المدعومة بالذكاء الاصطناعي</div><h1>مرحباً بك في <span>VisionAI Studio</span></h1><p>كل فكرة تستحق أن تُرى. ابدأ بصناعة الفيديو القادم.</p></div><div className="date-chip"><Clock3 size={15}/> مساحة إبداعك، في أي وقت</div></section>
        <section className="hero-panel"><div className="hero-glow"/><div className="hero-copy"><div className="hero-label"><span className="pulse"/> AI VIDEO GENERATOR</div><h2>من الخيال إلى<br/><strong>مشهد ينبض بالحياة.</strong></h2><p>اكتب فكرتك، اختر أسلوبك، ودع مساحة الإبداع ترتّب الخطوة التالية.</p><div className="hero-points"><span><Check size={14}/> أفكار إلى سيناريو</span><span><Check size={14}/> تخطيط المشاهد</span><span><Check size={14}/> سير عمل ذكي</span></div></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-core"><Clapperboard size={48}/><Sparkles className="art-spark" size={21}/></div><div className="float-chip chip-top"><WandSparkles size={15}/> AI CREATIVE</div><div className="float-chip chip-bottom"><AudioLines size={15}/> SMART WORKFLOW</div></div></section>
        <section className="create-section"><div className="section-heading"><div><h3>ابدأ مشروعاً جديداً</h3><p>صف الفيديو الذي تتخيله وسنساعدك في تحويله إلى خطة إنتاج.</p></div><span className="step-label">01 <i>/</i> 03</span></div>
          <div className="prompt-card"><label htmlFor="idea">ما الفيديو الذي تريد إنشاءه؟</label><textarea id="idea" value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="مثال: لقطة سينمائية لمدينة مستقبلية عند الغروب، أضواء نيون وانعكاسات على الشوارع الممطرة، مع تعليق صوتي ملهم..." rows={4}/><div className="prompt-footer"><span><Sparkles size={14}/> كن وصفياً لتحصل على نتيجة أقرب لخيالك</span><span>{prompt.length} / 1200</span></div>
            <div className="settings-row"><div className="setting"><label>نمط الفيديو</label><div className="select-wrap"><select value={style} onChange={e=>setStyle(e.target.value)}><option>سينمائي</option><option>واقعي</option><option>أنيميشن</option><option>وثائقي</option><option>إعلاني</option></select><ChevronDown size={15}/></div></div><div className="setting"><label>أبعاد الفيديو</label><div className="select-wrap"><select value={format} onChange={e=>setFormat(e.target.value)}><option>عمودي 9:16</option><option>أفقي 16:9</option><option>مربع 1:1</option></select><ChevronDown size={15}/></div></div><div className="setting"><label>المدة المقترحة</label><div className="duration-box"><Clock3 size={15}/> 30 ثانية <span>قريباً</span></div></div></div>
            <div className="prompt-actions"><span className="privacy-note"><Check size={14}/> مسودتك تبقى في هذه الجلسة حالياً</span><button className="primary-btn" onClick={start} disabled={busy}>{busy?'جارٍ التجهيز...':<>جهّز مشروعي <Sparkles size={17}/></>}</button></div>
          </div>
        </section>
        <section className="templates-section"><div className="section-heading"><div><h3>كيف تريد أن تبدأ؟</h3><p>اختر نقطة انطلاق تناسب فكرتك.</p></div><button className="text-btn" onClick={()=>setNotice('ستُضاف مكتبة القوالب قريباً.')}>عرض الكل <span>←</span></button></div><div className="template-grid">{starters.map((s,i)=><button className="template-card" key={s.title} onClick={()=>{setPrompt(s.title==='تعليق صوتي'?'اكتب نص تعليق صوتي جذاباً عن: ':'أنشئ '+s.title+' حول: ');document.getElementById('idea')?.focus()}}><div className={'template-icon icon-'+i}><s.icon size={21}/></div><span className="template-tag">{s.tag}</span><b>{s.title}</b><p>{s.desc}</p><span className="template-arrow">←</span></button>)}</div></section>
        <section className="bottom-grid"><div className="insight-card"><div className="insight-icon"><Gauge size={19}/></div><div><b>مساحة تتطور معك</b><p>سنتعلم من تقييماتك وأداء المحتوى لتحسين اقتراحات القوالب مستقبلاً.</p></div><span className="coming">قريباً</span></div><div className="insight-card"><div className="insight-icon violet"><Bot size={19}/></div><div><b>مساعدك الإبداعي</b><p>مساعد ذكي لتنظيم الأفكار وكتابة السيناريوهات.</p></div><span className="coming">قريباً</span></div></section>
        {notice&&<div className="notice"><span>{notice}</span><button onClick={()=>setNotice('')}><X size={16}/></button></div>}
        <footer><span>© 2027 VisionAI Studio</span><span>صُنع للإبداع <Sparkles size={13}/></span></footer>
      </div>
    </main>
  </div>;
}
