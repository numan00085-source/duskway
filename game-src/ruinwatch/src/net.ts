/** Friends in one team. A small server only introduces them by team code; after that the computers talk straight to each other, and through the server only when that is not possible. */
export type Kind='duo'|'squad';export interface Mate{s:number;n:string;c:number;p:string}
const AB='ABCDEFGHJKMNPQRSTUVWXYZ23456789',BAD=/(f+u+c+k|s+h+i+t|b+i+t+c+h|n+i+g+g|c+u+n+t|f+a+g|r+a+p+e|p+o+r+n|s+e+x|d+i+c+k|p+u+s+s+y|w+h+o+r+e|n+a+z+i|h+i+t+l+e+r)/i;
export const cleanName=(v:any)=>{const s=String(v??'').replace(/[^\p{L}\p{M}\p{N}_ ]/gu,'').replace(/\s+/g,' ').trim().slice(0,18);const k=s.replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/[_ ]/g,'');return s.length<1||BAD.test(k)?'':s};
export const cleanCode=(v:string)=>v.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);
export const max=(k:Kind)=>k=='duo'?2:4;
const LOCAL=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
export const online=()=>LOCAL||/^((www\.)?duskwaygames\.com|duskway[a-z0-9-]*\.vercel\.app)$/.test(location.hostname);
const url=()=>LOCAL?'ws://'+location.hostname+':8795/':'wss://'+location.host+'/api/ruin/';
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},{urls:'stun:stun.cloudflare.com:3478'}];
export const rid=(n:number)=>{const a=crypto.getRandomValues(new Uint8Array(n));return[...a].map(v=>(v%36).toString(36)).join('')};
const b64=(u:Uint8Array)=>{let s='';for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s)},un64=(s:string)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
/** one friend on the other end */
class Link{pc:RTCPeerConnection|null=null;r:RTCDataChannel|null=null;u:RTCDataChannel|null=null;up=false;seat=-1;seen=performance.now();ice:any[]=[];dead=false;out:string[]=[];
  constructor(public net:Net,public p:string,public caller:boolean){}
  open(){if(typeof RTCPeerConnection=='undefined')return;try{const pc=this.pc=new RTCPeerConnection({iceServers:LOCAL?[]:ICE});pc.onicecandidate=e=>{if(e.candidate)this.net.tell(this.p,{a:'ice',d:e.candidate.toJSON()})};pc.onconnectionstatechange=()=>{if(pc.connectionState=='failed'){this.up=false;if(this.net.match)this.net.wire()}};
    pc.ondatachannel=e=>this.take(e.channel);if(this.caller){this.take(pc.createDataChannel('r'));this.take(pc.createDataChannel('u',{ordered:false,maxRetransmits:0}));pc.createOffer().then(o=>pc.setLocalDescription(o)).then(()=>this.net.tell(this.p,{a:'sdp',d:pc.localDescription!.toJSON()})).catch(()=>{})}}catch{this.pc=null}}
  take(c:RTCDataChannel){c.binaryType='arraybuffer';if(c.label=='r')this.r=c;else this.u=c;c.onopen=()=>{if(this.r?.readyState=='open'&&this.u?.readyState=='open'){this.up=true;this.net.changed()}};c.onclose=()=>{if(this.up){this.up=false;if(!this.dead)this.net.lost(this)}};c.onmessage=e=>{this.seen=performance.now();typeof e.data=='string'?this.net.got(this,JSON.parse(e.data)):this.net.bin(this,new Uint8Array(e.data))}}
  async sig(m:any){const pc=this.pc;if(!pc)return;try{if(m.a=='sdp'){await pc.setRemoteDescription(m.d);for(const i of this.ice.splice(0))await pc.addIceCandidate(i);if(m.d.type=='offer'){await pc.setLocalDescription(await pc.createAnswer());this.net.tell(this.p,{a:'sdp',d:pc.localDescription!.toJSON()})}}else if(pc.remoteDescription)await pc.addIceCandidate(m.d);else this.ice.push(m.d)}catch{}}
  /** sure delivery, in order */
  send(o:any){if(this.up&&this.r!.readyState=='open')this.r!.send(JSON.stringify(o));else this.net.tell(this.p,{a:'g',d:o},true)}
  /** newest picture wins, a lost one is not repeated */
  raw(b:Uint8Array){if(this.up&&this.u!.readyState=='open'){if(this.u!.bufferedAmount<60000)this.u!.send(b as any)}else this.net.tell(this.p,{a:'b',d:b64(b)},true)}
  close(){this.dead=true;this.up=false;try{this.pc?.close()}catch{}}}
