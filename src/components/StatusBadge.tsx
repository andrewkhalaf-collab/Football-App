'use client';

import React from 'react';
import { useLang, useTheme } from '@/context/AppContext';

export function StatusBadge({ status, minute }: { status: string; minute?: number | string }) {
  const { t } = useLang();
  const { theme } = useTheme();
  
  // football-data.org status codes:
  // TIMED: Match not started
  // LIVE, IN_PLAY: Match is live
  // PAUSED: Match paused (usually half-time)
  // FINISHED: Match finished
  // POSTPONED, CANCELLED, SUSPENDED: Match not played
  
  const isLive = status === 'LIVE' || status === 'IN_PLAY';
  const isPaused = status === 'PAUSED';
  const isFinished = status === 'FINISHED';
  
  let label = t.match.ns;
  let color = theme.primary;
  
  if (isPaused) {
    label = t.match.ht;
    color = theme.accent;
  } else if (isLive) {
    label = `● ${minute ?? ""}${t.match.min}`;
    color = "#22c55e";
  } else if (isFinished) {
    label = t.match.ft;
    color = theme.muted;
  } else if (status === 'POSTPONED') {
    label = t.match.pg;
    color = "#f97316";
  }
  
  return (
    <span style={{ 
      fontSize:"0.62rem", fontWeight:700, letterSpacing:"0.05em", color, background:`${color}18`,
      border:`1px solid ${color}40`, borderRadius:4, padding:"2px 7px", whiteSpace:"nowrap",
      animation: isLive ? "pulse 2s infinite" : "none" 
    }}>{label}</span>
  );
}
