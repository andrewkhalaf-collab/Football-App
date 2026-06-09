'use client';

import React, { useState, useEffect } from 'react';
import { useLang, useTheme } from '@/context/AppContext';
import { LEAGUES } from '@/constants';
import { fetchFootballData } from '@/utils/api';

interface Standing {
  position: number;
  team: {
    id: number;
    name: string;
    shortName?: string;
    crest?: string;
  };
  playedGames: number;
  won: number;
  draw: number;
  lost: number;
  points: number;
  goalDifference: number;
  goalsFor?: number;
  goalsAgainst?: number;
}

export function LeaguePage() {
  const { theme } = useTheme();
  const { t, lang } = useLang();
  const [standings, setStandings] = useState<Standing[]>([]);
  const [loading, setLoading] = useState(true);
  const [leagueCode, setLeague] = useState("PL");
  const [compName, setCompName] = useState("Premier League");

  useEffect(() => {
    setLoading(true);
    fetchFootballData(`competitions/${leagueCode}/standings`)
      .then(data => {
        setStandings(data.standings?.[0]?.table || []);
        setCompName(data.competition?.name || "");
        setLoading(false);
      })
      .catch(() => {
        setStandings([]);
        setLoading(false);
      });
  }, [leagueCode]);

  return (
    <div>
      <h1 style={{ fontFamily:"var(--fd)", fontSize:"2.2rem", color:theme.text, margin:"0 0 4px" }}>{t.league.title}</h1>
      <div style={{ display:"flex", gap:10, marginBottom:22, flexWrap:"wrap", alignItems:"center" }}>
        <select value={leagueCode} onChange={e => setLeague(e.target.value)}
          style={{ background:theme.card, border:`1px solid ${theme.border}`, color:theme.text, borderRadius:8, padding:"7px 12px", fontFamily:"var(--fb)", fontSize:"0.82rem", cursor:"pointer" }}>
          {LEAGUES.map(l => <option key={l.id} value={l.id}>{l.flag} {l.name[lang as keyof typeof l.name]}</option>)}
        </select>
        {compName && <span style={{ color:theme.muted, fontSize:"0.82rem" }}>{compName}</span>}
      </div>

      {!loading && standings.length > 0 && (
        <div style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:14, overflow:"hidden" }}>
          {/* header */}
          <div style={{ display:"grid", gridTemplateColumns:"32px 1fr 38px 28px 28px 28px 44px 48px", gap:0, padding:"10px 16px", background:theme.surface, borderBottom:`1px solid ${theme.border}` }}>
            {["#","Team",t.league.p,t.league.w,t.league.d,t.league.l,t.league.gd,t.league.pts].map((h,i) => (
              <span key={i} style={{ color:theme.muted, fontSize:"0.62rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.06em", textAlign:i>1?"center":"left" }}>{h}</span>
            ))}
          </div>
          {standings.map((row: Standing, i: number) => (
            <div key={row.team.id} style={{ display:"grid", gridTemplateColumns:"32px 1fr 38px 28px 28px 28px 44px 48px", gap:0, padding:"12px 16px",
              borderBottom: i < standings.length-1 ? `1px solid ${theme.border}` : "none",
              background: i%2===0 ? "transparent" : `${theme.surface}40`,
              borderLeft: row.position<=4 ? `3px solid ${theme.primary}` : row.position===5 ? `3px solid ${theme.accent}` : "3px solid transparent" }}>
              <span style={{ color:theme.muted, fontSize:"0.85rem", fontWeight:600 }}>{row.position}</span>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                {row.team.crest && <img src={row.team.crest} alt="" style={{ width:18, height:18, objectFit:"contain" }} />}
                <span style={{ color:theme.text, fontFamily:"var(--fd)", fontSize:"0.88rem", fontWeight:600 }}>{row.team.name}</span>
              </div>
              {[row.playedGames, row.won, row.draw, row.lost].map((v,j)=>(
                <span key={j} style={{ color:theme.muted, fontSize:"0.83rem", textAlign:"center" }}>{v}</span>
              ))}
              <span style={{ color:row.goalDifference>=0?theme.primary:theme.accent, fontSize:"0.83rem", textAlign:"center", fontWeight:600 }}>
                {row.goalDifference>0?"+":""}{row.goalDifference}
              </span>
              <span style={{ color:theme.text, fontSize:"0.95rem", textAlign:"center", fontWeight:700, fontFamily:"var(--fd)" }}>{row.points}</span>
            </div>
          ))}
        </div>
      )}
      {!loading && standings.length > 0 && (
        <div style={{ marginTop:12, display:"flex", gap:16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}><div style={{ width:10, height:10, background:theme.primary, borderRadius:2 }}/><span style={{ color:theme.muted, fontSize:"0.7rem" }}>Champions League</span></div>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}><div style={{ width:10, height:10, background:theme.accent, borderRadius:2 }}/><span style={{ color:theme.muted, fontSize:"0.7rem" }}>Europa League</span></div>
        </div>
      )}
    </div>
  );
}
