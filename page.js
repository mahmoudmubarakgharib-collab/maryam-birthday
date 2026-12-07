"use client";
import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import { Heart, Music, VolumeX, X, ChevronDown, Flame, Mail, MailOpen } from "lucide-react";
import * as D from "./data";

const R = ({ children, delay = 0, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9, delay }}>{children}</motion.div>
);
const Lines = ({ lines, cls = "" }) => lines.map((t, i) => (
  <R key={i} delay={0.05}><p className={`whitespace-pre-line ${cls}`}>{t}</p></R>));

function Stars({ n = 60 }) {
  const s = useMemo(() => Array.from({ length: n }, (_, i) => ({ i, x: (i * 53) % 100, y: (i * 37) % 100, z: 1 + (i % 3), d: (i % 7) * 0.4 })), [n]);
  return <div className="absolute inset-0 overflow-hidden pointer-events-none">{s.map(a =>
    <span key={a.i} className="star" style={{ left: a.x + "%", top: a.y + "%", width: a.z, height: a.z, animationDelay: a.d + "s" }} />)}</div>;
}
function Petals({ n = 14 }) {
  const p = useMemo(() => Array.from({ length: n }, (_, i) => ({ i, x: (i * 71) % 100, d: 8 + (i % 5) * 2, delay: (i % 6) * 1.3 })), [n]);
  return <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">{p.map(a =>
    <motion.span key={a.i} className="absolute text-xl" style={{ left: a.x + "%", top: -30 }}
      animate={{ y: "110vh", rotate: 360, x: [0, 30, -30, 0] }} transition={{ duration: a.d, repeat: Infinity, delay: a.delay, ease: "linear" }}>🌹</motion.span>)}</div>;
}
function Type({ text, cls = "" }) {
  const ref = useRef(null); const v = useInView(ref, { once: true, margin: "-60px" }); const [k, setK] = useState(0);
  useEffect(() => { if (!v) return; const t = setInterval(() => setK(x => (x >= text.length ? (clearInterval(t), x) : x + 1)), 45); return () => clearInterval(t); }, [v, text]);
  return <p ref={ref} className={cls}>{text.slice(0, k)}<span className="opacity-60">{k < text.length ? "▍" : ""}</span></p>;
}
const Title = ({ children, sub }) => (
  <R className="text-center mb-12"><h2 className="head gold text-3xl md:text-5xl font-bold leading-snug">{children}</h2>
    {sub && <p className="text-rose/80 mt-2 text-sm">{sub}</p>}</R>);

function Intro({ onOpen }) {
  const [opening, setOpening] = useState(false);
  return (
    <motion.div className="fixed inset-0 z-50 bg-black flex items-center justify-center text-center px-6" exit={{ opacity: 0 }} transition={{ duration: 1.2 }}>
      <Stars n={90} />
      {opening && <Petals n={22} />}
      <AnimatePresence mode="wait">
        {!opening ? (
          <motion.div key="a" className="relative max-w-xl" exit={{ opacity: 0, scale: .9 }}>
            <motion.p className="poetic text-2xl md:text-4xl gold leading-loose" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }}>
              قبل أن تبدئي الرحلة.. هناك حكاية أريدكِ أن تعيشيها من جديد.</motion.p>
            <motion.p className="mt-8 text-xl text-rose" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 1.5 }}>هل أنتِ مستعدة يا مريومتي؟</motion.p>
            <motion.button className="btn mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4 }}
              onClick={() => { setOpening(true); onOpen(); setTimeout(() => onOpen(true), 3200); }}>افتحي حكايتنا ❤️</motion.button>
          </motion.div>
        ) : (
          <motion.div key="b" className="relative" initial={{ scale: .5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2 }}>
            <motion.div className="text-8xl" animate={{ rotateX: [0, 180, 360] }} transition={{ duration: 2.5 }}>💌</motion.div>
          </motion.div>)}
      </AnimatePresence>
    </motion.div>);
}

