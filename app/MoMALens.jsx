"use client";
import { useState, useEffect, useRef } from "react";

const SCREENS = {
  SPLASH: "splash",
  MOOD: "mood",
  TRAIL: "trail",
  ACTIVE: "active",
  ARTWORK: "artwork",
  REVIEW: "review",
  SUMMARY: "summary",
};

const colors = {
  black: "#0A0A0A",
  white: "#F5F2EB",
  cream: "#EDE8DD",
  warmGray: "#B8B2A6",
  accent: "#E63B2E",
  accentSoft: "rgba(230, 59, 46, 0.12)",
  overlay: "rgba(10,10,10,0.85)",
  glass: "rgba(245,242,235,0.08)",
  cardBg: "rgba(245,242,235,0.04)",
};

const moodOptions = [
  { id: "contemplative", colors: ["#2C3E6B", "#5B7FA5", "#8FAFC4"], emoji: "🌊", label: "Contemplative" },
  { id: "energized", colors: ["#E63B2E", "#F4A623", "#FFD93D"], emoji: "⚡", label: "Energized" },
  { id: "melancholic", colors: ["#4A3B5C", "#6B5B7B", "#8E7E9E"], emoji: "🌙", label: "Melancholic" },
  { id: "curious", colors: ["#1D7A5F", "#3BA385", "#7DCDB5"], emoji: "🔍", label: "Curious" },
  { id: "bold", colors: ["#D4145A", "#FF6B6B", "#FFA07A"], emoji: "🔥", label: "Bold" },
  { id: "serene", colors: ["#A8DADC", "#D4E7E1", "#F1FAEE"], emoji: "🍃", label: "Serene" },
];

const trailData = {
  contemplative: {
    name: "Still Waters Run Deep",
    works: [
      { title: "Water Lilies", artist: "Claude Monet", year: "1914–26", floor: "5", room: "515", img: "🪷" },
      { title: "The Starry Night", artist: "Vincent van Gogh", year: "1889", floor: "5", room: "535", img: "🌌" },
      { title: "No. 61 (Rust and Blue)", artist: "Mark Rothko", year: "1953", floor: "4", room: "414", img: "🟦" },
      { title: "Number 1A", artist: "Jackson Pollock", year: "1948", floor: "4", room: "408", img: "🎨" },
    ],
  },
  energized: {
    name: "Electric Pulse",
    works: [
      { title: "Broadway Boogie Woogie", artist: "Piet Mondrian", year: "1942–43", floor: "4", room: "411", img: "🟨" },
      { title: "Girl Before a Mirror", artist: "Pablo Picasso", year: "1932", floor: "5", room: "516", img: "🪞" },
      { title: "Flag", artist: "Jasper Johns", year: "1954–55", floor: "4", room: "420", img: "🇺🇸" },
      { title: "Gold Marilyn Monroe", artist: "Andy Warhol", year: "1962", floor: "4", room: "412", img: "⭐" },
    ],
  },
  melancholic: {
    name: "Echoes of Absence",
    works: [
      { title: "Christina's World", artist: "Andrew Wyeth", year: "1948", floor: "3", room: "312", img: "🌾" },
      { title: "The Persistence of Memory", artist: "Salvador Dalí", year: "1931", floor: "5", room: "517", img: "⏰" },
      { title: "Guernica", artist: "Pablo Picasso", year: "1937", floor: "5", room: "503", img: "🕊️" },
      { title: "Black in Deep Red", artist: "Mark Rothko", year: "1957", floor: "4", room: "414", img: "🟥" },
    ],
  },
  curious: {
    name: "Hidden Connections",
    works: [
      { title: "Las Meninas (after Velázquez)", artist: "Pablo Picasso", year: "1957", floor: "5", room: "510", img: "👁️" },
      { title: "Bicycle Wheel", artist: "Marcel Duchamp", year: "1951", floor: "4", room: "425", img: "🚲" },
      { title: "One and Three Chairs", artist: "Joseph Kosuth", year: "1965", floor: "4", room: "418", img: "🪑" },
      { title: "Campbell's Soup Cans", artist: "Andy Warhol", year: "1962", floor: "4", room: "412", img: "🥫" },
    ],
  },
  bold: {
    name: "Quiet Rage",
    works: [
      { title: "Les Demoiselles d'Avignon", artist: "Pablo Picasso", year: "1907", floor: "5", room: "518", img: "💃" },
      { title: "Untitled", artist: "Jean-Michel Basquiat", year: "1981", floor: "4", room: "406", img: "💀" },
      { title: "Woman I", artist: "Willem de Kooning", year: "1950–52", floor: "4", room: "410", img: "👤" },
      { title: "The Red Studio", artist: "Henri Matisse", year: "1911", floor: "5", room: "520", img: "🔴" },
    ],
  },
  serene: {
    name: "Breathing Room",
    works: [
      { title: "Water Lilies", artist: "Claude Monet", year: "1914–26", floor: "5", room: "515", img: "🪷" },
      { title: "The Dream", artist: "Henri Rousseau", year: "1910", floor: "5", room: "534", img: "🌿" },
      { title: "The Sleeping Gypsy", artist: "Henri Rousseau", year: "1897", floor: "5", room: "534", img: "🌜" },
      { title: "Dance (I)", artist: "Henri Matisse", year: "1909", floor: "5", room: "520", img: "💫" },
    ],
  },
};

// Insight shows on card index 1, social spark on card index 2
const insightTexts = {
  contemplative: "You saved a similar Rothko in visit #32. Both explore how color can hold silence—like two versions of the same quiet conversation.",
  energized: "This one shares DNA with the Mondrian you loved last fall. Both turn rhythm into something you can see—visual jazz.",
  melancholic: "The palette here echoes a Magritte you saved last winter. Both artists knew how to make emptiness feel full.",
  curious: "Interesting—you keep circling back to art that questions itself. This piece is in conversation with the Duchamp you loved in visit #38.",
  bold: "Same raw energy as the de Kooning you saved. Both artists painted like they were arguing with the canvas—and winning.",
  serene: "This shares the dreamy calm of the Rousseau you keep returning to. Two artists, same invitation: come in, stay a while.",
};

const socialTexts = {
  contemplative: "Most visitors who loved this also discovered something unexpected on Floor 4.",
  energized: "Visitors who loved this tend to have the most eclectic collections in the building.",
  melancholic: "This is one of the most-saved works by repeat visitors like you.",
  curious: "Visitors who loved this are 3x more likely to visit the Ideas Lab on Floor 2.",
  bold: "This is the most polarizing work on this floor—and the most-loved by regulars.",
  serene: "Visitors who loved this say it changed the way they see the rest of the museum.",
};

// --- CROWD DENSITY (simulated) ---
const crowdLevels = {
  quiet: { color: "#4ADE80", label: "Quiet now", dot: "🟢" },
  moderate: { color: "#FBBF24", label: "Moderate", dot: "🟡" },
  busy: { color: "#EF4444", label: "Busy right now", dot: "🔴" },
};

const roomCrowdData = {
  "515": "quiet", "535": "moderate", "414": "busy", "408": "quiet",
  "411": "moderate", "516": "quiet", "420": "busy", "412": "busy",
  "312": "quiet", "517": "moderate", "503": "quiet",
  "510": "moderate", "425": "quiet", "418": "quiet",
  "518": "moderate", "406": "busy", "410": "moderate", "520": "quiet",
  "534": "quiet",
};

const floorCrowdData = {
  "2": "quiet", "3": "quiet", "4": "busy", "5": "moderate", "6": "quiet",
};

// --- HIDDEN GEM (single featured off-display work) ---
const hiddenGem = {
  title: "so many things I'd like to tell you",
  artist: "Tolia Astakhishvili & Dylan Peirce",
  year: "2025",
  type: "Documentary",
  img: "🎬",
  desc: "The documentary that feels meticulous, like trying to archive a world already gone, or hoarding the remains before someone else does.",
  url: "https://www.moma.org/collection/works/505114",
};

const collectionUrl = "https://www.moma.org/collection/?classifications=any&date_begin=Pre-1850&date_end=2026&include_uncataloged_works=true&on_view=false&recent_acquisitions=false&with_images=false";

// --- MOMA STORE PRODUCT ---
const storeProduct = {
  name: "Andy Warhol Color-Changing Banana Mug",
  price: "$20",
  emoji: "🍌",
  type: "Mug",
  desc: "Warhol's iconic banana transforms when you add hot liquid — from a single banana on black to a burst of bananas on white.",
  url: "https://store.moma.org/collections/coffee-tea/products/andy-warhol-color-changing-banana-mug",
};

