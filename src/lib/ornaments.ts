// High-craft inline SVG ornaments, lace frames, botanical florals, wave dividers,
// and stationery textures encoded as data URIs for 100% local, reliable rendering.

function svgUrl(svg: string): string {
  const encoded = encodeURIComponent(svg.trim())
    .replace(/'/g, '%27')
    .replace(/"/g, '%22');
  return `url("data:image/svg+xml,${encoded}")`;
}

// 1. Fine ivory cotton stationery background texture
export const BG_PAPER_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 900" preserveAspectRatio="none">
  <defs>
    <linearGradient id="p" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff9ee"/>
      <stop offset="48%" stop-color="#fff4e4"/>
      <stop offset="100%" stop-color="#f7e7cf"/>
    </linearGradient>
    <radialGradient id="v1" cx="15%" cy="18%" r="55%">
      <stop offset="0%" stop-color="#e8d2b2" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#fff4e4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="v2" cx="85%" cy="72%" r="60%">
      <stop offset="0%" stop-color="#d8be98" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#fff4e4" stop-opacity="0"/>
    </radialGradient>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.34  0 0 0 0 0.22  0 0 0 0.045 0"/>
    </filter>
  </defs>
  <rect width="430" height="900" fill="url(#p)"/>
  <rect width="430" height="900" fill="url(#v1)"/>
  <rect width="430" height="900" fill="url(#v2)"/>
  <rect width="430" height="900" filter="url(#grain)"/>
  <g stroke="#c9a56d" stroke-opacity="0.09" fill="none" stroke-width="0.6">
    <path d="M-10,120 Q120,60 220,140 T440,110"/>
    <path d="M-10,480 Q130,540 240,460 T440,510"/>
    <path d="M-10,760 Q110,700 260,790 T440,730"/>
  </g>
</svg>
`);

// 2. Ornate scalloped lace cover card (aspect ~0.73)
export const OPENING_CARD_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 365 500">
  <defs>
    <linearGradient id="ivoryCard" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fffbf3"/>
      <stop offset="55%" stop-color="#fff4e4"/>
      <stop offset="100%" stop-color="#f3dfc2"/>
    </linearGradient>
    <linearGradient id="goldEdge" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#dfc390"/>
      <stop offset="50%" stop-color="#c9a56d"/>
      <stop offset="100%" stop-color="#a8804a"/>
    </linearGradient>
  </defs>
  <!-- Scalloped outer lace silhouette -->
  <path d="M182.5,14
    C204,14 214,24 226,24 C238,24 249,17 262,25 C275,33 276,47 288,55
    C300,63 314,62 322,76 C330,90 326,105 332,120 C338,135 349,144 349,164
    L349,336
    C349,356 338,365 332,380 C326,395 330,410 322,424 C314,438 300,437 288,445
    C276,453 275,467 262,475 C249,483 238,476 226,476 C214,476 204,486 182.5,486
    C161,486 151,476 139,476 C127,476 116,483 103,475 C90,467 89,453 77,445
    C65,437 51,438 43,424 C35,410 39,395 33,380 C27,365 16,356 16,336
    L16,164
    C16,144 27,135 33,120 C39,105 35,90 43,76 C51,62 65,63 77,55
    C89,47 90,33 103,25 C116,17 127,24 139,24 C151,24 161,14 182.5,14 Z"
    fill="url(#ivoryCard)" stroke="url(#goldEdge)" stroke-width="1.4"/>
  <!-- Inner arch border -->
  <path d="M182.5,34 C248,34 328,74 328,162 L328,338 C328,426 248,466 182.5,466 C117,466 37,426 37,338 L37,162 C37,74 117,34 182.5,34 Z"
    fill="none" stroke="#c9a56d" stroke-width="1.1" stroke-opacity="0.72"/>
  <path d="M182.5,43 C243,43 319,80 319,162 L319,338 C319,420 243,457 182.5,457 C122,457 46,420 46,338 L46,162 C46,80 122,43 182.5,43 Z"
    fill="none" stroke="#3a0c14" stroke-width="0.65" stroke-opacity="0.22" stroke-dasharray="3 3.5"/>
  <!-- Delicate lace eyelet dots around rim -->
  <g fill="#3a0c14" fill-opacity="0.16">
    <circle cx="182.5" cy="24" r="2.2"/>
    <circle cx="148" cy="29" r="1.6"/>
    <circle cx="217" cy="29" r="1.6"/>
    <circle cx="182.5" cy="476" r="2.2"/>
    <circle cx="148" cy="471" r="1.6"/>
    <circle cx="217" cy="471" r="1.6"/>
    <circle cx="27" cy="250" r="1.8"/>
    <circle cx="338" cy="250" r="1.8"/>
  </g>
  <!-- Top & bottom crest diamonds -->
  <g transform="translate(182.5, 56)" fill="none" stroke="#c9a56d" stroke-width="0.9">
    <path d="M-26,0 Q-12,-4 0,-9 Q12,-4 26,0 Q12,4 0,9 Q-12,4 -26,0 Z" fill="#fff4e4" fill-opacity="0.8"/>
    <circle cx="0" cy="0" r="2" fill="#c9a56d"/>
  </g>
  <g transform="translate(182.5, 444)" fill="none" stroke="#c9a56d" stroke-width="0.9">
    <path d="M-26,0 Q-12,-4 0,-9 Q12,-4 26,0 Q12,4 0,9 Q-12,4 -26,0 Z" fill="#fff4e4" fill-opacity="0.8"/>
    <circle cx="0" cy="0" r="2" fill="#c9a56d"/>
  </g>
</svg>
`);

// 3. Verse outer ornamental filigree arch (aspect ~0.61)
export const VERSE_OUT_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 366 600">
  <defs>
    <linearGradient id="archGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e3c795"/>
      <stop offset="50%" stop-color="#c9a56d"/>
      <stop offset="100%" stop-color="#9e7640"/>
    </linearGradient>
  </defs>
  <!-- Outer decorative gothic-baroque arch -->
  <path d="M183,12
    C188,28 214,42 238,56 C296,90 344,154 344,242 L344,548
    C344,568 328,584 308,584 L58,584
    C38,584 22,568 22,548 L22,242
    C22,154 70,90 128,56 C152,42 178,28 183,12 Z"
    fill="none" stroke="url(#archGold)" stroke-width="2.4"/>
  <!-- Secondary inner double arch -->
  <path d="M183,26
    C192,40 218,54 242,68 C292,98 332,158 332,242 L332,542
    C332,559 319,572 302,572 L64,572
    C47,572 34,559 34,542 L34,242
    C34,158 74,98 124,68 C148,54 174,40 183,26 Z"
    fill="none" stroke="#c9a56d" stroke-width="0.95" stroke-dasharray="2 5" stroke-opacity="0.88"/>
  <!-- Corner botanical flourishes -->
  <g fill="none" stroke="#61692e" stroke-width="1.2" stroke-opacity="0.72">
    <path d="M22,540 C48,530 62,550 74,584"/>
    <path d="M344,540 C318,530 304,550 292,584"/>
  </g>
  <g fill="#c9a56d">
    <circle cx="183" cy="12" r="3.5"/>
    <circle cx="164" cy="36" r="1.8"/>
    <circle cx="202" cy="36" r="1.8"/>
    <circle cx="22" cy="252" r="2.2"/>
    <circle cx="344" cy="252" r="2.2"/>
    <circle cx="22" cy="380" r="1.8"/>
    <circle cx="344" cy="380" r="1.8"/>
    <circle cx="52" cy="578" r="2"/>
    <circle cx="314" cy="578" r="2"/>
  </g>
  <!-- Top crest ornament -->
  <g transform="translate(183, 42)" stroke="#c9a56d" stroke-width="1" fill="none">
    <path d="M-24,0 Q-10,-8 0,0 Q10,-8 24,0"/>
    <path d="M-14,6 Q0,14 14,6"/>
    <circle cx="0" cy="-2" r="2.2" fill="#c9a56d"/>
  </g>
</svg>
`);

// 4. Verse inner burgundy arched velvet paper (aspect ~0.69)
export const VERSE_IN_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 345 500">
  <defs>
    <linearGradient id="burgPaper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4c131d"/>
      <stop offset="45%" stop-color="#3a0c14"/>
      <stop offset="100%" stop-color="#26070d"/>
    </linearGradient>
    <radialGradient id="burgGlow" cx="50%" cy="32%" r="60%">
      <stop offset="0%" stop-color="#6b1e2c" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#26070d" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <path d="M172.5,14
    C258,14 331,84 331,178 L331,458
    C331,474 318,486 302,486 L43,486
    C27,486 14,474 14,458 L14,178
    C14,84 87,14 172.5,14 Z"
    fill="url(#burgPaper)"/>
  <path d="M172.5,14
    C258,14 331,84 331,178 L331,458
    C331,474 318,486 302,486 L43,486
    C27,486 14,474 14,458 L14,178
    C14,84 87,14 172.5,14 Z"
    fill="url(#burgGlow)"/>
  <path d="M172.5,24
    C252,24 321,90 321,178 L321,452
    C321,465 310,476 297,476 L48,476
    C35,476 24,465 24,452 L24,178
    C24,90 93,24 172.5,24 Z"
    fill="none" stroke="#c9a56d" stroke-opacity="0.48" stroke-width="0.9"/>
</svg>
`);

