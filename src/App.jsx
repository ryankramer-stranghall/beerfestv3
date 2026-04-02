import { useState } from "react";

const COLORS = {
  red: "#D94F3A",
  gold: "#C49A3C",
  teal: "#2D6B6B",
  cream: "#F5EDD8",
  darkTeal: "#1A4545",
  deepDark: "#0e2525",
};

const VENDORS = [
  { id: "casual-animal",  name: "Casual Animal",     location: "Crossroads KC",    type: "brewery" },
  { id: "discourse",      name: "Discourse",          location: "Overland Park KS", type: "brewery" },
  { id: "strange-days",   name: "Strange Days",       location: "Downtown KC",      type: "brewery" },
  { id: "sockyards",      name: "Sockyards",          location: "West Bottoms KC",  type: "brewery" },
  { id: "martin-city",    name: "Martin City",        location: "Overland Park KS", type: "brewery" },
  { id: "cinder-block",   name: "Cinder Block",       location: "North KC",         type: "brewery" },
  { id: "sandhills",      name: "Sandhills",          location: "Mission KS",       type: "brewery" },
  { id: "limitless",      name: "Limitless",          location: "Lenexa KS",        type: "brewery" },
  { id: "boulevard",      name: "Boulevard",          location: "Crossroads KC",    type: "brewery" },
  { id: "kc-bier",        name: "KC Bier",            location: "KC Proper",        type: "brewery" },
  { id: "torn-label",     name: "Torn Label",         location: "Crossroads KC",    type: "brewery" },
  { id: "bees-knees",     name: "Bees Knees Brewing", location: "Versailles MO",    type: "brewery" },
  { id: "vine-street",    name: "Vine Street",        location: "KC Proper",        type: "brewery" },
  { id: "logboat",        name: "Logboat",            location: "Columbia MO",      type: "brewery" },
  { id: "border-brewing", name: "Border Brewing",     location: "Crossroads KC",    type: "brewery" },
  { id: "transparent",    name: "Transparent",        location: "Grandview MO",     type: "brewery" },
  { id: "stem-ciders",    name: "Stem Ciders",        location: "Lafayette CO",     type: "brewery" },
  { id: "toms-town",      name: "Tom's Town",         location: "Crossroads KC",    type: "distillery" },
  { id: "rieger",         name: "Rieger",             location: "KC Proper",        type: "distillery" },
  { id: "lifted-spirits", name: "Lifted Spirits",     location: "Crossroads KC",    type: "distillery" },
  { id: "union-horse",    name: "Union Horse",        location: "Lenexa KS",        type: "distillery" },
  { id: "djw-drinks",     name: "DJW Drinks",         location: "KC Proper",        type: "na" },
];

const ADMIN_PASSWORD = "beerfest2026";
const SESSIONS_KEY = "beerfest26_sessions";
const BEERS_KEY    = "beerfest26_beers";    // { vendorId: ["Beer A", "Beer B", "Beer C"] }

// ── Storage helpers ──
function loadSessions() {
  try { return JSON.parse(localStorage.getItem(SESSIONS_KEY) || "[]"); } catch { return []; }
}
function saveSession(session) {
  try {
    const all = loadSessions();
    const idx = all.findIndex(s => s.email === session.email);
    if (idx >= 0) all[idx] = session; else all.push(session);
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(all));
  } catch {}
}
function loadBeerList() {
  try { return JSON.parse(localStorage.getItem(BEERS_KEY) || "{}"); } catch { return {}; }
}
function saveBeerList(bl) {
  try { localStorage.setItem(BEERS_KEY, JSON.stringify(bl)); } catch {}
}

// ── Stars ──
function Stars({ value, onChange, size = 24 }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: "flex", gap: 3 }}>
      {[1,2,3,4,5].map(n => (
        <span key={n}
          onClick={() => onChange(n === value ? 0 : n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          style={{
            fontSize: size, cursor: "pointer", userSelect: "none",
            color: n <= (hover || value) ? COLORS.gold : "rgba(255,255,255,0.15)",
            transition: "color 0.1s, transform 0.1s",
            transform: hover === n ? "scale(1.2)" : "scale(1)",
            display: "inline-block",
          }}
        >★</span>
      ))}
    </div>
  );
}

