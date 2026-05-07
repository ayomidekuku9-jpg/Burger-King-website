import { useState, useEffect } from "react";
import { ShoppingCart, X, Plus, Minus, Trash2, Search, MapPin, Crown, ChevronRight, Clock, Star, CheckCircle, Menu, Instagram, Twitter, Facebook, Flame } from "lucide-react";

const S = `
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&family=Barlow:wght@300;400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
:root{--r:#D62300;--rg:rgba(214,35,0,.32);--g:#F5A623;--bk:#0A0A0A;--c1:#111;--c2:#181818;--bd:#222;--tx:#F0EDE8;--mu:#777;--os:'Oswald',sans-serif;--ba:'Barlow',sans-serif}
body{background:var(--bk);color:var(--tx);font-family:var(--ba)}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#111}::-webkit-scrollbar-thumb{background:var(--r);border-radius:2px}
@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
@keyframes float{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-18px) rotate(2deg)}}
@keyframes slideR{from{transform:translateX(110%)}to{transform:translateX(0)}}
@keyframes slideU{from{transform:translateY(60px);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes shimmer{from{background-position:-200% center}to{background-position:200% center}}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 var(--rg)}50%{box-shadow:0 0 24px 8px var(--rg)}}
@keyframes flameUp{0%{transform:translateY(0) scaleX(1);opacity:.9}60%{opacity:.6}100%{transform:translateY(-110px) scaleX(.5);opacity:0}}
@keyframes pop{0%{transform:scale(0)}70%{transform:scale(1.2)}100%{transform:scale(1)}}
@keyframes tick{0%,100%{opacity:1}50%{opacity:.3}}
.fu{animation:fadeUp .65s ease both}
.fu2{animation:fadeUp .65s .15s ease both;opacity:0}
.fu3{animation:fadeUp .65s .3s ease both;opacity:0}
.afl{animation:float 4s ease-in-out infinite}
.csl{animation:slideR .35s cubic-bezier(.16,1,.3,1) both}
.tst{animation:slideU .3s cubic-bezier(.16,1,.3,1) both}
.lift{transition:transform .2s,box-shadow .2s;cursor:pointer}
.lift:hover{transform:translateY(-6px);box-shadow:0 18px 40px rgba(214,35,0,.25)}
.bp{font-family:var(--os);font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;padding:3px 10px;border-radius:100px}
.shr{background:linear-gradient(90deg,#F5A623,#fff,#F5A623,#D62300);background-size:200%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 3s linear infinite}
.gp{animation:pulse 2s ease-in-out infinite}
.ot{font-family:var(--os);font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;background:none;border:2px solid rgba(255,255,255,.3);color:var(--tx);padding:14px 28px;border-radius:11px;cursor:pointer;transition:.2s}
.ot:hover{border-color:var(--g);color:var(--g)}
.pr{background:linear-gradient(90deg,var(--r),var(--g));height:6px;border-radius:3px;transition:width .4s}
.cbtn{font-family:var(--os);font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;background:none;border:1.5px solid var(--bd);color:var(--mu);padding:7px 18px;border-radius:100px;cursor:pointer;transition:.2s;white-space:nowrap}
.cbtn:hover{border-color:var(--r);color:var(--tx)}
.cbtn.act{background:var(--r);border-color:var(--r);color:#fff;box-shadow:0 4px 14px var(--rg)}
.nl{font-family:var(--os);font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;background:none;border:none;color:var(--mu);cursor:pointer;padding:4px 0;transition:color .2s;position:relative}
.nl::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:var(--r);transform:scaleX(0);transition:.2s}
.nl:hover{color:var(--tx)}.nl:hover::after{transform:scaleX(1)}
.nl.act{color:var(--g)}.nl.act::after{transform:scaleX(1);background:var(--g)}
.idk{background:var(--c2);border:1.5px solid var(--bd);color:var(--tx);font-family:var(--ba);font-size:14px;border-radius:10px;padding:11px 14px;outline:none;transition:.2s;width:100%}
.idk:focus{border-color:var(--r)}.idk::placeholder{color:var(--mu)}
.scrollx::-webkit-scrollbar{height:0}.scrollx{scrollbar-width:none}
.ovl{position:fixed;inset:0;background:rgba(0,0,0,.75);backdrop-filter:blur(5px);z-index:40}
`;

const ITEMS = [
  {id:1,n:"The Whopper®",cat:"burgers",p:8.99,cal:660,e:"🍔",tag:"Bestseller",tc:"#D62300",bg:"linear-gradient(135deg,#5C1A00,#8B3800)",d:"¼ lb* flame-grilled beef, fresh tomatoes, crisp lettuce, mayo, ketchup & pickles on a toasted sesame bun."},
  {id:2,n:"Double Whopper®",cat:"burgers",p:11.99,cal:900,e:"🍔",tag:"Popular",tc:"#8B0000",bg:"linear-gradient(135deg,#3D0000,#6B1A00)",d:"Two flame-grilled patties with full Whopper toppings. Double the satisfaction."},
  {id:3,n:"Bacon King™",cat:"burgers",p:10.49,cal:1150,e:"🥓",tag:"New",tc:"#C47D00",bg:"linear-gradient(135deg,#4A2000,#7A3800)",d:"Two patties, crispy bacon, American cheese, ketchup and mayo. The ultimate."},
  {id:4,n:"Whopper Jr.®",cat:"burgers",p:5.99,cal:310,e:"🍔",tag:"",tc:"",bg:"linear-gradient(135deg,#4A1A00,#7A3000)",d:"All the Whopper taste in a junior size. Perfect when you want something lighter."},
  {id:5,n:"Spicy Crispy Chicken",cat:"chicken",p:7.49,cal:700,e:"🌶️",tag:"Spicy 🌶️",tc:"#B22222",bg:"linear-gradient(135deg,#5C0A00,#8B2200)",d:"Crispy golden chicken fillet loaded with jalapeños and our fiery Flame Sauce."},
  {id:6,n:"Chicken Royale",cat:"chicken",p:7.99,cal:620,e:"🍗",tag:"",tc:"",bg:"linear-gradient(135deg,#3D2800,#6B4800)",d:"Crispy chicken fillet with fresh iceberg lettuce and creamy mayo on a soft bun."},
  {id:7,n:"Big Fish Sandwich",cat:"chicken",p:6.99,cal:510,e:"🐟",tag:"",tc:"",bg:"linear-gradient(135deg,#001A3D,#003060)",d:"Crispy wild-caught fish fillet with creamy tartar sauce and fresh lettuce."},
  {id:8,n:"King Fries (L)",cat:"sides",p:3.49,cal:380,e:"🍟",tag:"Fan Fave",tc:"#8B6914",bg:"linear-gradient(135deg,#3D2E00,#6B5000)",d:"Golden, crispy, perfectly salted. Always fresh. Always King-sized."},
  {id:9,n:"Onion Rings (L)",cat:"sides",p:3.99,cal:410,e:"🧅",tag:"",tc:"",bg:"linear-gradient(135deg,#3D2000,#6B3800)",d:"Thick-cut onion rings, beer-battered and fried to glorious golden perfection."},
  {id:10,n:"Mac N' Cheese Bites",cat:"sides",p:4.49,cal:290,e:"🧀",tag:"Limited",tc:"#D4A017",bg:"linear-gradient(135deg,#4A3200,#7A5800)",d:"Gooey mac & cheese in a crispy golden shell. Limited time only."},
  {id:11,n:"Frozen Coke™",cat:"drinks",p:2.99,cal:180,e:"🧊",tag:"",tc:"",bg:"linear-gradient(135deg,#001A00,#1A3300)",d:"The iconic perfectly frozen Coca-Cola experience. Only at BK."},
  {id:12,n:"Chocolate Shake",cat:"drinks",p:4.49,cal:580,e:"🥤",tag:"Popular",tc:"#5C3317",bg:"linear-gradient(135deg,#1A0A00,#3D1A00)",d:"Rich, thick, creamy chocolate milkshake. Hand-spun with real Hershey's."},
  {id:13,n:"Hershey's Sundae Pie",cat:"desserts",p:3.79,cal:310,e:"🍫",tag:"Must Try",tc:"#7B2D8B",bg:"linear-gradient(135deg,#1A0020,#3D0048)",d:"Silky chocolate mousse in a Hershey's cookie crumb crust. Pure legend."},
  {id:14,n:"Soft Serve Cone",cat:"desserts",p:1.99,cal:200,e:"🍦",tag:"",tc:"",bg:"linear-gradient(135deg,#1A1400,#3D3000)",d:"Classic smooth soft serve. Simple, creamy, BK tradition since 1970."},
];