// 5. Arched portrait mask silhouette (filled opaque black for CSS mask-image)
export const FRAME_MASK_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 395 500">
  <path d="M197.5,28
    C286,28 361,98 361,196 L361,442
    C361,458 348,472 331,472 L64,472
    C47,472 34,458 34,442 L34,196
    C34,98 109,28 197.5,28 Z"
    fill="#000"/>
</svg>
`);

// 6. Ornate arched portrait border line overlay
export const FRAME_LINE_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 395 500">
  <path d="M197.5,20
    C291,20 369,94 369,196 L369,446
    C369,465 353,480 334,480 L61,480
    C42,480 26,465 26,446 L26,196
    C26,94 104,20 197.5,20 Z"
    fill="none" stroke="#c9a56d" stroke-width="1.8" stroke-opacity="0.92"/>
  <path d="M197.5,28
    C286,28 361,98 361,196 L361,442
    C361,458 348,472 331,472 L64,472
    C47,472 34,458 34,442 L34,196
    C34,98 109,28 197.5,28 Z"
    fill="none" stroke="#fff4e4" stroke-width="1.1" stroke-opacity="0.7"/>
  <circle cx="197.5" cy="20" r="3" fill="#c9a56d"/>
</svg>
`);

// 7. Soft ivory/champagne portrait shell backing
export const FRAME_SHELL_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 395 500">
  <path d="M197.5,14
    C295,14 376,92 376,196 L376,452
    C376,472 360,488 340,488 L55,488
    C35,488 19,472 19,452 L19,196
    C19,92 100,14 197.5,14 Z"
    fill="#3a0c14" fill-opacity="0.22" stroke="#c9a56d" stroke-width="1" stroke-opacity="0.45"/>