const storeHookLines = {
  contemplative: "Deep Divers love this",
  energized: "Electric Eyes can't resist",
  melancholic: "Story Chasers treasure this",
  curious: "Pattern Finders obsess over this",
  bold: "Trailblazers wear this",
  serene: "Joy Finders adore this",
};

// Fun, warm personality cards (not passive aggressive)
const personalityCard = {
  contemplative: {
    emoji: "🌊",
    title: "The Deep Diver",
    subtitle: "Your artist twin: Agnes Martin",
    desc: "You and art? It's a whole relationship. While everyone else speed-walks through the galleries, you're standing in front of a Rothko having a spiritual experience. 14 Rothkos across 47 visits—at this point, you two are basically old friends who finish each other's sentences.\n\nAgnes Martin spent her life chasing the feeling of a perfectly still horizon. Your eye does the same thing naturally. You find the magic in stillness, the poetry in silence. Honestly? MoMA should give you a key to the building.",
    color: "#5B7FA5",
  },
  energized: {
    emoji: "⚡",
    title: "The Electric Eye",
    subtitle: "Your artist twin: Andy Warhol",
    desc: "You experience art the way other people experience a great playlist—everything hits, everything sparks, and you always want the encore. You've loved 89 works and counting. Your collection is basically a greatest hits album with impeccable taste.\n\nWarhol believed anything could be art if you looked at it right. You've taken that philosophy and turned it into a lifestyle. You find magic in the bold, the loud, and the unapologetic. Your enthusiasm is contagious—MoMA literally lights up when you visit.",
    color: "#F4A623",
  },
  melancholic: {
    emoji: "🌙",
    title: "The Story Chaser",
    subtitle: "Your artist twin: Frida Kahlo",
    desc: "You have X-ray vision for art. You see the layers, the hidden stories, the emotional fingerprints that most people breeze right past. You've saved 7 Surrealist works because you get it—the most fascinating things live just beneath the surface.\n\nFrida turned every feeling into something extraordinary. You have that same superpower—you find richness in complexity and treasure in every brushstroke. The art that earns your love? It's the art that keeps its best secrets for people like you.",
    color: "#6B5B7B",
  },
  curious: {
    emoji: "🧩",
    title: "The Pattern Finder",
    subtitle: "Your artist twin: Marcel Duchamp",
    desc: "Your brain is a connection machine. You've linked 23 works across different movements in ways that would make curators genuinely jealous. Cubism to Pop to Conceptual in one visit? That's your idea of a Tuesday afternoon.\n\nDuchamp looked at a bicycle wheel and said 'this is art now.' You have that same playful genius—you see links everywhere and turn every visit into an adventure. Every gallery is a treasure map and you always find the hidden gold. MoMA is basically your personal playground.",
    color: "#3BA385",
  },
  bold: {
    emoji: "🔥",
    title: "The Trailblazer",
    subtitle: "Your artist twin: Young Picasso",
    desc: "You came to MoMA to feel something BIG, and you always do. You've saved every Basquiat in the building and gravitate toward art that takes risks. Your collection has serious main-character energy—every piece you love says 'I dare you to look away.'\n\nPicasso was reinventing art before he turned 25. Basquiat painted crowns on outsiders and turned street art into gallery gold. Your taste says the same thing they did: the most exciting art happens when you follow your instincts. They'd both absolutely love your vibe.",
    color: "#D4145A",
  },
  serene: {
    emoji: "🍃",
    title: "The Joy Finder",
    subtitle: "Your artist twin: Henri Matisse",
    desc: "Something wonderful happens when you walk into MoMA—the whole world gets a little more beautiful. You keep returning to the Water Lilies and The Dream because you understand that the most powerful art can also be the most gentle. And that takes a brilliant eye.\n\nLate in life, Matisse traded paint for scissors and created some of the most joyful art ever made. Your eye has that same instinct—you spot the beauty that's been patiently waiting for someone like you to notice it. In a world of noise, you choose the magic. That's a genuine gift.",
    color: "#A8DADC",
  },
};

// --- Components ---

// Helper: renders artwork emoji icon
function ArtImage({ src, size = 56, radius = 14, fontSize = 28, style = {} }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: radius,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize, flexShrink: 0,
      ...style,
    }}>
      {src}
    </div>
  );
}

