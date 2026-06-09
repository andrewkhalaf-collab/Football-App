'use client';

import React, { useState } from 'react';
import { useLang, useTheme } from '@/context/AppContext';
import { THEMES, FONTS } from '@/constants';

export function DashboardPage() {
  const { theme, themeId, setThemeId, fontId, setFontId } = useTheme();
  const { t, lang, toggleLang } = useLang();

  return (
    <div>
      <h1 style={{ fontFamily:"var(--fd)", fontSize:"2.2rem", color:theme.text, margin:"0 0 4px" }}>{t.dash.title}</h1>
      <p style={{ color:theme.muted, marginBottom:30, fontSize:"0.88rem" }}>{t.dash.sub}</p>

      {/* Language */}
      <section style={{ marginBottom:34 }}>
        <h2 style={{ fontFamily:"var(--fd)", color:theme.text, fontSize:"1.05rem", marginBottom:12, textTransform:"uppercase", letterSpacing:"0.08em" }}>{t.dash.language}</h2>
        <div style={{ display:"flex", gap:10 }}>
          {["en","ar"].map(l => (
            <button key={l} onClick={() => l!==lang && toggleLang()} style={{
              padding:"10px 28px", borderRadius:10, border:`1px solid ${lang===l?theme.primary:theme.border}`,
              background: lang===l ? theme.primary+"20" : theme.card,
              color: lang===l ? theme.primary : theme.muted,
              cursor:"pointer", fontWeight:700, fontSize:"0.9rem", transition:"all 0.15s" }}>
              {l==="en"?"🇬🇧 English":"🇸🇦 العربية"}
            </button>
          ))}
        </div>
      </section>

      {/* City Themes */}
      <section style={{ marginBottom:34 }}>
        <h2 style={{ fontFamily:"var(--fd)", color:theme.text, fontSize:"1.05rem", marginBottom:12, textTransform:"uppercase", letterSpacing:"0.08em" }}>{t.dash.cityTheme}</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(148px,1fr))", gap:12 }}>
          {Object.values(THEMES).map(th => (
            <button key={th.id} onClick={() => setThemeId(th.id)} style={{
              background:th.card, border:`2px solid ${themeId===th.id?th.primary:th.border}`,
              borderRadius:14, padding:"16px 14px", cursor:"pointer", textAlign:"center", transition:"all 0.2s",
              transform: themeId===th.id?"scale(1.04)":"scale(1)",
              boxShadow: themeId===th.id?`0 0 20px ${th.glow}`:"none", position:"relative" }}>
              {themeId===th.id && <span style={{ position:"absolute", top:7, right:7, fontSize:"0.58rem", background:th.primary, color:"#fff", borderRadius:4, padding:"2px 6px", fontWeight:700 }}>{t.dash.active}</span>}
              <div style={{ fontSize:"1.8rem", marginBottom:6 }}>{th.emoji}</div>
              <div style={{ color:th.text, fontWeight:700, fontSize:"0.83rem", marginBottom:8 }}>{th.label[lang as keyof typeof th.label]}</div>
              <div style={{ display:"flex", justifyContent:"center", gap:4 }}>
                {[th.primary,th.accent,th.surface].map((c,i) => <div key={i} style={{ width:13,height:13,borderRadius:"50%",background:c }} />)}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Fonts */}
      <section>
        <h2 style={{ fontFamily:"var(--fd)", color:theme.text, fontSize:"1.05rem", marginBottom:12, textTransform:"uppercase", letterSpacing:"0.08em" }}>{t.dash.fontStyle}</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(180px,1fr))", gap:10 }}>
          {FONTS.map(f => (
            <button key={f.id} onClick={() => setFontId(f.id)} style={{
              background:theme.card, border:`2px solid ${fontId===f.id?theme.primary:theme.border}`,
              borderRadius:12, padding:"14px 16px", cursor:"pointer", textAlign:"left", transition:"all 0.15s" }}>
              <div style={{ fontFamily:`'${f.df}', sans-serif`, color:theme.text, fontSize:"1.1rem", marginBottom:4 }}>Aa Football ⚽</div>
              <div style={{ color:theme.muted, fontSize:"0.7rem" }}>{f.name}</div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