</svg>
`);

// 8. Delicate botanical leaf line divider
export const LEAF_LINE_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 28">
  <g fill="none" stroke="#c9a56d" stroke-width="1.1" stroke-linecap="round">
    <path d="M10,14 C48,14 68,14 90,14 C112,14 132,14 170,14" stroke-opacity="0.75"/>
    <path d="M90,14 Q82,5 72,7 Q79,13 90,14 Z" fill="#c9a56d" fill-opacity="0.55"/>
    <path d="M90,14 Q98,5 108,7 Q101,13 90,14 Z" fill="#c9a56d" fill-opacity="0.55"/>
    <path d="M90,14 Q82,23 72,21 Q79,15 90,14 Z" fill="#c9a56d" fill-opacity="0.42"/>
    <path d="M90,14 Q98,23 108,21 Q101,15 90,14 Z" fill="#c9a56d" fill-opacity="0.42"/>
    <path d="M56,14 Q50,8 42,10 Q48,14 56,14 Z" fill="#c9a56d" fill-opacity="0.4"/>
    <path d="M124,14 Q130,8 138,10 Q132,14 124,14 Z" fill="#c9a56d" fill-opacity="0.4"/>
    <circle cx="90" cy="14" r="2.2" fill="#c9a56d"/>
    <circle cx="26" cy="14" r="1.4" fill="#c9a56d"/>
    <circle cx="154" cy="14" r="1.4" fill="#c9a56d"/>
  </g>
</svg>
`);