const DEALS = [
  {id:1,title:"2 Whoppers",sub:"for only $14 — mix any Whopper",badge:"🔥 HOT",code:"FLAME2",secs:4924,ac:"#D62300"},
  {id:2,title:"FREE Large Fries",sub:"with any meal $10+. Today only.",badge:"⚡ FLASH",code:"FRIES4FREE",secs:2712,ac:"#F5A623"},
  {id:3,title:"BOGO Chicken",sub:"Buy 1 Get 1 FREE chicken sandwiches",badge:"👑 CROWN",code:"CROWN2X",secs:18000,ac:"#8B0000"},
];

const fmt = n => `$${n.toFixed(2)}`;
const fmtT = s => ({h:String(Math.floor(s/3600)).padStart(2,"0"),m:String(Math.floor((s%3600)/60)).padStart(2,"0"),s:String(s%60).padStart(2,"0")});

function Flame({ particles=16 }) {
  return (
    <div style={{position:"absolute",bottom:0,left:0,right:0,height:180,overflow:"hidden",pointerEvents:"none"}}>
      {Array.from({length:particles},(_,i)=>(
        <div key={i} style={{
          position:"absolute",bottom:0,
          left:`${4+i*5.8}%`,
          width:`${6+(i%4)*4}px`,
          height:`${28+(i%5)*18}px`,
          background:i%3===0?"#F5A623":i%3===1?"#D62300":"#FF6B00",
          borderRadius:"50% 50% 30% 30%/60% 60% 40% 40%",
          opacity:.5+(i%3)*.2,
          filter:"blur(2px)",
          animation:`flameUp ${1.4+(i%4)*.4}s ${(i*.38)%3}s ease-in infinite`,
        }}/>
      ))}
    </div>
  );
}

function DealTimer({ initSecs }) {
  const [s, setS] = useState(initSecs);
  useEffect(()=>{const t=setInterval(()=>setS(x=>Math.max(0,x-1)),1000);return()=>clearInterval(t);},[]);
  const {h,m,s:sec} = fmtT(s);
  return <span style={{fontFamily:"var(--os)",fontWeight:700,fontSize:15,letterSpacing:".05em",color:s<600?"#ff4444":"var(--tx)"}}>{h}:{m}:{sec}</span>;
}

function ItemCard({ item, onAdd }) {
  const [ok, setOk] = useState(false);
  const add = () => { setOk(true); onAdd(item); setTimeout(()=>setOk(false),700); };
  return (
    <div className="lift" style={{background:"var(--c1)",border:"1px solid var(--bd)",borderRadius:15,overflow:"hidden",display:"flex",flexDirection:"column"}}>
      <div style={{height:130,background:item.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:58,position:"relative"}}>
        <span style={{filter:"drop-shadow(0 4px 12px rgba(0,0,0,.5))"}}>{item.e}</span>
        {item.tag&&<span className="bp" style={{position:"absolute",top:9,left:9,background:item.tc,color:"#fff",animation:"pop .4s cubic-bezier(.34,1.56,.64,1) both"}}>{item.tag}</span>}
      </div>
      <div style={{padding:"13px 14px",flex:1,display:"flex",flexDirection:"column"}}>
        <h3 style={{fontFamily:"var(--os)",fontSize:14,fontWeight:700,textTransform:"uppercase",letterSpacing:".04em",marginBottom:4,lineHeight:1.2}}>{item.n}</h3>
        <p style={{fontSize:12,color:"var(--mu)",lineHeight:1.5,flex:1,marginBottom:10}}>{item.d}</p>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <span style={{fontFamily:"var(--os)",fontSize:19,fontWeight:700,color:"var(--g)"}}>{fmt(item.p)}</span>
            <span style={{fontSize:11,color:"var(--mu)",marginLeft:5}}>{item.cal}cal</span>
          </div>
          <button onClick={add} style={{background:ok?"#4CAF50":"var(--r)",border:"none",borderRadius:9,width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"#fff",transition:"background .25s,transform .15s",transform:ok?"scale(1.2)":"scale(1)"}}>
            {ok ? <CheckCircle size={15}/> : <Plus size={15}/>}
          </button>
        </div>
      </div>
    </div>
  );
}

