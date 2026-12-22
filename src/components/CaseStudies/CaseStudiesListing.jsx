"use client";

/* =========================================================
   EVERENCE — CASE STUDIES LISTING (v2 "Case Files")
   Location: src/components/CaseStudies/CaseStudiesListing.jsx
========================================================= */

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  animate,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiSearch,
  FiX,
  FiShield,
  FiGrid,
  FiList,
  FiEye,
  FiLock,
  FiCheckCircle,
  FiCrosshair,
} from "react-icons/fi";

/* =========================================================
   BRAND
========================================================= */

const ORANGE = "#ff6700";

/* =========================================================
   HELPERS
========================================================= */

const clean = (v = "") => String(v || "").replace(/\s+/g, " ").trim();

const truncate = (text = "", max = 160) => {
  const t = clean(text);
  if (t.length <= max) return t;
  return t.slice(0, max).replace(/\s+\S*$/, "") + "…";
};

const getImage = (s) =>
  s?.cardImage || s?.thumbnail || s?.topImage || s?.image || "";

const getChallenge = (s) =>
  clean(
    s?.caseFlow?.[0]?.problemDescription ||
      s?.categoryWiseCaseStudy?.[0]?.problem ||
      ""
  );

const getChallengeTitle = (s) =>
  clean(
    s?.caseFlow?.[0]?.problemTitle ||
      s?.categoryWiseCaseStudy?.[0]?.category ||
      "The Challenge"
  );

const getSolution = (s) =>
  clean(
    s?.caseFlow?.[0]?.solutionDescription ||
      s?.categoryWiseCaseStudy?.[0]?.solution ||
      s?.cherryDescription ||
      ""
  );

const getSolutionTitle = (s) =>
  clean(s?.caseFlow?.[0]?.solutionTitle || "Our Response");

const getExcerpt = (s, max = 160) =>
  truncate(
    s?.shortDescription ||
      s?.description ||
      s?.excerpt ||
      getChallenge(s) ||
      s?.cherryDescription ||
      "",
    max
  );

const getChallengeCount = (s) =>
  (Array.isArray(s?.caseFlow) ? s.caseFlow.length : 0) +
  (Array.isArray(s?.categoryWiseCaseStudy) ? s.categoryWiseCaseStudy.length : 0);

const getScopeCount = (s) =>
  Array.isArray(s?.scopeOfWork) ? s.scopeOfWork.length : 0;

const caseId = (n) => `EV-${String(n).padStart(3, "0")}`;

/* =========================================================
   ANIMATION PRESETS
========================================================= */

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: EASE },
  }),
};

/* =========================================================
   SMALL BUILDING BLOCKS
========================================================= */

