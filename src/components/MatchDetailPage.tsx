'use client';

import React, { useState, useEffect } from 'react';
import { useLang, useTheme } from '@/context/AppContext';
import { StatusBadge } from './StatusBadge';
import { Match } from '@/constants';
import { fetchFootballData } from '@/utils/api';

interface MatchEvent {
  time: { elapsed: number; extra?: number };
  team: { name: string; logo: string };
  player: { name: string };
  assist?: { name: string };
  type: string;
}

interface LineupPlayer {
  player: {
    name: string;
    number: number;
    pos: string;
  };
}

export function MatchDetailPage({ match, onBack }: { match: Match; onBack: () => void }) {
  const { theme } = useTheme();
  const { t } = useLang();
  const [tab, setTab]       = useState("events");
  const [detail, setDetail] = useState<Match | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchFootballData(`matches/${match.id}`)
      .then(data => {
        setDetail(data);
        setLoading(false);
      })
      .catch(() => {
        setDetail(match);
        setLoading(false);
      });
  }, [match]);

  const m = detail || match;
  const homeScore = m.score.fullTime.home ?? "-";
  const awayScore = m.score.fullTime.away ?? "-";
  const events = (m.events as MatchEvent[] || []);

  return (
    <div>
      <button onClick={onBack} style={{ background:"none", border:"none", color:theme.primary, cursor:"pointer", fontSize:"0.9rem", marginBottom:20, padding:0, fontFamily:"var(--fb)" }}>
        {t.match.back}
      </button>

      {/* Score header */}
      <div style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:16, padding:"28px 24px", marginBottom:20, textAlign:"center", boxShadow:`0 0 40px ${theme.glow}` }}>
        <div style={{ color:theme.muted, fontSize:"0.7rem", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:16 }}>{m.competition.name}</div>
        <div style={{ display:"flex", justifyContent:"center", alignItems:"center", gap:28 }}>
          <div style={{ textAlign:"center", flex:1 }}>
            {m.homeTeam.crest && <img src={m.homeTeam.crest} alt="" style={{ width:50, height:50, objectFit:"contain", marginBottom:8 }} />}
            <div style={{ color:theme.text, fontFamily:"var(--fd)", fontSize:"1.1rem" }}>{m.homeTeam.name}</div>
          </div>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontFamily:"var(--fd)", fontSize:"3rem", color:theme.text, fontWeight:700, lineHeight:1 }}>
              {homeScore} <span style={{ color:theme.muted }}>:</span> {awayScore}
            </div>
            <div style={{ marginTop:10 }}><StatusBadge status={m.status} minute={m.minute ?? undefined} /></div>
          </div>
          <div style={{ textAlign:"center", flex:1 }}>
            {m.awayTeam.crest && <img src={m.awayTeam.crest} alt="" style={{ width:50, height:50, objectFit:"contain", marginBottom:8 }} />}
            <div style={{ color:theme.text, fontFamily:"var(--fd)", fontSize:"1.1rem" }}>{m.awayTeam.name}</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", gap:4, marginBottom:18, background:theme.card, borderRadius:10, padding:4, border:`1px solid ${theme.border}` }}>
        {["events","lineups"].map(tb => (
          <button key={tb} onClick={() => setTab(tb)} style={{
            flex:1, padding:"9px 0", borderRadius:8, border:"none",
            background: tab===tb ? theme.primary : "transparent",
            color: tab===tb ? "#fff" : theme.muted,
            cursor:"pointer", fontFamily:"var(--fb)", fontWeight:600, fontSize:"0.85rem", transition:"all 0.15s" }}>
            {tb === "events" ? t.match.events : "Lineups"}
          </button>
        ))}
      </div>

      {loading && <div style={{ textAlign:"center", padding:"32px 0", color:theme.muted }}>{t.common.loading}</div>}

      {!loading && tab === "events" && (
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {events.length === 0 && <p style={{ color:theme.muted, textAlign:"center", padding:"24px 0" }}>No events yet</p>}
          {events.map((ev: MatchEvent, i: number) => (
            <div key={i} style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:10, padding:"12px 16px", display:"flex", alignItems:"center", gap:12 }}>
              <span style={{ color:theme.primary, fontFamily:"var(--fd)", fontSize:"1.1rem", minWidth:36 }}>{ev.time.elapsed}{t.match.min}</span>
              <span style={{ fontSize:"1.2rem" }}>{ev.type === "Goal" ? "⚽" : ev.type === "Card" ? "🟨" : "🔄"}</span>
              <div style={{ flex:1 }}>
                <div style={{ color:theme.text, fontWeight:600, fontSize:"0.9rem" }}>{ev.player.name}</div>
                {ev.assist?.name && <div style={{ color:theme.muted, fontSize:"0.75rem" }}>↳ {ev.assist.name}</div>}
              </div>
              <div style={{ color:theme.muted, fontSize:"0.75rem", textAlign:"right" }}>{ev.team.name}</div>
            </div>
          ))}
        </div>
      )}

      {!loading && tab === "lineups" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
          {(m.lineups as unknown[] || []).map((lu: unknown, ti: number) => {
            const l = lu as {
              team: { name: string; logo?: string };
              formation?: string;
              startXI: LineupPlayer[];
            };
            return (
              <div key={ti} style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:12, padding:16 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
                  {l.team.logo && <img src={l.team.logo} alt="" style={{ width:24, height:24, objectFit:"contain" }} />}
                  <span style={{ color:theme.text, fontFamily:"var(--fd)", fontSize:"0.95rem" }}>{l.team.name}</span>
                </div>
                <div style={{ color:theme.muted, fontSize:"0.75rem", marginBottom:8 }}>
                  Formation: {l.formation || "—"}
                </div>
                {(l.startXI as LineupPlayer[] || []).map((p: LineupPlayer, pi: number) => (
                  <div key={pi} style={{ display:"flex", alignItems:"center", gap:8, padding:"5px 0", borderBottom:`1px solid ${theme.border}40` }}>
                    <span style={{ color:theme.muted, fontSize:"0.72rem", minWidth:20 }}>{p.player.number}</span>
                    <span style={{ color:theme.text, fontSize:"0.82rem" }}>{p.player.name}</span>
                    <span style={{ color:theme.accent, fontSize:"0.68rem", marginLeft:"auto" }}>{p.player.pos}</span>
                  </div>
                ))}
              </div>
            );
          })}
          {(!m.lineups || m.lineups.length === 0) && <p style={{ color:theme.muted, fontSize:"0.8rem", gridColumn:"1 / -1", textAlign:"center" }}>Lineup not available</p>}
        </div>
      )}
    </div>
  );
}
