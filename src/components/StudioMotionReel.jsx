import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Megaphone,
  MousePointer2,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
} from "lucide-react";
import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  EdgesGeometry,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  TorusGeometry,
  WebGLRenderer,
} from "three";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/shadcn-card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const REEL_SCENES = [
  {
    id: "software",
    tab: "01 · Software Dev",
    shortTab: "Software",
    badge: "Software Engineering",
    title: "Scalable Web Platforms, APIs & Mobile Apps",
    metricLabel: "Apps & Platforms",
    metricValue: "200+ Live",
    secondaryLabel: "System Uptime",
    secondaryValue: "99.98% SLA",
    href: "/services/web-development",
    highlights: ["React & Next.js", "Custom Cloud APIs", "iOS & Android Apps"],
  },
  {
    id: "uiux",
    tab: "02 · UI & UX Design",
    shortTab: "UI & UX",
    badge: "Product & UI/UX Studio",
    title: "Human-Centered Interfaces & Design Systems",
    metricLabel: "Experience Score",
    metricValue: "99 / 100",
    secondaryLabel: "Design Craft",
    secondaryValue: "Figma → Code",
    href: "/services/ui-ux",
    highlights: ["Interactive Prototypes", "Design Tokens", "Conversion UX"],
  },
  {
    id: "marketing",
    tab: "03 · Digital Marketing",
    shortTab: "Marketing",
    badge: "Digital Growth Engine",
    title: "SEO, Social Media, Meta & Google Campaigns",
    metricLabel: "Meta Ads ROAS",
    metricValue: "3.5x",
    secondaryLabel: "Organic Growth",
    secondaryValue: "+120% Traffic",
    href: "/services/digital-marketing/seo",
    highlights: ["Technical SEO", "Performance Ads", "Lead Funnels"],
  },
];

/**
 * Three.js WebGL 3D Motion Backdrop (Software Core, UI/UX Artboard Prism, Digital Marketing Orbital Network)
 * with graceful 3D-projected Canvas2D fallback so it renders reliably after production build.
 */