// 9. Botanical Floral Corner Cluster - Left Top
export const FLOWER_LEFT_TOP_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
  <g fill="none" stroke-linecap="round">
    <!-- Olive eucalyptus branches -->
    <path d="M14,196 C26,138 56,82 142,26" stroke="#61692e" stroke-width="2" stroke-opacity="0.88"/>
    <path d="M40,150 C88,128 118,106 164,84" stroke="#61692e" stroke-width="1.4" stroke-opacity="0.72"/>
    <path d="M56,96 C62,56 76,34 102,16" stroke="#4f5724" stroke-width="1.3" stroke-opacity="0.7"/>
    <!-- Leaves -->
    <g fill="#61692e" fill-opacity="0.82">
      <ellipse cx="42" cy="126" rx="18" ry="8" transform="rotate(-38 42 126)"/>
      <ellipse cx="76" cy="84" rx="20" ry="8" transform="rotate(-24 76 84)"/>
      <ellipse cx="112" cy="48" rx="18" ry="7" transform="rotate(-18 112 48)"/>
      <ellipse cx="144" cy="28" rx="14" ry="5.5" transform="rotate(-10 144 28)"/>
      <ellipse cx="96" cy="118" rx="17" ry="6.5" transform="rotate(14 96 118)" fill="#757f3d"/>
      <ellipse cx="136" cy="96" rx="15" ry="6" transform="rotate(-22 136 96)" fill="#757f3d"/>
      <ellipse cx="26" cy="166" rx="16" ry="7" transform="rotate(-62 26 166)"/>
      <ellipse cx="52" cy="54" rx="13" ry="6" transform="rotate(28 52 54)" fill="#8a9252"/>
    </g>
    <!-- Ivory peony bud -->
    <g transform="translate(116,74)">
      <circle cx="0" cy="0" r="18" fill="#f5e3c6"/>
      <path d="M-11,-3 C-10,-12 4,-14 11,-5 C14,4 7,13 -3,12 C-11,11 -12,4 -11,-3 Z" fill="#fff6e8"/>
      <path d="M-6,1 C-5,-5 3,-7 6,-1 C7,4 2,8 -3,6" fill="none" stroke="#c9a56d" stroke-width="1"/>
      <circle cx="0" cy="0" r="3" fill="#c9a56d"/>
    </g>
    <!-- Deep burgundy garden rose -->
    <g transform="translate(66,112)">
      <circle cx="0" cy="0" r="24" fill="#4f121d"/>
      <path d="M-18,-6 C-15,-19 4,-22 15,-12 C23,-3 18,16 3,20 C-12,23 -23,9 -18,-6 Z" fill="#6b1d2b"/>
      <path d="M-11,-3 C-9,-12 4,-13 10,-6 C15,1 10,11 1,12 C-8,13 -13,5 -11,-3 Z" fill="#822737"/>
      <path d="M-5,-2 C-4,-6 2,-7 5,-3 C7,1 4,6 -1,6 C-5,6 -6,2 -5,-2 Z" fill="#3a0c14"/>
      <circle cx="0" cy="0" r="2.6" fill="#c9a56d" fill-opacity="0.75"/>
    </g>
    <!-- Small blush accent rose -->
    <g transform="translate(40,76)">
      <circle cx="0" cy="0" r="12" fill="#b46b73"/>
      <circle cx="0" cy="0" r="7" fill="#d8a2a6"/>
      <circle cx="0" cy="0" r="3" fill="#822737"/>
    </g>
    <!-- Gold berries -->
    <g fill="#c9a56d">
      <circle cx="152" cy="64" r="3"/>
      <circle cx="162" cy="54" r="2.2"/>
      <circle cx="136" cy="40" r="2.5"/>
      <circle cx="84" cy="42" r="2.4"/>
      <circle cx="48" cy="148" r="2.5"/>
    </g>
  </g>
