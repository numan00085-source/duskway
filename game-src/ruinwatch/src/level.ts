/** Levels 1 to 100. Every match brings points; higher levels open new wall designs and scarves. Nothing here can be bought. */
export const MAX=100;export const need=(l:number)=>120+28*(l-1);
export const total=(l:number)=>{let s=0;for(let i=1;i<l;i++)s+=need(i);return s};
export function at(x:number){let l=1,r=Math.max(0,x|0);while(l<MAX&&r>=need(l)){r-=need(l);l++}return{l,into:l>=MAX?need(MAX):r,need:need(l),x}}
export const RANKS=['Recruit','Scout','Ranger','Trooper','Raider','Guardian','Vanguard','Warden','Champion','Legend'];export const rank=(l:number)=>RANKS[Math.min(9,((l-1)/10)|0)];
/** level at which each wall design and each scarf opens */
export const WALLS=[['Frost',1],['Bloom',3],['Ember',7],['Circuit',13],['Tide',20],['Sunstone',30],['Scales',42],['Aurora',56],['Royal',75],['Prism',100]] as [string,number][];
export const SCARVES=[['Dawn red',1,'#b02430'],['Sea green',1,'#1fa79a'],['Violet',1,'#7d55d6'],['Moss',1,'#86a82c'],['Amber',10,'#e08a1c'],['Sky',25,'#3a86dc'],['Bone',50,'#ddd6c6'],['Gold',88,'#f0c04a']] as [string,number,string][];
export const news=(a:number,b:number)=>[...WALLS.filter(w=>w[1]>a&&w[1]<=b).map(w=>w[0]+' wall'),...SCARVES.filter(w=>w[1]>a&&w[1]<=b).map(w=>w[0]+' scarf')];
export const next=(l:number)=>[...WALLS.map(w=>[w[0]+' wall',w[1]]),...SCARVES.map(w=>[w[0]+' scarf',w[1]])].filter(w=>(w[1] as number)>l).sort((a,b)=>(a[1] as number)-(b[1] as number))[0] as [string,number]|undefined;
const HUE=['#9aa6ad','#8fb58a','#5fb8a6','#5fa3dc','#8a7fe6','#c472d6','#e0708a','#ee8f4a','#f2b83c','#ffe08a'];
/** the badge: more stripes and a new colour every ten levels */
export function badge(l:number){const t=Math.min(9,((l-1)/10)|0),c=HUE[t],s=((l-1)%10/2.5|0);let w='';for(let i=0;i<=s;i++)w+=`<path d="M13 ${46-i*4.6}l11 5.400 11-5.400" fill="none" stroke="${c}" stroke-width="2.4"/>`;return`<svg viewBox="0 0 48 56" aria-hidden="true"><path d="M24 2l20 7v21c0 12-8.600 19.600-20 24C12.600 49.600 4 42 4 30V9z" fill="#121b24" stroke="${c}" stroke-width="2.600"/>${t>4?`<path d="M24 6.500l15.600 5.500v18c0 9.500-6.600 15.700-15.600 19.400" fill="${c}" opacity=".16"/>`:''}${t>7?`<path d="M24 0l2.200 4.400L31 5l-3.500 3.400.8 4.800L24 11l-4.300 2.200.8-4.800L17 5l4.800-.600z" fill="${c}"/>`:''}${w}<text x="24" y="28.500" text-anchor="middle" font-size="${l>99?15:19}" font-weight="600" fill="#f3efe6" font-family="Bar,sans-serif">${l}</text></svg>`}
// ---------- where the points are kept ----------
const ses=()=>{try{const k=localStorage.getItem('mvx.token.v2');if(!k)return null;const m=JSON.parse(localStorage.getItem('mvx.me.v2')||'null');return m?.id?{k,id:String(m.id)}:null}catch{return null}};
const key=()=>{const s=ses();return'ruinwatch-xp'+(s?':'+s.id:'')};
export const get=()=>{try{const v=localStorage.getItem(key())??localStorage.getItem('ruinwatch-xp');return Math.max(0,Math.min(250000,+(v||0)||0))}catch{return 0}};
export const put=(x:number)=>{try{localStorage.setItem(key(),String(Math.min(250000,Math.round(x))))}catch{}};
/** with an account the level is also kept on the server, so it is there on every device */
export async function sync(){const s=ses();if(!s||/^(localhost|127\.)/.test(location.hostname))return get();try{const r=await fetch('/api/mvxa/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({a:'rw',k:s.k,x:get()}),keepalive:true});if(r.ok){const o=await r.json();if(typeof o.x=='number'&&o.x>get())put(o.x)}}catch{}return get()}
/** points for one match */
export function gain(o:{t:number;kills:number;dmg:number;place:number;of:number;win:boolean}){const L:[string,number][]=[];const p=(n:string,v:number)=>{v=Math.round(v);if(v>0)L.push([n,v])};p('Time alive',Math.min(140,o.t/60*22));p(o.kills==1?'1 elimination':o.kills+' eliminations',o.kills*45);p('Damage',Math.min(220,o.dmg*.12));if(o.win)p('Victory',260);else{const q=o.place/o.of;p('Place '+o.place,q<=.08?130:q<=.25?70:q<=.5?30:0)}
  try{const d=new Date().toDateString();if(o.t>40&&localStorage.getItem('ruinwatch-day')!=d){localStorage.setItem('ruinwatch-day',d);p('First match today',150)}}catch{}return{L,sum:L.reduce((a,q)=>a+q[1],0)}}
/** scarf and level travel as one number */
export const packC=(scarf:number,l:number)=>(scarf&7)|(Math.min(MAX,l)<<3);