function Navbar({ page, go, cc, openCart }) {
  const [sc, setSc] = useState(false);
  const [mob, setMob] = useState(false);
  useEffect(()=>{const f=()=>setSc(window.scrollY>30);window.addEventListener("scroll",f);return()=>window.removeEventListener("scroll",f);},[]);
  const links=[{id:"home",l:"Home"},{id:"menu",l:"Menu"},{id:"deals",l:"Deals 🔥"},{id:"loyalty",l:"Crown Rewards"},{id:"locations",l:"Locations"}];
  return(
    <>
    <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:50,background:sc?"rgba(8,8,8,.97)":"rgba(8,8,8,.8)",backdropFilter:"blur(16px)",borderBottom:`1px solid ${sc?"var(--bd)":"transparent"}`,transition:"background .3s",padding:"0 clamp(16px,4vw,40px)"}}>
      <div style={{maxWidth:1280,margin:"0 auto",height:62,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <button onClick={()=>go("home")} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:36,height:36,background:"linear-gradient(135deg,var(--r),#FF4500)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:19,boxShadow:"0 4px 12px var(--rg)"}}>🍔</div>
          <span style={{fontFamily:"var(--os)",fontSize:19,fontWeight:700,color:"#fff",letterSpacing:".04em",textTransform:"uppercase"}}>BURGER <span style={{color:"var(--g)"}}>KING</span></span>
        </button>
        <div style={{display:"flex",gap:24,alignItems:"center"}} id="dlinks">
          {links.map(l=><button key={l.id} onClick={()=>go(l.id)} className={`nl ${page===l.id?"act":""}`}>{l.l}</button>)}
        </div>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          <button onClick={()=>go("menu")} style={{background:"var(--r)",color:"#fff",fontFamily:"var(--os)",fontWeight:700,fontSize:12,letterSpacing:".07em",textTransform:"uppercase",border:"none",padding:"9px 18px",borderRadius:9,cursor:"pointer",transition:".2s"}} onMouseEnter={e=>e.currentTarget.style.background="#A51B00"} onMouseLeave={e=>e.currentTarget.style.background="var(--r)"}>Order Now</button>
          <button onClick={openCart} style={{position:"relative",background:"rgba(255,255,255,.07)",border:"1.5px solid var(--bd)",borderRadius:9,width:40,height:40,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"var(--tx)",transition:".2s"}} onMouseEnter={e=>e.currentTarget.style.background="rgba(214,35,0,.2)"} onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,.07)"}>
            <ShoppingCart size={17}/>
            {cc>0&&<span style={{position:"absolute",top:-5,right:-5,background:"var(--r)",color:"#fff",width:17,height:17,borderRadius:"50%",fontFamily:"var(--os)",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",animation:"pop .3s cubic-bezier(.34,1.56,.64,1)"}}>{cc}</span>}
          </button>
          <button onClick={()=>setMob(true)} style={{background:"none",border:"none",cursor:"pointer",color:"var(--tx)",display:"none"}} id="mbtn"><Menu size={21}/></button>
        </div>
      </div>
    </nav>
    <style>{`@media(max-width:780px){#dlinks{display:none!important}#mbtn{display:flex!important}}`}</style>
    {mob&&<>
      <div className="ovl" onClick={()=>setMob(false)}/>
      <div style={{position:"fixed",top:0,right:0,bottom:0,width:260,background:"#0D0D0D",zIndex:60,padding:22,display:"flex",flexDirection:"column",gap:6,animation:"slideR .3s ease",borderLeft:"1px solid var(--bd)"}}>
        <button onClick={()=>setMob(false)} style={{background:"none",border:"none",cursor:"pointer",color:"var(--mu)",alignSelf:"flex-end",marginBottom:14}}><X size={20}/></button>
        {links.map(l=><button key={l.id} onClick={()=>{go(l.id);setMob(false);}} style={{background:page===l.id?"rgba(214,35,0,.12)":"none",border:"none",borderLeft:page===l.id?"3px solid var(--r)":"3px solid transparent",color:page===l.id?"#fff":"var(--mu)",fontFamily:"var(--os)",fontSize:15,fontWeight:600,letterSpacing:".05em",textTransform:"uppercase",padding:"11px 14px",cursor:"pointer",textAlign:"left",borderRadius:"0 8px 8px 0"}}>{l.l}</button>)}
        <button onClick={()=>{go("menu");setMob(false);}} style={{marginTop:"auto",background:"var(--r)",color:"#fff",fontFamily:"var(--os)",fontWeight:700,fontSize:15,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"13px",borderRadius:10,cursor:"pointer"}}>Order Now</button>
      </div>
    </>}
    </>
  );
}

function CartDrawer({ open, close, cart, total, upd, del, prog, go }) {
  if(!open) return null;
  const rem = Math.max(0, 20-total);
  return(
    <>
    <div className="ovl" onClick={close}/>
    <div className="csl" style={{position:"fixed",top:0,right:0,bottom:0,width:"min(410px,100vw)",background:"#0D0D0D",zIndex:60,display:"flex",flexDirection:"column",borderLeft:"1px solid var(--bd)"}}>
      <div style={{padding:"18px 22px",borderBottom:"1px solid var(--bd)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",alignItems:"center",gap:9}}><ShoppingCart size={18} color="var(--r)"/><span style={{fontFamily:"var(--os)",fontSize:17,fontWeight:700,textTransform:"uppercase",letterSpacing:".05em"}}>Your Order</span></div>
        <button onClick={close} style={{background:"rgba(255,255,255,.07)",border:"1px solid var(--bd)",borderRadius:7,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"var(--mu)"}}><X size={15}/></button>
      </div>
      {cart.length>0&&<div style={{padding:"10px 22px",background:"rgba(245,166,35,.06)",borderBottom:"1px solid rgba(245,166,35,.12)"}}>
        {rem>0?<p style={{fontSize:13,color:"var(--mu)",marginBottom:5}}>Add <b style={{color:"var(--g)"}}>{fmt(rem)}</b> more for <b style={{color:"var(--g)"}}>FREE delivery</b></p>
        :<p style={{fontSize:13,color:"#4CAF50",marginBottom:5,display:"flex",alignItems:"center",gap:5}}><CheckCircle size={13}/> Free delivery unlocked! 🎉</p>}
        <div style={{height:5,background:"var(--bd)",borderRadius:3,overflow:"hidden"}}><div className="pr" style={{width:`${prog}%`}}/></div>
      </div>}
      <div style={{flex:1,overflowY:"auto",padding:"14px 22px"}}>
        {cart.length===0?(
          <div style={{textAlign:"center",paddingTop:70}}>
            <div style={{fontSize:60,marginBottom:14}}>🍔</div>
            <p style={{fontFamily:"var(--os)",fontSize:18,fontWeight:700,textTransform:"uppercase",color:"var(--mu)"}}>Cart is empty</p>
            <p style={{fontSize:13,color:"var(--mu)",marginTop:6}}>Add something flame-grilled</p>
            <button onClick={()=>{close();go("menu");}} style={{marginTop:20,background:"var(--r)",color:"#fff",fontFamily:"var(--os)",fontWeight:700,fontSize:13,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"11px 24px",borderRadius:9,cursor:"pointer"}}>Browse Menu</button>
          </div>
        ):(
          <>
          {cart.map(item=>(
            <div key={item.id} style={{display:"flex",gap:12,padding:"12px 0",borderBottom:"1px solid var(--bd)",alignItems:"center"}}>
              <div style={{width:48,height:48,borderRadius:9,background:item.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{item.e}</div>
              <div style={{flex:1,minWidth:0}}>
                <p style={{fontFamily:"var(--os)",fontSize:13,fontWeight:600,textTransform:"uppercase",letterSpacing:".03em",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{item.n}</p>
                <p style={{fontSize:12,color:"var(--g)",fontWeight:600,marginTop:2}}>{fmt(item.p*item.qty)}</p>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:7}}>
                <button onClick={()=>upd(item.id,-1)} style={{width:26,height:26,borderRadius:6,background:"var(--c2)",border:"1px solid var(--bd)",cursor:"pointer",color:"var(--tx)",display:"flex",alignItems:"center",justifyContent:"center"}}><Minus size={11}/></button>
                <span style={{fontFamily:"var(--os)",fontWeight:700,fontSize:14,minWidth:14,textAlign:"center"}}>{item.qty}</span>
                <button onClick={()=>upd(item.id,1)} style={{width:26,height:26,borderRadius:6,background:"var(--r)",border:"none",cursor:"pointer",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center"}}><Plus size={11}/></button>
                <button onClick={()=>del(item.id)} style={{width:26,height:26,borderRadius:6,background:"rgba(255,255,255,.05)",border:"1px solid var(--bd)",cursor:"pointer",color:"#666",display:"flex",alignItems:"center",justifyContent:"center",marginLeft:2}}><Trash2 size={11}/></button>
              </div>
            </div>
          ))}
          <div style={{marginTop:16,padding:14,background:"rgba(214,35,0,.07)",border:"1px solid rgba(214,35,0,.18)",borderRadius:11}}>
            <p style={{fontFamily:"var(--os)",fontSize:11,fontWeight:700,letterSpacing:".1em",color:"var(--r)",textTransform:"uppercase",marginBottom:9}}>🔥 Add to your order</p>
            <div style={{display:"flex",gap:8,overflowX:"auto"}} className="scrollx">
              {ITEMS.filter(i=>i.cat==="sides"||i.cat==="drinks").slice(0,4).map(it=>(
                <button key={it.id} onClick={()=>{}} style={{background:it.bg,border:"1px solid rgba(255,255,255,.1)",borderRadius:9,padding:"9px 10px",cursor:"pointer",minWidth:100,display:"flex",flexDirection:"column",alignItems:"center",gap:3,flexShrink:0}}>
                  <span style={{fontSize:20}}>{it.e}</span>
                  <span style={{fontFamily:"var(--os)",fontSize:10,fontWeight:600,color:"#fff",textTransform:"uppercase",textAlign:"center",lineHeight:1.2}}>{it.n}</span>
                  <span style={{fontSize:10,color:"var(--g)"}}>{fmt(it.p)}</span>
                </button>
              ))}
            </div>
          </div>
          </>
        )}
      </div>
      {cart.length>0&&(
        <div style={{padding:"18px 22px",borderTop:"1px solid var(--bd)",background:"#090909"}}>
          {[["Subtotal",fmt(total)],["Delivery",total>=20?"FREE 🎉":fmt(2.99)]].map(([l,v])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{color:"var(--mu)",fontSize:13}}>{l}</span><span style={{fontFamily:"var(--os)",fontWeight:600,color:l==="Delivery"&&total>=20?"#4CAF50":"var(--tx)"}}>{v}</span></div>
          ))}
          <div style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderTop:"1px solid var(--bd)",marginBottom:14}}>
            <span style={{fontFamily:"var(--os)",fontSize:15,fontWeight:700,textTransform:"uppercase"}}>Total</span>
            <span style={{fontFamily:"var(--os)",fontSize:19,fontWeight:700,color:"var(--g)"}}>{fmt(total+(total>=20?0:2.99))}</span>
          </div>
          <button onClick={()=>{close();go("checkout");}} style={{width:"100%",background:"var(--g)",color:"#111",fontFamily:"var(--os)",fontWeight:700,fontSize:15,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"14px",borderRadius:11,cursor:"pointer"}}>Checkout →</button>
          <p style={{textAlign:"center",fontSize:11,color:"var(--mu)",marginTop:9}}>🔒 Secure · Fast Delivery · Always Fresh</p>
        </div>
      )}
    </div>
    </>
  );
}

function HomePage({ go, add }) {
  const [hs, setHs] = useState(9753);
  useEffect(()=>{const t=setInterval(()=>setHs(s=>Math.max(0,s-1)),1000);return()=>clearInterval(t);},[]);
  const {h,m,s} = fmtT(hs);
  const feat = ITEMS.filter(i=>i.tag!=="").slice(0,6);
  return(
    <div>
      {/* HERO */}
      <section style={{minHeight:"100vh",position:"relative",overflow:"hidden",background:"radial-gradient(ellipse 120% 80% at 50% 100%,#3D0000 0%,#180000 35%,#0A0A0A 65%)",display:"flex",alignItems:"center",paddingTop:62}}>
        <Flame/>
        <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(255,255,255,.012) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.012) 1px,transparent 1px)",backgroundSize:"60px 60px",pointerEvents:"none"}}/>
        <div style={{maxWidth:1280,margin:"0 auto",padding:"80px clamp(20px,5vw,44px)",display:"flex",alignItems:"center",gap:40,zIndex:1,width:"100%",flexWrap:"wrap"}}>
          <div style={{flex:"1 1 380px",minWidth:0}}>
            <div className="fu" style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(214,35,0,.15)",border:"1px solid rgba(214,35,0,.3)",borderRadius:100,padding:"5px 14px",marginBottom:22}}>
              <span style={{fontSize:10}}>🔥</span>
              <span style={{fontFamily:"var(--os)",fontSize:11,fontWeight:700,letterSpacing:".12em",color:"var(--r)",textTransform:"uppercase"}}>Flash Deal Ends In</span>
              <span style={{fontFamily:"var(--os)",fontSize:13,fontWeight:700,color:"#fff",animation:"tick 1s ease-in-out infinite"}}>{h}:{m}:{s}</span>
            </div>
            <h1 className="fu2" style={{fontFamily:"var(--os)",fontSize:"clamp(50px,8vw,96px)",fontWeight:700,lineHeight:.93,textTransform:"uppercase",marginBottom:18}}>TASTE<br/><span className="shr">THE FIRE</span></h1>
            <p className="fu3" style={{fontSize:"clamp(14px,1.8vw,17px)",color:"rgba(240,237,232,.6)",lineHeight:1.75,marginBottom:28,maxWidth:460}}>Flame-grilled perfection since 1954. Real beef. Real fire. Built your way, every single time.</p>
            <div className="fu3" style={{display:"flex",gap:12,flexWrap:"wrap"}}>
              <button onClick={()=>go("menu")} className="gp" style={{background:"var(--r)",color:"#fff",fontFamily:"var(--os)",fontWeight:700,fontSize:15,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"15px 34px",borderRadius:11,cursor:"pointer",transition:".2s"}} onMouseEnter={e=>e.currentTarget.style.background="#A51B00"} onMouseLeave={e=>e.currentTarget.style.background="var(--r)"}>Order Now 🔥</button>
              <button onClick={()=>go("menu")} className="ot">View Menu</button>
            </div>
            <div className="fu3" style={{display:"flex",gap:22,marginTop:28,flexWrap:"wrap"}}>
              {[["⚡","30 min delivery"],["🔥","Flame-grilled always"],["👑","Loyalty rewards"]].map(([ic,tx])=>(
                <div key={tx} style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:15}}>{ic}</span><span style={{fontSize:13,color:"var(--mu)"}}>{tx}</span></div>
              ))}
            </div>
          </div>
          <div style={{flex:"1 1 320px",display:"flex",justifyContent:"center",alignItems:"center"}}>
            <div className="afl" style={{position:"relative",textAlign:"center"}}>
              <div style={{width:"clamp(220px,32vw,400px)",height:"clamp(220px,32vw,400px)",background:"radial-gradient(circle,rgba(214,35,0,.18),transparent 70%)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"clamp(120px,18vw,220px)",filter:"drop-shadow(0 18px 50px rgba(214,35,0,.4))"}}>🍔</div>
              <div style={{position:"absolute",top:"10%",right:"5%",background:"var(--r)",color:"#fff",borderRadius:11,padding:"7px 13px",fontFamily:"var(--os)",fontWeight:700,fontSize:14,boxShadow:"0 6px 20px rgba(214,35,0,.5)",transform:"rotate(8deg)",textAlign:"center",lineHeight:1.2}}>From<br/><span style={{fontSize:22}}>$5.99</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* STRIP */}
      <div style={{background:"linear-gradient(90deg,var(--r),#FF4500,var(--g),#FF4500,var(--r))",backgroundSize:"300%",animation:"shimmer 8s linear infinite",padding:"9px 0"}}>
        <div style={{display:"flex",justifyContent:"center",gap:"clamp(20px,5vw,60px)",flexWrap:"wrap",padding:"0 20px"}}>
          {[["2,400+","Orders Today"],["4.8★","Rating"],["~30min","Avg Delivery"],["100%","Flame-Grilled"]].map(([n,l])=>(
            <div key={l} style={{fontFamily:"var(--os)"}}><span style={{fontSize:17,fontWeight:700,color:"#111"}}>{n}</span><span style={{fontSize:12,color:"rgba(0,0,0,.6)",marginLeft:5}}>{l}</span></div>
          ))}
        </div>
      </div>

      {/* FEATURED */}
      <section style={{padding:"72px clamp(20px,5vw,44px)",maxWidth:1280,margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:36,flexWrap:"wrap",gap:14}}>
          <div>
            <span style={{fontFamily:"var(--os)",fontSize:11,fontWeight:600,letterSpacing:".18em",textTransform:"uppercase",color:"var(--r)",display:"block",marginBottom:6}}>🔥 Most Ordered Today</span>
            <h2 style={{fontFamily:"var(--os)",fontSize:"clamp(26px,4vw,44px)",fontWeight:700,textTransform:"uppercase",lineHeight:1}}>Fan <span style={{color:"var(--g)"}}>Favourites</span></h2>
          </div>
          <button onClick={()=>go("menu")} style={{background:"none",border:"none",cursor:"pointer",color:"var(--mu)",fontFamily:"var(--os)",fontSize:12,fontWeight:600,letterSpacing:".07em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:4}}>Full Menu <ChevronRight size={14}/></button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))",gap:18}}>
          {feat.map(item=><ItemCard key={item.id} item={item} onAdd={add}/>)}
        </div>
      </section>

      {/* DEALS */}
      <section style={{padding:"0 0 72px",background:"linear-gradient(180deg,transparent,rgba(214,35,0,.04),transparent)"}}>
        <div style={{maxWidth:1280,margin:"0 auto",padding:"0 clamp(20px,5vw,44px)"}}>
          <div style={{marginBottom:32}}>
            <span style={{fontFamily:"var(--os)",fontSize:11,fontWeight:600,letterSpacing:".18em",textTransform:"uppercase",color:"var(--r)",display:"block",marginBottom:6}}>⚡ Limited Time</span>
            <h2 style={{fontFamily:"var(--os)",fontSize:"clamp(26px,4vw,44px)",fontWeight:700,textTransform:"uppercase",lineHeight:1}}>Today's <span style={{color:"var(--g)"}}>Deals</span></h2>
          </div>
          <div style={{display:"flex",gap:18,overflowX:"auto",paddingBottom:6}} className="scrollx">
            {DEALS.map(d=>(
              <div key={d.id} className="lift" style={{background:"var(--c1)",border:"1px solid var(--bd)",borderTop:`3px solid ${d.ac}`,borderRadius:14,padding:"20px 20px",minWidth:260,maxWidth:300,flexShrink:0,position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at left,${d.ac}14,transparent 70%)`,pointerEvents:"none"}}/>
                <span className="bp" style={{background:d.ac,color:"#fff",display:"inline-block",marginBottom:10}}>{d.badge}</span>
                <h3 style={{fontFamily:"var(--os)",fontSize:20,fontWeight:700,textTransform:"uppercase",lineHeight:1.1,marginBottom:4}}>{d.title}</h3>
                <p style={{fontSize:12,color:"var(--mu)",marginBottom:12}}>{d.sub}</p>
                <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:14}}>
                  <Clock size={12} color="var(--mu)"/>
                  <DealTimer initSecs={d.secs}/>
                  <span style={{fontSize:11,color:"var(--mu)"}}>left</span>
                </div>
                <div style={{display:"flex",gap:8,alignItems:"center"}}>
                  <button onClick={()=>go("menu")} style={{background:"var(--r)",color:"#fff",fontFamily:"var(--os)",fontWeight:700,fontSize:12,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"9px 16px",borderRadius:8,cursor:"pointer",flex:1}}>Claim</button>
                  <span style={{background:"rgba(255,255,255,.06)",border:"1px solid var(--bd)",borderRadius:7,padding:"7px 10px",fontSize:11,fontFamily:"var(--os)",fontWeight:600,letterSpacing:".07em",color:"var(--mu)"}}>{d.code}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUILD YOUR WAY */}
      <section style={{padding:"72px clamp(20px,5vw,44px)",background:"var(--c1)",borderTop:"1px solid var(--bd)",borderBottom:"1px solid var(--bd)"}}>
        <div style={{maxWidth:1280,margin:"0 auto",display:"flex",alignItems:"center",gap:50,flexWrap:"wrap"}}>
          <div style={{flex:"1 1 340px"}}>
            <span style={{fontFamily:"var(--os)",fontSize:11,fontWeight:600,letterSpacing:".18em",textTransform:"uppercase",color:"var(--r)",display:"block",marginBottom:6}}>🍔 Your Way</span>
            <h2 style={{fontFamily:"var(--os)",fontSize:"clamp(26px,4vw,44px)",fontWeight:700,textTransform:"uppercase",lineHeight:1,marginBottom:18}}>Built Exactly<br/><span style={{color:"var(--g)"}}>How You Like It</span></h2>
            <p style={{color:"rgba(240,237,232,.6)",lineHeight:1.8,fontSize:15,marginBottom:28,maxWidth:420}}>Extra pickles? Hold the onions? No judgement. Every order is made fresh to your exact specification. You're the King here.</p>
            <button onClick={()=>go("menu")} style={{background:"var(--r)",color:"#fff",fontFamily:"var(--os)",fontWeight:700,fontSize:14,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"13px 28px",borderRadius:10,cursor:"pointer"}}>Start Building →</button>
          </div>
          <div style={{flex:"1 1 280px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[["🥗","Extra Fresh Lettuce"],["🧅","Skip the Onions"],["🥓","Add Crispy Bacon"],["🌶️","Make it Spicy"]].map(([e,t])=>(
              <div key={t} style={{background:"rgba(255,255,255,.04)",border:"1px solid var(--bd)",borderRadius:11,padding:"15px 13px",display:"flex",alignItems:"center",gap:9}}>
                <span style={{fontSize:22}}>{e}</span><span style={{fontSize:12,fontWeight:500,color:"var(--mu)"}}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOYALTY */}
      <section style={{padding:"72px clamp(20px,5vw,44px)",background:"linear-gradient(135deg,#0A0A0A,#180A00,#0A0A0A)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-60,right:-60,width:380,height:380,background:"radial-gradient(circle,rgba(245,166,35,.08),transparent 70%)",pointerEvents:"none"}}/>
        <div style={{maxWidth:1280,margin:"0 auto",textAlign:"center",position:"relative"}}>
          <Crown size={46} color="var(--g)" style={{marginBottom:14}}/>
          <span style={{fontFamily:"var(--os)",fontSize:11,fontWeight:600,letterSpacing:".18em",textTransform:"uppercase",color:"var(--r)",display:"block",marginBottom:8}}>👑 Crown Rewards</span>
          <h2 style={{fontFamily:"var(--os)",fontSize:"clamp(26px,4vw,44px)",fontWeight:700,textTransform:"uppercase",lineHeight:1,marginBottom:14}}>Every Bite<br/><span style={{color:"var(--g)"}}>Earns Crowns</span></h2>
          <p style={{color:"rgba(240,237,232,.6)",lineHeight:1.75,fontSize:15,maxWidth:460,margin:"0 auto 30px"}}>Join BK Crown Rewards and earn points on every order. Redeem for free food, exclusive deals and birthday bonuses.</p>
          <div style={{display:"flex",justifyContent:"center",gap:14,marginBottom:30,flexWrap:"wrap"}}>
            {[["🥉","Bronze","0–999"],["🥈","Silver","1K–4.9K"],["🥇","Gold","5K–19.9K"],["🔥","Flame","20K+"]].map(([e,t,r])=>(
              <div key={t} style={{background:"rgba(255,255,255,.05)",border:"1px solid rgba(245,166,35,.2)",borderRadius:13,padding:"16px 20px",minWidth:110,transition:".2s",cursor:"default"}} onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 14px 28px rgba(245,166,35,.18)"}} onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=""}}>
                <div style={{fontSize:26,marginBottom:5}}>{e}</div>
                <div style={{fontFamily:"var(--os)",fontSize:13,fontWeight:700,textTransform:"uppercase",letterSpacing:".06em"}}>{t}</div>
                <div style={{fontSize:11,color:"var(--g)",marginTop:3}}>{r} pts</div>
              </div>
            ))}
          </div>
          <button onClick={()=>go("loyalty")} style={{background:"var(--g)",color:"#111",fontFamily:"var(--os)",fontWeight:700,fontSize:15,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"14px 36px",borderRadius:11,cursor:"pointer"}}>Join Free — Start Earning</button>
        </div>
      </section>
    </div>
  );
}

function MenuPage({ add }) {
  const [f, setF] = useState("all");
  const [q, setQ] = useState("");
  const cats = ["all","burgers","chicken","sides","drinks","desserts"];
  const items = ITEMS.filter(i=>(f==="all"||i.cat===f)&&i.n.toLowerCase().includes(q.toLowerCase()));
  return(
    <div style={{paddingTop:62}}>
      <div style={{background:"linear-gradient(180deg,#1A0000,var(--bk))",padding:"48px clamp(20px,5vw,44px) 28px",textAlign:"center"}}>
        <span style={{fontFamily:"var(--os)",fontSize:11,fontWeight:600,letterSpacing:".18em",textTransform:"uppercase",color:"var(--r)",display:"block",marginBottom:6}}>🍔 Full Menu</span>
        <h1 style={{fontFamily:"var(--os)",fontSize:"clamp(32px,5vw,60px)",fontWeight:700,textTransform:"uppercase",lineHeight:1,marginBottom:18}}>Pick Your <span style={{color:"var(--g)"}}>Flame</span></h1>
        <div style={{position:"relative",maxWidth:400,margin:"0 auto"}}>
          <Search size={15} color="var(--mu)" style={{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)"}}/>
          <input className="idk" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search the menu..." style={{paddingLeft:40}}/>
        </div>
      </div>
      <div style={{position:"sticky",top:62,zIndex:30,background:"rgba(10,10,10,.96)",backdropFilter:"blur(12px)",borderBottom:"1px solid var(--bd)"}}>
        <div style={{maxWidth:1280,margin:"0 auto",padding:"11px clamp(20px,5vw,44px)",display:"flex",gap:8,overflowX:"auto"}} className="scrollx">
          {cats.map(c=><button key={c} onClick={()=>setF(c)} className={`cbtn ${f===c?"act":""}`}>{c.charAt(0).toUpperCase()+c.slice(1)}</button>)}
        </div>
      </div>
      <div style={{maxWidth:1280,margin:"0 auto",padding:"36px clamp(20px,5vw,44px)"}}>
        {items.length===0?(
          <div style={{textAlign:"center",padding:"70px 0"}}>
            <div style={{fontSize:44,marginBottom:10}}>🔍</div>
            <p style={{fontFamily:"var(--os)",fontSize:18,textTransform:"uppercase",color:"var(--mu)"}}>No items found</p>
          </div>
        ):(
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))",gap:18}}>
            {items.map(item=><ItemCard key={item.id} item={item} onAdd={add}/>)}
          </div>
        )}
      </div>
    </div>
  );
}

function DealsPage({ go }) {
  return(
    <div style={{paddingTop:62}}>
      <div style={{background:"linear-gradient(180deg,#1A0000,var(--bk))",padding:"56px clamp(20px,5vw,44px) 36px",textAlign:"center"}}>
        <span style={{fontFamily:"var(--os)",fontSize:11,fontWeight:600,letterSpacing:".18em",textTransform:"uppercase",color:"var(--r)",display:"block",marginBottom:6}}>⚡ Today Only</span>
        <h1 style={{fontFamily:"var(--os)",fontSize:"clamp(32px,5vw,60px)",fontWeight:700,textTransform:"uppercase",lineHeight:1,marginBottom:8}}>Hot <span style={{color:"var(--g)"}}>Deals</span></h1>
        <p style={{color:"var(--mu)",fontSize:14}}>Real timers. Real savings. Grab them before they expire.</p>
      </div>
      <div style={{maxWidth:860,margin:"0 auto",padding:"36px clamp(20px,5vw,44px)",display:"flex",flexDirection:"column",gap:18}}>
        {DEALS.map(d=>{
          const [s,setS]=useState(d.secs);
          useEffect(()=>{const t=setInterval(()=>setS(x=>Math.max(0,x-1)),1000);return()=>clearInterval(t);},[]);
          const {h,m,s:sec}=fmtT(s);
          return(
            <div key={d.id} className="lift" style={{background:"var(--c1)",border:"1px solid var(--bd)",borderLeft:`4px solid ${d.ac}`,borderRadius:14,padding:"22px 26px",display:"flex",alignItems:"center",gap:24,flexWrap:"wrap",position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at left,${d.ac}10,transparent 60%)`,pointerEvents:"none"}}/>
              <div style={{flex:1,minWidth:180,position:"relative"}}>
                <span className="bp" style={{background:d.ac,color:"#fff",display:"inline-block",marginBottom:9}}>{d.badge}</span>
                <h2 style={{fontFamily:"var(--os)",fontSize:24,fontWeight:700,textTransform:"uppercase",marginBottom:4}}>{d.title}</h2>
                <p style={{color:"var(--mu)",fontSize:13}}>{d.sub}</p>
              </div>
              <div style={{textAlign:"center",position:"relative"}}>
                <p style={{fontFamily:"var(--os)",fontSize:11,letterSpacing:".1em",color:"var(--mu)",textTransform:"uppercase",marginBottom:7}}>Time Left</p>
                <div style={{display:"flex",gap:5,alignItems:"center"}}>
                  {[[h,"hrs"],[m,"min"],[sec,"sec"]].map(([v,l],i)=>(
                    <>
                    <div key={l} style={{textAlign:"center"}}>
                      <div style={{background:"rgba(255,255,255,.07)",border:"1px solid rgba(255,255,255,.1)",borderRadius:7,padding:"7px 10px",fontFamily:"var(--os)",fontSize:26,fontWeight:700,minWidth:48,textAlign:"center"}}>{v}</div>
                      <div style={{fontFamily:"var(--os)",fontSize:9,letterSpacing:".12em",color:"var(--mu)",marginTop:4,textTransform:"uppercase"}}>{l}</div>
                    </div>
                    {i<2&&<span key={`sep${i}`} style={{fontFamily:"var(--os)",fontSize:22,fontWeight:700,alignSelf:"flex-start",paddingTop:6}}>:</span>}
                    </>
                  ))}
                </div>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:7,alignItems:"center",position:"relative"}}>
                <button onClick={()=>go("menu")} style={{background:"var(--r)",color:"#fff",fontFamily:"var(--os)",fontWeight:700,fontSize:13,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"11px 22px",borderRadius:9,cursor:"pointer",whiteSpace:"nowrap"}}>Claim Deal</button>
                <span style={{fontSize:11,fontFamily:"var(--os)",fontWeight:600,letterSpacing:".08em",color:"var(--mu)",background:"rgba(255,255,255,.06)",padding:"4px 9px",borderRadius:5}}>{d.code}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LoyaltyPage({ go }) {
  const crowns = 1240;
  const prog = Math.min(((crowns-1000)/(5000-1000))*100,100);
  return(
    <div style={{paddingTop:62}}>
      <div style={{background:"linear-gradient(135deg,#0A0500,#1A0E00,#0A0A0A)",padding:"60px clamp(20px,5vw,44px) 44px",textAlign:"center",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-80,left:"50%",transform:"translateX(-50%)",width:480,height:480,background:"radial-gradient(circle,rgba(245,166,35,.09),transparent 70%)",pointerEvents:"none"}}/>
        <Crown size={52} color="var(--g)" style={{marginBottom:12,position:"relative"}}/>
        <h1 style={{fontFamily:"var(--os)",fontSize:"clamp(32px,5vw,60px)",fontWeight:700,textTransform:"uppercase",lineHeight:1,marginBottom:12,position:"relative"}}>Crown <span style={{color:"var(--g)"}}>Rewards</span></h1>
        <p style={{color:"var(--mu)",fontSize:15,maxWidth:440,margin:"0 auto",position:"relative"}}>Earn crowns on every order. Redeem for free food and exclusive member perks.</p>
      </div>
      <div style={{maxWidth:860,margin:"0 auto",padding:"36px clamp(20px,5vw,44px)"}}>
        <div style={{background:"linear-gradient(135deg,#1A0E00,#2D1800)",border:"1px solid rgba(245,166,35,.28)",borderRadius:18,padding:"26px 28px",marginBottom:28,position:"relative",overflow:"hidden",boxShadow:"0 18px 50px rgba(245,166,35,.1)"}}>
          <div style={{position:"absolute",top:-40,right:-40,width:180,height:180,background:"radial-gradient(circle,rgba(245,166,35,.12),transparent 70%)",pointerEvents:"none"}}/>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:22,flexWrap:"wrap",gap:14}}>
            <div>
              <p style={{fontSize:12,color:"var(--mu)",fontFamily:"var(--os)",letterSpacing:".1em",textTransform:"uppercase"}}>Your Balance</p>
              <p style={{fontFamily:"var(--os)",fontSize:52,fontWeight:700,color:"var(--g)",lineHeight:1}}>{crowns.toLocaleString()}</p>
              <p style={{fontSize:13,color:"var(--mu)"}}>Crowns</p>
            </div>
            <div style={{textAlign:"right"}}>
              <span className="bp" style={{background:"linear-gradient(90deg,#C0A010,var(--g))",color:"#111",display:"inline-block",marginBottom:8}}>🥈 Silver Tier</span>
              <p style={{fontSize:13,color:"var(--mu)"}}>3,760 more to <span style={{color:"var(--g)"}}>Gold</span></p>
            </div>
          </div>
          <p style={{fontSize:12,color:"var(--mu)",marginBottom:7,fontFamily:"var(--os)",letterSpacing:".07em",textTransform:"uppercase"}}>Silver → Gold Progress</p>
          <div style={{height:9,background:"rgba(255,255,255,.08)",borderRadius:5,overflow:"hidden"}}><div style={{width:`${prog}%`,height:"100%",background:"linear-gradient(90deg,#C0A010,var(--g))",borderRadius:5,transition:"width .4s"}}/></div>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:5}}>
            <span style={{fontSize:11,color:"var(--mu)"}}>1,000 Silver</span><span style={{fontSize:11,color:"var(--mu)"}}>5,000 Gold</span>
          </div>
        </div>
        <h2 style={{fontFamily:"var(--os)",fontSize:28,fontWeight:700,textTransform:"uppercase",marginBottom:18}}>How to <span style={{color:"var(--g)"}}>Earn</span></h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:14,marginBottom:32}}>
          {[["🍔","Order Food","10 crowns per $1 spent"],["📱","Use the App","2× crowns every Friday"],["👥","Refer Friends","500 crowns per friend"],["🎂","Birthday Bonus","1,000 free crowns"]].map(([e,t,d])=>(
            <div key={t} style={{background:"var(--c1)",border:"1px solid var(--bd)",borderRadius:13,padding:"18px 16px"}}>
              <div style={{fontSize:30,marginBottom:9}}>{e}</div>
              <p style={{fontFamily:"var(--os)",fontSize:13,fontWeight:700,textTransform:"uppercase",marginBottom:4}}>{t}</p>
              <p style={{fontSize:12,color:"var(--mu)"}}>{d}</p>
            </div>
          ))}
        </div>
        <div style={{textAlign:"center"}}>
          <button onClick={()=>go("menu")} style={{background:"var(--g)",color:"#111",fontFamily:"var(--os)",fontWeight:700,fontSize:15,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"14px 38px",borderRadius:11,cursor:"pointer"}}>Order & Earn Now 👑</button>
        </div>
      </div>
    </div>
  );
}

