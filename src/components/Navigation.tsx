'use client';

import React from 'react';
import { useLang, useTheme } from '@/context/AppContext';

export function Sidebar({ page, setPage }: { page: string; setPage: (p: string) => void }) {
  const { theme } = useTheme();
  const { t, lang, isRtl } = useLang();
  
  const items = [
    { id:"home",      icon:"⚽", label:t.nav.home },
    { id:"players",   icon:"👤", label:t.nav.players },
    { id:"league",    icon:"🏆", label:t.nav.league },
    { id:"dashboard", icon:"⚙️", label:t.nav.dashboard },
  ];

  return (
    <aside style={{ width:210, background:theme.surface,
      borderRight:isRtl?"none":`1px solid ${theme.border}`,
      borderLeft:isRtl?`1px solid ${theme.border}`:"none",
      display:"flex", flexDirection:"column", padding:"22px 10px", gap:4, flexShrink:0 }}>
      <div style={{ padding:"0 8px", marginBottom:26 }}>
        <div style={{ fontFamily:"var(--fd)", fontSize:"1.5rem", color:theme.text, letterSpacing:"0.03em" }}>
          <span style={{ color:theme.primary }}>Foot</span>Track
        </div>
        <div style={{ fontSize:"0.62rem", color:theme.muted, marginTop:2, textTransform:"uppercase", letterSpacing:"0.08em" }}>
          {lang==="ar"?"نتائج مباشرة":"Live Scores"}
        </div>
        <div style={{ marginTop:6, fontSize:"0.6rem", color:"#22c55e", display:"flex", alignItems:"center", gap:4 }}><span style={{ animation:"pulse 2s infinite" }}>●</span> Live Data</div>
      </div>
      {items.map(item => (
        <button key={item.id} onClick={() => setPage(item.id)} style={{
          display:"flex", alignItems:"center", gap:10, padding:"10px 12px",
          borderRadius:10, border:"none", cursor:"pointer", transition:"all 0.15s",
          background: page===item.id ? `${theme.primary}18` : "transparent",
          color: page===item.id ? theme.primary : theme.muted,
          textAlign: isRtl?"right":"left",
          borderRight: isRtl&&page===item.id ? `3px solid ${theme.primary}` : "3px solid transparent",
          borderLeft: !isRtl&&page===item.id ? `3px solid ${theme.primary}` : "3px solid transparent",
        }}>
          <span style={{ fontSize:"1rem" }}>{item.icon}</span>
          <span style={{ fontFamily:"var(--fb)", fontWeight:page===item.id?700:500, fontSize:"0.88rem" }}>{item.label}</span>
        </button>
      ))}
      <div style={{ flex:1 }} />
      <div style={{ padding:"10px 8px", borderTop:`1px solid ${theme.border}`, fontSize:"0.6rem", color:theme.muted, textAlign:"center" }}>
        football-data.org
      </div>
    </aside>
  );
}

export function TopBar({ toggleLang, lang }: { toggleLang: () => void; lang: string }) {
  const { theme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const now = mounted 
    ? new Date().toLocaleDateString(lang==="ar"?"ar-SA":"en-GB", { weekday:"short", day:"numeric", month:"short" })
    : "";
  
  return (
    <div style={{ height:52, background:theme.surface, borderBottom:`1px solid ${theme.border}`,
      display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 20px", flexShrink:0 }}>
      <span style={{ color:theme.muted, fontSize:"0.78rem", minWidth: 80 }}>{now}</span>
      <div style={{ display:"flex", alignItems:"center", gap:14 }}>
        <span style={{ fontSize:"0.68rem", color:"#22c55e", background:"#22c55e18", border:"1px solid #22c55e40", borderRadius:20, padding:"3px 10px", fontWeight:700, animation:"pulse 2s infinite" }}>● LIVE DATA</span>
        <button onClick={toggleLang} style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:8,
          color:theme.text, cursor:"pointer", fontSize:"0.78rem", fontWeight:700, padding:"5px 12px", display:"flex", gap:6, alignItems:"center" }}>
          <span style={{ opacity:lang==="en"?1:0.4 }}>EN</span>
          <span style={{ color:theme.border }}>|</span>
          <span style={{ opacity:lang==="ar"?1:0.4 }}>ع</span>
        </button>
      </div>
    </div>
  );
}
