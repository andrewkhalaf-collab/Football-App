'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { useLang, useTheme } from '@/context/AppContext';
import { LEAGUES, Match } from '@/constants';
import { fetchFootballData } from '@/utils/api';
import { MatchCard } from './MatchCard';

export function HomePage({ onMatchClick }: { onMatchClick: (match: Match) => void }) {
  const { theme } = useTheme();
  const { t, lang } = useLang();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [leagueCode, setLeague] = useState("PL");

  useEffect(() => {
    setLoading(true);
    const today = new Date().toISOString().split('T')[0];
    fetchFootballData(`competitions/${leagueCode}/matches?dateFrom=${today}&dateTo=${today}`)
      .then(data => {
        setMatches(data.matches || []);
        setLoading(false);
      })
      .catch(() => {
        setMatches([]);
        setLoading(false);
      });
  }, [leagueCode]);

  const liveCodes = ["LIVE", "IN_PLAY"];
  const ftCodes = ["FINISHED"];
  const nsCodes = ["TIMED"];

  const FILTERS = ["all","LIVE","FINISHED","SCHEDULED"];
  const shown = filter === "all" ? matches : matches.filter(m => {
    if (filter === "LIVE") return liveCodes.includes(m.status);
    if (filter === "FINISHED") return ftCodes.includes(m.status);
    if (filter === "SCHEDULED") return nsCodes.includes(m.status);
    return true;
  });

  return (
    <div>
      <div style={{ marginBottom:22 }}>
        <h1 style={{ fontFamily:"var(--fd)", fontSize:"2.2rem", color:theme.text, margin:0 }}>{t.home.title}</h1>
        <p style={{ color:theme.muted, marginTop:4, fontSize:"0.88rem" }}>{t.home.subtitle}</p>
      </div>

      {/* Controls */}
      <div style={{ display:"flex", gap:10, marginBottom:18, flexWrap:"wrap", alignItems:"center" }}>
        <select value={leagueCode} onChange={e => setLeague(e.target.value)}
          style={{ background:theme.card, border:`1px solid ${theme.border}`, color:theme.text,
            borderRadius:8, padding:"7px 12px", fontFamily:"var(--fb)", fontSize:"0.82rem", cursor:"pointer" }}>
          {LEAGUES.map(l => <option key={l.id} value={l.id}>{l.flag} {l.name[lang as keyof typeof l.name]}</option>)}
        </select>
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding:"6px 14px", borderRadius:20, border:`1px solid ${filter===f ? theme.primary : theme.border}`,
            background: filter===f ? theme.primary+"20" : "transparent",
            color: filter===f ? theme.primary : theme.muted,
            cursor:"pointer", fontSize:"0.78rem", fontWeight:600, transition:"all 0.15s" }}>
            {f==="all"?"ALL":f==="LIVE"?`● ${t.match.live}`:f==="FINISHED"?t.match.ft:t.match.ns}
          </button>
        ))}
      </div>

      {/* States */}
      {loading && (
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:14, padding:"48px 0" }}>
          <div style={{ width:36, height:36, border:`3px solid ${theme.border}`, borderTop:`3px solid ${theme.primary}`, borderRadius:"50%", animation:"spin 0.8s linear infinite" }} />
          <p style={{ color:theme.muted, fontSize:"0.88rem" }}>{t.match.loading}</p>
        </div>
      )}
      {!loading && shown.length === 0 && (
        <p style={{ color:theme.muted, textAlign:"center", padding:"48px 0" }}>{t.home.noMatches}</p>
      )}
      {!loading && shown.length > 0 && (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:12 }}>
          {shown.map(m => <MatchCard key={m.id} match={m} onClick={onMatchClick} />)}
        </div>
      )}
    </div>
  );
}