export class Net{host=false;code='';kind:Kind='duo';me=0;p=rid(12);name='';skin=0;ws:WebSocket|null=null;links:Link[]=[];mates:Mate[]=[];hostP='';match=false;closed=false;tries=0;hb:any=0;slow=false;
  /** what the menu and the game want to hear about */
  onRoster:()=>void=()=>{};onGo:(cfg:any)=>void=()=>{};onEnd:(why:string)=>void=()=>{};onEv:(from:number,o:any)=>void=()=>{};onBin:(from:number,b:Uint8Array)=>void=()=>{};onGone:(seat:number)=>void=()=>{};
  // ---------- a whole match, with teams who do not know each other ----------
  /** field = this line carries a match, not a team. The host lets people in as long as the plane is boarding */
  field='';want=1;party='';not='';admit:((p:string,d:any)=>number)|null=null;
  /** find a match that is still boarding, or keep the door for a new one (then host is true). With a code: go straight to that match */
  async enter(o:{mode:string;n:number;party:string;name:string;skin:number;not?:string;code?:string;own?:boolean}){this.field=o.mode;this.want=o.n;this.party=o.party;this.name=o.name;this.skin=o.skin;this.not=o.not||'';this.code=o.code||'';/* own = a match nobody else is told about */if(o.own){this.host=true;this.code='m'+rid(11)}await this.wire();if(this.host){this.match=true;return}await this.greet(7)}
  /** wait until both computers can talk, then ask for the match as it is now */
  async board(){const t0=performance.now();while(!this.links[0]?.up&&performance.now()-t0<2600&&!this.closed)await new Promise(r=>setTimeout(r,60));return new Promise<any>((ok,no)=>{let n=0;const stop=(f:()=>void)=>{clearInterval(t);f()},ask=()=>{if(this.closed||++n>8)return stop(()=>{this.leave();no(Error('none'))});for(const l of this.links){l.send({e:'want',x:1});if(n>2)this.tell(l.p,{a:'g',d:{e:'want',x:1}},true)}};this.onGo=c=>stop(()=>ok(c));const t=setInterval(ask,800);ask()})}
  /** nobody else comes in from now on */
  shut(){if(this.ws?.readyState==1)this.ws.send(JSON.stringify({t:'shut',c:this.code,m:this.field}));this.admit=null;setTimeout(()=>!this.closed&&this.rest(),4000)}
  private wait:any=null;private tick=setInterval(()=>this.closed?clearInterval(this.tick):this.watch(),2500);
  get full(){return this.mates.length>=max(this.kind)}
  create(kind:Kind,name:string,skin:number){this.host=true;this.kind=kind;this.name=name;this.skin=skin;const a=crypto.getRandomValues(new Uint8Array(6));this.code=[...a].map(v=>AB[v%AB.length]).join('');this.mates=[{s:0,n:name,c:skin,p:this.p}];return this.wire()}
  async join(code:string,name:string,skin:number){this.host=false;this.code=code;this.name=name;this.skin=skin;await this.wire();return this.greet(7)}
  private greet(most:number){return new Promise<void>((ok,no)=>{let n=0;const t=setInterval(()=>{if(++n>most){clearInterval(t);this.leave();no(Error('none'))}else hi()},900),hi=()=>this.tell('',{a:'hey',n:this.name,c:this.skin,y:this.party||undefined,q:this.want});this.wait={ok:()=>{clearInterval(t);ok()},no:(w:string)=>{clearInterval(t);this.leave();no(Error(w))}};hi()})}
  /** connect to the introducing server; comes back by itself while the team still needs it */
  wire():Promise<void>{if(this.ws&&this.ws.readyState<2)return this.ready||Promise.resolve();return this.ready=new Promise((ok,no)=>{let w:WebSocket;try{w=this.ws=new WebSocket(url())}catch{return no(Error('net'))}const t=setTimeout(()=>{w.close();no(Error('net'))},9000);const inn=()=>w.send(JSON.stringify({t:'join',c:this.code,p:this.p}));w.onopen=()=>this.code?inn():w.send(JSON.stringify({t:'find',m:this.field,n:this.want,x:this.not||undefined}));
    w.onmessage=e=>{const m=JSON.parse(e.data);if(m.t=='room'){this.code=m.c;this.host=!!m.h;inn()}else if(m.t=='ok'){clearTimeout(t);this.tries=0;clearInterval(this.hb);this.hb=setInterval(()=>w.readyState==1&&w.send('{"t":"ping"}'),20000);ok()}else if(m.t=='no'){clearTimeout(t);no(Error('full'))}else if(m.t=='m')this.heard(m.f,m.d);else if(m.t=='bye'){const l=this.links.find(q=>q.p==m.f);if(l&&!l.up&&this.ready)setTimeout(()=>{if(!l.up&&!l.dead&&performance.now()-l.seen>6000)this.lost(l)},6500)}};
    w.onclose=()=>{clearTimeout(t);clearInterval(this.hb);if(this.ws===w)this.ws=null;no(Error('net'));if(!this.closed&&(!this.match||this.links.some(l=>!l.up))&&this.tries++<6)setTimeout(()=>!this.closed&&this.wire().catch(()=>{}),600*this.tries)}})}
  ready:Promise<void>|null=null;
  tell(to:string,d:any,g=false){if(this.ws?.readyState==1)this.ws.send(JSON.stringify({t:'m',to:to||undefined,d,g:g?1:undefined}))}
  private heard(f:string,d:any){if(!d||f==this.p)return;let l=this.links.find(q=>q.p==f);if(l)l.seen=performance.now();
    if(this.host){if(d.a=='hey'&&this.field){if(!l){if(!this.admit)return;const s=this.admit(f,d);if(s<0)return this.tell(f,{a:'full'});l=new Link(this,f,false);l.seat=s;l.open();this.links.push(l)}this.tell(f,{a:'in',s:l.seat,k:this.kind});return}if(d.a=='hey'){if(l){this.tell(f,{a:'in',s:l.seat,k:this.kind});this.roster();return}if(this.match)return this.tell(f,{a:'busy'});if(this.full)return this.tell(f,{a:'full'});let s=1;while(this.mates.some(m=>m.s==s))s++;l=new Link(this,f,false);l.seat=s;l.open();this.links.push(l);this.mates.push({s,n:this.pick(cleanName(d.n)||'Player '+(s+1)),c:(d.c|0)&1023,p:f});this.mates.sort((a,b)=>a.s-b.s);this.tell(f,{a:'in',s,k:this.kind});this.roster();return}if(!l)return}
    else{if(d.a=='in'&&!this.hostP){this.hostP=f;this.me=d.s|0;this.kind=d.k=='squad'?'squad':'duo';l=new Link(this,f,true);l.seat=0;this.links=[l];l.open();this.wait?.ok();return}if((d.a=='full'||d.a=='busy')&&!this.hostP){this.wait?.no(d.a);return}if(f!=this.hostP||!l)return}
    if(d.a=='sdp'||d.a=='ice')void l!.sig(d);else if(d.a=='g')this.got(l!,d.d);else if(d.a=='b')this.bin(l!,un64(d.d))}
  /** two friends with one name are told apart */
  private pick(n:string){let k=n,i=2;while(this.mates.some(m=>m.n.toLowerCase()==k.toLowerCase()))k=n.slice(0,12)+' '+i++;return k}
  private roster(){if(this.field)return;if(this.host)for(const l of this.links)l.send({e:'ros',l:this.mates.map(m=>({s:m.s,n:m.n,c:m.c})),k:this.kind});this.onRoster()}
  changed(){if(this.field)return;if(this.host)this.roster();else this.onRoster()}
  got(l:Link,o:any){if(!o||typeof o!='object')return;if(o.e=='ros'&&!this.host){this.mates=(o.l||[]).slice(0,4).map((m:any)=>({s:m.s|0,n:cleanName(m.n)||'Player',c:(m.c|0)&1023,p:''}));this.onRoster();return}if(o.e=='go'&&!this.host){if(!o.c||o.c.seed===this.seed)return;this.seed=o.c.seed;this.match=true;o.c.at=performance.now();this.onGo(o.c);return}if(o.e=='quit'){this.lost(l);return}if(o.e=='hi')return;
    const from=this.host?l.seat:o.f??0;if(this.host&&!o.x){o.f=l.seat;for(const q of this.links)if(q!==l)q.send(o)}this.onEv(from,o)}
  /** the host gathers the newest word of every player and passes it on in one parcel */
  last=new Map<number,Uint8Array>();
  bin(l:Link,b:Uint8Array){if(this.host){b[1]=l.seat;if(b[0]!=2)return;if(this.links.length>1)this.last.set(l.seat,b);this.onBin(b[1],b);return}if(b[0]==3){for(let o=1;o+2<b.length;){const s=b[o],n=b[o+1];if(!n)break;if(s!=this.me)this.onBin(s,b.subarray(o+2,o+2+n));o+=2+n}return}this.onBin(b[1],b)}
  parcel(mine:Uint8Array){if(this.links.length<2){this.cast(mine);return}let n=1+2+mine.length;for(const b of this.last.values())n+=2+b.length;const u=new Uint8Array(n);u[0]=3;let o=1;const put=(s:number,b:Uint8Array)=>{u[o]=s;u[o+1]=b.length;u.set(b,o+2);o+=2+b.length};put(0,mine);for(const[s,b]of this.last)put(s,b);this.last.clear();this.cast(u)}
  /** to everyone but one */
  but(seat:number,o:any){o.f=0;for(const l of this.links)if(l.seat!=seat)l.send(o)}
  /** to everyone in the team; x = only for the host */
  ev(o:any,x=false){if(x)o.x=1;if(this.host)o.f=0;for(const l of this.links)l.send(o)}
  to(seat:number,o:any){o.f=this.me;this.links.find(l=>l.seat==seat)?.send(o)}
  cast(b:Uint8Array){for(const l of this.links)l.raw(b)}
  /** the match itself runs between the friends, so the server can rest */
  seed:any=null;cfg:any=null;
  go(cfg:any){this.match=true;this.cfg=cfg;for(const l of this.links)l.send({e:'go',c:cfg})}
  /** asked again by both roads, in case the first word got lost */
  again(seat:number,o:any,n:number){const l=this.links.find(q=>q.seat==seat);if(!l)return;if(n%2&&this.ws?.readyState==1)this.tell(l.p,{a:'g',d:o},true);else l.send(o)}
  rest(){if(this.links.every(l=>l.up)){const w=this.ws;this.ws=null;w?.close()}}
  back(){this.match=false;this.wire().catch(()=>{});this.onRoster()}
  lost(l:Link){if(l.dead)return;l.close();this.links=this.links.filter(q=>q!==l);if(this.host){const m=this.mates.find(q=>q.s==l.seat);this.mates=this.mates.filter(q=>q!==m);this.onGone(l.seat);if(this.match)for(const q of this.links)q.send({e:'gone',i:l.seat,f:0});this.roster()}else{const was=this.match;this.leave();was?this.onGone(0):this.onEnd('host')}}
  leave(){if(this.closed)return;for(const l of this.links){try{l.send({e:'quit',x:1})}catch{}}this.closed=true;const L=this.links;this.links=[];setTimeout(()=>{L.forEach(l=>l.close());this.ws?.close()},250);clearInterval(this.hb)}
  /** links that went quiet without a word */
  private wt=0;
  watch(){const t=performance.now();/* our own computer was busy: nobody else is to blame */if(this.wt&&t-this.wt>6000)for(const l of this.links)l.seen=t;this.wt=t;for(const l of this.links)l.send({e:'hi',x:1});for(const l of[...this.links])if(t-l.seen>(this.match?14000:40000))this.lost(l);this.slow=this.links.some(l=>!l.up)}
}