/* Animated number counter */
function Counter({ value = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{n}</span>;
}

/* Image with branded fallback */
function CoverImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1b1d22] via-[#2a2d34] to-[#ff6700] ${className}`}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <FiShield className="relative text-5xl text-white/80" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

/* Forensic scanner corner brackets */
function Brackets({ className = "", size = "h-5 w-5" }) {
  const base = `pointer-events-none absolute ${size} border-[#ff6700] transition-all duration-500`;
  return (
    <>
      <span className={`${base} left-3 top-3 border-l-2 border-t-2 ${className}`} />
      <span className={`${base} right-3 top-3 border-r-2 border-t-2 ${className}`} />
      <span className={`${base} bottom-3 left-3 border-b-2 border-l-2 ${className}`} />
      <span className={`${base} bottom-3 right-3 border-b-2 border-r-2 ${className}`} />
    </>
  );
}

/* Moving scan line */
function ScanLine({ className = "" }) {
  return (
    <span
      className={`ev-scan pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#ff6700] to-transparent shadow-[0_0_18px_4px_rgba(255,103,0,0.45)] ${className}`}
    />
  );
}

/* =========================================================
   HERO
========================================================= */

function Hero({ stats, industries }) {
  return (
    <section className="relative overflow-hidden pb-0 pt-36 sm:pt-40">
      {/* Background video (same as rest of website) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        src="/coursesBgImages/abtf2.mp4"
      />
      <div className="absolute inset-0 bg-white/[0.92]" />

      {/* blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(117,115,115,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(117,115,115,.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 40%, transparent 100%)",
        }}
      />
      <div className="pointer-events-none absolute -right-32 top-10 h-[520px] w-[520px] rounded-full bg-[#ff6700]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* breadcrumb + file tag */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex flex-wrap items-center justify-between gap-4"
        >
          {/* <nav className="flex items-center gap-2 text-sm text-[#757373]">
            <Link href="/home" className="transition hover:text-[#ff6700]">
              Home
            </Link>
            <span className="text-gray-300">/</span>
            <span className="font-semibold text-gray-800">Case Studies</span>
          </nav> */}

          <span className="hidden items-center gap-2 rounded-full border border-gray-200 bg-white/70 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-[#757373] backdrop-blur sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Archive · Declassified for public view
          </span>
        </motion.div>

        <div className="mt-12 grid items-end gap-14 lg:grid-cols-12">
          {/* headline */}
          <div className="lg:col-span-7">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mb-5 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.35em] text-[#ff6700]"
            >
              <span className="h-px w-10 bg-[#ff6700]" />
              Case Files
            </motion.p>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="text-[2.6rem] font-bold leading-[1.02] tracking-tight text-[#2b2b2b] sm:text-6xl lg:text-[5.2rem]"
            >
              Evidence over
              <br />
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-[#ff6700] via-[#ff7f2a] to-[#db4618] bg-clip-text text-transparent">
                  assumption.
                </span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.9, duration: 0.9, ease: EASE }}
                  className="absolute -bottom-1 left-0 h-3 w-full origin-left rounded-full bg-[#ff6700]/15"
                />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-8 max-w-xl text-lg leading-relaxed text-[#5f5f5f]"
            >
              Inside real Everence engagements: fraud uncovered, breaches
              contained, evidence preserved and leadership given clarity when
              it mattered most.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href="#case-files"
                className="group inline-flex items-center gap-3 rounded-full bg-[#ff6700] px-7 py-3.5 font-semibold text-white shadow-[0_12px_30px_-8px_rgba(255,103,0,0.6)] transition hover:bg-[#db4618]"
              >
                Explore the files
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
              <Link
                href="/emergency"
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white/70 px-7 py-3.5 font-semibold text-[#2b2b2b] backdrop-blur transition hover:border-[#db4618] hover:text-[#db4618]"
              >
                Facing an incident now?
              </Link>
            </motion.div>
          </div>

          {/* stats panel */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-gray-200 bg-white/80 p-8 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)] backdrop-blur-xl">
              <ScanLine />
              <Brackets size="h-4 w-4" />

              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#757373]">
                Engagement summary
              </p>

              <div className="mt-6 space-y-6">
                {stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={`flex items-end justify-between ${
                      i < stats.length - 1 ? "border-b border-dashed border-gray-200 pb-6" : ""
                    }`}
                  >
                    <span className="text-sm font-medium uppercase tracking-wider text-[#757373]">
                      {s.label}
                    </span>
                    <span className="text-5xl font-bold leading-none text-[#2b2b2b]">
                      <Counter value={s.value} />
                      <span className="text-[#ff6700]">{s.suffix}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* industries marquee */}
      {industries.length > 0 && (
        <div className="relative mt-20 border-y border-gray-200 bg-white/70 py-5 backdrop-blur">
          <div className="ev-marquee flex w-max gap-12">
            {[...industries, ...industries, ...industries, ...industries].map((ind, i) => (
              <span
                key={`${ind}-${i}`}
                className="flex items-center gap-12 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.25em] text-[#757373]"
              >
                {ind}
                <FiCrosshair className="text-[#ff6700]" />
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/* =========================================================
   SPOTLIGHT (featured case)
========================================================= */

function Spotlight({ study, number }) {
  const [tab, setTab] = useState("challenge");
  const challenge = getChallenge(study);
  const solution = getSolution(study);
  const hasTabs = challenge || solution;

  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className="mx-auto max-w-7xl px-6 pt-24"
    >
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.35em] text-[#ff6700]">
            Spotlight
          </p>
          <h2 className="mt-3 text-3xl font-bold text-[#2b2b2b] sm:text-4xl">
            The case that defines us
          </h2>
        </div>
        <span className="hidden font-mono text-sm text-[#757373] sm:block">
          FILE {caseId(number)}
        </span>
      </div>

      <div className="group relative grid overflow-hidden rounded-[32px] bg-[#111214] shadow-[0_40px_100px_-40px_rgba(0,0,0,0.6)] lg:grid-cols-12">
        {/* image side */}
        <Link
          href={`/case-studies/${study.slug}`}
          className="relative block min-h-[320px] overflow-hidden lg:col-span-6 lg:min-h-[560px]"
          aria-label={`Open case study: ${clean(study.title)}`}
        >
          <CoverImage
            src={getImage(study)}
            alt={clean(study.title)}
            className="absolute inset-0 h-full w-full object-cover grayscale-[60%] transition duration-[1.4s] ease-out group-hover:scale-105 group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111214] via-[#111214]/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#111214]" />
          <ScanLine />
          <Brackets size="h-7 w-7" className="opacity-80" />

          {/* stamp */}
          <span className="absolute bottom-8 left-8 -rotate-6 rounded-md border-2 border-[#ff6700] px-4 py-1.5 font-mono text-sm font-bold uppercase tracking-[0.3em] text-[#ff6700] backdrop-blur-sm">
            Resolved
          </span>
        </Link>

        {/* content side */}
        <div className="relative flex flex-col justify-center p-8 sm:p-12 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em]">
            <span className="text-[#ff8a3d]">{caseId(number)}</span>
            {clean(study.industry) && (
              <>
                <span className="text-white/20">/</span>
                <span className="text-white/60">{clean(study.industry)}</span>
              </>
            )}
          </div>

          <h3 className="mt-5 text-3xl font-bold leading-tight text-white lg:text-[2.6rem]">
            {clean(study.title)}
          </h3>

          {hasTabs && (
            <>
              {/* tabs */}
              <div className="mt-8 inline-flex w-fit rounded-full border border-white/10 bg-white/5 p-1">
                {[
                  { id: "challenge", label: "The Challenge", show: !!challenge },
                  { id: "solution", label: "Our Response", show: !!solution },
                ]
                  .filter((t) => t.show)
                  .map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id)}
                      className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                        tab === t.id ? "text-white" : "text-white/50 hover:text-white"
                      }`}
                    >
                      {tab === t.id && (
                        <motion.span
                          layoutId="spot-tab"
                          className="absolute inset-0 rounded-full bg-[#ff6700]"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative">{t.label}</span>
                    </button>
                  ))}
              </div>

              <div className="relative mt-6 min-h-[150px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <p className="text-base font-semibold text-white/90">
                      {tab === "challenge"
                        ? getChallengeTitle(study)
                        : getSolutionTitle(study)}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/60">
                      {truncate(tab === "challenge" ? challenge : solution, 280)}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </>
          )}

          {/* metrics */}
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-8">
            <div>
              <p className="text-3xl font-bold text-white">
                {getChallengeCount(study) || 1}
                <span className="text-[#ff6700]">+</span>
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-white/50">
                Challenges solved
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">
                {getScopeCount(study) || 1}
                <span className="text-[#ff6700]">+</span>
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-white/50">
                Scope areas
              </p>
            </div>
          </div>

          <Link
            href={`/case-studies/${study.slug}`}
            className="group/btn mt-10 inline-flex w-fit items-center gap-4 rounded-full bg-white py-2 pl-7 pr-2 font-semibold text-[#111214] transition hover:bg-[#ff6700] hover:text-white"
          >
            Open full case file
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff6700] text-white transition group-hover/btn:rotate-45 group-hover/btn:bg-white group-hover/btn:text-[#ff6700]">
              <FiArrowUpRight className="text-lg" />
            </span>
          </Link>
        </div>
      </div>
    </motion.section>
  );
}

/* =========================================================
   GRID VIEW — dossier cards
========================================================= */

function DossierCard({ study, number, index }) {
  return (
    <motion.article
      layout
      variants={fadeUp}
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      custom={index % 6}
      className="group relative flex flex-col rounded-[26px] border border-gray-200 bg-white p-3 transition-all duration-500 hover:-translate-y-2 hover:border-[#ff6700]/40 hover:shadow-[0_30px_70px_-25px_rgba(255,103,0,0.35)]"
    >
      {/* file header */}
      <div className="flex items-center justify-between px-3 pb-3 pt-1 font-mono text-[11px] uppercase tracking-[0.2em]">
        <span className="text-[#757373]">
          Case file · <span className="font-bold text-[#2b2b2b]">{caseId(number)}</span>
        </span>
        <span className="flex items-center gap-1.5 text-emerald-600">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Resolved
        </span>
      </div>

      {/* image */}
      <Link
        href={`/case-studies/${study.slug}`}
        className="relative block h-56 overflow-hidden rounded-[20px]"
        aria-label={`Open case study: ${clean(study.title)}`}
      >
        <CoverImage
          src={getImage(study)}
          alt={clean(study.title)}
          className="h-full w-full object-cover grayscale transition duration-700 ease-out group-hover:scale-110 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <Brackets className="scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100" />
        <ScanLine className="opacity-0 group-hover:opacity-100" />

        {clean(study.industry) && (
          <span className="absolute bottom-4 left-4 max-w-[80%] truncate rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2b2b2b] backdrop-blur">
            {clean(study.industry)}
          </span>
        )}
      </Link>

      {/* body */}
      <div className="flex flex-1 flex-col px-3 pb-3 pt-6">
        <h3 className="text-xl font-bold leading-snug text-[#2b2b2b] transition-colors group-hover:text-[#ff6700]">
          <Link href={`/case-studies/${study.slug}`}>{clean(study.title)}</Link>
        </h3>

        {getExcerpt(study) && (
          <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-[#6b6b6b]">
            {getExcerpt(study)}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between pt-6">
          <div className="flex gap-5">
            <div>
              <p className="text-lg font-bold text-[#2b2b2b]">
                {getChallengeCount(study) || 1}
              </p>
              <p className="text-[11px] uppercase tracking-wider text-[#757373]">
                Challenges
              </p>
            </div>
            {getScopeCount(study) > 0 && (
              <div>
                <p className="text-lg font-bold text-[#2b2b2b]">
                  {getScopeCount(study)}
                </p>
                <p className="text-[11px] uppercase tracking-wider text-[#757373]">
                  Scope areas
                </p>
              </div>
            )}
          </div>

          <Link
            href={`/case-studies/${study.slug}`}
            aria-label={`Open ${clean(study.title)}`}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 text-[#2b2b2b] transition-all duration-500 group-hover:rotate-45 group-hover:border-[#ff6700] group-hover:bg-[#ff6700] group-hover:text-white"
          >
            <FiArrowUpRight className="text-xl" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

/* =========================================================
   INDEX VIEW — editorial list with cursor image preview
========================================================= */

function IndexView({ items, numberOf }) {
  const [hovered, setHovered] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });

  const onMove = (e) => {
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <div onMouseMove={onMove} onMouseLeave={() => setHovered(null)} className="relative">
      {/* header row */}
      <div className="hidden grid-cols-12 gap-6 border-b border-gray-300 pb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-[#757373] md:grid">
        <span className="col-span-1">File</span>
        <span className="col-span-6">Case</span>
        <span className="col-span-3">Industry</span>
        <span className="col-span-2 text-right">Status</span>
      </div>

      <ul>
        <AnimatePresence mode="popLayout">
          {items.map((study, i) => (
            <motion.li
              key={study.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: i * 0.04, duration: 0.5, ease: EASE } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              onMouseEnter={() => setHovered(study)}
            >
              <Link
                href={`/case-studies/${study.slug}`}
                className="group relative grid grid-cols-12 items-center gap-4 border-b border-gray-200 py-7 md:gap-6 md:py-9"
              >
                {/* hover fill */}
                <span className="absolute inset-0 -z-0 origin-bottom scale-y-0 bg-gradient-to-r from-[#ff6700]/[0.06] to-transparent transition-transform duration-500 ease-out group-hover:scale-y-100" />

                <span className="relative col-span-2 font-mono text-sm text-[#757373] transition-colors group-hover:text-[#ff6700] md:col-span-1">
                  {caseId(numberOf(study))}
                </span>

                <span className="relative col-span-10 md:col-span-6">
                  <span className="block text-xl font-bold leading-snug text-[#2b2b2b] transition-all duration-500 group-hover:translate-x-3 group-hover:text-[#ff6700] sm:text-2xl lg:text-[1.75rem]">
                    {clean(study.title)}
                  </span>
                  <span className="mt-2 block text-sm text-[#757373] md:hidden">
                    {clean(study.industry)}
                  </span>
                </span>

                <span className="relative col-span-3 hidden text-sm font-medium text-[#5f5f5f] md:block">
                  {clean(study.industry) || "—"}
                </span>

                <span className="relative col-span-2 hidden items-center justify-end gap-4 md:flex">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-600">
                    Resolved
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 transition-all duration-500 group-hover:rotate-45 group-hover:border-[#ff6700] group-hover:bg-[#ff6700] group-hover:text-white">
                    <FiArrowUpRight />
                  </span>
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {/* floating cursor preview (desktop only) */}
      <motion.div
        style={{ left: sx, top: sy }}
        className="pointer-events-none fixed z-40 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              key={hovered.slug}
              initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="relative h-[220px] w-[320px] overflow-hidden rounded-2xl border-4 border-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.45)]"
            >
              <CoverImage
                src={getImage(hovered)}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-3 left-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white">
                {caseId(numberOf(hovered))} · View file →
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* =========================================================
   METHODOLOGY STRIP
========================================================= */

const METHOD = [
  { icon: FiEye, title: "Detect", text: "Rapid triage to understand what happened and what needs attention first." },
  { icon: FiLock, title: "Preserve", text: "Forensically sound evidence handling that stands up to legal scrutiny." },
  { icon: FiSearch, title: "Investigate", text: "Device, cloud and communication analysis to trace the full story." },
  { icon: FiCheckCircle, title: "Resolve", text: "Clear findings, containment and controls that prevent recurrence." },
];

function Methodology() {
  return (
    <section className="relative overflow-hidden bg-[#111214] py-24 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-[#ff6700]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.35em] text-[#ff8a3d]">
            How every case is handled
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">
            One method. Every engagement.
          </h2>
        </motion.div>

        <div className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* connector line */}
          <span className="absolute left-0 right-0 top-[38px] hidden h-px bg-gradient-to-r from-transparent via-[#ff6700]/50 to-transparent lg:block" />

          {METHOD.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i}
                className="group relative rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur transition duration-500 hover:border-[#ff6700]/50 hover:bg-white/[0.06]"
              >
                <div className="flex items-center justify-between">
                  <span className="relative flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-[#ff6700] text-2xl text-white shadow-[0_0_30px_rgba(255,103,0,0.45)]">
                    <Icon />
                  </span>
                  <span className="font-mono text-4xl font-bold text-white/10 transition group-hover:text-[#ff6700]/40">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-7 text-xl font-bold">{m.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/55">{m.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   MAIN
========================================================= */

export default function CaseStudiesListing({ studies = [] }) {
  const [query, setQuery] = useState("");
  const [activeIndustry, setActiveIndustry] = useState("All");
  const [view, setView] = useState("grid");

  const list = useMemo(
    () => (Array.isArray(studies) ? studies.filter((s) => s?.slug) : []),
    [studies]
  );

  /* stable file number per case (based on JSON order) */
  const numberMap = useMemo(() => {
    const m = new Map();
    list.forEach((s, i) => m.set(s.slug, i + 1));
    return m;
  }, [list]);
  const numberOf = (s) => numberMap.get(s.slug) || 0;

  /* display order: latest first (JSON ka last item = latest, e.g. EV-007 sabse upar) */
  const ordered = useMemo(() => [...list].reverse(), [list]);

  const industries = useMemo(() => {
    const set = new Set(ordered.map((s) => clean(s.industry)).filter(Boolean));
    return Array.from(set);
  }, [ordered]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ordered.filter((s) => {
      if (activeIndustry !== "All" && clean(s.industry) !== activeIndustry) return false;
      if (!q) return true;
      return [s.title, s.industry, getExcerpt(s, 400)]
        .map((x) => clean(x).toLowerCase())
        .join(" ")
        .includes(q);
    });
  }, [ordered, query, activeIndustry]);

  /* Spotlight = latest case study */
  const featured = ordered[0];
  const isFiltering = query.trim() !== "" || activeIndustry !== "All";

  const stats = [
    { label: "Case files", value: list.length, suffix: "+" },
    { label: "Industries", value: industries.length, suffix: "+" },
    {
      label: "Challenges solved",
      value: list.reduce((sum, s) => sum + getChallengeCount(s), 0),
      suffix: "+",
    },
  ];

  const resetFilters = () => {
    setQuery("");
    setActiveIndustry("All");
  };

  return (
    <main className="bg-[#f7f7f5] text-[#2b2b2b]">
      <Hero stats={stats} industries={industries} />

      {featured && <Spotlight study={featured} number={numberOf(featured)} />}

      {/* ================= ARCHIVE ================= */}
      <section id="case-files" className="scroll-mt-28 pt-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-wrap items-end justify-between gap-6"
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.35em] text-[#ff6700]">
                The archive
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-5xl">
                All case files
                <span className="ml-3 align-top font-mono text-lg text-[#757373]">
                  ({String(filtered.length).padStart(2, "0")})
                </span>
              </h2>
            </div>

            {/* view toggle */}
            <div className="inline-flex rounded-full border border-gray-200 bg-white p-1 shadow-sm">
              {[
                { id: "grid", icon: FiGrid, label: "Grid" },
                { id: "index", icon: FiList, label: "Index" },
              ].map((v) => {
                const Icon = v.icon;
                const active = view === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setView(v.id)}
                    aria-pressed={active}
                    className={`relative flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                      active ? "text-white" : "text-[#757373] hover:text-[#2b2b2b]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="view-pill"
                        className="absolute inset-0 rounded-full bg-[#2b2b2b]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <Icon className="relative" />
                    <span className="relative">{v.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* sticky filter bar */}
        <div className="sticky top-[84px] z-30 mt-10">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white/85 p-2 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.2)] backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
              <div className="ev-noscroll flex gap-1 overflow-x-auto">
                {["All", ...industries].map((ind) => {
                  const active = ind === activeIndustry;
                  return (
                    <button
                      key={ind}
                      type="button"
                      onClick={() => setActiveIndustry(ind)}
                      className={`relative whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                        active ? "text-white" : "text-[#5f5f5f] hover:text-[#ff6700]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="ind-pill"
                          className="absolute inset-0 rounded-xl bg-[#ff6700] shadow-[0_8px_20px_-6px_rgba(255,103,0,0.6)]"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="relative">{ind}</span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#757373]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search case files…"
                  aria-label="Search case studies"
                  className="w-full rounded-xl border border-transparent bg-[#f4f4f2] py-2.5 pl-11 pr-10 text-sm outline-none transition focus:border-[#ff6700] focus:bg-white focus:ring-4 focus:ring-orange-100"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#757373] hover:bg-gray-200"
                  >
                    <FiX />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* results */}
        <div className="mx-auto max-w-7xl px-6 pb-28 pt-12">
          {isFiltering && filtered.length > 0 && (
            <p className="mb-8 text-sm text-[#757373]">
              Showing <b className="text-[#2b2b2b]">{filtered.length}</b>{" "}
              {filtered.length === 1 ? "file" : "files"}
              {activeIndustry !== "All" && (
                <> in <b className="text-[#2b2b2b]">{activeIndustry}</b></>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="ml-3 font-semibold text-[#ff6700] hover:underline"
              >
                Clear
              </button>
            </p>
          )}

          {filtered.length > 0 && view === "grid" && (
            <motion.div layout className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((s, i) => (
                  <DossierCard key={s.slug} study={s} number={numberOf(s)} index={i} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {filtered.length > 0 && view === "index" && (
            <IndexView items={filtered} numberOf={numberOf} />
          )}

          {filtered.length === 0 && (
            <div className="relative overflow-hidden rounded-[28px] border border-dashed border-gray-300 bg-white py-24 text-center">
              <Brackets size="h-6 w-6" />
              <FiSearch className="mx-auto text-4xl text-[#ff6700]" />
              <h3 className="mt-5 text-2xl font-bold">No matching files</h3>
              <p className="mt-2 text-[#757373]">
                Try another keyword or choose a different industry.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-7 rounded-full bg-[#ff6700] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#db4618]"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      <Methodology />

      {/* ================= CTA ================= */}
      <section className="px-6 py-24">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[36px] bg-gradient-to-br from-[#ff6700] via-[#f25c0a] to-[#db4618] p-10 sm:p-16 lg:grid-cols-12"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "22px 22px",
            }}
          />
          <FiShield className="pointer-events-none absolute -bottom-16 -right-10 text-[280px] text-white/10" />

          <div className="relative lg:col-span-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.35em] text-white/80">
              Your case could be next
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-5xl">
              Facing something similar?
              <br />
              Let&apos;s open a file.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/85">
              Speak with our forensic and cybersecurity specialists. Every
              conversation is confidential.
            </p>
          </div>

          <div className="relative flex flex-col gap-4 lg:col-span-4">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-between gap-4 rounded-full bg-white py-2 pl-7 pr-2 font-semibold text-[#2b2b2b] shadow-xl transition hover:scale-[1.02]"
            >
              Talk to an expert
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ff6700] text-white transition group-hover:rotate-45">
                <FiArrowUpRight />
              </span>
            </Link>
            <Link
              href="/emergency"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/60 px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-[#db4618]"
            >
              Report an active incident
            </Link>
          </div>
        </motion.div>
      </section>

      {/* local styles */}
      <style>{`
        .ev-noscroll::-webkit-scrollbar { display: none; }
        .ev-noscroll { -ms-overflow-style: none; scrollbar-width: none; }

        @keyframes evScan {
          0%   { top: 0%;   opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .ev-scan { animation: evScan 3.2s ease-in-out infinite; }

        @keyframes evMarquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .ev-marquee { animation: evMarquee 40s linear infinite; }
        .ev-marquee:hover { animation-play-state: paused; }

        @media (prefers-reduced-motion: reduce) {
          .ev-scan, .ev-marquee { animation: none; }
        }
      `}</style>
    </main>
  );
}