function PhoneFrame({ children }) {
  return (
    <div style={{
      width: "100%", maxWidth: 480, margin: "0 auto",
      minHeight: "100vh", background: colors.black,
      fontFamily: "'DM Sans', sans-serif",
      position: "relative", overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { background: ${colors.black}; }
        ::-webkit-scrollbar { display: none; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: scale(1); } }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes swipeHintLeft { 0%,100% { transform: translateX(0); opacity: 0.6; } 50% { transform: translateX(-8px); opacity: 1; } }
        @keyframes swipeHintRight { 0%,100% { transform: translateX(0); opacity: 0.6; } 50% { transform: translateX(8px); opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(100%); } to { opacity: 1; transform: translateY(0); } }
        @keyframes confetti1 { 0% { transform: translate(0,0) rotate(0deg); opacity:1; } 100% { transform: translate(-40px,-80px) rotate(200deg); opacity:0; } }
        @keyframes confetti2 { 0% { transform: translate(0,0) rotate(0deg); opacity:1; } 100% { transform: translate(50px,-70px) rotate(-150deg); opacity:0; } }
        @keyframes confetti3 { 0% { transform: translate(0,0) rotate(0deg); opacity:1; } 100% { transform: translate(-20px,-90px) rotate(180deg); opacity:0; } }
      `}</style>
      <div style={{ minHeight: "100vh", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function SplashScreen({ onNext }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 100); }, []);
  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      background: `radial-gradient(ellipse at 30% 20%, rgba(230,59,46,0.15), transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(44,62,107,0.12), transparent 60%), ${colors.black}`,
      padding: "0 40px", textAlign: "center",
    }}>
      {/* NYU SPS × MoMA — prominent */}
      <div style={{
        opacity: show ? 1 : 0, transition: "all 1s 0.1s ease",
        display: "flex", alignItems: "center", gap: 14, marginBottom: 36,
      }}>
        <span style={{ fontSize: 16, fontWeight: 700, color: colors.white, letterSpacing: "0.06em", fontFamily: "'DM Sans', sans-serif" }}>NYU SPS</span>
        <span style={{ fontSize: 20, color: colors.accent, fontWeight: 300 }}>×</span>
        <span style={{ fontSize: 16, fontWeight: 700, color: colors.white, letterSpacing: "0.06em", fontFamily: "'DM Sans', sans-serif" }}>MoMA</span>
      </div>

      <div style={{ opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(30px)", transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)" }}>
        <div style={{ width: 72, height: 72, borderRadius: 18, background: `linear-gradient(135deg, ${colors.accent}, #F4A623)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 32px", fontSize: 32, boxShadow: "0 12px 40px rgba(230,59,46,0.3)" }}>🔍</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 38, fontWeight: 700, color: colors.white, lineHeight: 1.15, marginBottom: 12, letterSpacing: "-0.02em" }}>MoMA<br />Lens</h1>
        <p style={{ fontSize: 15, color: colors.warmGray, lineHeight: 1.5, marginBottom: 40, maxWidth: 260, opacity: show ? 1 : 0, transition: "opacity 1s 0.3s ease" }}>Your art never looks the same twice.</p>
      </div>
      <button onClick={onNext} style={{ opacity: show ? 1 : 0, transition: "all 1s 0.6s ease", background: colors.accent, color: colors.white, border: "none", padding: "16px 48px", borderRadius: 50, fontSize: 16, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", boxShadow: "0 8px 30px rgba(230,59,46,0.35)", letterSpacing: "0.02em" }}>
        Begin today's visit
      </button>
      <p style={{ opacity: show ? 1 : 0, transition: "opacity 1s 0.9s ease", fontSize: 12, color: "rgba(184,178,166,0.5)", marginTop: 16 }}>Visit #47 · Member since 2022</p>
    </div>
  );
}

function MoodScreen({ onSelect }) {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState(null);
  const [freeText, setFreeText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const handleSelect = (mood) => { setSelected(mood.id); setTimeout(() => onSelect(mood.id), 600); };
  const handleFreeTextSubmit = () => {
    if (!freeText.trim()) return;
    setIsProcessing(true);
    setTimeout(() => {
      const text = freeText.toLowerCase();
      let matched = "contemplative";
      if (text.match(/energy|excit|happy|pump|alive|bright/)) matched = "energized";
      else if (text.match(/sad|lonely|miss|lost|grey|rain/)) matched = "melancholic";
      else if (text.match(/wonder|learn|think|question|explore|discover/)) matched = "curious";
      else if (text.match(/angry|fire|strong|power|bold|fierce/)) matched = "bold";
      else if (text.match(/calm|peace|quiet|relax|gentle|soft|breath/)) matched = "serene";
      setIsProcessing(false);
      onSelect(matched, freeText);
    }, 1800);
  };

  return (
    <div style={{ minHeight: "100vh", padding: "40px 24px 40px", background: colors.black, overflow: "auto" }}>
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}>
        <p style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.15em", color: colors.accent, marginBottom: 10 }}>Mood Check-in</p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: colors.white, lineHeight: 1.25, marginBottom: 8 }}>What's calling<br />you today?</h2>
        <p style={{ fontSize: 14, color: colors.warmGray, marginBottom: 24 }}>Describe how you feel, or pick a palette.</p>
      </div>
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(16px)", transition: "all 0.7s 0.1s cubic-bezier(0.16, 1, 0.3, 1)", marginBottom: 24 }}>
        <div style={{ borderRadius: 20, background: colors.cardBg, border: `1px solid ${inputFocused ? "rgba(230,59,46,0.4)" : "rgba(245,242,235,0.08)"}`, padding: "4px 4px 4px 18px", display: "flex", alignItems: "center", gap: 8, transition: "border-color 0.3s ease" }}>
          <textarea value={freeText} onChange={(e) => setFreeText(e.target.value)} onFocus={() => setInputFocused(true)} onBlur={() => setInputFocused(false)}
            placeholder="I'm feeling nostalgic today, like autumn light through a window..." rows={2}
            style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: colors.cream, fontSize: 14, fontFamily: "'DM Sans', sans-serif", resize: "none", lineHeight: 1.5, padding: "12px 0" }} />
          <button onClick={handleFreeTextSubmit} disabled={!freeText.trim() || isProcessing}
            style={{ width: 44, height: 44, borderRadius: 14, background: freeText.trim() ? `linear-gradient(135deg, ${colors.accent}, #F4A623)` : "rgba(245,242,235,0.06)", border: "none", cursor: freeText.trim() ? "pointer" : "default", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0, transition: "all 0.3s ease", opacity: freeText.trim() ? 1 : 0.4, color: colors.white }}>
            {isProcessing ? <div style={{ width: 18, height: 18, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: colors.white, borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> : "→"}
          </button>
        </div>
        {isProcessing && (
          <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8, animation: "fadeIn 0.3s ease" }}>
            <div style={{ height: 3, flex: 1, borderRadius: 2, overflow: "hidden", background: "rgba(245,242,235,0.06)" }}>
              <div style={{ height: "100%", borderRadius: 2, background: `linear-gradient(90deg, transparent, ${colors.accent}, transparent)`, backgroundSize: "200% 100%", animation: "shimmer 1.2s ease-in-out infinite" }} />
            </div>
            <span style={{ fontSize: 12, color: colors.warmGray, flexShrink: 0 }}>AI reading your mood...</span>
          </div>
        )}
      </div>
      <div style={{ opacity: visible ? 1 : 0, transition: "opacity 0.7s 0.15s ease", display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
        <div style={{ flex: 1, height: 1, background: "rgba(245,242,235,0.06)" }} />
        <span style={{ fontSize: 12, color: "rgba(184,178,166,0.4)", textTransform: "uppercase", letterSpacing: "0.1em" }}>or pick a vibe</span>
        <div style={{ flex: 1, height: 1, background: "rgba(245,242,235,0.06)" }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {moodOptions.map((mood, i) => (
          <div key={mood.id} onClick={() => handleSelect(mood)} style={{
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: `all 0.7s ${0.2 + i * 0.08}s cubic-bezier(0.16, 1, 0.3, 1)`,
            cursor: "pointer", borderRadius: 20, padding: 20,
            background: selected === mood.id ? `linear-gradient(135deg, ${mood.colors[0]}, ${mood.colors[1]})` : colors.cardBg,
            border: `1px solid ${selected === mood.id ? "transparent" : "rgba(245,242,235,0.06)"}`,
            ...(selected === mood.id ? { transform: "scale(0.95)" } : {}),
            aspectRatio: "1", display: "flex", flexDirection: "column", justifyContent: "space-between",
          }}>
            <div style={{ display: "flex", gap: 6 }}>
              {mood.colors.map((c, j) => <div key={j} style={{ width: 18, height: 18, borderRadius: 9, background: c, boxShadow: `0 2px 8px ${c}44` }} />)}
            </div>
            <div>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{mood.emoji}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: selected === mood.id ? colors.white : colors.cream }}>{mood.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrailScreen({ mood, moodText, onStart }) {
  const [visible, setVisible] = useState(false);
  const trail = trailData[mood] || trailData.contemplative;
  const moodObj = moodOptions.find(m => m.id === mood) || moodOptions[0];
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);
  return (
    <div style={{ minHeight: "100vh", overflow: "auto", background: `linear-gradient(180deg, ${moodObj.colors[0]}22 0%, ${colors.black} 40%)` }}>
      <div style={{ padding: "40px 24px 24px" }}>
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}>
          <p style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.15em", color: moodObj.colors[1], marginBottom: 10 }}>Your trail is ready</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: colors.white, lineHeight: 1.2, marginBottom: 6 }}>{trail.name}</h2>
          <p style={{ fontSize: 14, color: colors.warmGray, marginBottom: 6 }}>{trail.works.length} works · Floors {[...new Set(trail.works.map(w => w.floor))].join(", ")}</p>
          {moodText && (
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 14, background: `${moodObj.colors[0]}12`, border: `1px solid ${moodObj.colors[0]}20`, marginBottom: 6 }}>
              <span style={{ fontSize: 12 }}>✨</span>
              <span style={{ fontSize: 12, color: moodObj.colors[1], fontStyle: "italic", lineHeight: 1.4 }}>"{moodText.length > 50 ? moodText.substring(0, 50) + "..." : moodText}"</span>
            </div>
          )}
          <p style={{ fontSize: 13, color: "rgba(184,178,166,0.6)", marginBottom: 28, fontStyle: "italic" }}>2 works you haven't seen before ✨</p>
        </div>

        {trail.works.map((work, i) => {
          const roomCrowd = roomCrowdData[work.room] || "moderate";
          const crowdInfo = crowdLevels[roomCrowd];
          return (
            <div key={i} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: `all 0.7s ${0.2 + i * 0.1}s cubic-bezier(0.16, 1, 0.3, 1)`, display: "flex", gap: 16, marginBottom: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 32, flexShrink: 0 }}>
                <div style={{ width: 32, height: 32, borderRadius: 16, background: `linear-gradient(135deg, ${moodObj.colors[0]}, ${moodObj.colors[1]})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: colors.white }}>{i + 1}</div>
                {i < trail.works.length - 1 && <div style={{ width: 2, flex: 1, marginTop: 4, background: `linear-gradient(180deg, ${moodObj.colors[0]}44, transparent)` }} />}
              </div>
              <div style={{ flex: 1, background: colors.cardBg, borderRadius: 16, padding: 16, border: "1px solid rgba(245,242,235,0.06)", display: "flex", gap: 14, alignItems: "center" }}>
                <ArtImage src={work.img} size={56} radius={14} style={{ background: `linear-gradient(135deg, ${moodObj.colors[0]}33, ${moodObj.colors[1]}33)` }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: colors.white, marginBottom: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{work.title}</div>
                  <div style={{ fontSize: 13, color: colors.warmGray }}>{work.artist}, {work.year}</div>
                  <div style={{ fontSize: 12, color: "rgba(184,178,166,0.5)", marginTop: 4, display: "flex", alignItems: "center", gap: 6 }}>
                    <span>Floor {work.floor}, Room {work.room}</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 3, padding: "1px 7px", borderRadius: 8, background: `${crowdInfo.color}12` }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: crowdInfo.color, display: "inline-block" }} />
                      <span style={{ fontSize: 10, color: crowdInfo.color, fontWeight: 500 }}>{crowdInfo.label}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <button onClick={onStart} style={{ opacity: visible ? 1 : 0, transition: "all 0.7s 0.7s ease", width: "100%", padding: "16px", background: `linear-gradient(135deg, ${moodObj.colors[0]}, ${moodObj.colors[1]})`, color: colors.white, border: "none", borderRadius: 50, fontSize: 16, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", marginTop: 12, marginBottom: 20, boxShadow: `0 8px 30px ${moodObj.colors[0]}44` }}>
          Start walking 🚶
        </button>
      </div>
    </div>
  );
}

// --- TRAIL MAP OVERLAY ---
function TrailMapOverlay({ mood, works, activeIndex, onClose }) {
  const moodObj = moodOptions.find(m => m.id === mood) || moodOptions[0];
  const floors = [...new Set(works.map(w => w.floor))].sort((a, b) => Number(b) - Number(a));
  const currentFloor = works[activeIndex]?.floor;

  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={onClose}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(10,10,10,0.75)", backdropFilter: "blur(8px)" }} />
      <div onClick={(e) => e.stopPropagation()} style={{
        position: "relative", width: "100%", maxWidth: 480,
        background: "#1C1C1E", borderRadius: "24px 24px 0 0",
        padding: "16px 24px 36px",
        animation: "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
      }}>
        <div style={{ width: 40, height: 4, borderRadius: 2, background: "rgba(245,242,235,0.15)", margin: "0 auto 16px" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: moodObj.colors[1] }}>Trail Map</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: colors.white, marginTop: 2 }}>Your route across MoMA</div>
          </div>
          <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 16, background: "rgba(245,242,235,0.08)", border: "none", color: colors.warmGray, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>

        {floors.map((floor) => {
          const floorWorks = works.map((w, i) => ({ ...w, originalIndex: i })).filter(w => w.floor === floor);
          const floorCrowd = floorCrowdData[floor] || "moderate";
          const crowdInfo = crowdLevels[floorCrowd];
          const isCurrentFloor = floor === currentFloor;

          return (
            <div key={floor} style={{
              padding: "14px 16px", borderRadius: 16, marginBottom: 10,
              background: isCurrentFloor ? `linear-gradient(135deg, ${moodObj.colors[0]}18, ${moodObj.colors[1]}10)` : "rgba(245,242,235,0.03)",
              border: `1px solid ${isCurrentFloor ? moodObj.colors[0] + "33" : "rgba(245,242,235,0.06)"}`,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: isCurrentFloor ? colors.white : colors.warmGray, background: isCurrentFloor ? `linear-gradient(135deg, ${moodObj.colors[0]}, ${moodObj.colors[1]})` : "rgba(245,242,235,0.08)", padding: "4px 10px", borderRadius: 8 }}>F{floor}</span>
                  {isCurrentFloor && <span style={{ fontSize: 11, color: moodObj.colors[1], fontWeight: 600 }}>You are here</span>}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 20, background: `${crowdInfo.color}15` }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: crowdInfo.color, boxShadow: `0 0 6px ${crowdInfo.color}66` }} />
                  <span style={{ fontSize: 11, color: crowdInfo.color, fontWeight: 500 }}>{crowdInfo.label}</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {floorWorks.map((work) => {
                  const isCurrent = work.originalIndex === activeIndex;
                  const isDone = work.originalIndex < activeIndex;
                  const roomCrowd = roomCrowdData[work.room] || "moderate";
                  const roomCrowdInfo = crowdLevels[roomCrowd];
                  return (
                    <div key={work.originalIndex} style={{
                      display: "flex", alignItems: "center", gap: 8,
                      padding: "8px 12px", borderRadius: 12,
                      background: isCurrent ? `${moodObj.colors[0]}22` : "rgba(245,242,235,0.04)",
                      border: `1px solid ${isCurrent ? moodObj.colors[0] + "44" : "rgba(245,242,235,0.06)"}`,
                      opacity: isDone ? 0.45 : 1,
                    }}>
                      <span style={{ fontSize: 22, animation: isCurrent ? "pulse 2s infinite" : "none" }}>{work.img}</span>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: isCurrent ? colors.white : colors.cream, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 120 }}>{work.title}</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                          <span style={{ fontSize: 10, color: colors.warmGray }}>Rm {work.room}</span>
                          <div style={{ width: 5, height: 5, borderRadius: "50%", background: roomCrowdInfo.color }} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 6, padding: "0 4px" }}>
          {Object.entries(crowdLevels).map(([key, val]) => (
            <div key={key} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: val.color }} />
              <span style={{ fontSize: 10, color: colors.warmGray, textTransform: "capitalize" }}>{key}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- ACTIVE SCREEN (Swipeable, insight on card 1, social on card 2 only) ---
function ActiveScreen({ mood, onArtwork, onFinish, likedWorks, setLikedWorks }) {
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [swipeX, setSwipeX] = useState(0);
  const [swipeAction, setSwipeAction] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [showMap, setShowMap] = useState(false);
  const [showCrowdNudge, setShowCrowdNudge] = useState(false);
  const [dismissedNudge, setDismissedNudge] = useState(false);
  const startX = useRef(0);
  const trail = trailData[mood] || trailData.contemplative;
  const moodObj = moodOptions.find(m => m.id === mood) || moodOptions[0];

  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);
  useEffect(() => { if (showHint) { const t = setTimeout(() => setShowHint(false), 4000); return () => clearTimeout(t); } }, []);

  // Check if next artwork's room is busy and show nudge
  useEffect(() => {
    if (dismissedNudge) return;
    const currentRoom = trail.works[activeIndex]?.room;
    const currentCrowd = roomCrowdData[currentRoom];
    if (currentCrowd === "busy" && activeIndex < trail.works.length - 1) {
      setShowCrowdNudge(true);
    } else {
      setShowCrowdNudge(false);
    }
  }, [activeIndex, dismissedNudge]);

  const currentWork = trail.works[activeIndex];
  const isLiked = likedWorks.includes(activeIndex);

  const handleTouchStart = (e) => { if (isAnimating) return; startX.current = e.touches[0].clientX; };
  const handleMouseDown = (e) => { if (isAnimating) return; startX.current = e.clientX; };
  const handleTouchMove = (e) => { if (isAnimating) return; const d = e.touches[0].clientX - startX.current; setSwipeX(d); setSwipeAction(d > 40 ? "love" : d < -40 ? "skip" : null); };
  const handleMouseMove = (e) => { if (isAnimating || !startX.current || e.buttons !== 1) return; const d = e.clientX - startX.current; setSwipeX(d); setSwipeAction(d > 40 ? "love" : d < -40 ? "skip" : null); };
  const handleEnd = () => {
    if (isAnimating) return;
    if (swipeAction === "love") {
      setIsAnimating(true); setSwipeX(400);
      if (!likedWorks.includes(activeIndex)) setLikedWorks(prev => [...prev, activeIndex]);
      setTimeout(() => advance(), 350);
    } else if (swipeAction === "skip") {
      setIsAnimating(true); setSwipeX(-400);
      setTimeout(() => advance(), 350);
    } else { setSwipeX(0); setSwipeAction(null); }
    startX.current = 0;
  };
  const advance = () => { if (activeIndex < trail.works.length - 1) setActiveIndex(prev => prev + 1); setSwipeX(0); setSwipeAction(null); setIsAnimating(false); };

  const rotation = swipeX * 0.06;
  const opacity = Math.max(0, 1 - Math.abs(swipeX) / 500);

  // Insight on card 1, social on card 2, nothing on 0 and 3
  const showInsight = activeIndex === 1;
  const showSocial = activeIndex === 2;

  return (
    <div style={{ minHeight: "100vh", overflow: "auto", background: colors.black }}>
      <div style={{ padding: "32px 24px 16px" }}>
        <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: moodObj.colors[1] }}>Lens Active</div>
        <div style={{ fontSize: 16, fontWeight: 600, color: colors.white, marginTop: 2 }}>{trail.name}</div>
      </div>

      <div style={{ padding: "0 24px", marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {trail.works.map((work, i) => {
            const isCurrent = i === activeIndex;
            const isDone = i < activeIndex;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, flex: isCurrent ? "none" : 1 }}>
                <button onClick={() => { setActiveIndex(i); setSwipeX(0); setSwipeAction(null); setIsAnimating(false); setShowCrowdNudge(false); setDismissedNudge(false); }}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                    padding: isCurrent ? "6px 14px" : "6px",
                    borderRadius: 20, border: "none", cursor: "pointer",
                    background: isCurrent ? `linear-gradient(135deg, ${moodObj.colors[0]}, ${moodObj.colors[1]})` : isDone ? `${moodObj.colors[0]}22` : "rgba(245,242,235,0.06)",
                    transition: "all 0.3s ease",
                    minWidth: isCurrent ? "auto" : 32, height: 32,
                  }}>
                  <span style={{ fontSize: isCurrent ? 16 : 14 }}>{work.img}</span>
                  {isCurrent && <span style={{ fontSize: 11, fontWeight: 600, color: colors.white }}>{i + 1}/{trail.works.length}</span>}
                </button>
                {i < trail.works.length - 1 && !isCurrent && (
                  <div style={{ flex: 1, height: 2, borderRadius: 1, background: isDone ? `${moodObj.colors[0]}44` : "rgba(245,242,235,0.06)", transition: "background 0.3s ease" }} />
                )}
              </div>
            );
          })}
        </div>

      </div>

      {showHint && (
        <div style={{ padding: "0 24px", marginBottom: 12, animation: "fadeIn 0.5s ease" }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 24, padding: "10px 0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, animation: "swipeHintLeft 2s ease-in-out infinite" }}>
              <span style={{ fontSize: 16 }}>👈</span><span style={{ fontSize: 12, color: colors.warmGray }}>Skip</span>
            </div>
            <div style={{ width: 1, height: 16, background: "rgba(245,242,235,0.1)" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 6, animation: "swipeHintRight 2s ease-in-out infinite" }}>
              <span style={{ fontSize: 12, color: colors.warmGray }}>Love</span><span style={{ fontSize: 16 }}>👉</span>
            </div>
          </div>
        </div>
      )}

      <div style={{ padding: "0 24px", position: "relative" }}>
        {swipeAction && (
          <div style={{ position: "absolute", top: 80, left: "50%", transform: "translateX(-50%)", zIndex: 20, animation: "fadeIn 0.15s ease", padding: "8px 20px", borderRadius: 50, background: swipeAction === "love" ? "rgba(230,59,46,0.9)" : "rgba(100,100,100,0.9)", color: colors.white, fontSize: 14, fontWeight: 700, letterSpacing: "0.05em" }}>
            {swipeAction === "love" ? "❤️ LOVE" : "→ SKIP"}
          </div>
        )}

        <div onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleEnd}
          onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleEnd} onMouseLeave={() => { if (startX.current) handleEnd(); }}
          onClick={() => { if (Math.abs(swipeX) < 5) onArtwork(); }}
          style={{
            opacity: visible ? opacity : 0,
            animation: visible && !swipeX ? "scaleIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards" : "none",
            borderRadius: 24, overflow: "hidden", cursor: "grab",
            background: `linear-gradient(160deg, ${moodObj.colors[0]}44, ${moodObj.colors[1]}22, ${colors.cardBg})`,
            border: `1px solid ${swipeAction === "love" ? "rgba(230,59,46,0.4)" : swipeAction === "skip" ? "rgba(150,150,150,0.3)" : "rgba(245,242,235,0.08)"}`,
            transform: `translateX(${swipeX}px) rotate(${rotation}deg)`,
            transition: isAnimating ? "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)" : "border-color 0.2s ease",
            userSelect: "none", position: "relative",
          }}>
          <div style={{ height: 220, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, background: `linear-gradient(135deg, ${moodObj.colors[0]}22, transparent)` }}>
            {currentWork.img}
          </div>
          <div style={{ padding: "20px 22px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: colors.white, marginBottom: 4 }}>{currentWork.title}</div>
                <div style={{ fontSize: 14, color: colors.warmGray }}>{currentWork.artist}, {currentWork.year}</div>
                <div style={{ fontSize: 12, color: "rgba(184,178,166,0.5)", marginTop: 3, marginBottom: showInsight || showSocial ? 14 : 0, display: "flex", alignItems: "center", gap: 8 }}>
                  <span>Floor {currentWork.floor}, Room {currentWork.room}</span>
                  {(() => {
                    const roomCrowd = roomCrowdData[currentWork.room] || "moderate";
                    const ci = crowdLevels[roomCrowd];
                    return (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 10, background: `${ci.color}15`, fontSize: 11 }}>
                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: ci.color, display: "inline-block" }} />
                        <span style={{ color: ci.color, fontWeight: 500 }}>{ci.label}</span>
                      </span>
                    );
                  })()}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flexShrink: 0, marginLeft: 10 }}>
                {isLiked && <div style={{ fontSize: 11, fontWeight: 600, color: colors.accent, background: colors.accentSoft, padding: "4px 10px", borderRadius: 20, animation: "fadeIn 0.3s ease" }}>Loved</div>}
                <div onClick={(e) => { e.stopPropagation(); onArtwork(); }} style={{
                  width: 32, height: 32, borderRadius: 16,
                  background: "rgba(245,242,235,0.08)",
                  border: "1px solid rgba(245,242,235,0.12)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", fontSize: 14, color: colors.warmGray,
                  transition: "all 0.2s ease",
                }}>
                  ℹ
                </div>
              </div>
            </div>
            {showInsight && (
              <div style={{ fontSize: 13, color: moodObj.colors[1], padding: "10px 14px", borderRadius: 12, background: `${moodObj.colors[0]}15`, lineHeight: 1.45, animation: "fadeIn 0.4s ease" }}>
                💡 {insightTexts[mood] || insightTexts.contemplative}
              </div>
            )}
            {showSocial && (
              <div style={{ fontSize: 13, color: moodObj.colors[1], padding: "10px 14px", borderRadius: 12, background: `${moodObj.colors[0]}15`, lineHeight: 1.45, display: "flex", gap: 10, alignItems: "center", animation: "fadeIn 0.4s ease" }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>👥</span>
                <span>{socialTexts[mood] || socialTexts.contemplative}</span>
              </div>
            )}
          </div>
        </div>

        {/* Buttons: Next + End — End becomes prominent on last card */}
        {(() => {
          const isLastCard = activeIndex >= trail.works.length - 1;
          return (
            <div style={{ display: "flex", gap: 10, marginTop: 16, marginBottom: 16 }}>
              {!isLastCard && (
                <button onClick={() => advance()}
                  style={{ flex: 1, padding: "14px", borderRadius: 50, background: colors.glass, color: colors.cream, border: "1px solid rgba(245,242,235,0.1)", fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                  Next →
                </button>
              )}
              <button onClick={onFinish}
                style={{
                  flex: isLastCard ? 1 : undefined,
                  padding: isLastCard ? "16px" : "14px 20px",
                  borderRadius: 50,
                  background: isLastCard
                    ? `linear-gradient(135deg, ${moodObj.colors[0]}, ${moodObj.colors[1]})`
                    : "transparent",
                  color: isLastCard ? colors.white : colors.warmGray,
                  border: isLastCard ? "none" : "1px solid rgba(245,242,235,0.08)",
                  fontSize: isLastCard ? 16 : 14,
                  fontWeight: isLastCard ? 600 : 400,
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  boxShadow: isLastCard ? `0 8px 30px ${moodObj.colors[0]}33` : "none",
                  transition: "all 0.4s ease",
                }}>
                {isLastCard ? "Finish trail ✨" : "End"}
              </button>
            </div>
          );
        })()}

        {/* Crowd nudge — suggests skipping ahead when current room is busy */}
        {showCrowdNudge && (() => {
          const nextQuieter = trail.works.findIndex((w, i) => i > activeIndex && (roomCrowdData[w.room] || "moderate") !== "busy");
          if (nextQuieter === -1) return null;
          const quieterWork = trail.works[nextQuieter];
          return (
            <div style={{ marginTop: 4, marginBottom: 12, padding: "14px 16px", borderRadius: 16, background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)", animation: "fadeIn 0.4s ease" }}>
              <div style={{ fontSize: 13, color: "#FBBF24", lineHeight: 1.5, marginBottom: 10 }}>
                🔴 Room {currentWork.room} is busy right now. Room {quieterWork.room} ({quieterWork.title}) is quieter — skip ahead?
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => { setShowCrowdNudge(false); setDismissedNudge(true); }}
                  style={{ flex: 1, padding: "10px", borderRadius: 50, background: "rgba(245,242,235,0.06)", color: colors.cream, border: "1px solid rgba(245,242,235,0.1)", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                  Go anyway
                </button>
                <button onClick={() => { setActiveIndex(nextQuieter); setShowCrowdNudge(false); setDismissedNudge(true); }}
                  style={{ flex: 1, padding: "10px", borderRadius: 50, background: "linear-gradient(135deg, #4ADE80, #22C55E)", color: "#0A0A0A", border: "none", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                  Skip ahead
                </button>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Option B: Floating bottom Crowdmeter pill */}
      {!showMap && (() => {
        const roomCrowd = roomCrowdData[currentWork.room] || "moderate";
        const ci = crowdLevels[roomCrowd];
        return (
          <button onClick={() => setShowMap(true)} style={{
            position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
            zIndex: 100, display: "flex", alignItems: "center", gap: 8,
            padding: "10px 20px", borderRadius: 50,
            background: "rgba(28,28,30,0.92)", backdropFilter: "blur(12px)",
            border: `1px solid ${ci.color}30`,
            cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            boxShadow: `0 4px 20px rgba(0,0,0,0.4), 0 0 12px ${ci.color}15`,
            animation: "fadeIn 0.4s ease",
          }}>
            <span style={{ fontSize: 14 }}>👥</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: colors.cream }}>Crowdmeter</span>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: ci.color, boxShadow: `0 0 6px ${ci.color}66` }} />
          </button>
        );
      })()}

      {/* Trail Map Overlay */}
      {showMap && <TrailMapOverlay mood={mood} works={trail.works} activeIndex={activeIndex} onClose={() => setShowMap(false)} />}
    </div>
  );
}

function ArtworkScreen({ mood, onBack }) {
  const [visible, setVisible] = useState(false);
  const [saved, setSaved] = useState(false);
  const trail = trailData[mood] || trailData.contemplative;
  const moodObj = moodOptions.find(m => m.id === mood) || moodOptions[0];
  const work = trail.works[0];
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);
  return (
    <div style={{ minHeight: "100vh", overflow: "auto", background: colors.black }}>
      <div style={{ position: "absolute", top: 20, left: 20, zIndex: 10 }}>
        <button onClick={onBack} style={{ width: 40, height: 40, borderRadius: 20, background: "rgba(10,10,10,0.7)", backdropFilter: "blur(10px)", border: "1px solid rgba(245,242,235,0.1)", color: colors.cream, fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>←</button>
      </div>
      <div style={{ height: 360, background: `linear-gradient(160deg, ${moodObj.colors[0]}33, ${moodObj.colors[1]}15, ${colors.black})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, opacity: visible ? 1 : 0, transition: "opacity 0.8s ease" }}>
        {work.img}
      </div>
      <div style={{ padding: "24px 24px 40px", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "all 0.7s 0.2s cubic-bezier(0.16, 1, 0.3, 1)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, color: colors.white, lineHeight: 1.2, marginBottom: 6 }}>{work.title}</h2>
            <p style={{ fontSize: 15, color: colors.warmGray }}>{work.artist}, {work.year}</p>
            <p style={{ fontSize: 13, color: "rgba(184,178,166,0.5)", marginTop: 4 }}>Floor {work.floor}, Room {work.room}</p>
          </div>
          <button onClick={() => setSaved(!saved)} style={{ width: 44, height: 44, borderRadius: 22, background: saved ? colors.accent : colors.glass, border: saved ? "none" : "1px solid rgba(245,242,235,0.1)", color: colors.white, fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s ease", transform: saved ? "scale(1.1)" : "scale(1)" }}>
            {saved ? "♥" : "♡"}
          </button>
        </div>
        <div style={{ marginTop: 24, padding: "18px", borderRadius: 18, background: `linear-gradient(135deg, ${moodObj.colors[0]}12, ${moodObj.colors[1]}08)`, border: `1px solid ${moodObj.colors[0]}22` }}>
          <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: moodObj.colors[1], marginBottom: 8 }}>Hidden Thread 🧵</div>
          <p style={{ fontSize: 14, color: colors.cream, lineHeight: 1.55 }}>
            You saved a Rothko in visit #32 that uses the same layered blue spectrum. Both artists explored the dissolution of form—where Rothko removed the figure entirely, Monet let it dissolve into light.
          </p>
        </div>
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: colors.warmGray, marginBottom: 10 }}>Your history with this work</div>
          <div style={{ display: "flex", gap: 8 }}>
            {["Mar 2024", "Oct 2024", "Today"].map((d, i) => (
              <div key={i} style={{ padding: "8px 14px", borderRadius: 20, background: i === 2 ? `${moodObj.colors[0]}22` : colors.cardBg, border: `1px solid ${i === 2 ? moodObj.colors[0] + "33" : "rgba(245,242,235,0.05)"}`, fontSize: 12, color: i === 2 ? moodObj.colors[1] : colors.warmGray }}>{d}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ReviewScreen({ mood, likedWorks, setLikedWorks, onContinue }) {
  const [visible, setVisible] = useState(false);
  const trail = trailData[mood] || trailData.contemplative;
  const moodObj = moodOptions.find(m => m.id === mood) || moodOptions[0];
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);
  const toggleLike = (index) => { if (likedWorks.includes(index)) setLikedWorks(prev => prev.filter(i => i !== index)); else setLikedWorks(prev => [...prev, index]); };

  return (
    <div style={{ minHeight: "100vh", overflow: "auto", background: colors.black }}>
      <div style={{ padding: "40px 24px 40px" }}>
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}>
          <p style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.15em", color: moodObj.colors[1], marginBottom: 10 }}>Before we wrap up</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: colors.white, lineHeight: 1.25, marginBottom: 8 }}>Which works<br />moved you?</h2>
          <p style={{ fontSize: 14, color: colors.warmGray, marginBottom: 28 }}>Tap to love the art that resonated. This shapes your MoMA DNA.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {trail.works.map((work, i) => {
            const liked = likedWorks.includes(i);
            return (
              <div key={i} onClick={() => toggleLike(i)} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)", transition: `all 0.6s ${0.15 + i * 0.1}s cubic-bezier(0.16, 1, 0.3, 1)`, cursor: "pointer", borderRadius: 20, overflow: "hidden", background: liked ? `linear-gradient(160deg, ${moodObj.colors[0]}30, ${moodObj.colors[1]}18)` : colors.cardBg, border: `2px solid ${liked ? moodObj.colors[0] : "rgba(245,242,235,0.06)"}` }}>
                <div style={{ height: 130, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, background: `linear-gradient(135deg, ${moodObj.colors[0]}${liked ? "25" : "10"}, ${moodObj.colors[1]}${liked ? "15" : "05"})`, transition: "background 0.3s ease", position: "relative" }}>
                  {work.img}
                  <div style={{ position: "absolute", top: 10, right: 10, width: 32, height: 32, borderRadius: 16, background: liked ? "rgba(230,59,46,0.9)" : "rgba(10,10,10,0.5)", backdropFilter: "blur(8px)", border: liked ? "none" : "1px solid rgba(245,242,235,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, transition: "all 0.3s ease", transform: liked ? "scale(1.1)" : "scale(1)" }}>
                    {liked ? "❤️" : "🤍"}
                  </div>
                </div>
                <div style={{ padding: "14px 14px 16px" }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: liked ? colors.white : colors.cream, marginBottom: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{work.title}</div>
                  <div style={{ fontSize: 12, color: colors.warmGray }}>{work.artist}</div>
                  <div style={{ fontSize: 11, color: "rgba(184,178,166,0.5)", marginTop: 3 }}>Floor {work.floor}, Room {work.room}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ opacity: visible ? 1 : 0, transition: "all 0.7s 0.6s ease", marginTop: 24 }}>
          <div style={{ textAlign: "center", marginBottom: 16, fontSize: 14, color: colors.warmGray }}>
            {likedWorks.length === 0 ? "Tap the works you loved" : `${likedWorks.length} work${likedWorks.length > 1 ? "s" : ""} loved`}
          </div>
          <button onClick={onContinue} style={{ width: "100%", padding: "16px", background: likedWorks.length > 0 ? `linear-gradient(135deg, ${moodObj.colors[0]}, ${moodObj.colors[1]})` : colors.glass, color: colors.white, border: "none", borderRadius: 50, fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", boxShadow: likedWorks.length > 0 ? `0 8px 30px ${moodObj.colors[0]}33` : "none", transition: "all 0.4s ease" }}>
            {likedWorks.length > 0 ? "See my visit summary →" : "Skip for now"}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- COMBINED SUMMARY + DNA SCREEN ---
function SummaryScreen({ mood, likedCount, onRestart }) {
  const [visible, setVisible] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const scrollRef = useRef(null);
  const trail = trailData[mood] || trailData.contemplative;
  const moodObj = moodOptions.find(m => m.id === mood) || moodOptions[0];
  const card = personalityCard[mood] || personalityCard.contemplative;
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const handleShare = () => {
    setShowShare(true);
    // Scroll to top so the share sheet overlay is fully visible
    if (scrollRef.current) scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div ref={scrollRef} style={{ minHeight: "100vh", overflow: showShare ? "hidden" : "auto", background: `radial-gradient(ellipse at 50% 0%, ${moodObj.colors[0]}25, transparent 60%), ${colors.black}`, position: "relative" }}>
      <div style={{ padding: "40px 24px 40px" }}>

        {/* Visit Complete header */}
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? "scale(1)" : "scale(0.8)", transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)", textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 44, marginBottom: 14, animation: "float 3s ease-in-out infinite" }}>🎉</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: colors.white, marginBottom: 4 }}>Visit #47 Complete</h2>
          <p style={{ fontSize: 14, color: colors.warmGray }}>Feb 28, 2026 · {trail.name}</p>
          <p style={{ fontSize: 13, color: moodObj.colors[1], marginTop: 6 }}>
            {likedCount} work{likedCount !== 1 ? "s" : ""} loved · {trail.works.length} explored
          </p>
        </div>

        {/* Trail today */}
        <div style={{ opacity: visible ? 1 : 0, transition: "all 0.7s 0.3s ease", padding: "18px", borderRadius: 20, background: colors.cardBg, border: "1px solid rgba(245,242,235,0.06)", marginBottom: 24 }}>
          <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: colors.warmGray, marginBottom: 14 }}>Your trail today</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            {trail.works.map((work, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <ArtImage src={work.img} size={44} radius={14} fontSize={22} style={{ background: `linear-gradient(135deg, ${moodObj.colors[0]}33, ${moodObj.colors[1]}33)` }} />
                {i < trail.works.length - 1 && <div style={{ width: 16, height: 2, background: `linear-gradient(90deg, ${moodObj.colors[0]}44, ${moodObj.colors[1]}44)` }} />}
              </div>
            ))}
          </div>
        </div>

        {/* Hidden Gem Divider */}
        <div style={{ opacity: visible ? 1 : 0, transition: "all 0.7s 0.4s ease", display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
          <div style={{ flex: 1, height: 1, background: "rgba(245,242,235,0.06)" }} />
          <span style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.15em", color: "rgba(184,178,166,0.4)" }}>Our hidden gem</span>
          <div style={{ flex: 1, height: 1, background: "rgba(245,242,235,0.06)" }} />
        </div>

        {/* Hidden Gem Card */}
        <div style={{
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.8s 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
          borderRadius: 22, padding: "20px 18px", marginBottom: 14,
          background: `linear-gradient(160deg, ${moodObj.colors[0]}12, ${colors.cardBg})`,
          border: `1px solid ${moodObj.colors[0]}18`, position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: `radial-gradient(circle, ${moodObj.colors[1]}10, transparent 70%)`, pointerEvents: "none" }} />
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16, flexShrink: 0,
              background: `linear-gradient(135deg, ${moodObj.colors[0]}30, ${moodObj.colors[1]}20)`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28,
            }}>
              {hiddenGem.img}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{
                  fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em",
                  color: moodObj.colors[1], background: `${moodObj.colors[1]}18`,
                  padding: "3px 8px", borderRadius: 6,
                }}>{hiddenGem.type}</span>
              </div>
              <a href={hiddenGem.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 15, fontWeight: 700, color: colors.white, lineHeight: 1.3, marginBottom: 2, textDecoration: "none", display: "block" }}>{hiddenGem.title}</a>
              <div style={{ fontSize: 12, color: colors.warmGray, marginBottom: 8 }}>{hiddenGem.artist}, {hiddenGem.year}</div>
              <p style={{ fontSize: 13, color: colors.cream, lineHeight: 1.6, opacity: 0.8, margin: 0 }}>{hiddenGem.desc}</p>
            </div>
          </div>

          {/* Check our collection CTA */}
          <a href={collectionUrl} target="_blank" rel="noopener noreferrer" style={{
            marginTop: 14, width: "100%", padding: "12px 20px", borderRadius: 50,
            background: `linear-gradient(135deg, ${moodObj.colors[0]}30, ${moodObj.colors[1]}20)`,
            border: `1px solid ${moodObj.colors[1]}30`, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            textDecoration: "none",
          }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: colors.white, fontFamily: "'DM Sans', sans-serif" }}>Check our collection</span>
            <span style={{ fontSize: 13, color: colors.white, opacity: 0.7 }}>→</span>
          </a>
        </div>

        {/* Divider */}
        <div style={{ opacity: visible ? 1 : 0, transition: "all 0.7s 0.9s ease", display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
          <div style={{ flex: 1, height: 1, background: "rgba(245,242,235,0.06)" }} />
          <span style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.15em", color: "rgba(184,178,166,0.4)" }}>Your art personality</span>
          <div style={{ flex: 1, height: 1, background: "rgba(245,242,235,0.06)" }} />
        </div>

        {/* Personality Card */}
        <div style={{
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.9s 1s cubic-bezier(0.16, 1, 0.3, 1)",
          borderRadius: 28, padding: "28px 24px",
          background: `linear-gradient(145deg, ${card.color}20, ${card.color}08, ${colors.cardBg})`,
          border: `1px solid ${card.color}30`, position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: `radial-gradient(circle, ${card.color}18, transparent 70%)`, pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: -20, left: -20, width: 80, height: 80, borderRadius: "50%", background: `radial-gradient(circle, ${moodObj.colors[1]}12, transparent 70%)`, pointerEvents: "none" }} />

          <div style={{ fontSize: 44, marginBottom: 16, animation: "float 3s ease-in-out infinite" }}>{card.emoji}</div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, color: colors.white, marginBottom: 4, lineHeight: 1.2 }}>{card.title}</div>
          <div style={{ fontSize: 14, color: card.color, fontWeight: 600, marginBottom: 16, fontStyle: "italic" }}>{card.subtitle}</div>
          <p style={{ fontSize: 14, color: colors.cream, lineHeight: 1.7, opacity: 0.88, position: "relative", whiteSpace: "pre-line" }}>{card.desc}</p>

          {/* Prominent Share Button */}
          <button onClick={handleShare} style={{
            marginTop: 24, width: "100%", padding: "14px 20px", borderRadius: 50,
            background: `linear-gradient(135deg, ${card.color}, ${moodObj.colors[1]})`,
            border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            boxShadow: `0 6px 24px ${card.color}44`,
          }}>
            <span style={{ fontSize: 18 }}>📤</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: colors.white, fontFamily: "'DM Sans', sans-serif" }}>Share</span>
          </button>
        </div>

        {/* Divider — Store */}
        <div style={{ opacity: visible ? 1 : 0, transition: "all 0.7s 1.3s ease", display: "flex", alignItems: "center", gap: 14, margin: "28px 0 20px" }}>
          <div style={{ flex: 1, height: 1, background: "rgba(245,242,235,0.06)" }} />
          <span style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.15em", color: "rgba(184,178,166,0.4)" }}>Before you go</span>
          <div style={{ flex: 1, height: 1, background: "rgba(245,242,235,0.06)" }} />
        </div>

        {/* MoMA Store Product — Andy Warhol Banana Mug */}
        <div style={{
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.8s 1.4s cubic-bezier(0.16, 1, 0.3, 1)",
          borderRadius: 24, padding: "22px 20px",
          background: colors.cardBg, border: "1px solid rgba(245,242,235,0.06)",
        }}>
          <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 14 }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: `linear-gradient(135deg, ${moodObj.colors[0]}25, ${moodObj.colors[1]}15)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, flexShrink: 0 }}>
              {storeProduct.emoji}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: moodObj.colors[1], marginBottom: 4 }}>{storeProduct.type}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: colors.white, lineHeight: 1.3, marginBottom: 4 }}>{storeProduct.name}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: colors.cream }}>{storeProduct.price}</div>
            </div>
          </div>
          <div style={{ fontSize: 12, color: colors.cream, lineHeight: 1.5, marginBottom: 10, opacity: 0.7 }}>
            {storeProduct.desc}
          </div>
          <div style={{ fontSize: 13, color: moodObj.colors[1], fontStyle: "italic", marginBottom: 14, lineHeight: 1.4 }}>
            ✨ {storeHookLines[mood] || storeHookLines.contemplative} — a perfect memento from today's trail.
          </div>
          <button onClick={() => window.open(storeProduct.url, "_blank")} style={{
            width: "100%", padding: "13px", borderRadius: 50,
            background: colors.accent, color: colors.white,
            border: "none", fontSize: 14, fontWeight: 600, cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            boxShadow: "0 4px 16px rgba(230,59,46,0.3)",
          }}>
            View in MoMA Store →
          </button>
        </div>

        {/* Membership CTA */}
        <div style={{
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.8s 1.15s cubic-bezier(0.16, 1, 0.3, 1)",
          borderRadius: 24, padding: "22px 20px", marginTop: 14,
          background: `linear-gradient(145deg, ${moodObj.colors[0]}12, ${moodObj.colors[1]}08, ${colors.cardBg})`,
          border: `1px solid ${moodObj.colors[0]}25`,
          position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: `radial-gradient(circle, ${moodObj.colors[0]}15, transparent 70%)`, pointerEvents: "none" }} />

          <div style={{ fontSize: 13, fontWeight: 700, color: colors.white, marginBottom: 4 }}>Members save 10% at the MoMA Store</div>
          <div style={{ fontSize: 13, color: colors.cream, lineHeight: 1.5, marginBottom: 14, opacity: 0.85 }}>
            You loved {likedCount} work{likedCount !== 1 ? "s" : ""} today. Members get unlimited free visits to come back for more.
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
            {[
              "Free unlimited admission all year",
              "10% off at the MoMA Store & cafés",
              "Bring a guest free every visit",
            ].map((perk, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: moodObj.colors[1], flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: colors.warmGray, lineHeight: 1.4 }}>{perk}</span>
              </div>
            ))}
          </div>

          <div style={{ fontSize: 14, fontWeight: 700, color: moodObj.colors[1], marginBottom: 14, textAlign: "center" }}>
            Starting at $110/year — that's less than 2 visits
          </div>

          <button onClick={() => window.open("https://www.moma.org/support/membership", "_blank")} style={{
            width: "100%", padding: "13px", borderRadius: 50,
            background: `linear-gradient(135deg, ${moodObj.colors[0]}, ${moodObj.colors[1]})`,
            color: colors.white, border: "none", fontSize: 14, fontWeight: 600, cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            boxShadow: `0 6px 20px ${moodObj.colors[0]}33`,
          }}>
            Explore Membership →
          </button>
        </div>

        <button onClick={onRestart} style={{ opacity: visible ? 1 : 0, transition: "all 0.7s 1.3s ease", width: "100%", marginTop: 24, padding: "16px", background: colors.glass, color: colors.cream, border: "1px solid rgba(245,242,235,0.1)", borderRadius: 50, fontSize: 15, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
          ↻ Start a new visit
        </button>
      </div>

      {/* Share Sheet Overlay — covers full viewport */}
      {showShare && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={() => setShowShare(false)}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(10,10,10,0.75)", backdropFilter: "blur(8px)" }} />
          <div onClick={(e) => e.stopPropagation()} style={{
            position: "relative", width: "100%", maxWidth: 480,
            background: "#1C1C1E", borderRadius: "24px 24px 0 0",
            padding: "16px 24px 40px",
            animation: "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }}>
            <div style={{ width: 40, height: 4, borderRadius: 2, background: "rgba(245,242,235,0.15)", margin: "0 auto 16px" }} />

            {/* Large card thumbnail — Spotify-style */}
            <div style={{
              borderRadius: 24, padding: "28px 24px", marginBottom: 20,
              background: `linear-gradient(145deg, ${card.color}30, ${card.color}12, rgba(20,20,20,0.9))`,
              border: `1px solid ${card.color}25`,
              textAlign: "center", position: "relative", overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: `radial-gradient(circle, ${card.color}20, transparent 70%)`, pointerEvents: "none" }} />
              <div style={{ fontSize: 56, marginBottom: 14 }}>{card.emoji}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: colors.white, marginBottom: 4, lineHeight: 1.2 }}>{card.title}</div>
              <div style={{ fontSize: 13, color: card.color, fontWeight: 600, fontStyle: "italic", marginBottom: 12 }}>{card.subtitle}</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 8 }}>
                <div style={{ width: 20, height: 20, borderRadius: 5, background: `linear-gradient(135deg, ${colors.accent}, #F4A623)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>🔍</div>
                <span style={{ fontSize: 12, color: colors.warmGray, fontWeight: 500 }}>MoMA Lens · Visit #47</span>
              </div>
            </div>

            <div style={{ fontSize: 14, fontWeight: 600, color: colors.cream, marginBottom: 16 }}>Share to</div>

            <div style={{ display: "flex", gap: 14, justifyContent: "center", marginBottom: 20 }}>
              {/* IG Story */}
              <div onClick={() => setShowShare(false)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg, #833AB4, #E1306C, #F77737)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="2"/>
                    <circle cx="12" cy="12" r="5" stroke="white" strokeWidth="2"/>
                    <circle cx="17.5" cy="6.5" r="1.5" fill="white"/>
                  </svg>
                </div>
                <span style={{ fontSize: 11, color: colors.warmGray }}>IG Story</span>
              </div>
              {/* IG Post */}
              <div onClick={() => setShowShare(false)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg, #405DE6, #833AB4, #C13584)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="2"/>
                    <circle cx="12" cy="12" r="5" stroke="white" strokeWidth="2"/>
                    <circle cx="17.5" cy="6.5" r="1.5" fill="white"/>
                  </svg>
                </div>
                <span style={{ fontSize: 11, color: colors.warmGray }}>IG Post</span>
              </div>
              {/* X */}
              <div onClick={() => setShowShare(false)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg, #1a1a1a, #333)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.3)", color: colors.white, fontSize: 20, fontWeight: 700 }}>
                  𝕏
                </div>
                <span style={{ fontSize: 11, color: colors.warmGray }}>X</span>
              </div>
              {/* Copy Link */}
              <div onClick={() => setShowShare(false)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg, #555, #777)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.3)", fontSize: 22 }}>
                  🔗
                </div>
                <span style={{ fontSize: 11, color: colors.warmGray }}>Copy Link</span>
              </div>
            </div>

            <button onClick={() => setShowShare(false)} style={{ width: "100%", padding: "14px", borderRadius: 50, background: "rgba(245,242,235,0.08)", color: colors.cream, border: "none", fontSize: 15, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// --- MAIN APP ---
export default function MoMALens() {
  const [screen, setScreen] = useState(SCREENS.SPLASH);
  const [mood, setMood] = useState(null);
  const [moodText, setMoodText] = useState("");
  const [likedWorks, setLikedWorks] = useState([]);
  const goTo = (s) => setScreen(s);

  return (
    <PhoneFrame>
      {screen === SCREENS.SPLASH && <SplashScreen onNext={() => goTo(SCREENS.MOOD)} />}
      {screen === SCREENS.MOOD && <MoodScreen onSelect={(m, text) => { setMood(m); if (text) setMoodText(text); setLikedWorks([]); goTo(SCREENS.TRAIL); }} />}
      {screen === SCREENS.TRAIL && <TrailScreen mood={mood} moodText={moodText} onStart={() => goTo(SCREENS.ACTIVE)} />}
      {screen === SCREENS.ACTIVE && <ActiveScreen mood={mood} likedWorks={likedWorks} setLikedWorks={setLikedWorks} onArtwork={() => goTo(SCREENS.ARTWORK)} onFinish={() => goTo(SCREENS.REVIEW)} />}
      {screen === SCREENS.ARTWORK && <ArtworkScreen mood={mood} onBack={() => goTo(SCREENS.ACTIVE)} />}
      {screen === SCREENS.REVIEW && <ReviewScreen mood={mood} likedWorks={likedWorks} setLikedWorks={setLikedWorks} onContinue={() => goTo(SCREENS.SUMMARY)} />}
      {screen === SCREENS.SUMMARY && <SummaryScreen mood={mood} likedCount={likedWorks.length} onRestart={() => { setMood(null); setMoodText(""); setLikedWorks([]); goTo(SCREENS.SPLASH); }} />}
    </PhoneFrame>
  );
}
