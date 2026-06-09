'use client';

import React, { useState } from 'react';
import { useLang, useTheme } from '@/context/AppContext';
import { Sidebar, TopBar } from '@/components/Navigation';
import { HomePage } from '@/components/HomePage';
import { MatchDetailPage } from '@/components/MatchDetailPage';
import { PlayersPage } from '@/components/PlayersPage';
import { LeaguePage } from '@/components/LeaguePage';
import { DashboardPage } from '@/components/DashboardPage';
import { Match } from '@/constants';

export default function App() {
  const { theme } = useTheme();
  const { lang, toggleLang, isRtl } = useLang();
  
  const [page, setPage] = useState("home");
  const [selectedMatch, setMatch] = useState<Match | null>(null);

  const handleMatchClick = (match: Match) => { setMatch(match); setPage("matchDetail"); };
  const handleBack       = () => { setMatch(null); setPage("home"); };

  return (
    <div style={{ display:"flex", height:"100vh", background:theme.bg, fontFamily:"var(--fb)",
      color:theme.text, direction:isRtl?"rtl":"ltr", overflow:"hidden", transition:"background 0.4s, color 0.4s" }}>
        <Sidebar page={page} setPage={p=>{setPage(p);setMatch(null);}} />
        <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
          <TopBar toggleLang={toggleLang} lang={lang} />
          <main style={{ flex:1, overflowY:"auto", padding:"26px 22px" }}>
            {page==="home"        && <HomePage        onMatchClick={handleMatchClick} />}
            {page==="matchDetail" && selectedMatch && <MatchDetailPage match={selectedMatch} onBack={handleBack} />}
            {page==="players"     && <PlayersPage     />}
            {page==="league"      && <LeaguePage      />}
            {page==="dashboard"   && <DashboardPage   />}
          </main>
        </div>
        </div>
        );
        }