</svg>
`);

// 10. Botanical Floral Corner Cluster - Right Bottom
export const FLOWER_RIGHT_BOTTOM_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
  <g transform="rotate(180 110 110)" fill="none" stroke-linecap="round">
    <path d="M14,196 C26,138 56,82 142,26" stroke="#61692e" stroke-width="2" stroke-opacity="0.88"/>
    <path d="M40,150 C88,128 118,106 164,84" stroke="#61692e" stroke-width="1.4" stroke-opacity="0.72"/>
    <path d="M56,96 C62,56 76,34 102,16" stroke="#4f5724" stroke-width="1.3" stroke-opacity="0.7"/>
    <g fill="#61692e" fill-opacity="0.82">
      <ellipse cx="42" cy="126" rx="18" ry="8" transform="rotate(-38 42 126)"/>
      <ellipse cx="76" cy="84" rx="20" ry="8" transform="rotate(-24 76 84)"/>
      <ellipse cx="112" cy="48" rx="18" ry="7" transform="rotate(-18 112 48)"/>
      <ellipse cx="144" cy="28" rx="14" ry="5.5" transform="rotate(-10 144 28)"/>
      <ellipse cx="96" cy="118" rx="17" ry="6.5" transform="rotate(14 96 118)" fill="#757f3d"/>
      <ellipse cx="136" cy="96" rx="15" ry="6" transform="rotate(-22 136 96)" fill="#757f3d"/>
      <ellipse cx="26" cy="166" rx="16" ry="7" transform="rotate(-62 26 166)"/>
      <ellipse cx="52" cy="54" rx="13" ry="6" transform="rotate(28 52 54)" fill="#8a9252"/>
    </g>
    <g transform="translate(116,74)">
      <circle cx="0" cy="0" r="18" fill="#f5e3c6"/>
      <path d="M-11,-3 C-10,-12 4,-14 11,-5 C14,4 7,13 -3,12 C-11,11 -12,4 -11,-3 Z" fill="#fff6e8"/>
      <path d="M-6,1 C-5,-5 3,-7 6,-1 C7,4 2,8 -3,6" fill="none" stroke="#c9a56d" stroke-width="1"/>
      <circle cx="0" cy="0" r="3" fill="#c9a56d"/>
    </g>
    <g transform="translate(66,112)">
      <circle cx="0" cy="0" r="24" fill="#4f121d"/>
      <path d="M-18,-6 C-15,-19 4,-22 15,-12 C23,-3 18,16 3,20 C-12,23 -23,9 -18,-6 Z" fill="#6b1d2b"/>
      <path d="M-11,-3 C-9,-12 4,-13 10,-6 C15,1 10,11 1,12 C-8,13 -13,5 -11,-3 Z" fill="#822737"/>
      <path d="M-5,-2 C-4,-6 2,-7 5,-3 C7,1 4,6 -1,6 C-5,6 -6,2 -5,-2 Z" fill="#3a0c14"/>
      <circle cx="0" cy="0" r="2.6" fill="#c9a56d" fill-opacity="0.75"/>
    </g>
    <g transform="translate(40,76)">
      <circle cx="0" cy="0" r="12" fill="#b46b73"/>
      <circle cx="0" cy="0" r="7" fill="#d8a2a6"/>
      <circle cx="0" cy="0" r="3" fill="#822737"/>
    </g>
    <g fill="#c9a56d">
      <circle cx="152" cy="64" r="3"/>
      <circle cx="162" cy="54" r="2.2"/>
      <circle cx="136" cy="40" r="2.5"/>
      <circle cx="84" cy="42" r="2.4"/>
      <circle cx="48" cy="148" r="2.5"/>
    </g>
  </g>
</svg>
`);

// 11. Subtle secondary floral sprays (top & bottom)
export const FLOWER_TOP_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 215 215">
  <g fill="none" stroke-linecap="round">
    <path d="M18,180 Q60,110 120,40" stroke="#61692e" stroke-width="1.5" stroke-opacity="0.65"/>
    <g fill="#757f3d" fill-opacity="0.65">
      <ellipse cx="48" cy="128" rx="16" ry="6" transform="rotate(-48 48 128)"/>
      <ellipse cx="82" cy="86" rx="15" ry="6" transform="rotate(-38 82 86)"/>
      <ellipse cx="108" cy="52" rx="12" ry="5" transform="rotate(-24 108 52)"/>
    </g>
    <circle cx="64" cy="108" r="12" fill="#6b1d2b" fill-opacity="0.72"/>
    <circle cx="64" cy="108" r="6" fill="#fff4e4" fill-opacity="0.6"/>
  </g>
