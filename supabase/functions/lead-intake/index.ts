import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders } from '../_shared/cors.ts';

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
});

// Cấu hình thông tin bot Telegram của bạn
const TELEGRAM_BOT_TOKEN = "9020496723:AAHLxLj7JDKdWGftQF-cWKSTIKDvyAda_6g";
const TELEGRAM_CHAT_ID = "9007423987";

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ ok: false, message: 'Method not allowed' }, 405);
  try {
    const body = await req.json();
    const name = String(body.name ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const project = String(body.project ?? '').trim();
    const consent = body.consent === true || body.consent === 'on';
    
    const allowedProjects = [
      'Vinhomes Hạ Long Xanh',
      'Vinhomes Hải Vân Bay',
      'Vinhomes King Park',
      'Vinhomes Global Gate',
      'Vinhomes Phố Hiến',
      'Chưa xác định'
    ];

    if (name.length < 2 || name.length > 100 || !/^[0-9+ .()\-]{9,16}$/.test(phone) || !allowedProjects.includes(project) || !consent) {
      return json({ ok: false, message: 'Vui lòng kiểm tra lại thông tin bắt buộc.' }, 400);
    }

    // Xác minh Cloudflare Turnstile nếu có
    const turnstileSecret = Deno.env.get('TURNSTILE_SECRET');
    if (turnstileSecret) {
      const token = String(body.turnstileToken ?? '');
      if (!token) return json({ ok: false, message: 'Vui lòng xác minh bảo mật.' }, 400);
      const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ secret: turnstileSecret, response: token })
      });
      const result = await verify.json();
      if (!result.success) return json({ ok: false, message: 'Xác minh bảo mật chưa thành công.' }, 400);
    }

    // 1. Lưu vào Supabase Database
    const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const row = {
      name, phone, project, consent: true,
      budget: String(body.budget ?? '').slice(0, 80), 
      purpose: String(body.purpose ?? '').slice(0, 100),
      message: String(body.message ?? '').slice(0, 1000), 
      source: String(body.source ?? 'direct').slice(0, 100),
      medium: String(body.medium ?? '').slice(0, 100), 
      campaign: String(body.campaign ?? '').slice(0, 150),
      landing_page: String(body.landing_page ?? '').slice(0, 1000), 
      referrer: String(body.referrer ?? '').slice(0, 1000)
    };

    const { data, error } = await supabase.from('leads').insert(row).select('id,created_at').single();
    if (error) throw error;

    // 2. Đồng bộ Google Sheets
    const sheetUrl = Deno.env.get('GOOGLE_SHEETS_WEBHOOK_URL');
    let sheetSynced = false;
    if (sheetUrl) {
      try {
        const sheetResp = await fetch(sheetUrl, { 
          method: 'POST', 
          headers: { 'Content-Type': 'application/json' }, 
          body: JSON.stringify({ ...row, id: data.id, created_at: data.created_at }) 
        });
        sheetSynced = sheetResp.ok;
      } catch (e) { 
        console.error('Sheets sync failed', e); 
      }
    }

    // 3. Bắn tin nhắn trực tiếp về Telegram cá nhân
    const teleMsg = 
      `🔥 <b>CÓ KHÁCH HÀNG MỚI ĐĂNG KÝ!</b>\n\n` +
      `👤 <b>Khách hàng:</b> ${row.name}\n` +
      `📞 <b>Điện thoại:</b> <code>${row.phone}</code>\n` +
      `🏢 <b>Dự án:</b> ${row.project}\n` +
      `💰 <b>Ngân sách:</b> ${row.budget || 'Chưa chọn'}\n` +
      `🎯 <b>Nhu cầu:</b> ${row.purpose || 'Chưa chọn'}\n` +
      `📝 <b>Ghi chú:</b> ${row.message || 'Không có'}\n` +
      `🌐 <b>Nguồn:</b> ${row.source}`;

    fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: teleMsg,
        parse_mode: 'HTML'
      })
    }).catch((err) => console.error('Telegram sync failed', err));

    return json({ ok: true, id: data.id, sheetSynced });
  } catch (error) {
    console.error(error);
    return json({ ok: false, message: 'Hệ thống chưa xử lý được yêu cầu. Vui lòng gọi trực tiếp.' }, 500);
  }
});
