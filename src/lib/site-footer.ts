// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Jongmin (Amos) Jung
// www 바닥 — Thoys 종이 마을 v2(원본 thoys-design web/footer/village, 12/25). 첫 화면·소개는 homeFooter, 보험 칼럼은 columnFooter(©를 넣지 않아요 — 사용자 12/8).
import { SITE, type Lang } from '../data/site';
import { villageFooter, VILLAGE_JS } from './village.mjs';

export const FOOTER_JS = VILLAGE_JS;

export function homeFooter(lang: Lang, top = true): string {
	const ko = lang === 'ko';
	return villageFooter({
		lang, here: 'home', top,
		note: ko
			? '<p>Thoys는 \'The House Of Your Servant\'를 줄인 이름이에요. 찾아오신 분께 도움이 되는 집이고 싶어요.</p><p>보험 칼럼은 라이선스 에이전트가 따로 써요 · <a href="/insurance/">보험 칼럼 보기</a></p>'
			: '<p>Thoys is short for \'The House Of Your Servant\': a place made to help whoever stops by.</p><p>Insurance columns are written separately by a licensed agent · <a href="/en/insurance/">Insurance columns</a></p>',
		links: ko
			? [['소개', '/about/'], ['info@thoysinc.com', 'mailto:info@thoysinc.com'], ['개인정보처리방침', '/privacy/']]
			: [['About', '/en/about/'], ['info@thoysinc.com', 'mailto:info@thoysinc.com'], ['Privacy Policy', '/en/privacy/']],
	});
}

export function columnFooter(lang: Lang): string {
	const ko = lang === 'ko', s = SITE[lang];
	return villageFooter({
		lang, copy: '',
		note: `<p>${s.footLic}</p><p>${s.footDisc}</p>`,
		links: ko ? [['소개', '/about/'], ['info@thoysinc.com', 'mailto:info@thoysinc.com'], ['개인정보처리방침', '/privacy/']] : [['About', '/en/about/'], ['info@thoysinc.com', 'mailto:info@thoysinc.com'], ['Privacy Policy', '/en/privacy/']],
	});
}
