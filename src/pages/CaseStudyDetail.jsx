"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowLeft, FiArrowUpRight, FiShield, FiTarget, FiLayers,
  FiCheckCircle, FiSearch, FiLock, FiActivity,
} from "react-icons/fi";
import caseStudies from "@/data/caseStudies.json";

const ORANGE = "#ff6700";
const EASE = [0.22, 1, 0.36, 1];
const reveal = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: EASE } } };
const clean = (v = "") => String(v ?? "").replace(/\s+/g, " ").trim();
const arr = (v) => Array.isArray(v) ? v : [];
const imageOf = (s) => s?.topImage || s?.cardImage || s?.thumbnail || s?.image || "";
const challengeItems = (s) => arr(s?.caseFlow).length ? arr(s.caseFlow) : arr(s?.categoryWiseCaseStudy);
const textOf = (item, keys) => { for (const k of keys) if (clean(item?.[k])) return clean(item[k]); return ""; };

function SectionHeading({ eyebrow, title, text }) {
  return <div className="mb-8 max-w-3xl"><p className="font-mono text-xs font-semibold uppercase tracking-[.28em] text-[#ff6700]">{eyebrow}</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-[#252832] sm:text-4xl">{title}</h2>{text && <p className="mt-4 leading-relaxed text-[#626875]">{text}</p>}</div>;
}

function ImageHero({ study }) {
  const img = imageOf(study);
  return <motion.div variants={reveal} initial="hidden" animate="show" className="relative mx-auto mt-8 max-w-7xl px-5 sm:px-6">
    <div className="group relative h-[300px] overflow-hidden rounded-[28px] bg-[#16191f] shadow-[0_35px_90px_-35px_rgba(0,0,0,.35)] sm:h-[420px] lg:h-[510px]">
      {img ? <img src={img} alt={clean(study.title)} className="absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-[1.025]" /> : <div className="absolute inset-0 bg-gradient-to-br from-[#232833] via-[#303640] to-[#ff6700]" />}
      <div className="absolute inset-0 bg-gradient-to-r from-[#101319]/65 via-[#101319]/20 to-transparent" />
      <div className="pointer-events-none absolute inset-0 opacity-30" style={{backgroundImage:"linear-gradient(rgba(255,255,255,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.18) 1px,transparent 1px)",backgroundSize:"64px 64px"}} />
      <div className="absolute left-5 top-5 h-7 w-7 border-l-2 border-t-2 border-[#ff6700] sm:left-8 sm:top-8 sm:h-10 sm:w-10"/><div className="absolute right-5 top-5 h-7 w-7 border-r-2 border-t-2 border-[#ff6700] sm:right-8 sm:top-8 sm:h-10 sm:w-10"/><div className="absolute bottom-5 left-5 h-7 w-7 border-b-2 border-l-2 border-[#ff6700] sm:bottom-8 sm:left-8 sm:h-10 sm:w-10"/><div className="absolute bottom-5 right-5 h-7 w-7 border-b-2 border-r-2 border-[#ff6700] sm:bottom-8 sm:right-8 sm:h-10 sm:w-10"/>
      <div className="absolute bottom-6 left-7 flex flex-wrap gap-2 sm:bottom-10 sm:left-10"><span className="rounded-full border border-white/30 bg-black/25 px-4 py-2 font-mono text-xs uppercase tracking-wider text-white backdrop-blur">Case file</span>{study.industry && <span className="rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#252832]">{clean(study.industry)}</span>}</div>
    </div>
  </motion.div>;
}

export default function CaseStudyDetail({ slug }) {
  const study = useMemo(() => arr(caseStudies).find((s) => s?.slug === slug), [slug]);
  if (!study) return <main className="min-h-screen bg-[#f7f7f5] px-6 py-32 text-center"><h1 className="text-3xl font-bold">Case study not found</h1><Link className="mt-6 inline-flex text-[#ff6700]" href="/case-studies">Back to case studies</Link></main>;

  const title = clean(study.title);
  const overview = clean(study.shortDescription || study.description || study.excerpt || study.cherryDescription);
  const cases = challengeItems(study);
  const scope = arr(study.scopeOfWork);
  const results = arr(study.results || study.outcomes || study.keyResults || study.metrics);

  return <main className="overflow-hidden bg-[#f7f7f5] text-[#252832]">
    {/* HERO */}
    <section className="relative overflow-hidden pb-12 pt-32 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 opacity-[.45]" style={{backgroundImage:"linear-gradient(rgba(115,115,115,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(115,115,115,.07) 1px,transparent 1px)",backgroundSize:"60px 60px",maskImage:"radial-gradient(ellipse at center,black 35%,transparent 80%)"}} />
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#ff6700]/10 blur-[120px]" />
      {/* back link */}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <Link href="/case-studies" className="inline-flex items-center gap-2 text-sm font-semibold text-[#69707b] transition hover:text-[#ff6700]"><FiArrowLeft/> All case studies</Link>
      </div>

      {/* IMAGE — ab sabse upar */}
      <ImageHero study={study}/>

      {/* TITLE + CONTENT — image ke niche */}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <motion.div variants={reveal} initial="hidden" animate="show" className="mx-auto mt-14 max-w-5xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white/80 px-4 py-2 font-mono text-[11px] uppercase tracking-[.25em] text-[#737780] shadow-sm"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500"/> Everence · Case File</div>
          <h1 className="mt-7 text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3rem]">{title}</h1>
          {study.industry && <p className="mt-5 text-sm font-semibold uppercase tracking-[.18em] text-[#737780]">{clean(study.industry)}</p>}
          {overview && <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-[#626875]">{overview}</p>}
        </motion.div>
      </div>
    </section>

    {/* OVERVIEW */}
    {overview && <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20"><motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{once:true,amount:.15}} className="grid gap-10 rounded-[28px] border border-gray-200 bg-white p-7 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-14"><div className="lg:col-span-4"><p className="font-mono text-xs uppercase tracking-[.28em] text-[#ff6700]">01 / Overview</p><h2 className="mt-4 text-3xl font-bold">The situation</h2></div><div className="lg:col-span-8"><p className="text-lg leading-[1.9] text-[#626875]">{overview}</p></div></motion.div></section>}

    {/* CHALLENGE / RESPONSE */}
    {cases.length > 0 && <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-6 lg:pb-28"><SectionHeading eyebrow="02 / Investigation" title="Challenge & response" text="A structured view of the issues encountered and the response undertaken."/><div className="grid gap-6 lg:grid-cols-2">
      {cases.map((item,i)=>{const challengeTitle=textOf(item,["problemTitle","category","challengeTitle","title"])||`Challenge ${i+1}`;const challenge=textOf(item,["problemDescription","problem","challenge","description"]);const solutionTitle=textOf(item,["solutionTitle"])||"Our response";const solution=textOf(item,["solutionDescription","solution","response"]);return <motion.article key={i} variants={reveal} initial="hidden" whileInView="show" viewport={{once:true,amount:.12}} className="overflow-hidden rounded-[26px] border border-gray-200 bg-white shadow-sm"><div className="flex items-center gap-3 border-b border-gray-100 px-6 py-5"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ff6700]/10 text-xl text-[#ff6700]"><FiTarget/></span><div><p className="font-mono text-[11px] uppercase tracking-[.2em] text-[#ff6700]">Issue {String(i+1).padStart(2,"0")}</p><h3 className="font-bold text-[#252832]">{challengeTitle}</h3></div></div><div className="p-6 sm:p-7"><p className="text-xs font-semibold uppercase tracking-wider text-[#8a9099]">The challenge</p>{challenge&&<p className="mt-3 leading-relaxed text-[#626875]">{challenge}</p>}{solution&&<div className="mt-7 rounded-2xl bg-[#f7f7f5] p-5"><div className="flex items-center gap-2 text-sm font-semibold text-[#252832]"><FiCheckCircle className="text-[#ff6700]"/>{solutionTitle}</div><p className="mt-3 leading-relaxed text-[#626875]">{solution}</p></div>}</div></motion.article>})}
    </div></section>}

    {/* SCOPE */}
    {scope.length > 0 && <section className="bg-[#15171c] py-20 text-white lg:py-24"><div className="mx-auto max-w-7xl px-5 sm:px-6"><SectionHeading eyebrow="03 / Scope" title="What we worked on" text="The key areas covered during this engagement."/><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{scope.map((item,i)=>{const label=typeof item === "string" ? item : textOf(item,["title","name","label","service"])||JSON.stringify(item);const desc=typeof item === "object"?textOf(item,["description","details","content"]):"";return <motion.div key={i} variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}} className="rounded-2xl border border-white/10 bg-white/[.04] p-6 transition hover:border-[#ff6700]/50 hover:bg-white/[.07]"><div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ff6700] text-white"><FiLayers/></span><span className="font-mono text-2xl text-white/20">{String(i+1).padStart(2,"0")}</span></div><h3 className="mt-5 text-lg font-semibold">{label}</h3>{desc&&<p className="mt-3 text-sm leading-relaxed text-white/60">{desc}</p>}</motion.div>})}</div></div></section>}

    {/* RESULTS, optional */}
    {results.length>0 && <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6"><SectionHeading eyebrow="04 / Outcomes" title="Results & outcomes"/><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{results.map((r,i)=>{const label=typeof r === "string"?r:textOf(r,["label","title","name","metric"]);const value=typeof r === "object"?textOf(r,["value","result","number"]):"";return <div key={i} className="rounded-2xl border border-gray-200 bg-white p-6"><FiActivity className="text-2xl text-[#ff6700]"/><p className="mt-4 text-2xl font-bold">{value||label}</p>{value&&<p className="mt-2 text-sm text-[#737780]">{label}</p>}</div>})}</div></section>}

    {/* CTA */}
    <section className="px-5 pb-20 sm:px-6 lg:pb-28"><motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}} className="relative mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[32px] bg-gradient-to-br from-[#ff6700] via-[#f25c0a] to-[#d94a19] p-8 text-white sm:p-12 lg:grid-cols-12 lg:items-center"><div className="pointer-events-none absolute inset-0 opacity-15" style={{backgroundImage:"radial-gradient(circle at 1px 1px,white 1px,transparent 0)",backgroundSize:"22px 22px"}}/><FiShield className="pointer-events-none absolute -bottom-16 -right-8 text-[240px] text-white/10"/><div className="relative lg:col-span-8"><p className="font-mono text-xs uppercase tracking-[.28em] text-white/75">Need help with a similar situation?</p><h2 className="mt-4 text-3xl font-bold sm:text-5xl">Let’s open a file.</h2><p className="mt-4 max-w-xl text-white/85">Talk to Everence’s digital forensics and cybersecurity specialists.</p></div><div className="relative lg:col-span-4"><Link href="/contact" className="group flex items-center justify-between rounded-full bg-white py-2 pl-7 pr-2 font-semibold text-[#252832] transition hover:scale-[1.02]">Talk to an expert<span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ff6700] text-white transition group-hover:rotate-45"><FiArrowUpRight/></span></Link><Link href="/emergency" className="mt-4 flex justify-center rounded-full border border-white/60 px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-[#d94a19]">Report an active incident</Link></div></motion.div></section>
  </main>;
}