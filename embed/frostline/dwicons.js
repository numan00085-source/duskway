/* Duskway original icon set (inline SVG, no system emoji) */
(function(){
var P={
spk:'<path d="M3 9h4l5-4v14l-5-4H3z" fill="#fff"/><path d="M15.5 8.5a5 5 0 010 7M18 6a8.5 8.5 0 010 12" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
mute:'<path d="M3 9h4l5-4v14l-5-4H3z" fill="#fff"/><path d="M15 9l6 6M21 9l-6 6" stroke="#ff6a6a" stroke-width="2.4" stroke-linecap="round"/>',
coin:'<circle cx="12" cy="12" r="10" fill="#b8740a"/><circle cx="12" cy="12" r="8.4" fill="#ffd23a"/><circle cx="12" cy="12" r="6" fill="none" stroke="#e29a10" stroke-width="1.6"/><path d="M9 7.5a6 6 0 013-1" stroke="#fff8c8" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
magnet:'<path d="M4 20V11a8 8 0 0116 0v9h-5v-9a3 3 0 00-6 0v9z" fill="#e8344a"/><path d="M4 16h5v4H4zM15 16h5v4h-5z" fill="#f2f6ff"/><path d="M6 10a6 6 0 013-4" stroke="#ff9aa6" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
shield:'<path d="M12 2l8 3v6c0 5-3.4 9-8 11-4.6-2-8-6-8-11V5z" fill="#2a6cff"/><path d="M12 4.2l6 2.2v4.6c0 3.9-2.5 7-6 8.8z" fill="#5aa0ff"/><path d="M12 4.2L6 6.4V11c0 3.9 2.5 7 6 8.8z" fill="#1f4fd0"/><path d="M8 6.8l4-1.4" stroke="#cfe4ff" stroke-width="1.4" stroke-linecap="round"/>',
fire:'<path d="M12 2c1 4 6 6 6 12a6 6 0 01-12 0c0-3 1.6-4.4 2.6-6 .4 1.6 1.2 2.2 2 2.4C10.2 8 11 5 12 2z" fill="#ff7a1a"/><path d="M12 11c.8 2 3 3 3 5.4a3 3 0 01-6 0c0-1.8 1.6-2.6 3-5.4z" fill="#ffd23a"/>',
boom:'<path d="M12 1l2.4 5.6L20 4l-2 5.8L23 12l-5.4 2.4L20 20l-5.8-2L12 23l-2.4-5.4L4 20l2-5.6L1 12l5.6-2.4L4 4l5.8 2z" fill="#ff7a1a"/><path d="M12 5.6l1.6 4 4.2.4-3.2 2.8 1 4.2L12 14.6 8.4 17l1-4.2L6.2 10l4.2-.4z" fill="#ffe36a"/>',
bolt:'<path d="M13.5 1L4 13.5h6L8.5 23 20 9.5h-6.5z" fill="#ffd23a" stroke="#d98a00" stroke-width="1.2" stroke-linejoin="round"/><path d="M12.6 4.5L7.4 12h4.2" stroke="#fff8c0" stroke-width="1.4" fill="none" stroke-linecap="round"/>',
spark:'<path d="M10 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#7af0ff"/><path d="M19 13l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM18 2l.8 2.2L21 5l-2.2.8L18 8l-.8-2.2L15 5l2.2-.8z" fill="#fff"/>',
arrow:'<path d="M3 21L17 7" stroke="#8a5a2a" stroke-width="2.4" stroke-linecap="round"/><path d="M21 3l-.5 8-3-3-3-3z" fill="#7af0ff"/><path d="M3 21l-1-5 3 1 1 3-3 1zM6 18l-1-4 2 .5.5 2z" fill="#ff7a8a"/>',
blades:'<circle cx="12" cy="12" r="3" fill="#ffe36a"/><path d="M12 9C10 3 14 1 17 2c-1 3-2.6 5.4-5 7z" fill="#9af0ff"/><path d="M14.6 13.5c5.8-2 8-.2 8 3-3 1-5.6.8-8-1.2z" fill="#7ac8ff"/><path d="M9.4 13.5c-1 5.8-3.4 6.6-6.4 5.4.2-3 1.8-5.2 4.8-6.6z" fill="#5a9aff"/>',
storm:'<path d="M6.5 15a4.5 4.5 0 010-9 6 6 0 0111.4 1.4A3.8 3.8 0 0117.5 15z" fill="#8a9ad8"/><path d="M13 10l-4 6h3l-1.5 6 6-8h-3.4z" fill="#ffe36a" stroke="#d98a00" stroke-width="1" stroke-linejoin="round"/>',
nova:'<circle cx="12" cy="12" r="10" fill="none" stroke="#7af0ff" stroke-width="2" stroke-dasharray="3 3"/><circle cx="12" cy="12" r="6.4" fill="none" stroke="#a08aff" stroke-width="2"/><path d="M12 6l1.8 4.2L18 12l-4.2 1.8L12 18l-1.8-4.2L6 12l4.2-1.8z" fill="#fff"/>',
shoe:'<path d="M2 15c0-3 2-5 4-6l3 2c2 1 4 1 6 1 3 0 6 2 7 4v3H2z" fill="#3ee84e"/><path d="M2 18h20v2.6H2z" fill="#f2f6ff"/><path d="M8 11l1 2M11 12l1 2" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><path d="M4 12c.4-1.4 1.2-2.4 2.2-3" stroke="#b8ffb8" stroke-width="1.4" fill="none" stroke-linecap="round"/>',
heart:'<path d="M12 21C4 15 2 11 2 7.8A5 5 0 0112 6a5 5 0 0110 1.8C22 11 20 15 12 21z" fill="#ff3a5a"/><path d="M5 8a3 3 0 013-3" stroke="#ffb0bc" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
heartg:'<path d="M12 21C4 15 2 11 2 7.8A5 5 0 0112 6a5 5 0 0110 1.8C22 11 20 15 12 21z" fill="#2fd870"/><path d="M12 9v6M9 12h6" stroke="#eaffee" stroke-width="2.2" stroke-linecap="round"/>',
target:'<circle cx="12" cy="12" r="10" fill="#ff3a4a"/><circle cx="12" cy="12" r="7" fill="#fff"/><circle cx="12" cy="12" r="4.2" fill="#ff3a4a"/><circle cx="12" cy="12" r="1.8" fill="#fff"/>',
star:'<path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L2 9.4l7-.8z" fill="#ffd23a" stroke="#d98a00" stroke-width="1" stroke-linejoin="round"/>'
};
window.DWI=function(n,s,st){s=s||'1.1em';return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" style="vertical-align:-.2em;display:inline-block;'+(st||'')+'" aria-hidden="true">'+(P[n]||'')+'</svg>'};
})();
