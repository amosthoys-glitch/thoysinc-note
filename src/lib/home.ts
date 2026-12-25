// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Jongmin (Amos) Jung

// 새 홈(웹 디자인 확정판, thoys-design web/home/handoff) — 빌드 때 마감 D-숫자를 다시 계산해요.
// 확정판 HTML에는 만든 날(12/7) 기준 숫자가 들어 있어요. 여기서 빌드한 날(애리조나) 기준으로 바꾸고,
// 지난 마감은 빼요. 여는 날에는 /assets/home/home.js가 같은 규칙으로 한 번 더 계산해요(HANDOFF-home.md 4절).
import { homeFooter } from './site-footer';

const WORDS = {
	ko: { today: '오늘 마감', big: '오늘', none: '지금 가까운 마감은 없어요. 새 글에서 알려 드릴게요.' },
	en: { today: 'Due today', big: 'Today', none: 'No deadlines coming up right now. New articles will flag the next one.' },
} as const;

export function phoenixToday(): string {
	return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Phoenix' }).format(new Date());
}

// 영어 홈의 생활 블로그 글 링크는 영어판(/en/)으로 이어야 해요(12/24 참모실). 글을 바꿀 때 한국어 주소가 남으면 빌드를 멈춰요.
// 영어판이 없는 쪽(연락하기)만 예외예요.
const LIFE_KO_ONLY = new Set(['contact']);
function checkEnglishLifeLinks(raw: string): void {
	const bad = [...raw.matchAll(/href="https:\/\/life\.thoysinc\.com\/([^"#?]*)"/g)]
		.map((m) => m[1].replace(/\/$/, ''))
		.filter((p) => p !== '' && !p.startsWith('en') && !LIFE_KO_ONLY.has(p));
	if (bad.length) throw new Error(`영어 홈에 한국어 글 주소가 있어요(영어판 /en/으로): ${bad.join(', ')}`);
	if (/href="https:\/\/life\.thoysinc\.com\/"/.test(raw)) throw new Error('영어 홈의 "All articles"는 https://life.thoysinc.com/en/ 이어야 해요');
}

export function renderHome(raw: string, lang: 'ko' | 'en', today = phoenixToday()): string {
	const w = WORDS[lang];
	if (lang === 'en') checkEnglishLifeLinks(raw);
	const T = Date.parse(today);
	let first: { n: number; dd: string; dw: string } | null = null;
	let html = raw.replace('<!--FOOTER-->', () => homeFooter(lang)).replace(/<li data-due="(\d{4}-\d{2}-\d{2})"([^>]*)>([\s\S]*?)<\/li>/g, (_m, due: string, attrs: string, inner: string) => {
		const n = Math.round((Date.parse(due) - T) / 864e5);
		if (n < 0) return '';
		attrs = attrs.replace(/\s*class="today"/, '') + (n === 0 ? ' class="today"' : '');
		inner = inner.replace(/<b>[^<]*<\/b>/, `<b>${n === 0 ? w.today : 'D-' + n}</b>`);
		if (!first) {
			first = {
				n,
				dd: inner.match(/class="dd">([^<]*)</)?.[1] ?? '',
				dw: inner.match(/class="dw">([^<]*)</)?.[1] ?? '',
			};
		}
		return `<li data-due="${due}"${attrs}>${inner}</li>`;
	});
	const f = first as { n: number; dd: string; dw: string } | null;
	if (!f) {
		html = html
			.replace('<div class="tear"', '<div class="tear" hidden')
			.replace(/(<ol class="dues">[\s\S]*?)(<\/ol>)/g, `$1<li class="none">${w.none}</li>$2`);
	} else {
		const i = html.indexOf('class="tear"');
		if (i >= 0) {
			const head = html.slice(0, i);
			const tail = html
				.slice(i)
				.replace(/(<span class="big">)[^<]*(<\/span>)/, `$1${f.n === 0 ? w.big : 'D-' + f.n}$2`)
				.replace(/(<span class="when">)[^<]*(<\/span>)/, `$1${f.dd}${f.n === 0 ? ' · ' + w.today : ''}$2`)
				.replace(/(<span class="what">)[^<]*(<\/span>)/, `$1${f.dw}$2`);
			html = head + tail;
		}
	}
	// 홈 바닥의 보험 칼럼 길(확정판은 #insurance 자리표시) → www 안 목록 페이지(2026-12-07 컨트롤러 결정)
	html = html.replace(/href="#insurance"(\s+data-todo="[^"]*")?/g, `href="${lang === 'en' ? '/en/insurance/' : '/insurance/'}"`);
	return html;
}
