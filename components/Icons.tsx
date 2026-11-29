/* Small line icons, drawn to match the arrows.
   Size and stroke are also set on each <svg> itself, so an icon never shows huge or filled black if the stylesheet is late or a browser skips a rule. */

export function Arrow({ down = false, left = false }: { down?: boolean; left?: boolean }) {
  return (
    <svg className={`ar${down ? " dn" : ""}${left ? " lf" : ""}`} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {down ? <path d="M12 5v14M6 13l6 6 6-6" /> : left ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M7 17 17 7M8.5 7H17v8.5" />}
    </svg>
  );
}

export function Next({ back = false }: { back?: boolean }) {
  return (
    <svg className="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {back ? <path d="M14.5 6 8.5 12l6 6" /> : <path d="M9.5 6l6 6-6 6" />}
    </svg>
  );
}

/* A plain speech bubble: "send me a message". */
export function Chat() {
  return (
    <svg className="ic chat" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3.6c4.9 0 8.6 3.4 8.6 7.7S16.9 19 12 19c-1 0-2-.1-2.9-.4L4.6 20.6l1.3-3.7C4.4 15.5 3.4 13.5 3.4 11.3 3.4 7 7.1 3.6 12 3.6Z" />
      <path d="M8.4 10.2h7.2M8.4 13.4h4.6" />
    </svg>
  );
}

export function Pause({ playing }: { playing: boolean }) {
  return (
    <svg className="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {playing ? <path d="M9 6.5v11M15 6.5v11" /> : <path d="M8.5 6.2v11.6L18 12 8.5 6.2Z" />}
    </svg>
  );
}