function LocationsPage() {
  const locs=[
    {n:"BK Times Square",a:"1515 Broadway, New York",h:"6am – 2am",d:"0.3 mi"},
    {n:"BK Penn Station",a:"2 Penn Plaza, New York",h:"5am – midnight",d:"0.7 mi"},
    {n:"BK Herald Square",a:"252 W 34th St, New York",h:"7am – 1am",d:"1.1 mi"},
    {n:"BK Grand Central",a:"89 E 42nd St, New York",h:"6am – 11pm",d:"1.4 mi"},
  ];
  const [q,setQ]=useState("");
  return(
    <div style={{paddingTop:62}}>
      <div style={{background:"linear-gradient(180deg,#001A00,var(--bk))",padding:"56px clamp(20px,5vw,44px) 36px",textAlign:"center"}}>
        <MapPin size={38} color="var(--r)" style={{marginBottom:11}}/>
        <h1 style={{fontFamily:"var(--os)",fontSize:"clamp(28px,5vw,56px)",fontWeight:700,textTransform:"uppercase",lineHeight:1,marginBottom:14}}>Find a <span style={{color:"var(--g)"}}>BK Near You</span></h1>
        <div style={{position:"relative",maxWidth:420,margin:"0 auto"}}>
          <Search size={15} color="var(--mu)" style={{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)"}}/>
          <input className="idk" value={q} onChange={e=>setQ(e.target.value)} placeholder="Enter city or zip code..." style={{paddingLeft:40}}/>
        </div>
      </div>
      <div style={{maxWidth:860,margin:"0 auto",padding:"32px clamp(20px,5vw,44px)",display:"flex",flexDirection:"column",gap:14}}>
        {locs.map(l=>(
          <div key={l.n} className="lift" style={{background:"var(--c1)",border:"1px solid var(--bd)",borderRadius:14,padding:"18px 22px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:18,flexWrap:"wrap"}}>
            <div style={{display:"flex",gap:14,alignItems:"center"}}>
              <div style={{width:46,height:46,background:"linear-gradient(135deg,var(--r),#FF4500)",borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",fontSize:21,flexShrink:0}}>🍔</div>
              <div>
                <p style={{fontFamily:"var(--os)",fontSize:15,fontWeight:700,textTransform:"uppercase",letterSpacing:".03em",marginBottom:2}}>{l.n}</p>
                <p style={{fontSize:13,color:"var(--mu)",marginBottom:2}}>{l.a}</p>
                <p style={{fontSize:12,display:"flex",alignItems:"center",gap:5}}><span style={{color:"#4CAF50",fontWeight:600}}>● Open</span><span style={{color:"var(--mu)"}}>{l.h}</span></p>
              </div>
            </div>
            <div style={{display:"flex",gap:10,alignItems:"center"}}>
              <span style={{fontFamily:"var(--os)",fontSize:13,color:"var(--mu)"}}>{l.d}</span>
              <button style={{background:"var(--r)",color:"#fff",fontFamily:"var(--os)",fontWeight:700,fontSize:12,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"9px 16px",borderRadius:9,cursor:"pointer"}}>Directions</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CheckoutPage({ cart, total, go, clear }) {
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({name:"",addr:"",city:"",phone:""});
  const [done,setDone]=useState(false);
  const place=()=>{setDone(true);clear();};
  if(done) return(
    <div style={{paddingTop:62,minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:14,textAlign:"center",padding:"80px 24px"}}>
      <div style={{fontSize:80}}>🎉</div>
      <h2 style={{fontFamily:"var(--os)",fontSize:40,fontWeight:700,textTransform:"uppercase",color:"var(--g)"}}>Order Placed!</h2>
      <p style={{color:"var(--mu)",fontSize:15,maxWidth:380}}>Your flame-grilled order is being prepared. Est. delivery: <b style={{color:"var(--tx)"}}>25–35 min</b></p>
      <div style={{background:"var(--c1)",border:"1px solid var(--bd)",borderRadius:13,padding:"14px 26px"}}>
        <p style={{fontFamily:"var(--os)",fontSize:12,letterSpacing:".1em",color:"var(--mu)",textTransform:"uppercase"}}>Order Total</p>
        <p style={{fontFamily:"var(--os)",fontSize:34,fontWeight:700,color:"var(--g)"}}>{fmt(total+2.99)}</p>
      </div>
      <button onClick={()=>go("home")} style={{background:"var(--r)",color:"#fff",fontFamily:"var(--os)",fontWeight:700,fontSize:14,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"12px 28px",borderRadius:9,cursor:"pointer"}}>Back to Home</button>
    </div>
  );
  return(
    <div style={{paddingTop:62}}>
      <div style={{maxWidth:600,margin:"0 auto",padding:"36px clamp(20px,5vw,44px)"}}>
        <div style={{display:"flex",gap:0,marginBottom:36}}>
          {["Delivery","Payment","Confirm"].map((s,i)=>(
            <div key={s} style={{flex:1,display:"flex",alignItems:"center"}}>
              <div style={{textAlign:"center",flex:1}}>
                <div style={{width:30,height:30,borderRadius:"50%",background:i+1<=step?"var(--r)":"var(--c2)",border:`2px solid ${i+1<=step?"var(--r)":"var(--bd)"}`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"var(--os)",fontWeight:700,fontSize:13,color:i+1<=step?"#fff":"var(--mu)",margin:"0 auto 5px"}}>{i+1<step?"✓":i+1}</div>
                <span style={{fontFamily:"var(--os)",fontSize:10,letterSpacing:".08em",textTransform:"uppercase",color:i+1<=step?"var(--tx)":"var(--mu)"}}>{s}</span>
              </div>
              {i<2&&<div style={{flex:1,height:2,background:i+1<step?"var(--r)":"var(--bd)",marginBottom:18}}/>}
            </div>
          ))}
        </div>
        {step===1&&<div>
          <h2 style={{fontFamily:"var(--os)",fontSize:26,fontWeight:700,textTransform:"uppercase",marginBottom:22}}>Delivery <span style={{color:"var(--g)"}}>Details</span></h2>
          {[["Full Name","name","John Doe"],["Address","addr","123 Main St"],["City","city","New York"],["Phone","phone","+1 555 0100"]].map(([l,k,p])=>(
            <div key={k} style={{marginBottom:14}}>
              <label style={{fontFamily:"var(--os)",fontSize:11,letterSpacing:".08em",textTransform:"uppercase",color:"var(--mu)",display:"block",marginBottom:5}}>{l}</label>
              <input className="idk" value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} placeholder={p}/>
            </div>
          ))}
          <button onClick={()=>setStep(2)} style={{width:"100%",background:"var(--r)",color:"#fff",fontFamily:"var(--os)",fontWeight:700,fontSize:15,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"13px",borderRadius:10,cursor:"pointer",marginTop:6}}>Continue →</button>
        </div>}
        {step===2&&<div>
          <h2 style={{fontFamily:"var(--os)",fontSize:26,fontWeight:700,textTransform:"uppercase",marginBottom:22}}>Payment <span style={{color:"var(--g)"}}>Method</span></h2>
          {[["💳","Card **** 4242","Default"],["📱","Google Pay","Fast"],["🍎","Apple Pay","Fast"]].map(([e,t,b])=>(
            <div key={t} style={{background:"var(--c1)",border:"1.5px solid var(--bd)",borderRadius:11,padding:"15px 18px",marginBottom:11,display:"flex",alignItems:"center",gap:13,cursor:"pointer",transition:".2s"}} onMouseEnter={e=>e.currentTarget.style.borderColor="var(--r)"} onMouseLeave={e=>e.currentTarget.style.borderColor="var(--bd)"}>
              <span style={{fontSize:22}}>{e}</span>
              <span style={{flex:1,fontFamily:"var(--os)",fontWeight:600,textTransform:"uppercase",letterSpacing:".04em",fontSize:14}}>{t}</span>
              <span className="bp" style={{background:"rgba(245,166,35,.14)",color:"var(--g)"}}>{b}</span>
            </div>
          ))}
          <div style={{background:"rgba(214,35,0,.07)",border:"1px solid rgba(214,35,0,.18)",borderRadius:11,padding:"14px 18px",marginBottom:22,display:"flex",gap:9,alignItems:"center"}}>
            <span>🔒</span><span style={{fontSize:13,color:"var(--mu)"}}>Payments are encrypted and secure. We never store card details.</span>
          </div>
          <button onClick={()=>setStep(3)} style={{width:"100%",background:"var(--g)",color:"#111",fontFamily:"var(--os)",fontWeight:700,fontSize:15,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"13px",borderRadius:10,cursor:"pointer"}}>Review Order →</button>
        </div>}
        {step===3&&<div>
          <h2 style={{fontFamily:"var(--os)",fontSize:26,fontWeight:700,textTransform:"uppercase",marginBottom:22}}>Confirm <span style={{color:"var(--g)"}}>Order</span></h2>
          {cart.map(item=><div key={item.id} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:"1px solid var(--bd)"}}><span style={{fontSize:14}}>{item.qty}× {item.n}</span><span style={{fontFamily:"var(--os)",fontWeight:600,color:"var(--g)"}}>{fmt(item.p*item.qty)}</span></div>)}
          <div style={{display:"flex",justifyContent:"space-between",padding:"13px 0 0",borderTop:"1px solid var(--bd)",marginTop:6}}>
            <span style={{fontFamily:"var(--os)",fontSize:17,fontWeight:700,textTransform:"uppercase"}}>Total</span>
            <span style={{fontFamily:"var(--os)",fontSize:22,fontWeight:700,color:"var(--g)"}}>{fmt(total+2.99)}</span>
          </div>
          <button onClick={place} className="gp" style={{width:"100%",background:"var(--r)",color:"#fff",fontFamily:"var(--os)",fontWeight:700,fontSize:16,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"14px",borderRadius:10,cursor:"pointer",marginTop:18}}>🔥 Place Order Now</button>
        </div>}
      </div>
    </div>
  );
}

function Footer({ go }) {
  const cols=[
    ["Order",["menu","deals","locations","loyalty"]],
    ["Company",["about","careers","press","franchising"]],
    ["Support",["contact","faq","allergen info","accessibility"]],
  ];
  return(
    <footer style={{background:"#080808",borderTop:"1px solid var(--bd)",padding:"44px clamp(20px,5vw,44px) 22px"}}>
      <div style={{maxWidth:1280,margin:"0 auto"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:28,marginBottom:36}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:12}}>
              <div style={{width:32,height:32,background:"linear-gradient(135deg,var(--r),#FF4500)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17}}>🍔</div>
              <span style={{fontFamily:"var(--os)",fontSize:16,fontWeight:700,textTransform:"uppercase"}}>Burger <span style={{color:"var(--g)"}}>King</span></span>
            </div>
            <p style={{fontSize:13,color:"var(--mu)",lineHeight:1.7,marginBottom:14}}>Flame-grilled since 1954. Have it your way, always.</p>
            <div style={{display:"flex",gap:8}}>
              {[Instagram,Twitter,Facebook].map((Icon,i)=>(
                <button key={i} style={{width:33,height:33,borderRadius:7,background:"rgba(255,255,255,.06)",border:"1px solid var(--bd)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"var(--mu)",transition:".2s"}} onMouseEnter={e=>{e.currentTarget.style.color="var(--tx)";e.currentTarget.style.background="rgba(214,35,0,.18)"}} onMouseLeave={e=>{e.currentTarget.style.color="var(--mu)";e.currentTarget.style.background="rgba(255,255,255,.06)"}}><Icon size={14}/></button>
              ))}
            </div>
          </div>
          {cols.map(([title,links])=>(
            <div key={title}>
              <p style={{fontFamily:"var(--os)",fontSize:11,fontWeight:700,letterSpacing:".12em",textTransform:"uppercase",color:"var(--mu)",marginBottom:12}}>{title}</p>
              {links.map(l=><button key={l} onClick={()=>go(l)} style={{display:"block",background:"none",border:"none",color:"rgba(240,237,232,.5)",fontSize:13,cursor:"pointer",padding:"3px 0",textTransform:"capitalize",transition:".18s",fontFamily:"var(--ba)",textAlign:"left"}} onMouseEnter={e=>e.currentTarget.style.color="var(--tx)"} onMouseLeave={e=>e.currentTarget.style.color="rgba(240,237,232,.5)"}>{l}</button>)}
            </div>
          ))}
          <div>
            <p style={{fontFamily:"var(--os)",fontSize:11,fontWeight:700,letterSpacing:".12em",textTransform:"uppercase",color:"var(--mu)",marginBottom:12}}>Get the App</p>
            {["📱 App Store","🤖 Google Play"].map(s=><button key={s} style={{display:"block",background:"rgba(255,255,255,.05)",border:"1px solid var(--bd)",borderRadius:9,padding:"9px 13px",cursor:"pointer",color:"var(--tx)",fontFamily:"var(--ba)",fontSize:13,marginBottom:7,width:"100%",textAlign:"left",transition:".2s"}} onMouseEnter={e=>e.currentTarget.style.background="rgba(214,35,0,.14)"} onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,.05)"}>{s}</button>)}
          </div>
        </div>
        <div style={{borderTop:"1px solid var(--bd)",paddingTop:18,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
          <p style={{fontSize:12,color:"var(--mu)"}}>© 2025 Burger King Corporation. All rights reserved.</p>
          <div style={{display:"flex",gap:14}}>{["Privacy","Terms","Cookies"].map(t=><button key={t} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:"var(--mu)",fontFamily:"var(--ba)"}}>{t}</button>)}</div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [page,setPage]=useState("home");
  const [cart,setCart]=useState([]);
  const [cartOpen,setCartOpen]=useState(false);
  const [toast,setToast]=useState(null);

  const go=(p)=>{setPage(p);if(typeof window!=="undefined")window.scrollTo({top:0,behavior:"smooth"});};
  const showToast=(msg)=>{setToast(msg);setTimeout(()=>setToast(null),2500);};
  const add=(item)=>{
    setCart(prev=>{const ex=prev.find(i=>i.id===item.id);return ex?prev.map(i=>i.id===item.id?{...i,qty:i.qty+1}:i):[...prev,{...item,qty:1}];});
    showToast(`${item.n} added! 🔥`);
  };
  const upd=(id,delta)=>setCart(prev=>prev.map(i=>i.id===id?{...i,qty:Math.max(0,i.qty+delta)}:i).filter(i=>i.qty>0));
  const del=(id)=>setCart(prev=>prev.filter(i=>i.id!==id));
  const clear=()=>setCart([]);

  const cc=cart.reduce((s,i)=>s+i.qty,0);
  const total=cart.reduce((s,i)=>s+i.p*i.qty,0);
  const prog=Math.min((total/20)*100,100);

  return(
    <div style={{fontFamily:"var(--ba)",background:"var(--bk)",color:"var(--tx)",minHeight:"100vh"}}>
      <style>{S}</style>
      {toast&&<div className="tst" style={{position:"fixed",bottom:22,left:"50%",transform:"translateX(-50%)",zIndex:200,background:"linear-gradient(135deg,#1A0800,#2D1200)",border:"1px solid var(--r)",color:"#fff",padding:"11px 20px",borderRadius:100,fontFamily:"var(--os)",fontWeight:600,fontSize:13,letterSpacing:".04em",whiteSpace:"nowrap",boxShadow:"0 6px 28px rgba(214,35,0,.4)"}}>{toast}</div>}
      <Navbar page={page} go={go} cc={cc} openCart={()=>setCartOpen(true)}/>
      <CartDrawer open={cartOpen} close={()=>setCartOpen(false)} cart={cart} total={total} upd={upd} del={del} prog={prog} go={go}/>
      {page==="home"&&<HomePage go={go} add={add}/>}
      {page==="menu"&&<MenuPage add={add}/>}
      {page==="deals"&&<DealsPage go={go}/>}
      {page==="loyalty"&&<LoyaltyPage go={go}/>}
      {page==="locations"&&<LocationsPage/>}
      {page==="checkout"&&<CheckoutPage cart={cart} total={total} go={go} clear={clear}/>}
      {!["home","menu","deals","loyalty","locations","checkout"].includes(page)&&(
        <div style={{paddingTop:62,minHeight:"70vh",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:14,textAlign:"center"}}>
          <div style={{fontSize:60}}>🚧</div>
          <h2 style={{fontFamily:"var(--os)",fontSize:28,fontWeight:700,textTransform:"uppercase",color:"var(--mu)"}}>Coming Soon</h2>
          <button onClick={()=>go("home")} style={{background:"var(--r)",color:"#fff",fontFamily:"var(--os)",fontWeight:700,fontSize:13,letterSpacing:".06em",textTransform:"uppercase",border:"none",padding:"11px 24px",borderRadius:9,cursor:"pointer"}}>Back to Home</button>
        </div>
      )}
      <Footer go={go}/>
    </div>
  );
}