</svg>
`);

export const FLOWER_BOTTOM_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 215 215">
  <g transform="rotate(180 107.5 107.5)" fill="none" stroke-linecap="round">
    <path d="M18,180 Q60,110 120,40" stroke="#61692e" stroke-width="1.5" stroke-opacity="0.65"/>
    <g fill="#757f3d" fill-opacity="0.65">
      <ellipse cx="48" cy="128" rx="16" ry="6" transform="rotate(-48 48 128)"/>
      <ellipse cx="82" cy="86" rx="15" ry="6" transform="rotate(-38 82 86)"/>
      <ellipse cx="108" cy="52" rx="12" ry="5" transform="rotate(-24 108 52)"/>
    </g>
    <circle cx="64" cy="108" r="12" fill="#6b1d2b" fill-opacity="0.72"/>
    <circle cx="64" cy="108" r="6" fill="#fff4e4" fill-opacity="0.6"/>
  </g>
</svg>
`);

// 12. Burgundy Wave Dividers (Top & Bottom fills + sweeping gold accent line)
export const WAVE_TOP_FILL_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 420" preserveAspectRatio="none">
  <path d="M0,78 C95,12 162,148 258,108 C332,76 382,22 430,52 L430,420 L0,420 Z" fill="#3a0c14"/>
</svg>
`);

export const WAVE_TOP_LINE_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 420" preserveAspectRatio="none">
  <path d="M0,66 C95,0 162,136 258,96 C332,64 382,10 430,40" fill="none" stroke="#c9a56d" stroke-width="2" stroke-opacity="0.88"/>
  <path d="M0,88 C95,22 162,158 258,118 C332,86 382,32 430,62" fill="none" stroke="#fff4e4" stroke-width="0.9" stroke-opacity="0.45"/>
</svg>
`);

export const WAVE_BOTTOM_FILL_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 420" preserveAspectRatio="none">
  <path d="M0,0 L430,0 L430,308 C362,366 286,262 184,312 C110,348 48,376 0,336 Z" fill="#3a0c14"/>
</svg>
`);

export const WAVE_BOTTOM_LINE_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 420" preserveAspectRatio="none">
  <path d="M0,348 C48,388 110,360 184,324 C286,274 362,378 430,320" fill="none" stroke="#c9a56d" stroke-width="2" stroke-opacity="0.88"/>
  <path d="M0,326 C48,366 110,338 184,302 C286,252 362,356 430,298" fill="none" stroke="#fff4e4" stroke-width="0.9" stroke-opacity="0.42"/>
</svg>
`);

// RSVP top wave (solid ivory top? No — in Aurelle Burgundy, RSVP wave sits OVER ivory paper with burgundy center!)
// So top wave is burgundy dipping down into ivory? Let's match opening-Bjs6RBD2_3fa55f45.css:
// `.aurelle-rsvp` has white/ivory text `#fff4e4` and `.aurelle-rsvp__background:after { background: #3b0c15 }`
// So top wave goes from ivory paper above into burgundy below! That's WAVE_TOP_FILL_URL on top,
// and bottom wave goes from burgundy above into ivory paper below! That's WAVE_BOTTOM_FILL_URL on bottom!
export const RSVP_WAVE_TOP_FILL_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 280" preserveAspectRatio="none">
  <path d="M0,62 C112,4 198,128 318,74 C368,52 404,28 430,36 L430,280 L0,280 Z" fill="#3a0c14"/>
</svg>
`);

export const RSVP_WAVE_TOP_LINE_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 280" preserveAspectRatio="none">
  <path d="M0,48 C112,-10 198,114 318,60 C368,38 404,14 430,22" fill="none" stroke="#c9a56d" stroke-width="2" stroke-opacity="0.86"/>
</svg>
`);

export const RSVP_WAVE_BOTTOM_FILL_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 280" preserveAspectRatio="none">
  <path d="M0,0 L430,0 L430,206 C348,256 266,148 164,202 C92,240 42,258 0,224 Z" fill="#3a0c14"/>
</svg>
`);

export const RSVP_WAVE_BOTTOM_LINE_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 280" preserveAspectRatio="none">
  <path d="M0,238 C42,272 92,254 164,216 C266,162 348,270 430,220" fill="none" stroke="#c9a56d" stroke-width="2" stroke-opacity="0.86"/>
</svg>
`);

