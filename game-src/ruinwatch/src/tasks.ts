/* names are written here so the menu does not have to load the guns */
const GUNS:Record<string,string>={rifle:'RW-4 Rifle',heavy:'KR-7 Rifle',smg:'VK-9 SMG',shot:'Brace-12 Shotgun',snip:'Longbow Sniper',pist:'P-9 Pistol'};
/** What one match was like, three small tasks for every day, and the long record of a player. Everything is counted from real play and kept on this device. */
export const fresh=()=>({hs:0,shots:0,hits:0,last:-1,far:0,walls:0,heals:0,jeep:0,crate:0,loot:0,marks:0,smg:0,rifle:0,heavy:0,shot:0,snip:0,pist:0,sup:[] as number[]});
export type St=ReturnType<typeof fresh>;
interface Sum extends St{kills:number;dmg:number;t:number;top10:number;top3:number;win:number;games:number}
interface Task{k:keyof Sum;n:number;x:number;s:string}
const POOL:Task[][]=[
  [{k:'kills',n:4,x:160,s:'Get 4 eliminations'},{k:'kills',n:6,x:220,s:'Get 6 eliminations'},{k:'dmg',n:500,x:160,s:'Deal 500 damage'},{k:'dmg',n:900,x:220,s:'Deal 900 damage'},{k:'hs',n:2,x:180,s:'Get 2 eliminations with a headshot'},{k:'smg',n:2,x:160,s:'Get 2 eliminations with the VK-9 SMG'},{k:'shot',n:2,x:180,s:'Get 2 eliminations with the shotgun'},{k:'rifle',n:3,x:160,s:'Get 3 eliminations with the RW-4 Rifle'},{k:'snip',n:1,x:180,s:'Get 1 elimination with the Longbow Sniper'}],
  [{k:'top10',n:1,x:130,s:'Finish in the top 10'},{k:'top10',n:2,x:180,s:'Finish in the top 10 twice'},{k:'t',n:480,x:140,s:'Stay alive for 8 minutes in total'},{k:'games',n:2,x:110,s:'Play 2 matches'},{k:'games',n:3,x:150,s:'Play 3 matches'},{k:'top3',n:1,x:220,s:'Finish in the top 3'}],
  [{k:'walls',n:3,x:110,s:'Put up 3 guard walls'},{k:'heals',n:3,x:110,s:'Heal yourself 3 times'},{k:'jeep',n:500,x:120,s:'Drive any vehicle for 500 meters'},{k:'crate',n:1,x:200,s:'Open a supply crate'},{k:'loot',n:25,x:100,s:'Pick up 25 things'},{k:'marks',n:2,x:90,s:'Mark 2 places for your team or yourself'}]];
export const BONUS=250;const KT='ruinwatch-tasks',KC='ruinwatch-career';
const day=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
const get=(k:string)=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}},put=(k:string,v:any)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
/** the same three for everybody on the same day */
export function today(){const d=day();return POOL.map((L,i)=>{let s=(d*(i*7+13)+i*977)%2147483647;for(let q=0;q<4;q++)s=s*16807%2147483647;return L[s%L.length]})}
const state=()=>{const d=day(),o=get(KT);return o&&o.d==d&&Array.isArray(o.p)?o as{d:number;p:number[];b:boolean}:{d,p:[0,0,0],b:false}};
const sum=(s:St,me:any,o:any):Sum=>({...s,kills:me.kills,dmg:me.dmg,t:o.t||0,top10:o.top10||0,top3:o.top3||0,win:o.win?1:0,games:o.games||0});
/** the list with how far each one is; s = the match that is being played now */
export function list(s?:St,me?:any,o:any={}){const q=state(),m=s?sum(s,me,o):null;return today().map((t,i)=>{const v=Math.min(t.n,q.p[i]+(m?Number(m[t.k])||0:0));return{s:t.s,n:t.n,v:Math.floor(v),x:t.x,ok:v>=t.n,was:q.p[i]>=t.n}})}
/** the match is over: keep what counts and say which tasks are done now */
export function settle(s:St,me:any,o:any){const q=state(),m=sum(s,me,o),L:[string,number][]=[];today().forEach((t,i)=>{if(q.p[i]>=t.n)return;q.p[i]=Math.min(t.n,q.p[i]+(Number(m[t.k])||0));if(q.p[i]>=t.n)L.push(['Task: '+t.s,t.x])});if(!q.b&&today().every((t,i)=>q.p[i]>=t.n)){q.b=true;L.push(['All three tasks today',BONUS])}put(KT,q);
  const c=career();c.m++;c.w+=o.win?1:0;c.t10+=o.top10||0;c.k+=me.kills;c.hs+=s.hs;c.dmg+=Math.round(me.dmg);c.sh+=s.shots;c.hit+=s.hits;c.far=Math.max(c.far,Math.round(s.far));c.t+=Math.round(o.t);c.bk=Math.max(c.bk,me.kills);c.bp=Math.min(c.bp,o.place);for(const g in GUNS)c.g[g]=(c.g[g]||0)+((s as any)[g]||0);put(KC,c);return L}
export function career(){const c=get(KC);if(c&&typeof c.m=='number')return c;const b=get('ruinwatch-best')||{};return{m:b.games||0,w:b.wins||0,t10:0,k:0,hs:0,dmg:0,sh:0,hit:0,far:0,t:0,bk:b.kills||0,bp:b.place||99,g:{} as Record<string,number>}}
export const best=(c:any)=>{let k='',n=0;for(const g in c.g)if(c.g[g]>n&&GUNS[g]){n=c.g[g];k=g}return k?GUNS[k]:''};
