/** Decorative linework, excluded from the reading and interaction order. */
export default function MenuOrnaments() {
  return (
    <div className="menu-ornaments" aria-hidden="true">
      <svg
        className="menu-botanical"
        viewBox="0 0 240 620"
        fill="none"
        focusable="false"
      >
        <g
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M45 610C130 452 65 245 189 20" />
          <path d="M91 453C18 429 14 360 21 329C79 349 108 399 91 453ZM100 374C162 358 204 301 202 264C139 275 104 317 100 374ZM105 297C46 274 41 213 49 181C97 202 120 248 105 297ZM128 203C182 188 221 140 220 103C164 111 136 151 128 203ZM156 118C117 99 111 55 121 26C155 45 170 81 156 118Z" />
          <path d="M91 453L28 344M100 374L192 278M105 297L55 195M128 203L210 117M156 118L126 40" />
          <ellipse
            cx="112"
            cy="426"
            rx="12"
            ry="18"
            transform="rotate(20 112 426)"
          />
          <path d="M114 409C102 420 122 430 108 442" />
          <ellipse
            cx="118"
            cy="466"
            rx="10"
            ry="15"
            transform="rotate(-20 118 466)"
          />
          <path d="M115 452C127 463 111 469 122 479" />
        </g>
      </svg>
      <svg
        className="menu-coffee-ring"
        viewBox="0 0 500 500"
        fill="none"
        focusable="false"
      >
        <g stroke="currentColor" strokeWidth="1">
          <path d="M426 136C469 207 458 318 398 382C330 455 215 467 128 413C45 362 19 260 53 169C85 81 174 38 269 49C331 56 383 87 411 119" />
          <path d="M416 139C456 212 444 310 388 372C324 441 218 454 137 404C59 356 33 260 65 176C96 94 176 50 267 61C327 68 373 94 401 125" />
          <path
            d="M75 330C111 413 205 449 290 427M174 77C256 43 358 82 399 153"
            strokeDasharray="2 9"
          />
        </g>
      </svg>
    </div>
  );
}
