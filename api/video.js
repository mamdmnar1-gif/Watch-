import { timingSafeEqual } from 'node:crypto';

const MODEL = 'minimax/h3-max/text-to-video';
const APP_QUEUE = 'https://queue.fal.run/minimax/h3-max';
const MAX_PROMPT_LENGTH = 3000;

function send(res, status, payload) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  return res.status(status).json(payload);
}

function safeEqual(left, right) {
  const a = Buffer.from(String(left || ''));
  const b = Buffer.from(String(right || ''));
  return a.length > 0 && a.length === b.length && timingSafeEqual(a, b);
}

async function falFetch(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: 'Key ' + process.env.FAL_KEY,
      ...(options.headers || {}),
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = typeof data.detail === 'string' ? data.detail : 'The video provider returned an error.';
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return data;
}

export default async function handler(req, res) {
  if (req.method !== 'POST' && req.method !== 'GET') {
    res.setHeader('Allow', 'GET, POST');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const expectedCode = process.env.VISIONAI_ACCESS_CODE;
  const suppliedCode = req.headers['x-visionai-code'];
  if (!expectedCode || !process.env.FAL_KEY) {
    return send(res, 503, { error: 'خدمة الفيديو غير مهيأة بعد في إعدادات الاستضافة.' });
  }
  if (!safeEqual(suppliedCode, expectedCode)) {
    return send(res, 401, { error: 'رمز الوصول غير صحيح.' });
  }

  try {
    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
      if (prompt.length < 8 || prompt.length > MAX_PROMPT_LENGTH) {
        return send(res, 400, { error: 'اكتب وصفاً بين 8 و3000 حرف.' });
      }

      const styles = new Set(['سينمائي', 'واقعي', 'إعلاني', 'أنيميشن', 'وثائقي']);
      const ratios = new Set(['16:9', '9:16', '1:1']);
      const resolutions = new Set(['480P', '768P']);
      const style = styles.has(body.style) ? body.style : 'سينمائي';
      const aspectRatio = ratios.has(body.aspectRatio) ? body.aspectRatio : '16:9';
      const resolution = resolutions.has(body.resolution) ? body.resolution : '480P';
      const enrichedPrompt = 'Visual direction: ' + style + '. Produce one coherent, polished short video with natural motion, intentional camera movement, consistent subjects, professional lighting and detailed composition. User brief: ' + prompt;

      const queued = await falFetch('https://queue.fal.run/' + MODEL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: enrichedPrompt,
          duration: 5,
          resolution,
          aspect_ratio: aspectRatio,
          generate_audio: true,
          prompt_expansion_mode: 'balanced',
          enable_safety_checker: true,
        }),
      });
      if (!queued.request_id) return send(res, 502, { error: 'لم يرجع مزوّد الفيديو رقم الطلب.' });
      return send(res, 202, { requestId: queued.request_id, status: 'IN_QUEUE' });
    }

    const requestId = typeof req.query?.id === 'string' ? req.query.id : '';
    if (!/^[a-zA-Z0-9-]{16,100}$/.test(requestId)) {
      return send(res, 400, { error: 'رقم طلب غير صالح.' });
    }
    const encodedId = encodeURIComponent(requestId);
    const status = await falFetch(APP_QUEUE + '/requests/' + encodedId + '/status');
    if (status.status !== 'COMPLETED') {
      return send(res, 200, { status: status.status, queuePosition: status.queue_position ?? null });
    }
    if (status.error) return send(res, 200, { status: 'FAILED', error: 'تعذّر إكمال الفيديو لدى مزوّد التوليد.' });

    const result = await falFetch(APP_QUEUE + '/requests/' + encodedId);
    const videoUrl = result?.video?.url;
    if (typeof videoUrl !== 'string' || !videoUrl.startsWith('https://')) {
      return send(res, 502, { error: 'اكتمل الطلب لكن رابط الفيديو غير متاح.' });
    }
    return send(res, 200, { status: 'COMPLETED', videoUrl });
  } catch (error) {
    const status = Number(error.status);
    const safeStatus = status >= 400 && status < 500 ? status : 502;
    return send(res, safeStatus, { error: error.message || 'حدث خطأ غير متوقع أثناء الاتصال بمزوّد الفيديو.' });
  }
}
