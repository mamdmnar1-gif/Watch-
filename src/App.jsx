import { useState } from 'react';
import { ArrowLeft, ArrowUpLeft, AudioLines, Check, ChevronDown, Clapperboard, Download, Film, LockKeyhole, Menu, Play, ShieldCheck, Sparkles, WandSparkles, X, Zap, Clock3 } from 'lucide-react';

const features = [
  { icon: WandSparkles, title: 'من الفكرة إلى السيناريو', text: 'حوّل وصفك إلى تعليمات إنتاج واضحة تساعد النموذج على فهم المشهد.' },
  { icon: Film, title: 'مشاهد بأسلوبك', text: 'اختر الطابع البصري والأبعاد المناسبة للفيديو الذي تتخيله.' },
  { icon: AudioLines, title: 'صوت يكمّل الصورة', text: 'ولّد مشهداً بصوت محيطي متزامن عندما يدعم النموذج ذلك.' },
  { icon: Zap, title: 'سير عمل سريع', text: 'قدّم الطلب، تابع حالة المعالجة، وشاهد النتيجة من مساحة واحدة.' },
];
const steps = [
  ['01', 'اكتب فكرتك', 'صف المشهد والحركة والإضاءة والكاميرا التي تتخيلها.'],
  ['02', 'اختر الجودة والمقاس', 'اطّلع على التكلفة التقديرية قبل أن تبدأ التوليد.'],
  ['03', 'شاهد الفيديو', 'تابع المعالجة ثم اعرض الفيديو وحمّله عند اكتماله.'],
];
const samplePrompt = 'A breathtaking cinematic aerial shot above the Nile River at golden hour, traditional sailboats gliding slowly across shimmering deep blue water, lush green riverbanks meeting warm desert horizons, elegant natural camera movement, realistic water reflections, delicate atmospheric haze, premium film color grading, richly detailed, serene inspiring mood, 5 seconds.';