// ── Attendee Vendor Card ──
function VendorCard({ vendor, beerList, notes, onChange, isOpen, onToggle }) {
  const beers = beerList[vendor.id] || [];
  const ratings = notes.ratings || {};
  const ratedCount = Object.values(ratings).filter(r => r > 0).length;
  const ratedVals = Object.values(ratings).filter(r => r > 0);
  const avgRating = ratedVals.length > 0 ? ratedVals.reduce((a,b) => a+b,0) / ratedVals.length : 0;

  const typeIcon  = vendor.type === "brewery" ? "🍺" : vendor.type === "distillery" ? "🥃" : "🧃";
  const typeColor = vendor.type === "brewery" ? COLORS.red : vendor.type === "distillery" ? COLORS.teal : "#555";
  const typeLabel = vendor.type === "distillery" ? "Spirits" : vendor.type === "na" ? "Drinks" : "Beers";

  return (
    <div style={{
      background: isOpen ? "rgba(201,154,60,0.06)" : "rgba(255,255,255,0.02)",
      border: `1px solid ${isOpen ? "rgba(201,154,60,0.3)" : "rgba(255,255,255,0.07)"}`,
      borderRadius: 14, marginBottom: 10, overflow: "hidden", transition: "all 0.2s",
    }}>
      {/* Header row */}
      <div onClick={onToggle} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px", cursor: "pointer" }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10,
          background: typeColor + "33", border: `1px solid ${typeColor}55`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, flexShrink: 0,
        }}>{typeIcon}</div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ color: COLORS.cream, fontWeight: 700, fontSize: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {vendor.name}
          </div>
          <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11 }}>{vendor.location}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          {ratedCount > 0 && (
            <div style={{ textAlign: "right" }}>
              {avgRating > 0 && <div style={{ color: COLORS.gold, fontSize: 12, fontWeight: 700 }}>{"★".repeat(Math.round(avgRating))}</div>}
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10 }}>{ratedCount} rated</div>
            </div>
          )}
          <div style={{ color: COLORS.gold, fontSize: 16, transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▾</div>
        </div>
      </div>

      {/* Expanded body */}
      {isOpen && (
        <div style={{ padding: "0 16px 18px" }}>
          <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 14 }} />

          {/* Beer list — read-only names, rateable stars */}
          {beers.length === 0 ? (
            <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 13, fontStyle: "italic", marginBottom: 14 }}>
              No {typeLabel.toLowerCase()} listed yet.
            </div>
          ) : (
            <div style={{ marginBottom: 16 }}>
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 }}>
                {typeLabel} Poured
              </div>
              {beers.map((beer, i) => beer.trim() ? (
                <div key={i} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "9px 0",
                  borderBottom: i < beers.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  gap: 12,
                }}>
                  <div style={{ color: COLORS.cream, fontSize: 14, flex: 1 }}>{beer}</div>
                  <Stars
                    value={ratings[i] || 0}
                    onChange={r => onChange({ ...notes, ratings: { ...ratings, [i]: r } })}
                    size={22}
                  />
                </div>
              ) : null)}
            </div>
          )}

          {/* Notes field */}
          <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 6 }}>
            Your Notes
          </div>
          <textarea
            value={notes.text || ""}
            onChange={e => onChange({ ...notes, text: e.target.value })}
            placeholder="Anything else worth remembering…"
            rows={3}
            style={{
              width: "100%", background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8,
              color: COLORS.cream, fontSize: 13, fontFamily: "inherit",
              padding: "10px 12px", resize: "vertical", outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>
      )}
    </div>
  );
}

