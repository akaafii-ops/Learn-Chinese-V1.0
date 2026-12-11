import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Content-Type': 'application/json' };
serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: cors });
  const auth = req.headers.get('Authorization');
  if (!auth) return new Response(JSON.stringify({ error: 'Sign in required' }), { status: 401, headers: cors });
  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: auth } } });
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return new Response(JSON.stringify({ error: 'Sign in required' }), { status: 401, headers: cors });
  const { message } = await req.json();
  if (typeof message !== 'string' || !message.trim() || message.length > 2000) return new Response(JSON.stringify({ error: 'Message must be 1–2000 characters' }), { status: 400, headers: cors });
  const key = Deno.env.get('OPENAI_API_KEY');
  if (!key) return new Response(JSON.stringify({ error: 'Tutor service is not configured yet' }), { status: 503, headers: cors });
  const upstream = await fetch('https://api.openai.com/v1/responses', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'gpt-4.1-mini', instructions: 'You are a warm Mandarin tutor for an absolute beginner who speaks English. Teach Simplified Chinese, include pinyin with tone marks, give concise explanations, correct gently, and keep conversation at beginner level.', input: message, max_output_tokens: 500 }) });
  const result = await upstream.json();
  if (!upstream.ok) return new Response(JSON.stringify({ error: 'Tutor could not respond. Please try again.' }), { status: 502, headers: cors });
  const reply = result.output?.flatMap((item: { content?: { text?: string }[] }) => item.content ?? []).map((item: { text?: string }) => item.text ?? '').filter(Boolean).join('\n') ?? '';
  return new Response(JSON.stringify({ reply }), { headers: cors });
});