export default function App() {
  const [menu, setMenu] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [style, setStyle] = useState('سينمائي');
  const [format, setFormat] = useState('16:9');
  const [resolution, setResolution] = useState('768P');
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState('');
  const [notice, setNotice] = useState('');
  const [video, setVideo] = useState(null);
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('visionai-video-history') || '[]'); } catch { return []; }
  });
  const [freeBusy, setFreeBusy] = useState(false);
  const [freeVideoUrl, setFreeVideoUrl] = useState('');
  const [freeVideoError, setFreeVideoError] = useState('');
  const apiEnabled = import.meta.env.VITE_VIDEO_API_ENABLED !== 'false';
  const estimatedCost = resolution === '768P' ? '$0.40' : '$0.25';

  async function generateFreeVideo() {
    setFreeVideoError('');
    // The free demo is intentionally one fixed clip. Once created, reuse the same
    // video URL on every click; the prompt and all form settings are ignored.
    if (freeVideoUrl) return;
    if (freeBusy) return;
    if (typeof MediaRecorder === 'undefined') {
      setFreeVideoError('متصفحك لا يدعم إنشاء هذا الفيديو. افتح الموقع باستخدام Google Chrome المحدّث.');
      return;
    }
    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    if (!ctx || !canvas.captureStream) {
      setFreeVideoError('تعذّر تشغيل الفيديو في هذا المتصفح. جرّب Google Chrome.');
      return;
    }
    const mimeType = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find(type => MediaRecorder.isTypeSupported(type));
    if (!mimeType) {
      setFreeVideoError('متصفحك لا يدعم صيغة الفيديو المطلوبة. جرّب Google Chrome المحدّث.');
      return;
    }
    setFreeBusy(true);
    const stream = canvas.captureStream(24);
    const recorder = new MediaRecorder(stream, { mimeType });
    const chunks = [];
    let finished = false;
    const stopWithError = message => {
      if (finished) return;
      finished = true;
      try { if (recorder.state !== 'inactive') recorder.stop(); } catch {}
      stream.getTracks().forEach(track => track.stop());
      setFreeBusy(false);
      setFreeVideoError(message);
    };
    recorder.ondataavailable = event => { if (event.data?.size) chunks.push(event.data); };
    recorder.onerror = () => stopWithError('حدث خطأ أثناء تسجيل الفيديو. حاول فتح الموقع في Chrome ثم أعد المحاولة.');
    recorder.onstop = () => {
      if (finished) return;
      finished = true;
      const blob = new Blob(chunks, { type: mimeType });
      if (!blob.size) {
        setFreeBusy(false);
        setFreeVideoError('لم يتمكن المتصفح من حفظ الفيديو. جرّب Chrome.');
      } else {
        setFreeVideoUrl(URL.createObjectURL(blob));
        setFreeBusy(false);
      }
      stream.getTracks().forEach(track => track.stop());
    };
    const started = performance.now();
    const duration = 5000;
    const draw = now => {
      if (finished) return;
      const t = Math.min(1, (now - started) / duration);
      const w = canvas.width, h = canvas.height;
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#10152c'); bg.addColorStop(.55, '#514078'); bg.addColorStop(1, '#d17d70');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      const sunX = w * (.72 - t * .34), sunY = 235 + Math.sin(t * Math.PI) * 24;
      const glow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 210);
      glow.addColorStop(0, 'rgba(255,220,170,.9)'); glow.addColorStop(1, 'rgba(255,190,160,0)');
      ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f8c99c'; ctx.beginPath(); ctx.arc(sunX, sunY, 72, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#27223e'; ctx.beginPath(); ctx.moveTo(0, 510); ctx.lineTo(240, 365); ctx.lineTo(460, 510); ctx.lineTo(760, 340); ctx.lineTo(1020, 505); ctx.lineTo(1280, 390); ctx.lineTo(1280, 720); ctx.lineTo(0, 720); ctx.fill();
      ctx.fillStyle = '#151a2d'; ctx.fillRect(0, 570, w, 150);
      ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,.72)'; ctx.font = '600 24px Arial'; ctx.fillText('VISIONAI STUDIO', w / 2, 105);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 54px Arial'; ctx.fillText('ONE FIXED VIDEO', w / 2, 475);
      ctx.fillStyle = '#e6dafa'; ctx.font = '28px Arial'; ctx.fillText('الفكرة تتحول إلى مشهد', w / 2, 525);
      ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(250, 625, 780, 5);
      ctx.fillStyle = '#d8c5ff'; ctx.fillRect(250, 625, 780 * t, 5);
      if (t < 1) requestAnimationFrame(draw);
      else recorder.stop();
    };
    try {
      recorder.start();
      requestAnimationFrame(draw);
    } catch {
      stopWithError('تعذّر بدء تسجيل الفيديو. جرّب Chrome المحدّث.');
    }
  }

  async function generateVideo(e) {
    e?.preventDefault();
    setNotice('');
    setVideo(null);
    if (!apiEnabled) {
      setNotice('هذه نسخة العرض الثابتة. لتشغيل التوليد فعلياً، انشر الموقع على Vercel وأضف مفاتيح الخادم الموضحة في ملف README.');
      return;
    }
    if (!prompt.trim()) { setNotice('اكتب وصف الفيديو أو استخدم الفكرة التجريبية أولاً.'); return; }
    if (!accessCode.trim()) { setNotice('أدخل رمز الوصول الخاص بالنسخة التجريبية.'); return; }
    setBusy(true);
    setStage('نرسل وصفك إلى محرك الفيديو...');
    try {
      const headers = { 'Content-Type': 'application/json', 'x-visionai-code': accessCode.trim() };
      const submit = await fetch('/api/video', { method: 'POST', headers, body: JSON.stringify({ prompt: prompt.trim(), style, aspectRatio: format, resolution }) });
      const submitted = await submit.json().catch(() => ({}));
      if (!submit.ok) throw new Error(submitted.error || 'تعذّر إرسال طلب التوليد.');
      const requestId = submitted.requestId;
      if (!requestId) throw new Error('لم يُرجع محرك الفيديو رقم الطلب.');
      let completed = false;
      for (let attempt = 0; attempt < 90; attempt++) {
        await new Promise(resolve => window.setTimeout(resolve, 2500));
        setStage(attempt < 3 ? 'نرتّب طلبك في طابور التوليد...' : 'يجري الآن إنشاء المشاهد والصوت...');
        const response = await fetch('/api/video?id=' + encodeURIComponent(requestId), { headers: { 'x-visionai-code': accessCode.trim() } });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error || 'حدث خطأ أثناء متابعة التوليد.');
        if (data.status === 'COMPLETED' && data.videoUrl) {
          const item = { id: requestId, url: data.videoUrl, prompt: prompt.trim(), createdAt: new Date().toISOString(), resolution };
          setVideo(item);
          setHistory(previous => {
            const next = [item, ...previous.filter(entry => entry.id !== item.id)].slice(0, 8);
            try { localStorage.setItem('visionai-video-history', JSON.stringify(next)); } catch {}
            return next;
          });
          setStage('');
          completed = true;
          break;
        }
        if (data.status === 'FAILED') throw new Error(data.error || 'لم يكتمل إنشاء الفيديو.');
      }
      if (!completed) throw new Error('ما زال الطلب قيد المعالجة. أعد المحاولة بعد قليل من سجل الطلبات أو تحقق من حالة الخدمة.');
    } catch (error) {
      setNotice(error.message || 'تعذّر إنشاء الفيديو. تحقق من الإعدادات وحاول مرة أخرى.');
      setStage('');
    } finally {
      setBusy(false);
    }
  }

  return <div className="site" dir="rtl">
    <header className="site-header">
      <a className="brand" href="#home" onClick={()=>setMenu(false)}><span className="brand-icon"><WandSparkles size={20}/></span><span><b>VisionAI</b><small>STUDIO</small></span></a>
      <button className="mobile-menu" aria-label="فتح القائمة" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      <nav className={menu?'site-nav open':'site-nav'}>
        <a href="#features" onClick={()=>setMenu(false)}>المميزات</a><a href="#how" onClick={()=>setMenu(false)}>كيف يعمل</a><a href="#studio" onClick={()=>setMenu(false)}>إنشاء فيديو</a>
        <a className="nav-cta" href="#studio" onClick={()=>setMenu(false)}>ابدأ الآن <ArrowLeft size={15}/></a>
      </nav>
    </header>
    <main id="home">
      <section className="hero">
        <div className="hero-bg"/><div className="hero-content">
          <div className="eyebrow"><span className="live-dot"/> استوديو صناعة الفيديو بالذكاء الاصطناعي</div>
          <h1>فكرتك تستحق أن<br/><em>تتحول إلى مشهد.</em></h1>
          <p className="hero-lead">اكتب ما تتخيله، اختر أسلوبك، وشاهد فكرتك تتحول إلى فيديو مولّد بالذكاء الاصطناعي. كل ذلك من المتصفح.</p>
          <div className="hero-actions"><a className="button-primary" href="#studio">أنشئ أول فيديو <ArrowLeft size={17}/></a><a className="button-quiet" href="#how"><span className="play-circle"><Play size={13} fill="currentColor"/></span> اكتشف كيف يعمل</a></div>
          <div className="hero-proof"><span><Check size={14}/> واجهة عربية</span><span><Check size={14}/> فيديو مع صوت</span><span><Check size={14}/> يعمل من المتصفح</span></div>
        </div>
        <div className="hero-visual" aria-label="تصميم توضيحي لفيديو سينمائي"><div className="visual-glow"/><div className="visual-window"><div className="window-top"><span/><span/><span/><b>VISIONAI / CREATIVE CANVAS</b></div><div className="preview-screen"><div className="preview-grid"/><div className="preview-sun"/><div className="preview-horizon"/><div className="preview-title">CREATE<br/><strong>YOUR STORY</strong></div><div className="preview-play"><Play size={18} fill="currentColor"/></div></div><div className="timeline"><div className="timeline-track"><i/><i/><i/></div><div className="timeline-meta"><span>SCENE 01</span><span>AI VIDEO / 768P</span></div></div></div><div className="floating-note note-one"><Sparkles size={15}/> من النص إلى الفيديو</div><div className="floating-note note-two"><AudioLines size={15}/> حركة وصوت متزامنان</div></div>
      </section>
      <section className="trust-strip"><span>رحلتك الإبداعية في ثلاث مراحل</span><i/><b>IDEA</b><i/><b>GENERATE</b><i/><b>DOWNLOAD</b></section>
      <section className="section features" id="features"><div className="section-intro"><span className="section-kicker">إبداع بلا تعقيد</span><h2>كل ما تحتاجه لتبدأ<br/>رحلة صناعة الفيديو.</h2><p>تجربة متكاملة من كتابة الوصف إلى مشاهدة النتيجة النهائية.</p></div><div className="feature-grid">{features.map((f,i)=><article className="feature-card" key={f.title}><div className={'feature-icon f'+i}><f.icon size={22}/></div><span className="feature-number">0{i+1}</span><h3>{f.title}</h3><p>{f.text}</p><ArrowUpLeft className="feature-arrow" size={19}/></article>)}</div></section>
      <section className="how-section" id="how"><div className="how-inner"><div><span className="section-kicker">بخطوات بسيطة</span><h2>اكتب الفكرة.<br/><em>وشاهدها تتحرك.</em></h2><p>ابدأ بمشهد واحد قصير، عدّل الوصف، ثم جرّب أفكاراً جديدة حتى تصل إلى النتيجة التي تريدها.</p><a className="button-primary" href="#studio">جرّب مساحة العمل <ArrowLeft size={16}/></a></div><div className="steps">{steps.map(([n,t,d])=><div className="step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><Check size={17}/></div>)}</div></div></section>
      <section className="section studio-section" id="studio"><div className="studio-heading"><div><span className="section-kicker">مساحة صناعة الفيديو</span><h2>حوّل وصفك إلى فيديو.</h2><p>ابدأ بخمس ثوانٍ، واختر الجودة بعد الاطلاع على تكلفتها.</p></div><span className="preview-badge"><span/> {apiEnabled?'محرك التوليد':'وضع المعاينة'}</span></div>
        <form className="studio-card" onSubmit={generateVideo}>
          <label htmlFor="idea">وصف الفيديو الذي تريد إنشاءه</label>
          <textarea id="idea" maxLength={3000} value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="مثال: لقطة سينمائية لسيارة رياضية تعبر طريقاً جبلياً عند الغروب، حركة كاميرا ناعمة، انعكاسات واقعية، إضاءة ذهبية..."/>
          <div className="prompt-tools"><button type="button" className="sample-button" onClick={()=>setPrompt(samplePrompt)}><Sparkles size={14}/> جرّب فكرة سينمائية جاهزة</button><span>{prompt.length}/3000</span></div>
          <div className="studio-controls">
            <div><label htmlFor="style">الأسلوب</label><div className="select-box"><select id="style" value={style} onChange={e=>setStyle(e.target.value)}><option>سينمائي</option><option>واقعي</option><option>إعلاني</option><option>أنيميشن</option><option>وثائقي</option></select><ChevronDown size={15}/></div></div>
            <div><label htmlFor="format">المقاس</label><div className="select-box"><select id="format" value={format} onChange={e=>setFormat(e.target.value)}><option value="16:9">أفقي 16:9</option><option value="9:16">عمودي 9:16</option><option value="1:1">مربع 1:1</option></select><ChevronDown size={15}/></div></div>
            <div><label htmlFor="resolution">الجودة والتكلفة</label><div className="select-box"><select id="resolution" value={resolution} onChange={e=>setResolution(e.target.value)}><option value="480P">480p — $0.25 تقريباً</option><option value="768P">768p — $0.40 تقريباً</option></select><ChevronDown size={15}/></div></div>
          </div>
          <div className="free-studio-box">
            <div><b>جرّب إنشاء فيديو مجاني الآن</b><p>هذا فيديو تجريبي واحد ثابت مدته 5 ثوانٍ. سيبقى نفسه مهما غيّرت وصفك، ولن يتم إنشاء مقطع مختلف عند الضغط مرة أخرى.</p></div>
            <button type="button" className="free-create-button" onClick={generateFreeVideo} disabled={freeBusy}>{freeBusy ? 'جارٍ تجهيز الفيديو...' : freeVideoUrl ? 'الفيديو الثابت جاهز' : 'إنشاء الفيديو الثابت'} <Play size={15}/></button>
            {freeVideoError && <p className="free-error" role="alert">{freeVideoError}</p>}
            {freeVideoUrl && <div className="free-video-result"><video controls playsInline src={freeVideoUrl}/><a className="download-link" href={freeVideoUrl} download="visionai-free-video.webm"><Download size={15}/> تنزيل الفيديو المجاني</a></div>}
          </div>
          <div className="cost-line"><span><Clock3 size={14}/> مدة الفيديو: 5 ثوانٍ مع صوت مولّد</span><b>التكلفة التقديرية: {estimatedCost}</b></div>
          <div className="access-row"><label htmlFor="access"><LockKeyhole size={14}/> رمز النسخة التجريبية</label><input id="access" type="password" autoComplete="off" value={accessCode} onChange={e=>setAccessCode(e.target.value)} placeholder="أدخل رمز الوصول الذي تضبطه في إعدادات الاستضافة"/></div>
          <div className="studio-controls submit-row"><span className="secure-note"><ShieldCheck size={14}/> مفتاح مزوّد الذكاء الاصطناعي لا يظهر في المتصفح.</span><button className="button-primary" type="submit" disabled={busy||!apiEnabled}>{busy?'جارٍ إنشاء الفيديو...':'أنشئ الفيديو الآن'} <Sparkles size={16}/></button></div>
          {busy&&<div className="generation-status" role="status"><span className="loader"/><div><b>نعمل على فيديوك</b><p>{stage}</p></div></div>}
          {notice&&<div className="notice" role="alert">{notice}<button type="button" onClick={()=>setNotice('')} aria-label="إغلاق"><X size={15}/></button></div>}
          {!apiEnabled&&<p className="setup-hint">التوليد الفعلي يحتاج استضافة تدعم وظائف الخادم، ومفتاح fal محفوظاً كمتغير سري في الاستضافة.</p>}
          {video&&<div className="video-result"><div className="result-heading"><b><Check size={16}/> اكتمل إنشاء الفيديو</b><span>{video.resolution||resolution}</span></div><video controls playsInline preload="metadata" src={video.url}/><a className="download-link" href={video.url} target="_blank" rel="noreferrer"><Download size={16}/> افتح الفيديو أو احفظه</a><p>احفظ نسخة على جهازك؛ روابط الوسائط لدى المزوّد قد تخضع لسياسة انتهاء الصلاحية.</p></div>}
          <div className="studio-foot"><span><ShieldCheck size={14}/> لا يبدأ أي توليد مدفوع قبل ضغط زر الإنشاء.</span><span>H3 Max · fal</span></div>
        </form>
        {history.length>0&&<div className="history-panel"><h3>مشاريعك الأخيرة على هذا الجهاز</h3><div className="history-list">{history.map(item=><a key={item.id} href={item.url} target="_blank" rel="noreferrer"><Film size={16}/><span>{item.prompt.slice(0,75)}{item.prompt.length>75?'…':''}</span><ArrowUpLeft size={15}/></a>)}</div><p>هذه القائمة محفوظة في متصفحك فقط، وليست حساباً سحابياً.</p></div>}
      </section>
      <section className="closing"><div className="closing-icon"><Clapperboard size={26}/></div><span className="section-kicker">قصتك تبدأ هنا</span><h2>جاهز تحوّل فكرتك إلى إبداع؟</h2><p>ابدأ بمشهد قصير، ثم ابنِ قصتك لقطة بعد لقطة.</p><a className="button-primary" href="#studio">ابدأ الآن <ArrowLeft size={17}/></a></section>
    </main>
    <footer className="site-footer"><a className="brand" href="#home"><span className="brand-icon"><WandSparkles size={18}/></span><span><b>VisionAI</b><small>STUDIO</small></span></a><span>© 2027 VisionAI Studio. جميع الحقوق محفوظة.</span><a href="#home">العودة للأعلى ↑</a></footer>
  </div>;
}
