type OrnamentKind = 'gallery' | 'story' | 'contact';

export default function PageOrnaments({ kind }: { kind: OrnamentKind }) {
  return <div className={`page-ornaments page-ornaments-${kind}`} aria-hidden="true">
    {kind === 'gallery' && <>
      <svg className="page-ornament-primary" viewBox="0 0 500 600" fill="none" focusable="false"><g stroke="currentColor" strokeWidth="1"><path d="M80 570V230a170 170 0 0 1 340 0v340M100 570V230a150 150 0 0 1 300 0v340M120 570V230a130 130 0 0 1 260 0v340"/><path d="M250 0v165M0 280h145M355 280h145" strokeDasharray="2 10"/><circle cx="250" cy="280" r="78"/></g></svg>
      <svg className="page-ornament-secondary" viewBox="0 0 400 400" fill="none" focusable="false"><g stroke="currentColor"><path d="M30 120V30h90M280 30h90v90M370 280v90h-90M120 370H30v-90"/><circle cx="200" cy="200" r="135"/><circle cx="200" cy="200" r="125" strokeDasharray="1 12"/></g></svg>
    </>}
    {kind === 'story' && <>
      <svg className="page-ornament-primary" viewBox="0 0 260 700" fill="none" focusable="false"><g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"><path d="M70 690C180 490 65 250 205 10"/><path d="M112 498C37 487 15 415 27 376C95 398 125 445 112 498ZM119 401C188 384 225 322 217 283C153 300 119 343 119 401ZM123 304C62 283 43 216 57 183C111 206 139 257 123 304ZM149 204C211 179 240 129 227 91C178 113 151 158 149 204ZM178 113C133 91 123 45 138 15C176 42 193 77 178 113Z"/><path d="M112 498L36 391M119 401L209 298M123 304L65 197M149 204L220 106M178 113L142 27"/><ellipse cx="138" cy="531" rx="13" ry="19"/><path d="M139 513C126 527 149 534 136 549"/></g></svg>
      <svg className="page-ornament-secondary" viewBox="0 0 400 400" fill="none" focusable="false"><g stroke="currentColor"><circle cx="200" cy="200" r="166"/><circle cx="200" cy="200" r="155" strokeDasharray="2 12"/><path d="M200 100v200M100 200h200M130 130l140 140M270 130L130 270"/></g></svg>
    </>}
    {kind === 'contact' && <>
      <svg className="page-ornament-primary" viewBox="0 0 600 400" fill="none" focusable="false"><g stroke="currentColor" strokeWidth="1.1"><circle cx="185" cy="195" r="130"/><circle cx="185" cy="195" r="118"/><circle cx="185" cy="195" r="99" strokeDasharray="2 9"/>{[130,155,180,205,230,255].map(y=><path key={y} d={`M285 ${y}C355 ${y-28} 400 ${y+28} 470 ${y}S550 ${y-28} 595 ${y}`}/>)}<path d="M155 220h50a20 20 0 0 0 20-20v-25h-90v25a20 20 0 0 0 20 20ZM225 181h10a12 12 0 0 1 0 24h-10M145 234h78M166 156c-17-14 15-18 0-34M194 156c-17-14 15-18 0-34"/></g></svg>
      <svg className="page-ornament-secondary" viewBox="0 0 450 300" fill="none" focusable="false"><g stroke="currentColor"><path d="M25 40h400v220H25zM25 40l200 140L425 40M25 260l135-115M425 260L290 145"/><path d="M40 25h400v220"/></g></svg>
    </>}
  </div>;
}
