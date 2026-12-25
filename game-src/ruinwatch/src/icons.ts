/** original line icons for the game screen */
const s=(d:string,v=24)=>`<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${d}</svg>`;const L='fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
export const IC:Record<string,string>={
  wall:s(`<path d="M3.4 20.4V11l2.6-3.600 2.600 3.600V6l3.400-4 3.400 4v5l2.600-3.600L20.600 11v9.400z" ${L}/><path d="M8.600 11v9.400M15.400 11v9.400M12 7.600v4" ${L}/>`),
  real:s(`<circle cx="12" cy="7.4" r="4.2" fill="currentColor"/><path d="M4 21c.4-5 3.6-7.6 8-7.6s7.600 2.600 8 7.600z" fill="currentColor"/>`),
  hello:s(`<circle cx="9" cy="6" r="2.5" ${L}/><path d="M9 9.6v6l-2.4 5M9 15.6l2.6 5M9 11l-3 3.4M9 10.8l4.8.4 2.2-5.4M18.4 3.4a4 4 0 011.6 3M17.6 8.4l1.6.6" ${L}/>`),
  salute:s(`<circle cx="12" cy="6.4" r="2.6" ${L}/><path d="M12 10v6l-1.6 5M12 16l1.6 5M12 10.6l4.8 1-2-5.6M12 10.6l-3.6 1.8.2 4" ${L}/>`),
  clap:s(`<path d="M6.4 14.6L11 7.4a1.4 1.4 0 012.4 1.4L11.6 12M17.6 14.6L13.4 7.4M6.4 14.6c-1.4 2.6.2 5.8 3.4 5.8h4.4c3.2 0 4.8-3.2 3.4-5.8" ${L}/><path d="M12 2.4v2M6.4 4.2l1.2 1.6M17.6 4.2l-1.2 1.6" ${L}/>`),
  victory:s(`<circle cx="12" cy="7" r="2.4" ${L}/><path d="M12 10.4v5l-3 5.2M12 15.4l3 5.2M12 11L7 8.6 6 3.4M12 11l5-2.4 1-5.2" ${L}/>`),
  groove:s(`<circle cx="11" cy="5.4" r="2.4" ${L}/><path d="M11 9l1.4 5.2-3.8 6.4M12.4 14.2l4 2-.6 4.4M11.2 9.8l-4.6 1.4.6-4M11.4 10l4.6 2.4 2.4-3.2" ${L}/>`),
  shuffle:s(`<circle cx="13.6" cy="4.8" r="2.3" ${L}/><path d="M12.8 8.4l-1.6 5.4 3.4 3-1.4 4M11.2 13.8L8.4 17l-4-.6M12.6 9l-4 1.4-1.2-2.8M12.8 9l3.4 2.6 2.6-1.8M17 20.6h3.4" ${L}/>`),
  flip:s(`<circle cx="12" cy="16.4" r="2.3" ${L}/><path d="M12 13V8.6l3.4-2.4 1.8 2.6M12 8.6L8.8 6 7.4 8.8M12 12l-3.6 1.6M12 12l3.6 1.6" ${L}/><path d="M4.4 15.4A8.6 8.6 0 013.6 9M3.6 9L2 11M3.6 9l2.2 1.4" ${L}/>`),
  push:s(`<circle cx="4.8" cy="11" r="2.1" ${L}/><path d="M7.6 12.2l7 2.2 6.4 3M8.4 12.6L7.6 18M12 13.6v4.4M2.6 20.4h18.8" ${L}/>`),
  emote:s(`<circle cx="9.4" cy="5.2" r="2.3" ${L}/><path d="M9.4 8.8l1 5-3.2 6.4M10.4 13.8l3.6 2-.4 4.4M9.6 9.6L5.6 11l.4-3.6M9.8 9.8l4 1.8" ${L}/><path d="M17 12.4V5.2l3.6-1.2v6.8" ${L}/><circle cx="15.7" cy="12.4" r="1.4" ${L}/><circle cx="19.3" cy="10.8" r="1.4" ${L}/>`),

  fire:s(`<g fill="currentColor"><path d="M4.6 10.4C4.6 7 5.6 4.8 7 3.4c1.4 1.4 2.4 3.6 2.4 7zM4.6 12h4.8v8H4.6z"/><path d="M10.6 12.4c0-3.4 1-5.6 2.4-7 1.4 1.4 2.4 3.6 2.4 7zM10.6 14h4.8v6.6h-4.8z" opacity=".85"/><path d="M16.4 14.4c0-2.8.8-4.6 2-5.8 1.2 1.2 2 3 2 5.8zM16.4 15.8h4v5h-4z" opacity=".7"/></g>`),
  view:s(`<path d="M2.6 12C5.2 7.6 8.4 5.6 12 5.6s6.8 2 9.4 6.4c-2.6 4.4-5.8 6.4-9.4 6.4S5.2 16.4 2.6 12z" ${L}/><circle cx="12" cy="12" r="2.9" ${L}/>`),
  aim:s(`<circle cx="12" cy="12" r="6.6" ${L}/><path d="M12 2.6v5M12 16.4v5M2.6 12h5M16.4 12h5" ${L}/>`),
  jump:s(`<path d="M6 12l6-6 6 6M6 18.5l6-6 6 6" ${L}/>`),crouch:s(`<circle cx="13.5" cy="5.4" r="2.3" ${L}/><path d="M12.6 9.6L8 12.4l4.6 3-1 5M8 12.4L5.6 20M12.4 10l3.4 3h3" ${L}/>`),
  reload:s(`<path d="M19 12a7 7 0 11-2.2-5.1M19.4 3.4v4.2h-4.2" ${L}/>`),heal:s(`<path d="M9.4 4h5.2v5.4H20v5.2h-5.4V20H9.4v-5.4H4V9.4h5.4z" ${L}/>`),
  frag:s(`<path d="M8.2 10.4a6 6 0 107.6 0z" ${L}/><path d="M10 10V7h4v3M14 7l4.4 1.6.8 4M10.4 7A2.6 2.6 0 116 5.4" ${L}/>`),smoke:s(`<rect x="8" y="8" width="8" height="13" rx="1.6" ${L}/><path d="M10 8V5h4v3M14 5.4l4 1.4v4M8 13h8" ${L}/>`),
  mark:s(`<path d="M12 21.4c-4.400-5-6.600-8.200-6.600-11.400a6.600 6.600 0 0113.200 0c0 3.200-2.200 6.400-6.600 11.400z" ${L}/><circle cx="12" cy="9.800" r="2.300" ${L}/>`),
  crate:s(`<path d="M4 8.600L12 5l8 3.600v9L12 21.400l-8-3.800zM4 8.600l8 3.600 8-3.600M12 12.200v9.200M8 6.800l8 3.600" ${L}/>`),
  tick:s(`<path d="M4.600 12.600l5 5L19.600 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
  use:s(`<path d="M8 12V6.4a1.4 1.4 0 012.8 0V11m0-1V4.8a1.4 1.4 0 012.8 0V11m0-4.6a1.4 1.4 0 012.8 0v6.8c0 4-2 6.8-5.4 6.8-2.6 0-4-1.2-5.2-3.4L4.4 13.4c-.6-1.4 1.2-2.4 2.2-1.2L8 14" ${L}/>`),
  map:s(`<path d="M3.6 6.4L9 4l6 2.4L20.4 4v13.6L15 20l-6-2.4L3.6 20zM9 4v13.6M15 6.4V20" ${L}/>`),bag:s(`<path d="M6 9.4C6 6 8.6 4 12 4s6 2 6 5.4V20H6zM9.4 4V2.6h5.2V4M9 13.4h6v3.4H9z" ${L}/>`),pause:s(`<path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>`),
  swap:s(`<path d="M4 8.4h14.4L15 5M20 15.6H5.6L9 19" ${L}/>`),skull:s(`<path d="M12 3.4c-4.6 0-7.6 3-7.6 7 0 2.6 1.2 4.4 3.2 5.4v3.4h8.8v-3.4c2-1 3.2-2.8 3.2-5.4 0-4-3-7-7.6-7z" ${L}/><circle cx="9" cy="11" r="1.5" fill="currentColor"/><circle cx="15" cy="11" r="1.5" fill="currentColor"/>`),man:s(`<circle cx="12" cy="6.4" r="3.2" ${L}/><path d="M5.6 20.4c0-4.6 2.6-7.4 6.4-7.4s6.4 2.8 6.4 7.4" ${L}/>`),
  car:s(`<path d="M3.4 16.6v-4.2l2.4-1L8 7h7l2.6 4.2 3 1v4.4" ${L}/><circle cx="7.4" cy="17" r="2" ${L}/><circle cx="16.8" cy="17" r="2" ${L}/><path d="M9.4 17h5.4" ${L}/>`),
  helm:s(`<path d="M4 14.4C4 9 7.4 5 12 5s8 4 8 9.4zM4 14.4h16M7 14.4v3.4h3.4" ${L}/>`),vest:s(`<path d="M7.4 3.6v4L5 10.4V20h14v-9.6l-2.4-2.8v-4l-2.4 1.6h-4.4z" ${L}/><path d="M8 14.4h8" ${L}/>`)
};