// ── Admin: Beer Setup Panel ──
function BeerSetupPanel({ onBack }) {
  const [pw, setPw]         = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError]   = useState("");
  const [beerList, setBeerList] = useState(loadBeerList());
  const [activeV, setActiveV]   = useState(null);
  const [saved, setSaved]   = useState(false);

  const unlock = () => {
    if (pw === ADMIN_PASSWORD) { setUnlocked(true); }
    else setError("Incorrect password.");
  };

  const updateBeer = (vendorId, index, value) => {
    const current = beerList[vendorId] || ["", "", ""];
    const next = [...current];
    next[index] = value;
    setBeerList(prev => ({ ...prev, [vendorId]: next }));
    setSaved(false);
  };

  const handleSave = () => {
    saveBeerList(beerList);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  // ── Export CSV (report) ──
  const exportCSV = () => {
    const sessions = loadSessions();
    const rows = [["Name","Email","Marketing Opt-in","Vendor","Type","Beer / Pour","Star Rating","Notes"]];
    sessions.forEach(s => {
      const entries = [];
      Object.entries(s.tastingNotes || {}).forEach(([vid, vn]) => {
        const vendor = VENDORS.find(v => v.id === vid);
        const beers  = beerList[vid] || [];
        const ratings = vn.ratings || {};
        const hasRatings = Object.keys(ratings).length > 0;
        const hasNotes = vn.text;

        if (!hasRatings && !hasNotes) return;

        // one row per rated beer
        beers.forEach((beer, i) => {
          if (beer.trim() && ratings[i]) {
            entries.push([s.name, s.email, s.optedIn ? "Yes":"No", vendor?.name||vid, vendor?.type||"", beer, ratings[i], ""]);
          }
        });
        // notes row if present
        if (hasNotes) {
          entries.push([s.name, s.email, s.optedIn ? "Yes":"No", vendor?.name||vid, vendor?.type||"", "(notes)", "", vn.text]);
        }
      });
      if (entries.length === 0) rows.push([s.name, s.email, s.optedIn?"Yes":"No","","","","",""]);
      else entries.forEach(e => rows.push(e));
    });
    const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "beerfest26_tasting_notes.csv";
    a.click();
  };

  if (!unlocked) return (
    <div style={{ minHeight:"100vh", background:COLORS.darkTeal, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Georgia',serif", padding:20 }}>
      <div style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:16, padding:"36px 28px", width:"100%", maxWidth:340, textAlign:"center" }}>
        <div style={{ fontSize:36, marginBottom:12 }}>🔒</div>
        <div style={{ color:COLORS.cream, fontWeight:700, fontSize:20, marginBottom:4 }}>Admin Access</div>
        <div style={{ color:"rgba(255,255,255,0.35)", fontSize:13, marginBottom:24 }}>Beer Fest 2026</div>
        <input type="password" value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>e.key==="Enter"&&unlock()} placeholder="Password"
          style={{ width:"100%", padding:"11px 14px", borderRadius:8, border:`1px solid ${COLORS.gold}44`, background:"rgba(255,255,255,0.05)", color:COLORS.cream, fontSize:14, fontFamily:"inherit", outline:"none", boxSizing:"border-box", marginBottom:10 }} />
        {error && <div style={{ color:COLORS.red, fontSize:12, marginBottom:10 }}>{error}</div>}
        <button onClick={unlock} style={{ width:"100%", padding:12, background:COLORS.red, color:COLORS.cream, border:"none", borderRadius:8, fontWeight:700, fontSize:14, cursor:"pointer", fontFamily:"inherit" }}>Unlock</button>
        <div onClick={onBack} style={{ color:"rgba(255,255,255,0.25)", fontSize:12, marginTop:18, cursor:"pointer" }}>← Back to app</div>
      </div>
    </div>
  );

  const sessions = loadSessions();
  const totalOptIns = sessions.filter(s=>s.optedIn).length;
  const totalRatings = sessions.reduce((a,s)=>a+Object.values(s.tastingNotes||{}).reduce((b,v)=>b+Object.values(v.ratings||{}).filter(r=>r>0).length,0),0);

  return (
    <div style={{ minHeight:"100vh", background:COLORS.darkTeal, fontFamily:"'Georgia',serif", padding:"24px 16px 60px" }}>
      <div style={{ maxWidth:580, margin:"0 auto" }}>

        {/* Top nav */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:24 }}>
          <div>
            <div style={{ color:COLORS.gold, fontSize:10, textTransform:"uppercase", letterSpacing:2, marginBottom:4 }}>Admin · Beer Fest 2026</div>
            <div style={{ color:COLORS.cream, fontSize:20, fontWeight:700 }}>Event Setup & Reports</div>
          </div>
          <button onClick={onBack} style={{ padding:"7px 14px", background:"transparent", color:"rgba(255,255,255,0.4)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:8, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>← Back</button>
        </div>

        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:20 }}>
          {[{label:"Participants",val:sessions.length},{label:"Marketing Opt-ins",val:totalOptIns},{label:"Ratings Given",val:totalRatings}].map(stat=>(
            <div key={stat.label} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:10, padding:"14px 10px", textAlign:"center" }}>
              <div style={{ color:COLORS.gold, fontWeight:700, fontSize:24 }}>{stat.val}</div>
              <div style={{ color:"rgba(255,255,255,0.35)", fontSize:10, marginTop:2 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Export */}
        <button onClick={exportCSV} style={{ width:"100%", padding:13, background:COLORS.red, color:COLORS.cream, border:"none", borderRadius:10, fontWeight:700, fontSize:14, cursor:"pointer", fontFamily:"inherit", marginBottom:28, boxShadow:`0 4px 20px ${COLORS.red}44` }}>
          ⬇ Download Tasting Report CSV
        </button>

        {/* Beer Setup */}
        <div style={{ color:"rgba(255,255,255,0.3)", fontSize:11, textTransform:"uppercase", letterSpacing:1.5, marginBottom:12 }}>
          Pre-load Beers Per Vendor
        </div>
        <div style={{ color:"rgba(255,255,255,0.25)", fontSize:12, marginBottom:16 }}>
          Enter up to 3 beers/pours per vendor. These will appear on attendees' tasting cards.
        </div>

        {VENDORS.map(vendor => {
          const beers = beerList[vendor.id] || ["","",""];
          const isOpen = activeV === vendor.id;
          const filledCount = beers.filter(b=>b.trim()).length;
          const typeIcon = vendor.type==="brewery"?"🍺":vendor.type==="distillery"?"🥃":"🧃";
          const typeColor = vendor.type==="brewery"?COLORS.red:vendor.type==="distillery"?COLORS.teal:"#555";

          return (
            <div key={vendor.id} style={{ background:isOpen?"rgba(201,154,60,0.06)":"rgba(255,255,255,0.02)", border:`1px solid ${isOpen?"rgba(201,154,60,0.3)":"rgba(255,255,255,0.07)"}`, borderRadius:12, marginBottom:8, overflow:"hidden" }}>
              <div onClick={()=>setActiveV(isOpen?null:vendor.id)} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", cursor:"pointer" }}>
                <div style={{ width:34, height:34, borderRadius:8, background:typeColor+"33", border:`1px solid ${typeColor}55`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>{typeIcon}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ color:COLORS.cream, fontWeight:700, fontSize:13, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{vendor.name}</div>
                  <div style={{ color:"rgba(255,255,255,0.3)", fontSize:11 }}>{vendor.location}</div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
                  {filledCount > 0 && (
                    <span style={{ background:COLORS.gold, color:COLORS.darkTeal, fontSize:10, fontWeight:800, padding:"2px 8px", borderRadius:20 }}>
                      {filledCount} added
                    </span>
                  )}
                  <div style={{ color:COLORS.gold, fontSize:15, transform:isOpen?"rotate(180deg)":"none", transition:"transform 0.2s" }}>▾</div>
                </div>
              </div>

              {isOpen && (
                <div style={{ padding:"0 14px 16px" }}>
                  <div style={{ height:1, background:"rgba(255,255,255,0.06)", marginBottom:12 }} />
                  {[0,1,2].map(i=>(
                    <div key={i} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
                      <div style={{ width:20, height:20, borderRadius:"50%", background:"rgba(255,255,255,0.06)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, color:"rgba(255,255,255,0.3)", flexShrink:0, fontWeight:700 }}>{i+1}</div>
                      <input
                        value={beers[i]||""}
                        onChange={e=>updateBeer(vendor.id,i,e.target.value)}
                        placeholder={vendor.type==="distillery"?`Spirit / Pour ${i+1} name…`:`Beer ${i+1} name…`}
                        style={{ flex:1, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:7, color:COLORS.cream, fontSize:13, fontFamily:"inherit", padding:"8px 12px", outline:"none" }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Save button */}
        <button onClick={handleSave} style={{ width:"100%", padding:13, background:saved?"#2d7a4f":COLORS.teal, color:COLORS.cream, border:"none", borderRadius:10, fontWeight:700, fontSize:15, cursor:"pointer", fontFamily:"inherit", marginTop:16, transition:"background 0.3s" }}>
          {saved ? "✓ Saved!" : "Save Beer List"}
        </button>
      </div>
    </div>
  );
}

// ── Main App ──
export default function BeerFestApp() {
  const [screen, setScreen]       = useState("welcome");
  const [userName, setUserName]   = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [optedIn, setOptedIn]     = useState(true);
  const [error, setError]         = useState("");
  const [tastingNotes, setTastingNotes] = useState({});
  const [activeVendor, setActiveVendor] = useState(null);
  const [filter, setFilter]       = useState("all");
  const [showAdmin, setShowAdmin] = useState(false);
  const [beerList]                = useState(loadBeerList());

  const filtered = filter === "all" ? VENDORS : VENDORS.filter(v => v.type === filter);

  const totalRated = Object.values(tastingNotes).reduce((a, v) =>
    a + Object.values(v.ratings || {}).filter(r => r > 0).length, 0);

  const handleStart = () => {
    if (!userName.trim() || !userEmail.includes("@")) {
      setError("Please enter your name and a valid email."); return;
    }
    setError(""); setScreen("tasting");
  };

  const handleFinish = () => {
    saveSession({ name: userName, email: userEmail, optedIn, tastingNotes, savedAt: new Date().toISOString() });
    setScreen("done");
  };

  if (showAdmin) return <BeerSetupPanel onBack={() => setShowAdmin(false)} />;

  // ── Welcome ──
  if (screen === "welcome") return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(150deg,${COLORS.darkTeal} 0%,${COLORS.deepDark} 100%)`, fontFamily:"'Georgia',serif", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"28px 20px" }}>
      <div style={{ textAlign:"center", marginBottom:28 }}>
        <img
          src="/beerfest-logo.png"
          alt="Strang Hall 6th Annual Beer Fest"
          style={{
            width: 240,
            maxWidth: "80vw",
            height: "auto",
            display: "block",
            margin: "0 auto",
            filter: "drop-shadow(0 8px 32px rgba(217,79,58,0.35))",
          }}
        />
      </div>

      <div style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.09)", borderRadius:18, padding:"28px 24px", width:"100%", maxWidth:380 }}>
        <div style={{ color:COLORS.cream, fontWeight:700, fontSize:17, marginBottom:2 }}>Start Your Tasting Card</div>
        <div style={{ color:"rgba(255,255,255,0.35)", fontSize:13, marginBottom:22 }}>Rate every beer as you go.</div>

        {[{label:"Name",type:"text",val:userName,set:setUserName,ph:"First & Last Name"},{label:"Email",type:"email",val:userEmail,set:setUserEmail,ph:"you@email.com"}].map(f=>(
          <div key={f.label} style={{ marginBottom:14 }}>
            <label style={{ color:"rgba(255,255,255,0.4)", fontSize:10, textTransform:"uppercase", letterSpacing:1.5 }}>{f.label}</label>
            <input type={f.type} value={f.val} onChange={e=>f.set(e.target.value)} placeholder={f.ph}
              style={{ display:"block", width:"100%", marginTop:6, padding:"10px 14px", borderRadius:8, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", color:COLORS.cream, fontSize:14, fontFamily:"inherit", outline:"none", boxSizing:"border-box" }} />
          </div>
        ))}

        <div onClick={()=>setOptedIn(!optedIn)} style={{ display:"flex", alignItems:"flex-start", gap:10, background:optedIn?"rgba(201,154,60,0.08)":"rgba(255,255,255,0.03)", border:`1px solid ${optedIn?"rgba(201,154,60,0.25)":"rgba(255,255,255,0.08)"}`, borderRadius:10, padding:"12px 14px", cursor:"pointer", marginBottom:18, transition:"all 0.15s" }}>
          <div style={{ width:18, height:18, borderRadius:4, flexShrink:0, marginTop:1, background:optedIn?COLORS.gold:"transparent", border:`2px solid ${optedIn?COLORS.gold:"rgba(255,255,255,0.2)"}`, display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.15s" }}>
            {optedIn && <span style={{ color:COLORS.darkTeal, fontSize:11, fontWeight:900 }}>✓</span>}
          </div>
          <div style={{ fontSize:12, color:"rgba(255,255,255,0.45)", lineHeight:1.5 }}>
            Keep me in the loop on events & specials from <strong style={{ color:COLORS.gold }}>Culinary Virtue Restaurant Collective</strong>
          </div>
        </div>

        {error && <div style={{ color:COLORS.red, fontSize:12, marginBottom:12 }}>{error}</div>}
        <button onClick={handleStart} style={{ width:"100%", padding:13, background:COLORS.red, color:COLORS.cream, border:"none", borderRadius:10, fontWeight:700, fontSize:15, cursor:"pointer", fontFamily:"inherit", boxShadow:`0 4px 20px ${COLORS.red}44` }}>
          Let's Taste 🍺
        </button>
      </div>

      <div onClick={()=>setShowAdmin(true)} style={{ color:"rgba(255,255,255,0.12)", fontSize:11, marginTop:28, cursor:"pointer" }}>Admin →</div>
    </div>
  );

  // ── Done ──
  if (screen === "done") return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(150deg,${COLORS.darkTeal} 0%,${COLORS.deepDark} 100%)`, fontFamily:"'Georgia',serif", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:28, textAlign:"center" }}>
      <div style={{ fontSize:60, marginBottom:20 }}>🍻</div>
      <div style={{ color:COLORS.gold, fontSize:11, textTransform:"uppercase", letterSpacing:3, marginBottom:8 }}>Cheers, {userName.split(" ")[0]}!</div>
      <div style={{ color:COLORS.cream, fontSize:30, fontWeight:800, marginBottom:10 }}>Tasting Complete</div>
      <div style={{ color:"rgba(255,255,255,0.45)", fontSize:14, maxWidth:300, lineHeight:1.6, marginBottom:32 }}>
        You rated <strong style={{ color:COLORS.gold }}>{totalRated} beer{totalRated!==1?"s":""}</strong> today.
        {optedIn && " We'll keep you posted on future Culinary Virtue events!"}
      </div>

      {/* Top picks */}
      {(() => {
        const topVendors = VENDORS.filter(v => {
          const ratings = Object.values(tastingNotes[v.id]?.ratings || {});
          return ratings.some(r => r >= 4);
        });
        return topVendors.length > 0 ? (
          <div style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:"18px 22px", width:"100%", maxWidth:340, marginBottom:24, textAlign:"left" }}>
            <div style={{ color:COLORS.gold, fontSize:10, textTransform:"uppercase", letterSpacing:2, marginBottom:10 }}>Your 4★+ Picks</div>
            {topVendors.map(v=><div key={v.id} style={{ color:COLORS.cream, fontSize:14, marginBottom:6 }}>★ {v.name}</div>)}
          </div>
        ) : null;
      })()}

      <div style={{ color:"rgba(255,255,255,0.3)", fontSize:12, marginBottom:20 }}>Notes saved · Summary sent to <strong style={{ color:COLORS.cream }}>{userEmail}</strong></div>
      <button onClick={()=>setScreen("tasting")} style={{ padding:"10px 22px", background:"transparent", color:COLORS.gold, border:`1px solid ${COLORS.gold}55`, borderRadius:8, cursor:"pointer", fontFamily:"inherit", fontWeight:600, fontSize:13 }}>← Back to Notes</button>
    </div>
  );

  // ── Tasting ──
  return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(180deg,${COLORS.darkTeal} 0%,${COLORS.deepDark} 100%)`, fontFamily:"'Georgia',serif" }}>

      {/* Sticky header */}
      <div style={{ position:"sticky", top:0, zIndex:50, background:"rgba(26,69,69,0.97)", backdropFilter:"blur(12px)", borderBottom:"1px solid rgba(255,255,255,0.07)", padding:"12px 16px" }}>
        <div style={{ maxWidth:580, margin:"0 auto" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
            <div>
              <div style={{ color:COLORS.gold, fontSize:10, textTransform:"uppercase", letterSpacing:2 }}>Beer Fest 2026</div>
              <div style={{ color:COLORS.cream, fontWeight:700, fontSize:16 }}>{userName.split(" ")[0]}'s Tasting Card</div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ color:COLORS.gold, fontWeight:700, fontSize:22 }}>{totalRated}</div>
              <div style={{ color:"rgba(255,255,255,0.35)", fontSize:10 }}>rated</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:6, overflowX:"auto" }}>
            {[{key:"all",label:"All"},{key:"brewery",label:"🍺 Breweries"},{key:"distillery",label:"🥃 Distilleries"},{key:"na",label:"🧃 N/A"}].map(f=>(
              <button key={f.key} onClick={()=>setFilter(f.key)} style={{ padding:"5px 14px", borderRadius:20, border:"none", background:filter===f.key?COLORS.red:"rgba(255,255,255,0.07)", color:filter===f.key?COLORS.cream:"rgba(255,255,255,0.4)", fontSize:11, fontWeight:filter===f.key?700:400, cursor:"pointer", fontFamily:"inherit", whiteSpace:"nowrap", flexShrink:0 }}>{f.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Vendor cards */}
      <div style={{ maxWidth:580, margin:"0 auto", padding:"16px 14px 110px" }}>
        {filtered.map(vendor=>(
          <VendorCard
            key={vendor.id}
            vendor={vendor}
            beerList={beerList}
            notes={tastingNotes[vendor.id]||{}}
            onChange={notes=>setTastingNotes(prev=>({...prev,[vendor.id]:notes}))}
            isOpen={activeVendor===vendor.id}
            onToggle={()=>setActiveVendor(activeVendor===vendor.id?null:vendor.id)}
          />
        ))}
      </div>

      {/* Fixed footer */}
      <div style={{ position:"fixed", bottom:0, left:0, right:0, background:"rgba(14,37,37,0.97)", backdropFilter:"blur(12px)", borderTop:"1px solid rgba(255,255,255,0.07)", padding:"14px 16px" }}>
        <div style={{ maxWidth:580, margin:"0 auto" }}>
          <button onClick={handleFinish} style={{ width:"100%", padding:14, background:COLORS.red, color:COLORS.cream, border:"none", borderRadius:10, fontWeight:700, fontSize:15, cursor:"pointer", fontFamily:"inherit", boxShadow:`0 4px 20px ${COLORS.red}44` }}>
            Finish & Save My Notes 🍻
          </button>
        </div>
      </div>
    </div>
  );
}