function ReelThreeTechCanvas({ sceneIndex, pointerTilt }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  pointerRef.current = pointerTilt;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    let animId = null;
    let disposed = false;

    const setupFallback2D = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return () => {};

      let width = 0;
      let height = 0;
      let angle = sceneIndex * 1.1;

      const resize = () => {
        const parent = canvas.parentElement;
        if (!parent) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = parent.clientWidth;
        height = parent.clientHeight;
        canvas.width = Math.max(1, width * dpr);
        canvas.height = Math.max(1, height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();

      const draw = () => {
        if (disposed) return;
        ctx.clearRect(0, 0, width, height);

        const cx = width * 0.72;
        const cy = height * 0.52;
        const r = Math.min(width, height) * 0.34;

        ctx.save();
        ctx.strokeStyle = "rgba(204, 251, 241, 0.28)";
        ctx.lineWidth = 1.25;

        // Rotating 3D-projected orbital rings & vertices
        for (let ring = 0; ring < 3; ring++) {
          ctx.beginPath();
          const rx = r * (0.65 + ring * 0.25);
          const ry = rx * (0.35 + 0.25 * Math.sin(angle + ring));
          ctx.ellipse(cx, cy, rx, Math.abs(ry), angle * (ring % 2 === 0 ? 0.5 : -0.4), 0, Math.PI * 2);
          ctx.stroke();
        }

        // Subtle tech grid lines
        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = 1;
        const step = 36;
        for (let x = 0; x < width; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        ctx.restore();

        angle += 0.014;
        if (!prefersReducedMotion) animId = requestAnimationFrame(draw);
      };

      draw();
      const observer = new ResizeObserver(resize);
      if (canvas.parentElement) observer.observe(canvas.parentElement);

      return () => {
        disposed = true;
        if (animId) cancelAnimationFrame(animId);
        observer.disconnect();
      };
    };

    try {
      const parent = canvas.parentElement;
      const initW = parent?.clientWidth || 520;
      const initH = parent?.clientHeight || 290;

      const renderer = new WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(initW, initH, false);

      const scene = new Scene();
      const camera = new PerspectiveCamera(45, initW / Math.max(1, initH), 0.1, 100);
      camera.position.set(0, 0.4, 7.6);

      const disposables = [];
      const heroGroup = new Group();
      heroGroup.position.set(1.65, -0.05, 0);
      scene.add(heroGroup);

      // Build distinct 3D spatial centerpiece per discipline (zero wave meshes)
      const wireMatPrimary = new LineBasicMaterial({
        color: new Color("#ccfbf1"),
        transparent: true,
        opacity: 0.34,
      });
      const wireMatAccent = new LineBasicMaterial({
        color: new Color("#ffffff"),
        transparent: true,
        opacity: 0.22,
      });
      disposables.push(wireMatPrimary, wireMatAccent);

      let innerObj = null;
      let outerObj = null;

      if (sceneIndex === 0) {
        // Software Engineering: 3D Nested Isometric Architecture Cubes + Core Matrix
        const outerBox = new BoxGeometry(2.55, 2.55, 2.55);
        const innerBox = new BoxGeometry(1.45, 1.45, 1.45);
        const outerEdges = new EdgesGeometry(outerBox);
        const innerEdges = new EdgesGeometry(innerBox);
        outerObj = new LineSegments(outerEdges, wireMatPrimary);
        innerObj = new LineSegments(innerEdges, wireMatAccent);
        disposables.push(outerBox, innerBox, outerEdges, innerEdges);
        heroGroup.add(outerObj, innerObj);
      } else if (sceneIndex === 1) {
        // UI & UX Design: 3D Sculpted Geometric Crystal Prism + Frame Ring
        const outerIco = new IcosahedronGeometry(1.85, 1);
        const innerTorus = new TorusGeometry(2.45, 0.03, 12, 48);
        const outerEdges = new EdgesGeometry(outerIco);
        const innerEdges = new EdgesGeometry(innerTorus);
        outerObj = new LineSegments(outerEdges, wireMatPrimary);
        innerObj = new LineSegments(innerEdges, wireMatAccent);
        disposables.push(outerIco, innerTorus, outerEdges, innerEdges);
        heroGroup.add(outerObj, innerObj);
      } else {
        // Digital Marketing: 3D Multi-Axis Orbital Growth Rings + Signal Core
        const torusA = new TorusGeometry(2.25, 0.035, 12, 56);
        const coreIco = new IcosahedronGeometry(1.25, 0);
        const edgesA = new EdgesGeometry(torusA);
        const edgesB = new EdgesGeometry(coreIco);
        outerObj = new LineSegments(edgesA, wireMatPrimary);
        innerObj = new LineSegments(edgesB, wireMatAccent);
        disposables.push(torusA, coreIco, edgesA, edgesB);
        heroGroup.add(outerObj, innerObj);
      }

      // Floating 3D Data Nodes / Sparks across background depth
      const nodeCount = 72;
      const nodePos = new Float32Array(nodeCount * 3);
      for (let i = 0; i < nodeCount; i++) {
        nodePos[i * 3] = (Math.random() - 0.5) * 11;
        nodePos[i * 3 + 1] = (Math.random() - 0.5) * 5.6;
        nodePos[i * 3 + 2] = (Math.random() - 0.5) * 5.0 - 1.2;
      }
      const nodeGeo = new BufferGeometry();
      nodeGeo.setAttribute("position", new BufferAttribute(nodePos, 3));
      const nodeMat = new PointsMaterial({
        color: new Color("#f0fdfa"),
        size: 0.095,
        transparent: true,
        opacity: 0.65,
        blending: AdditiveBlending,
        depthWrite: false,
      });
      const nodeCloud = new Points(nodeGeo, nodeMat);
      disposables.push(nodeGeo, nodeMat);
      scene.add(nodeCloud);

      const handleResize = () => {
        if (!parent || disposed) return;
        const w = parent.clientWidth;
        const h = parent.clientHeight;
        if (w <= 0 || h <= 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        heroGroup.position.x = w < 500 ? 0.85 : 1.65;
      };

      handleResize();
      const observer = new ResizeObserver(handleResize);
      if (parent) observer.observe(parent);

      let t = sceneIndex * 1.4;
      const animate = () => {
        if (disposed) return;

        if (outerObj) {
          outerObj.rotation.x += 0.0045;
          outerObj.rotation.y += 0.0075;
        }
        if (innerObj) {
          innerObj.rotation.x -= 0.0065;
          innerObj.rotation.y += 0.009;
        }
        nodeCloud.rotation.y = Math.sin(t * 0.25) * 0.14;
        nodeCloud.position.y = Math.cos(t * 0.4) * 0.14;

        const targetCamX = pointerRef.current.x * 0.65;
        const targetCamY = 0.4 - pointerRef.current.y * 0.45;
        camera.position.x += (targetCamX - camera.position.x) * 0.07;
        camera.position.y += (targetCamY - camera.position.y) * 0.07;
        camera.lookAt(0.3, 0, 0);

        renderer.render(scene, camera);
        t += 0.02;
        if (!prefersReducedMotion) {
          animId = requestAnimationFrame(animate);
        }
      };

      animate();

      return () => {
        disposed = true;
        if (animId) cancelAnimationFrame(animId);
        observer.disconnect();
        disposables.forEach((d) => d.dispose?.());
        renderer.dispose();
      };
    } catch {
      return setupFallback2D();
    }
  }, [sceneIndex]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-95"
    />
  );
}

/**
 * Tailored animated motion preview inside the viewport matching each discipline:
 * 01 Software Dev (Live CI/Code Pipeline), 02 UI & UX (Interactive Artboard), 03 Marketing (Campaign Funnel).
 */
function DisciplineMotionPreview({ sceneId }) {
  if (sceneId === "software") {
    const codeLines = [
      { label: "build.compile()", status: "OK", width: "86%" },
      { label: "api.gateway.sync()", status: "14ms", width: "94%" },
      { label: "deploy.edgeNodes()", status: "LIVE", width: "100%" },
    ];
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] text-teal-100 mb-1.5">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Terminal className="w-3.5 h-3.5 text-teal-200" />
            <span>Engineering Pipeline</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 text-white font-semibold text-[10px]">
            <Cpu className="w-2.5 h-2.5" />
            <span>Automated</span>
          </span>
        </div>

        {codeLines.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 * idx, duration: 0.35 }}
            className="rounded-lg bg-teal-950/45 border border-white/15 px-2.5 py-1.5"
          >
            <div className="flex items-center justify-between text-[11px] font-mono text-white">
              <span className="truncate">{item.label}</span>
              <span className="text-[10px] font-bold text-teal-200 shrink-0 ml-2">
                {item.status}
              </span>
            </div>
            <div className="mt-1 h-1 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-teal-300 to-white rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                style={{ transformOrigin: "left center", width: item.width }}
                transition={{ delay: 0.15 + idx * 0.12, duration: 0.65, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  if (sceneId === "uiux") {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[11px] text-teal-100">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Layers className="w-3.5 h-3.5 text-teal-200" />
            <span>Interactive Design Canvas</span>
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white/15 text-white font-semibold text-[10px]">
            Auto Layout
          </span>
        </div>

        {/* Live Animated Wireframe Frame + Moving Cursor */}
        <div className="relative rounded-lg bg-teal-950/45 border border-white/20 p-2.5 overflow-hidden">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="w-2 h-2 rounded-full bg-white/80" />
            <span className="w-2 h-2 rounded-full bg-teal-300" />
            <span className="w-12 h-1.5 rounded-full bg-white/25 ml-1" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((cardIdx) => (
              <motion.div
                key={cardIdx}
                animate={{ y: [0, cardIdx === 1 ? -4 : -2, 0] }}
                transition={{
                  duration: 2.2,
                  delay: cardIdx * 0.25,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="rounded-md bg-white/15 border border-white/25 p-2 space-y-1.5"
              >
                <div className="w-5 h-5 rounded bg-gradient-to-br from-white to-teal-200" />
                <div className="h-1.5 w-full rounded bg-white/50" />
                <div className="h-1.5 w-2/3 rounded bg-teal-200/50" />
              </motion.div>
            ))}
          </div>

          <motion.div
            animate={{ x: [14, 108, 62, 14], y: [8, 28, 12, 8] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-4 left-4 text-white drop-shadow"
          >
            <MousePointer2 className="w-4 h-4 fill-white text-teal-900" />
          </motion.div>
        </div>
      </div>
    );
  }

  // Digital Marketing: Multi-Channel Funnel Flow
  const stages = [
    { name: "SEO & Search Intent", val: "48K Reach", pct: "100%" },
    { name: "Meta & Google Ads", val: "2.4x CTR", pct: "84%" },
    { name: "Qualified Leads", val: "3.5x ROAS", pct: "92%" },
  ];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px] text-teal-100 mb-1">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Megaphone className="w-3.5 h-3.5 text-teal-200" />
          <span>Full-Funnel Growth Reel</span>
        </span>
        <span className="px-2 py-0.5 rounded-full bg-white/15 text-white font-semibold text-[10px]">
          Live ROAS
        </span>
      </div>

      {stages.map((st, idx) => (
        <motion.div
          key={st.name}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.08, duration: 0.35 }}
          className="rounded-lg bg-teal-950/45 border border-white/15 px-2.5 py-1.5"
        >
          <div className="flex items-center justify-between text-[11px] text-white">
            <span className="font-medium truncate">{st.name}</span>
            <span className="font-bold text-teal-200 shrink-0 ml-2">{st.val}</span>
          </div>
          <div className="mt-1 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-teal-300 via-emerald-200 to-white rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              style={{ transformOrigin: "left center", width: st.pct }}
              transition={{ delay: 0.14 + idx * 0.1, duration: 0.65, ease: "easeOut" }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function StudioMotionReel() {
  const [activeId, setActiveId] = useState(REEL_SCENES[0].id);
  const [isHovered, setIsHovered] = useState(false);
  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });

  const activeIndex = Math.max(
    0,
    REEL_SCENES.findIndex((s) => s.id === activeId)
  );
  const scene = REEL_SCENES[activeIndex];

  useEffect(() => {
    if (isHovered) return undefined;
    const id = setInterval(() => {
      setActiveId((prev) => {
        const idx = REEL_SCENES.findIndex((s) => s.id === prev);
        const next = (idx + 1) % REEL_SCENES.length;
        return REEL_SCENES[next].id;
      });
    }, 4500);
    return () => clearInterval(id);
  }, [isHovered]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerTilt({ x: nx, y: ny });
  };

  return (
    <section className="relative py-12 sm:py-16 md:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Editorial Value Proposition + shadcn UI Controls */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left space-y-5 sm:space-y-6"
          >
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-950 leading-[1.16] tracking-[-0.025em]">
              SKIEZ{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500">
                Digital
              </span>{" "}
              Empowering Businesses with{" "}
              <span className="text-slate-950">Data-Driven Growth</span>
            </h2>

            <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full" />

            <p className="text-sm sm:text-base text-slate-800 leading-relaxed max-w-xl">
              <span className="font-bold text-slate-950">Skiez Digital</span> is
              a performance-driven digital marketing and engineering agency in
              Chennai, helping startups, SMEs, and enterprises transform into
              powerful online brands through{" "}
              <span className="font-bold text-slate-950">
                data-driven strategies
              </span>{" "}
              and creative precision.
            </p>

            {/* Capability Badges */}
            <div className="inline-flex flex-wrap justify-center lg:justify-start gap-2">
              <Badge variant="outline">
                <Layers className="w-3.5 h-3.5 text-teal-600" />
                <span>UI / UX &amp; Design Systems</span>
              </Badge>
              <Badge variant="outline">
                <Code2 className="w-3.5 h-3.5 text-teal-600" />
                <span>Web &amp; Mobile Apps</span>
              </Badge>
              <Badge variant="outline">
                <Target className="w-3.5 h-3.5 text-teal-600" />
                <span>SEO, Meta &amp; Google Ads</span>
              </Badge>
            </div>

            {/* Dual shadcn Buttons */}
            <div className="inline-flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1 w-full sm:w-auto">
              <Link to="/services" className="w-full sm:w-auto">
                <Button variant="teal" size="lg" className="group w-full sm:w-auto">
                  <span>Explore Capabilities</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Button>
              </Link>
              <Link to="/contact" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <span>Book Strategy Call</span>
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* RIGHT: Message-Teal 3D Motion Showcase (Software, UI/UX, Digital Marketing) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 [perspective:1100px]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              setPointerTilt({ x: 0, y: 0 });
            }}
            onMouseMove={handlePointerMove}
          >
            <motion.div
              animate={{
                rotateY: pointerTilt.x * 3.8,
                rotateX: -pointerTilt.y * 3.2,
              }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
              className="[transform-style:preserve-3d]"
            >
              <Card className="relative bg-gradient-to-br from-[#0f766e] via-[#0d9488] to-[#0a6b63] border border-teal-300/35 text-white p-3.5 sm:p-5 shadow-[0_28px_70px_-15px_rgba(13,148,136,0.42)] overflow-hidden">
                {/* Scene Switcher Tabs: Software, UI & UX, Digital Marketing */}
                <Tabs
                  value={activeId}
                  onValueChange={(val) => {
                    setActiveId(val);
                  }}
                  layoutId="studioReelTab"
                  className="mb-4"
                >
                  <TabsList className="w-full grid grid-cols-3 bg-teal-950/35 border-white/20 p-1">
                    {REEL_SCENES.map((s) => {
                      const selected = s.id === activeId;
                      return (
                        <TabsTrigger
                          key={s.id}
                          value={s.id}
                          className={
                            selected
                              ? "!text-slate-950 font-bold text-[11px] sm:text-xs py-1.5"
                              : "!text-teal-50 hover:!text-white text-[11px] sm:text-xs py-1.5"
                          }
                        >
                          <span className="sm:hidden truncate">{s.shortTab}</span>
                          <span className="hidden sm:inline truncate">{s.tab}</span>
                        </TabsTrigger>
                      );
                    })}
                  </TabsList>
                </Tabs>

                {/* Message-Teal 3D Geometric Viewport (Zero Ocean Waves) */}
                <div className="relative rounded-2xl bg-gradient-to-br from-[#0f766e] via-[#0d9488] to-[#0a6b63] border border-white/25 p-4 sm:p-6 min-h-[272px] flex flex-col justify-between overflow-hidden shadow-inner">
                  <ReelThreeTechCanvas
                    sceneIndex={activeIndex}
                    pointerTilt={pointerTilt}
                  />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={scene.id}
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.98 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 flex-1 flex flex-col justify-between gap-4 sm:gap-5"
                    >
                      {/* Scene Header */}
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 border border-white/30 text-[11px] font-bold tracking-wide text-white mb-2">
                            <Sparkles className="w-3 h-3 text-teal-100" />
                            <span>{scene.badge}</span>
                          </span>
                          <h3 className="text-base sm:text-xl font-extrabold text-white leading-snug">
                            {scene.title}
                          </h3>
                        </div>

                        <Link
                          to={scene.href}
                          aria-label={`Explore ${scene.title}`}
                          style={{ display: "grid", placeItems: "center" }}
                          className="w-9 h-9 rounded-xl bg-white text-teal-800 hover:bg-teal-50 border border-white/40 shadow-md transition-transform hover:scale-105 shrink-0"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>

                      {/* KPI Cards + Interactive Discipline Motion Preview */}
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
                        <div className="sm:col-span-5 flex flex-col justify-between gap-2.5">
                          <div className="rounded-xl bg-white/95 text-slate-950 p-3 sm:p-3.5 shadow-lg border border-white">
                            <div className="text-[11px] font-semibold text-teal-700 flex items-center gap-1.5">
                              <TrendingUp className="w-3.5 h-3.5 text-teal-600" />
                              <span>{scene.metricLabel}</span>
                            </div>
                            <div className="font-heading text-2xl sm:text-[26px] font-black text-slate-950 mt-0.5 tracking-tight">
                              {scene.metricValue}
                            </div>
                          </div>

                          <div className="rounded-xl bg-teal-950/35 backdrop-blur-sm border border-white/25 px-3.5 py-2.5 flex items-center justify-between text-xs">
                            <span className="text-teal-50 font-medium">
                              {scene.secondaryLabel}
                            </span>
                            <span className="font-bold text-white">
                              {scene.secondaryValue}
                            </span>
                          </div>
                        </div>

                        <div className="sm:col-span-7 rounded-xl bg-teal-950/30 backdrop-blur-sm border border-white/25 p-3 sm:p-3.5 flex flex-col justify-center">
                          <DisciplineMotionPreview sceneId={scene.id} />
                        </div>
                      </div>

                      {/* Scene Highlights */}
                      <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2.5 border-t border-white/20 text-xs text-teal-50 font-medium">
                        {scene.highlights.map((h) => (
                          <span
                            key={h}
                            className="inline-flex items-center gap-1.5"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-200 shrink-0" />
                            <span>{h}</span>
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Video Scrubber / Scene Progress Bar */}
                <div className="mt-3.5 h-1.5 w-full rounded-full bg-teal-950/40 overflow-hidden">
                  <motion.div
                    key={`${scene.id}-${!isHovered ? "run" : "stop"}`}
                    className="h-full bg-gradient-to-r from-white via-teal-100 to-emerald-200 rounded-full"
                    initial={{ width: "0%" }}
                    animate={{
                      width: !isHovered ? "100%" : "35%",
                    }}
                    transition={{
                      duration: !isHovered ? 4.5 : 0.3,
                      ease: "linear",
                    }}
                  />
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