function Envelope({ title, children, icon }) {
  const [o, setO] = useState(false);
  return (
    <div className="glass p-5 text-center">
      <button className="w-full" onClick={() => setO(!o)} aria-expanded={o}>
        <motion.div animate={{ rotate: o ? 0 : [0, -3, 3, 0] }} transition={{ repeat: o ? 0 : Infinity, duration: 3 }} className="text-gold flex justify-center mb-2">
          {o ? <MailOpen size={44} /> : <Mail size={44} />}</motion.div>
        <h3 className="head font-bold text-lg">{title}</h3>
        <span className="text-xs text-rose/70">{o ? "اضغطي للإغلاق" : "اضغطي للفتح"}</span>
      </button>
      <AnimatePresence>{o && (
        <motion.div className="paper poetic text-xl text-right p-5 mt-4 overflow-hidden" initial={{ height: 0, opacity: 0, rotateX: -60 }} animate={{ height: "auto", opacity: 1, rotateX: 0 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .8 }}>
          {children}</motion.div>)}</AnimatePresence>
    </div>);
}

function Cake() {
  const [lit, setLit] = useState(true); const [burst, setBurst] = useState(0);
  const c = useMemo(() => Array.from({ length: 40 }, (_, i) => ({ i, x: (i * 97) % 100, col: ["#d4af37", "#e8a0b4", "#b3123b", "#fff"][i % 4], d: i % 8 * .15 })), []);
  return (
    <div className="relative flex flex-col items-center">
      {burst > 0 && <div key={burst} className="absolute inset-x-0 -top-10 h-80 pointer-events-none overflow-hidden">{c.map(a =>
        <motion.span key={a.i} className="absolute w-2 h-3" style={{ left: a.x + "%", background: a.col, top: 0 }} initial={{ y: -10, opacity: 1 }} animate={{ y: 300, rotate: 540, opacity: 0 }} transition={{ duration: 2.4, delay: a.d }} />)}</div>}
      <div className="flex gap-6 mb-1">{[0, 1, 2].map(i => (
        <div key={i} className="flex flex-col items-center">
          <AnimatePresence>{lit && <motion.div exit={{ opacity: 0, y: -10, scale: 0 }} className="flame w-3 h-5 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-gradient-to-t from-orange-500 to-yellow-200" />}</AnimatePresence>
          <div className="w-2 h-10 bg-rose rounded-sm" /></div>))}</div>
      <div className="relative w-64 h-20 rounded-t-2xl bg-gradient-to-b from-[#f4c2d0] to-[#d97a96] flex items-center justify-center text-4xl font-bold text-wine head shadow-[0_0_50px_rgba(212,175,55,.4)]">19</div>
      <div className="w-80 h-24 rounded-b-3xl bg-gradient-to-b from-[#6b1230] to-[#3a0716] border-t-4 border-gold" />
      <button className="btn mt-8 inline-flex items-center gap-2" onClick={() => { if (lit) { setLit(false); setBurst(b => b + 1); } else { setLit(true); } }}>
        <Flame size={18} />{lit ? "اطفئي الشموع وتمني أمنية" : "أشعلي الشموع من جديد"}</button>
      {!lit && <motion.p className="poetic text-xl text-rose mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>أمنيتك وصلتني قبل ما تطفي.. وإن شاء الله تتحقق 🤍</motion.p>}
    </div>);
}

function Gallery() {
  const [z, setZ] = useState(null);
  return (<>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{D.photos.map((p, i) => (
      <R key={i}><button onClick={() => setZ(p)} className="glass w-full aspect-[3/4] overflow-hidden relative group">
        {p.src ? <img src={p.src} alt={p.cap} className="w-full h-full object-cover group-hover:scale-105 transition" loading="lazy" /> :
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-wine to-black text-rose/80 p-2"><Heart className="text-gold mb-2" /><span className="text-xs">صورة تجريبية — استبدليها بصورتنا</span></div>}
        <span className="absolute bottom-0 inset-x-0 bg-black/60 text-sm py-1">{p.cap}</span></button></R>))}</div>
    <AnimatePresence>{z && (
      <motion.div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZ(null)}>
        <button className="absolute top-4 left-4 text-white" aria-label="إغلاق"><X /></button>
        {z.src ? <img src={z.src} alt={z.cap} className="max-h-[85vh] max-w-full rounded-xl" /> :
          <div className="glass p-10 text-center"><Heart className="mx-auto text-gold mb-3" size={40} /><p>صورة تجريبية</p><p className="text-sm text-rose/80">ضعي صورتنا الحقيقية في public/photos</p></div>}
      </motion.div>)}</AnimatePresence></>);
}

export default function Page() {
  const [gate, setGate] = useState(true); const [on, setOn] = useState(false); const au = useRef(null);
  const [open, setOpen] = useState(null); const [env, setEnv] = useState(false);
  const { scrollY } = useScroll(); const y = useTransform(scrollY, [0, 600], [0, 150]);
  const play = () => { try { au.current.volume = .5; au.current.play().then(() => setOn(true)).catch(() => {}); } catch {} };
  const toggle = () => { if (on) { au.current.pause(); setOn(false); } else play(); };
  return (
    <main>
      <audio ref={au} src="/music.mp3" loop preload="none" />
      <AnimatePresence>{gate && <Intro onOpen={(done) => { if (done) setGate(false); else play(); }} />}</AnimatePresence>
      {!gate && <button onClick={toggle} aria-label="الموسيقى" className="fixed bottom-4 left-4 z-40 glass w-12 h-12 flex items-center justify-center text-gold">{on ? <Music /> : <VolumeX />}</button>}
      {!gate && <Petals n={8} />}

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-5 overflow-hidden bg-[radial-gradient(ellipse_at_top,#5a0f2a,#14040b_60%,#000)]">
        <Stars /><motion.div style={{ y }} className="relative max-w-3xl">
          <h1 className="poetic gold text-6xl md:text-8xl mb-6">إلى مريم..</h1>
          <p className="poetic text-2xl md:text-3xl text-rose leading-loose">إلى أجمل صدفة اختارها قلبي، وإلى الفتاة التي جعلت للأيام معنى مختلفًا.</p>
          <p className="mt-8 text-lg opacity-90 leading-loose">في عيد ميلادك التاسع عشر، لم أرد أن أقدم لكِ مجرد هدية، أردت أن أعيد إليكِ كل لحظة جميلة عشناها، وكل كلمة لم أستطع قولها، وكل شعور يسكن قلبي منذ عرفتكِ.</p>
          <a href="#story"><button className="btn mt-10">ابدئي رحلتنا معًا</button></a>
          <ChevronDown className="mx-auto mt-10 text-gold animate-bounce" />
        </motion.div></section>

      {/* Timeline */}
      <section id="story" className="sec"><Title sub="من البداية">حكايتنا.. من البداية</Title>
        <div className="relative border-r-2 border-gold/40 pr-6 md:pr-10 space-y-12">
          {D.timeline.map((m, i) => (
            <R key={i}><div className="relative glass p-6"><span className="absolute -right-[2.1rem] md:-right-[3.1rem] top-8 w-4 h-4 rounded-full bg-gold shadow-[0_0_15px_#d4af37]" />
              <span className="text-gold text-sm">{m.date}</span><h3 className="head text-2xl font-bold mb-3">{m.title}</h3>
              {m.text.map((t, j) => <p key={j}>{t}</p>)}</div></R>))}
        </div></section>

      {/* Big day */}
      <section className="relative bg-[radial-gradient(ellipse_at_center,#6b1230,#1a0510_60%,#000)] overflow-hidden"><Stars n={90} />
        <div className="sec text-center"><Title sub="أهم يوم">3 ديسمبر 2026</Title>
          <div className="space-y-8 max-w-2xl mx-auto"><Lines lines={D.bigDay} cls="poetic text-2xl md:text-3xl leading-[2.2]" /></div></div></section>

      {/* First letter */}
      <section className="sec text-center"><Title>أول رسالة.. ولسه معناها بيزيد</Title>
        <button onClick={() => setEnv(!env)} className="mx-auto block">
          <motion.div animate={{ scale: env ? .8 : [1, 1.05, 1] }} transition={{ repeat: env ? 0 : Infinity, duration: 2 }} className="text-gold flex flex-col items-center">
            {env ? <MailOpen size={80} /> : <Mail size={80} />}<span className="text-sm mt-2 text-rose">{env ? "اضغطي للإغلاق" : "اضغطي لفتح الظرف"}</span></motion.div></button>
        <AnimatePresence>{env && (<motion.div className="paper p-8 mt-6 text-right overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 1 }}>
          {D.firstLetter.verse.map((v, i) => <p key={i} className="poetic text-2xl md:text-3xl text-center font-bold">{v}</p>)}
          <hr className="my-5 border-[#8a6a2a]/50" />{D.firstLetter.text.map((t, i) => <p key={i} className="poetic text-xl">{t}</p>)}</motion.div>)}</AnimatePresence></section>

      {/* Small things */}
      <section className="sec"><Title>الحاجات الصغيرة اللي بحبها فينا</Title>
        <div className="grid md:grid-cols-2 gap-5">{D.small.map(([t, x], i) => (
          <R key={i} delay={i * .05}><div className="glass p-6 h-full"><Heart className="text-gold mb-2" size={20} /><h3 className="head font-bold text-xl mb-2">{t}</h3><p>{x}</p></div></R>))}</div></section>

      {/* Letters */}
      <section className="sec"><Title sub="اضغطي على العنوان">رسائل حب</Title>
        <div className="space-y-4">{D.letters.map(([t, ps], i) => (
          <div key={i} className="glass overflow-hidden"><button className="w-full flex justify-between items-center p-5 head font-bold text-xl" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
            {t}<ChevronDown className={`text-gold transition ${open === i ? "rotate-180" : ""}`} /></button>
            <AnimatePresence>{open === i && <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden"><div className="px-5 pb-6 poetic text-xl leading-[2.2]">{ps.map((p, j) => <p key={j}>{p}</p>)}</div></motion.div>}</AnimatePresence></div>))}</div></section>

      {/* Poetry */}
      <section className="sec"><Title>حين تعجز كلماتي.. يتحدث الشعر</Title>
        <div className="paper poetic p-8 md:p-12 text-center">{D.poems.map((p, i) => (<div key={i}><p className="text-sm opacity-70 mb-6">— {p.poet} —</p>
          {p.verses.map(([a, b], j) => (<R key={j}><div className="mb-6 text-xl md:text-3xl leading-[2]"><p>{a}</p><p>{b}</p></div></R>))}</div>))}</div></section>

      {/* Birthday */}
      <section className="relative bg-[radial-gradient(ellipse_at_center,#4a0a1c,#000_70%)] overflow-hidden"><Stars n={70} />
        <div className="sec text-center"><Title>19 سنة من الجمال.. وكل سنة وإنتِ أجمل حكاياتي</Title>
          <Cake /><div className="mt-12 poetic text-2xl leading-[2.2] space-y-2 max-w-2xl mx-auto"><Lines lines={D.birthday} /></div></div></section>

      {/* Secret */}
      <section className="sec"><Title sub="كل ظرف له وقته">رسائل سرية ومفاجآت</Title>
        <div className="grid md:grid-cols-2 gap-5">{D.secret.map(([t, ps], i) => (
          <Envelope key={i} title={t}>{ps.map((p, j) => <p key={j}>{p}</p>)}</Envelope>))}</div></section>

      {/* Gallery */}
      <section className="sec"><Title>صور يمكن تكون لحظات.. لكنها عندي عمر كامل</Title><Gallery /></section>

      {/* Future */}
      <section className="sec"><Title>إلى مريم.. من محمود في المستقبل</Title>
        <div className="paper poetic p-8 text-xl leading-[2.2]">{D.future.map((p, i) => <R key={i}><p>{p}</p></R>)}</div></section>

      {/* Ending */}
      <section className="relative min-h-screen bg-[radial-gradient(ellipse_at_bottom,#5a0f2a,#07030a_65%)] overflow-hidden"><Stars n={120} />
        <div className="sec text-center space-y-8 py-32">
          <h2 className="poetic gold text-5xl md:text-7xl">إلى مريومتي..</h2>
          {D.ending.map((t, i) => <Type key={i} text={t} cls="poetic text-xl md:text-3xl leading-[2.2]" />)}
          <div className="pt-10 space-y-6">{D.endingBig.map((t, i) => <R key={i}><p className={`poetic ${i === 0 ? "gold text-4xl md:text-6xl" : "text-2xl md:text-3xl"} leading-[2.2]`}>{t}</p></R>)}</div>
          <R><p className="head text-rose pt-10">من محمود.. إلى مريومتي، بكل الحب اللي في قلبي ❤️</p></R></div></section>
    </main>);
}
