// 한국 타일 그림 (직접 그린 SVG, 64×64). AI 그림·남의 그림 안 씀 — 손으로 좌표를 적은 납작한 그림이에요.
// 선: 먹색 #3A2E26 2.5px, 색: 오방색을 차분하게(적·청·황·백·흑 + 나물 초록).
// 실제 출시 그림은 이 방향을 따라 일러스트레이터(사람)가 다시 그리는 걸 권해요(README).
(function () {
  const K = '#3A2E26', R = '#C8463A', B = '#2F6DB5', Y = '#E8B33C', G = '#5E8F3A', W = '#FFFFFF', BR = '#8A5530';
  const s = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" stroke="${K}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
  // 그릇(백자 + 청 띠)
  const bowl = (inner) => `${inner}<path d="M10 32h44c0 12-9.5 20-22 20S10 44 10 32z" fill="${W}"/><path d="M13.5 40h37" stroke="${B}" stroke-width="3"/><path d="M24 52h16v4H24z" fill="${W}"/>`;
  const hangul = (ch, col) => s(`<text x="32" y="47" text-anchor="middle" font-family="'Noto Serif KR','Nanum Myeongjo',serif" font-weight="900" font-size="44" fill="${col}" stroke="none">${ch}</text>`);
  const A = {
    bap: s(bowl(`<path d="M12 33c1-9 9-14 20-14s19 5 20 14z" fill="${W}"/><path d="M22 25.5l2 1M31 23l2 .6M40 25l1.8 1.2M27 29l2 .4" stroke-width="2"/>`)),
    guk: s(bowl(`<ellipse cx="32" cy="32" rx="22" ry="5" fill="#D99A4E"/><path d="M24 31.5h6M35 33h5" stroke="${G}" stroke-width="3"/><path d="M24 14c-3 4 3 6 0 10M32 12c-3 4 3 6 0 10M40 14c-3 4 3 6 0 10" fill="none" stroke-width="2"/>`)),
    kimchi: s(`<ellipse cx="32" cy="48" rx="24" ry="7" fill="${W}"/><path d="M14 46c-2-12 6-22 18-24 12 2 20 12 18 24-6 4-30 4-36 0z" fill="${R}"/><path d="M20 30c4 4 8 6 12 6s8-2 12-6" fill="none" stroke="#F3D7A8" stroke-width="3"/><path d="M26 22c2-8 10-10 12-4" fill="${G}"/><path d="M24 40l4-3M36 42l4-3M30 45l3-2" stroke="#F3D7A8" stroke-width="2"/>`),
    spoon: s(`<ellipse cx="32" cy="17" rx="10" ry="12" fill="#C9D1DA"/><path d="M32 29v27" stroke-width="5"/><path d="M32 29v27" stroke="#C9D1DA" stroke-width="2"/><path d="M28 12c1-3 3-4 5-4" fill="none" stroke="${W}" stroke-width="2"/>`),
    chop: s(`<path d="M24 8l5 50M40 8l-5 50" stroke-width="6"/><path d="M24 8l5 50M40 8l-5 50" stroke="#C9D1DA" stroke-width="2.6"/><path d="M24.6 14l3.6.0M35.8 14l3.6 0" stroke="${K}" stroke-width="2"/>`),
    tteokguk: s(bowl(`<ellipse cx="32" cy="32" rx="22" ry="5.5" fill="#EFE3C8"/><ellipse cx="24" cy="31" rx="5" ry="2.6" fill="${W}"/><ellipse cx="34" cy="33" rx="5" ry="2.6" fill="${W}"/><ellipse cx="41" cy="30.5" rx="4.5" ry="2.4" fill="${W}"/><path d="M28 29.5h3" stroke="${Y}" stroke-width="3"/><path d="M38 34.5h3" stroke="${G}" stroke-width="3"/>`)),
    bok: s(`<path d="M22 22c-8 6-12 14-11 22 1 9 9 13 21 13s20-4 21-13c1-8-3-16-11-22z" fill="#D64B5C"/><path d="M22 22c4-3 16-3 20 0" fill="none"/><path d="M20 16l6 6M44 16l-6 6" stroke="${Y}" stroke-width="3.5"/><circle cx="32" cy="21" r="3.5" fill="${Y}"/><path d="M24 40h16M32 33v15" stroke="${Y}" stroke-width="2.6"/><path d="M26 34l12 12M38 34L26 46" stroke="${Y}" stroke-width="1.6" opacity=".9"/>`),
    songpyeon: s(`<path d="M8 40c0-10 8-16 16-16 6 0 9 6 9 12 0 7-4 10-12 10-7 0-13-1-13-6z" fill="#A9CC86"/><path d="M30 44c0-10 8-16 16-16 6 0 10 6 10 12 0 6-5 9-12 9-8 0-14-1-14-5z" fill="#F0B3B8"/><path d="M20 34c0-9 7-15 14-15 6 0 9 5 9 11 0 6-4 9-11 9-7 0-12-1-12-5z" fill="${W}"/><path d="M24 30c3 2 7 2 10 0M12 37c3 2 7 2 10 0M35 40c3 2 7 2 10 0" fill="none" stroke-width="1.8"/>`),
    moon: s(`<circle cx="32" cy="30" r="20" fill="${Y}"/><path d="M22 24c2-1 4-1 5 1M36 36c2 0 3 1 4 2M28 38h2" fill="none" stroke="#B98515" stroke-width="2.2"/><path d="M8 54c6-4 12-4 18 0s12 4 18 0 10-4 12-2" fill="none" stroke="${B}" stroke-width="3"/>`),
    jangdok: s(`<path d="M18 22h28c6 6 8 14 6 22-2 8-8 12-20 12s-18-4-20-12c-2-8 0-16 6-22z" fill="${BR}"/><path d="M16 22c0-4 7-7 16-7s16 3 16 7c0 3-7 4-16 4s-16-1-16-4z" fill="#6B3F22"/><path d="M14 36c10 3 26 3 36 0" fill="none" stroke="#C9935E" stroke-width="2"/><path d="M22 46c6 2 14 2 20 0" fill="none" stroke="#C9935E" stroke-width="2"/>`),
    buchae: s(`<path d="M32 54L8 26C14 14 50 14 56 26z" fill="${W}"/><path d="M32 54L8 26c4-7 13-11 24-11z" fill="${R}"/><path d="M32 54L56 26c-4-7-13-11-24-11z" fill="${B}"/><path d="M32 54l-14-31M32 54l0-38M32 54l14-31" stroke="#F3D7A8" stroke-width="1.6"/><path d="M32 54v6" stroke-width="4"/>`),
    gimbap: s(`<circle cx="22" cy="34" r="13" fill="#2B2B2B"/><circle cx="22" cy="34" r="9.5" fill="${W}" stroke="none"/><circle cx="19.5" cy="32" r="2.4" fill="${Y}" stroke="none"/><circle cx="25" cy="33" r="2.2" fill="${G}" stroke="none"/><circle cx="22" cy="37.5" r="2.2" fill="${R}" stroke="none"/><circle cx="44" cy="30" r="13" fill="#2B2B2B"/><circle cx="44" cy="30" r="9.5" fill="${W}" stroke="none"/><circle cx="41.5" cy="28" r="2.4" fill="${Y}" stroke="none"/><circle cx="47" cy="29" r="2.2" fill="${G}" stroke="none"/><circle cx="44" cy="33.5" r="2.2" fill="#E07A3A" stroke="none"/>`),
    bibimbap: s(bowl(`<path d="M11 33c1-8 9-13 21-13s20 5 21 13z" fill="${W}"/><path d="M16 31c2-4 6-6 9-6l1 7z" fill="${G}"/><path d="M27 24c3-1 7-1 9 1l-3 7h-6z" fill="#E07A3A"/><path d="M38 25c4 1 8 3 9 7l-11 1z" fill="#8A4A2A"/><circle cx="32" cy="27" r="5" fill="${W}"/><circle cx="32" cy="27" r="2.4" fill="${Y}" stroke="none"/>`)),
    bulgogi: s(`<ellipse cx="32" cy="40" rx="26" ry="12" fill="${W}"/><path d="M15 38c4-6 10-5 13-2s8 4 12 0 9-3 10 2c-2 5-6 7-12 6-5 2-10 2-14 0-5 1-8-2-9-6z" fill="#7A3F22"/><path d="M20 37c3-1 5 0 7 2M33 36c3-1 6 0 8 2" fill="none" stroke="#B5703F" stroke-width="2"/><path d="M24 34h5M38 33h4" stroke="${G}" stroke-width="3"/><path d="M30 31l2 2" stroke="${W}" stroke-width="2"/>`),
    jeon: s(`<ellipse cx="32" cy="42" rx="26" ry="11" fill="${W}"/><ellipse cx="24" cy="38" rx="12" ry="7" fill="#F2C766"/><ellipse cx="40" cy="42" rx="12" ry="7" fill="#F2C766"/><path d="M19 36h4M27 39h3M36 41h4M43 44h3" stroke="${G}" stroke-width="2.6"/><path d="M24 36.5l2 1M40 40l2 1" stroke="${R}" stroke-width="2.2"/>`),
    namul: s(`<ellipse cx="32" cy="44" rx="24" ry="9" fill="${W}"/><path d="M14 42c4-10 10-14 18-14s14 4 18 14c-6 4-30 4-36 0z" fill="#6FA046"/><path d="M20 38c4-4 8-6 12-6M30 40c4-5 9-7 14-6M24 42c2-3 5-4 8-4" fill="none" stroke="#3F6A22" stroke-width="2"/>`),
    hanok: s(`<path d="M6 30c8 0 14-12 26-12s18 12 26 12c-2 4-6 4-8 3H14c-2 1-6 1-8-3z" fill="#4A4F5A"/><path d="M14 33h36v19H14z" fill="#F4E8D0"/><path d="M27 52V39h10v13" fill="${BR}"/><path d="M18 38h6v6h-6zM40 38h6v6h-6z" fill="${W}"/><path d="M10 32c6-1 12-8 22-8s16 7 22 8" fill="none" stroke="#9AA3AF" stroke-width="2"/>`),
    gukbap: s(bowl(`<ellipse cx="32" cy="32" rx="22" ry="5.5" fill="#F0E2BE"/><path d="M18 31c3-3 4-3 6 0M26 33c3-3 4-3 6 0M34 31c3-3 4-3 6 0M41 33c2-2 3-2 5 0" fill="none" stroke="${Y}" stroke-width="2.4"/><path d="M22 29l3 1M38 29l3 1" stroke="${G}" stroke-width="2.6"/>`)),
    gyeol: hangul('ㄱ', '#1F4F8F'),
    a_v: hangul('ㅏ', '#A8352B'),
    ga: hangul('가', K),
    nieun: hangul('ㄴ', '#1F4F8F'),
    na: hangul('나', K),
  };
  // 이름(그림 아래 글자·읽어 주기)
  const N = { bap: '밥', guk: '국', kimchi: '김치', spoon: '숟가락', chop: '젓가락', tteokguk: '떡국', bok: '복주머니', songpyeon: '송편', moon: '보름달', jangdok: '장독', buchae: '부채', gimbap: '김밥', bibimbap: '비빔밥', bulgogi: '불고기', jeon: '전', namul: '나물', hanok: '한옥', gukbap: '국밥', gyeol: 'ㄱ', a_v: 'ㅏ', ga: '가', nieun: 'ㄴ', na: '나' };
  window.ART = A; window.ART_NAME = N;
})();