// Divider between Gallery & Gift
export const GIFT_DIVIDER_LINE_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 116" preserveAspectRatio="none">
  <path d="M0,62 C110,16 218,108 326,56 C374,34 404,48 430,58" fill="none" stroke="#c9a56d" stroke-width="1.8" stroke-opacity="0.82"/>
  <path d="M0,74 C110,28 218,120 326,68 C374,46 404,60 430,70" fill="none" stroke="#61692e" stroke-width="0.9" stroke-opacity="0.45"/>
</svg>
`);

// 13. Our Story Curved Timeline Connectors
export const STORY_LINE_1_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 120">
  <path d="M12,102 C72,18 176,12 268,94" fill="none" stroke="#61692e" stroke-width="2" stroke-dasharray="5 6" stroke-linecap="round"/>
  <circle cx="20" cy="96" r="4" fill="#61692e"/>
  <path d="M242,74 Q256,80 264,92 Q250,94 242,84 Z" fill="#61692e"/>
</svg>
`);

export const STORY_LINE_2_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 240">
  <path d="M26,18 C128,8 292,58 298,136 C302,196 196,216 112,216" fill="none" stroke="#61692e" stroke-width="2" stroke-dasharray="5 6" stroke-linecap="round"/>
  <circle cx="298" cy="136" r="4.5" fill="#61692e"/>
  <path d="M298,136 Q316,120 328,132 Q314,142 298,136 Z" fill="#61692e"/>
  <path d="M298,136 Q280,152 268,140 Q282,130 298,136 Z" fill="#61692e"/>
</svg>
`);

export const STORY_LINE_3_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 165">
  <path d="M318,22 C230,68 156,12 88,68 C48,100 58,136 106,148" fill="none" stroke="#61692e" stroke-width="2" stroke-dasharray="5 6" stroke-linecap="round"/>
  <circle cx="88" cy="68" r="4" fill="#61692e"/>
  <path d="M88,68 Q70,54 58,64 Q72,74 88,68 Z" fill="#61692e"/>
</svg>
`);

// 14. Vintage Cream Closing Envelope with wax seal & burgundy liner
export const ENVELOPE_URL = svgUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 375">
  <defs>
    <linearGradient id="envBody" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff8eb"/>
      <stop offset="60%" stop-color="#f5e3c7"/>
      <stop offset="100%" stop-color="#e7cda7"/>
    </linearGradient>
    <linearGradient id="envCard" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fffbf4"/>
      <stop offset="100%" stop-color="#f2dfbe"/>
    </linearGradient>
    <linearGradient id="sealGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#c9a56d"/>
      <stop offset="55%" stop-color="#a8804a"/>
      <stop offset="100%" stop-color="#7c5b2e"/>
    </linearGradient>
    <filter id="envShadow" x="-15%" y="-15%" width="130%" height="135%">
      <feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#140306" flood-opacity="0.48"/>
    </filter>
  </defs>
  <g filter="url(#envShadow)">
    <!-- Tilted ivory letter sheet peeking out on right -->
    <g transform="rotate(4 250 185)">
      <rect x="148" y="42" width="256" height="270" rx="6" fill="url(#envCard)" stroke="#c9a56d" stroke-width="1"/>
      <rect x="158" y="52" width="236" height="250" rx="3" fill="none" stroke="#c9a56d" stroke-width="0.7" stroke-opacity="0.5"/>
    </g>
    <!-- Burgundy envelope open left wing -->
    <path d="M58,108 L224,200 L58,312 Z" fill="#5e1724"/>
    <!-- Left envelope pocket body -->
    <rect x="52" y="138" width="212" height="176" rx="4" fill="url(#envBody)" stroke="#d9be94" stroke-width="0.8"/>
    <!-- Top triangular flap shadow -->
    <path d="M52,138 L158,224 L264,138 Z" fill="#4f121d" fill-opacity="0.92"/>
    <path d="M52,138 L158,214 L264,138" fill="none" stroke="#c9a56d" stroke-width="1.2"/>
    <!-- Antique gold wax seal -->
    <g transform="translate(158, 224)">
      <circle cx="0" cy="0" r="22" fill="url(#sealGrad)"/>
      <circle cx="0" cy="0" r="16.5" fill="none" stroke="#fff4e4" stroke-opacity="0.55" stroke-width="1"/>
      <text x="0" y="5.5" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#fff4e4" letter-spacing="0.5">IW</text>
    </g>
  </g>
</svg>
`);
