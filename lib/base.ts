export const BASE = process.env.NEXT_PUBLIC_BASE ?? '';
export const img = (n: string) => `${BASE}/img/${n}.webp`;
export const href = (p: string) => `${BASE}${p}`;

export const NAME = 'Pod Lampą';
export const ADDRESS = 'ul. Rydlówka 20, Kraków';
export const PHONE = '+48 12 111 11 11';
export const PHONE_BYE = '+48 12 111 11 12';
export const MAIL = 'recepcja@podlampa.vet';
export const tel = (p: string) => `tel:${p.replace(/\s/g, '')}`;

/** Day clinic 8:00–22:00 every day, night duty 22:00–8:00. */
export const DAY_FROM = 8;
export const NIGHT_FROM = 22;
export const isNightHour = (h: number) => h >= NIGHT_FROM || h < DAY_FROM;

/** Hour in Kraków, whatever the visitor's clock says. */
export function krakowNow(d = new Date()) {
  const p = new Intl.DateTimeFormat('pl-PL', { timeZone: 'Europe/Warsaw', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d);
  const h = +(p.find(x => x.type === 'hour')?.value ?? 0) % 24, m = +(p.find(x => x.type === 'minute')?.value ?? 0);
  return { h, m, hm: `${h}:${String(m).padStart(2, '0')}` };
}

/** Inline in <head>: night mode before first paint. ?pora=noc / ?pora=dzien force it (for screenshots). */
export const NIGHT_BOOT = `try{var q=new URLSearchParams(location.search).get('pora');var h=+new Intl.DateTimeFormat('pl-PL',{timeZone:'Europe/Warsaw',hour:'2-digit',hour12:false}).format(new Date())%24;var n=q==='noc'?1:q==='dzien'?0:(h>=22||h<8);if(n)document.documentElement.classList.add('noc');if(location.pathname.indexOf('/noc/')>-1)document.documentElement.classList.add('nocp')}catch(e){}`;

/** Inline in <head>: hides the page for a moment on EN visits so Polish never flashes. */
export const LANG_BOOT = `try{var q=new URLSearchParams(location.search).get('lang');if(q==='en'||(q!=='pl'&&localStorage.getItem('pl-lang')==='en')){document.documentElement.classList.add('tr');document.documentElement.lang='en';setTimeout(function(){document.documentElement.classList.remove('tr')},1500)}}catch(e){}`;
