'use client';

import React, { useState, useEffect } from 'react';
import { useLang, useTheme } from '@/context/AppContext';
import { LEAGUES } from '@/constants';
import { fetchFootballData } from '@/utils/api';

interface Scorer {
  player: {
    id: number;
    name: string;
    nationality?: string;
    photo?: string;
    firstName?: string;
    lastName?: string;
  };
  team: {
    id: number;
    name: string;
    crest?: string;
  };
  goals?: number;
  numberOfGoals?: number;
  assists?: number | null;
  numberOfAssists?: number | null;
  playedMatches?: number;
}

export function PlayersPage() {
  const { theme } = useTheme();
  const { t, lang } = useLang();
  const [scorers, setScorers] = useState<Scorer[]>([]);
  const [loading, setLoading] = useState(true);
  const [leagueCode, setLeague] = useState("PL");

  useEffect(() => {
    setLoading(true);
    fetchFootballData(`competitions/${leagueCode}/scorers`)
      .then(data => {
        setScorers(data.scorers || []);
        setLoading(false);
      })
      .catch(() => {
        setScorers([]);
        setLoading(false);
      });
  }, [leagueCode]);

  return (
    <div>
      <h1 style={{ fontFamily:"var(--fd)", fontSize:"2.2rem", color:theme.text, margin:"0 0 18px" }}>{t.player.title}</h1>
      <div style={{ display:"flex", gap:10, marginBottom:22, flexWrap:"wrap", alignItems:"center" }}>
        <select value={leagueCode} onChange={e => setLeague(e.target.value)}
          style={{ background:theme.card, border:`1px solid ${theme.border}`, color:theme.text, borderRadius:8, padding:"7px 12px", fontFamily:"var(--fb)", fontSize:"0.82rem", cursor:"pointer" }}>
          {LEAGUES.map(l => <option key={l.id} value={l.id}>{l.flag} {l.name[lang as keyof typeof l.name]}</option>)}
        </select>
      </div>

      {!loading && scorers.length > 0 && (
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {scorers.map((s: Scorer, i: number) => (
            <div key={i} style={{ background:theme.card, border:`1px solid ${i===0?theme.primary+"50":theme.border}`, borderRadius:12, padding:"13px 18px", display:"flex", alignItems:"center", gap:14, boxShadow:i===0?`0 0 18px ${theme.glow}`:"none" }}>
              <span style={{ fontFamily:"var(--fd)", fontSize:"1.4rem", color:i===0?theme.primary:theme.muted, minWidth:30 }}>#{i+1}</span>
              <div style={{ flex:1 }}>
                <div style={{ color:theme.text, fontFamily:"var(--fd)", fontSize:"1rem", fontWeight:600 }}>{s.player.name}</div>
                <div style={{ color:theme.muted, fontSize:"0.75rem" }}>{s.team.name} · {s.player.nationality || "Unknown"}</div>
              </div>
              <div style={{ textAlign:"center", minWidth:46 }}>
                <div style={{ color:theme.primary, fontFamily:"var(--fd)", fontSize:"1.6rem", fontWeight:700, lineHeight:1 }}>{s.goals ?? s.numberOfGoals ?? 0}</div>
                <div style={{ color:theme.muted, fontSize:"0.62rem", textTransform:"uppercase", letterSpacing:"0.05em" }}>{t.player.goals}</div>
              </div>
              <div style={{ textAlign:"center", minWidth:46 }}>
                <div style={{ color:theme.accent, fontFamily:"var(--fd)", fontSize:"1.3rem", fontWeight:700, lineHeight:1 }}>{s.assists ?? s.numberOfAssists ?? 0}</div>
                <div style={{ color:theme.muted, fontSize:"0.62rem", textTransform:"uppercase", letterSpacing:"0.05em" }}>{t.player.assists}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
