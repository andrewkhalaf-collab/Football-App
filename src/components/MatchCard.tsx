'use client';

import React, { useState } from 'react';
import { useTheme } from '@/context/AppContext';
import { StatusBadge } from './StatusBadge';
import { Match } from '@/constants';

export function MatchCard({ match, onClick }: { match: Match; onClick: (match: Match) => void }) {
  const { theme } = useTheme();
  const [hov, setHov] = useState(false);
  
  const isLive = match.status === 'LIVE' || match.status === 'IN_PLAY';
  
  const homeScore = match.score.fullTime.home;
  const awayScore = match.score.fullTime.away;
  const showScore = match.status !== 'TIMED' && match.status !== 'POSTPONED' && homeScore !== null;
  const kickoff = new Date(match.utcDate).toLocaleTimeString([], { hour:"2-digit", minute:"2-digit" });

  return (
    <div onClick={() => onClick(match)} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: hov ? theme.surface : theme.card, border:`1px solid ${isLive ? theme.primary+"60" : theme.border}`,
        borderRadius:12, padding:"14px 18px", cursor:"pointer", transition:"all 0.2s",
        boxShadow: isLive ? `0 0 20px ${theme.glow}` : hov ? "0 4px 20px rgba(0,0,0,0.3)" : "none",
        transform: hov ? "translateY(-2px)" : "none" }}>
      <div style={{ fontSize:"0.6rem", color:theme.muted, marginBottom:10, textTransform:"uppercase", letterSpacing:"0.08em" }}>
        {match.competition.name}
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        {/* HOME */}
        <div style={{ flex:1, textAlign:"right" }}>
          {match.homeTeam.crest && <img src={match.homeTeam.crest} alt="" style={{ width:28, height:28, objectFit:"contain", marginBottom:4 }} />}
          <div style={{ color:theme.text, fontFamily:"var(--fd)", fontSize:"0.82rem", fontWeight:600 }}>{match.homeTeam.name}</div>
        </div>
        {/* SCORE */}
        <div style={{ textAlign:"center", minWidth:72 }}>
          {showScore ? (
            <div style={{ color:theme.text, fontFamily:"var(--fd)", fontSize:"1.6rem", fontWeight:700, lineHeight:1 }}>
              {homeScore} <span style={{ color:theme.muted, fontSize:"1rem" }}>:</span> {awayScore}
            </div>
          ) : (
            <div style={{ color:theme.primary, fontFamily:"var(--fd)", fontSize:"1.1rem" }}>{kickoff}</div>
          )}
          <div style={{ marginTop:6 }}><StatusBadge status={match.status} minute={match.minute ?? undefined} /></div>
        </div>
        {/* AWAY */}
        <div style={{ flex:1, textAlign:"left" }}>
          {match.awayTeam.crest && <img src={match.awayTeam.crest} alt="" style={{ width:28, height:28, objectFit:"contain", marginBottom:4 }} />}
          <div style={{ color:theme.text, fontFamily:"var(--fd)", fontSize:"0.82rem", fontWeight:600 }}>{match.awayTeam.name}</div>
        </div>
      </div>
    </div>
  );
}
