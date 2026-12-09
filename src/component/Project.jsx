import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, FileText, Pause, Play, X } from "lucide-react";
import { projectData as projects } from "@/lib/projectData";
import "./Project.css";

const COUNT = projects.length;
// Lặp danh sách 2 lần để vòng ảnh luôn kín hai bên
const WALL = [...projects, ...projects];

const SLIDES_PER_SECOND = 0.3;
const FOLLOW_SPEED = 8;
const STEP_ANGLE = 0.25;

// Các dự án có trang chi tiết trong App.jsx
const HAS_DETAIL = new Set([
  "job-portal-web",
  "job-portal-mobile",
  "p2p-file-share",
  "hr-management-system",
  "eldoko-restaurant",
  "finance-management",
  "vietour-booking",
]);

const STATUS_COLOR = {
  "Đang hoạt động": "#22c55e",
  "Đang phát triển": "#eab308",
};

const mod = (n, m) => ((n % m) + m) % m;
// Khoảng cách ngắn nhất từ vị trí hiện tại tới ô i trên vòng có `size` ô
const offset = (i, position, size) => mod(i - position + size / 2, size) - size / 2;
const pad = (n) => String(n).padStart(2, "0");
const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export const Project = () => {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [viewing, setViewing] = useState(null);

  const stageRef = useRef(null);
  const lensRef = useRef(null);
  const modalRef = useRef(null);
  const cardRefs = useRef([]);
  const slideRefs = useRef([]);
  // Trạng thái chuyển động, đổi mỗi khung hình nên không đưa vào React state
  const motion = useRef({ position: 0, target: 0, drag: null, dragEnded: -Infinity, hovered: false, pendingOpen: null });

  // Vòng lặp vẽ, chỉ chạy khi section nằm trong màn hình
  useEffect(() => {
    const stage = stageRef.current;
    const lens = lensRef.current;
    const m = motion.current;
    const reduced = prefersReducedMotion();
    let raf = 0;
    let last = 0;

    const draw = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const mobile = w <= 760;
      const fit = Math.max(w / 1440, 0.5);
      const lensW = Math.min(w * (mobile ? 0.84 : 0.38), 600, (h - 40) * 1.5);
      const lensH = lensW / 1.5;
      lens.style.width = `${lensW}px`;
      lens.style.height = `${lensH}px`;
      lens.style.setProperty("--rim", `${Math.max(6, lensW * 0.022)}px`);

      const radius = 650 * fit;
      const perspective = 900 * fit;
      const recess = 260 * fit;
      const baseScale = mobile ? 0.66 : 0.84 * Math.min(1.3, fit);
      stage.style.perspective = `${perspective}px`;

      cardRefs.current.forEach((card, i) => {
        const theta = offset(i, m.position, WALL.length) * STEP_ANGLE;
        const x = radius * Math.sin(theta);
        const z = radius * (1 - Math.cos(theta)) - recess;
        const edge = Math.min(1, Math.abs((x * perspective) / (perspective - z)) / (w / 2));
        const scale = baseScale * (1 + 0.6 * edge ** 3);
        card.style.transform = `translate(-50%,-50%) translateX(${x}px) translateZ(${z}px) rotateY(${-theta}rad) scale(${scale})`;
        card.style.zIndex = Math.round((1 - Math.cos(theta)) * 1000);
        card.style.visibility = Math.abs(theta) > 1.4 ? "hidden" : "visible";
      });
      slideRefs.current.forEach((slide, i) => {
        const d = offset(i, m.position, COUNT);
        slide.style.transform = `translateX(${d * 100}%)`;
        slide.style.visibility = Math.abs(d) < 1.1 ? "visible" : "hidden";
      });
      setActive(mod(Math.round(m.position), COUNT));
    };

    const frame = (time) => {
      const dt = Math.min((time - last) / 1000, 0.05);
      last = time;
      const idle = !m.drag && !m.hovered && m.pendingOpen === null && !modalRef.current?.open;
      if (playing && idle) m.target += dt * SLIDES_PER_SECOND;
      m.position += (m.target - m.position) * (reduced ? 1 : Math.min(1, dt * FOLLOW_SPEED));
      if (m.pendingOpen !== null && Math.abs(m.target - m.position) < 0.01) {
        m.position = m.target;
        setViewing(m.pendingOpen);
        m.pendingOpen = null;
      }
      draw();
      raf = requestAnimationFrame(frame);
    };

    draw();
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    observer.observe(stage);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [playing]);

  // Kéo ngang bằng chuột / vuốt
  useEffect(() => {
    const m = motion.current;
    const onMove = (e) => {
      if (!m.drag) return;
      const dx = e.clientX - m.drag.x;
      if (!m.drag.moved && Math.abs(dx) <= 5) return;
      m.drag.moved = true;
      m.pendingOpen = null;
      m.target = m.drag.start - dx / (stageRef.current.clientWidth < 760 ? 90 : 160);
    };
    const onEnd = (e) => {
      if (!m.drag) return;
      if (m.drag.moved) {
        m.target = Math.round(m.target);
        m.dragEnded = e.timeStamp;
        setPlaying(false);
      }
      m.drag = null;
      stageRef.current.classList.remove("is-dragging");
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onEnd);
    window.addEventListener("pointercancel", onEnd);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onEnd);
      window.removeEventListener("pointercancel", onEnd);
    };
  }, []);

  useEffect(() => {
    const modal = modalRef.current;
    if (viewing !== null && !modal.open) modal.showModal();
  }, [viewing]);

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    const m = motion.current;
    m.drag = { x: e.clientX, start: m.target, moved: false };
    e.currentTarget.classList.add("is-dragging");
  };

  const goTo = (i) => {
    const m = motion.current;
    const base = Math.round(m.position);
    m.pendingOpen = null;
    m.target = base + Math.round(offset(i, mod(base, COUNT), COUNT));
    setPlaying(false);
  };

  const step = (dir) => {
    const m = motion.current;
    m.pendingOpen = null;
    m.target = Math.round(m.target) + dir;
    setPlaying(false);
  };

  // Trượt dự án vào khung kính rồi mở
  const openProject = (e, i) => {
    if (e.timeStamp - motion.current.dragEnded < 200) return;
    goTo(i);
    motion.current.pendingOpen = i;
  };

  const view = (i) => {
    goTo(i);
    setViewing(i);
  };

  const onKeyDown = (e) => {
    const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    if (viewing !== null) view(mod(viewing + dir, COUNT));
    else step(dir);
  };

  const current = projects[active];
  const viewed = viewing === null ? null : projects[viewing];

  return (
    <section id="projects" className="pw" aria-label="Dự án của tôi" aria-roledescription="carousel" onKeyDown={onKeyDown}>
      <div className="pw-intro">
        <div key={current.id} className="pw-intro-in">
          <p className="pw-kicker" style={{ "--dot": STATUS_COLOR[current.status] ?? "#9ca3af" }}>
            {current.category}, {current.status.toLowerCase()}
          </p>
          <h2 className="pw-title">{current.title}</h2>
          <p className="pw-desc">{current.description}</p>
        </div>
      </div>

      <div ref={stageRef} className="pw-stage" onPointerDown={onPointerDown}>
        {WALL.map((project, i) => (
          <button
            key={i}
            ref={(el) => { cardRefs.current[i] = el; }}
            type="button"
            tabIndex={-1}
            className="pw-card"
            aria-label={`Xem ${project.title}`}
            onClick={(e) => openProject(e, i % COUNT)}
          >
            <img src={project.imageUrl} alt="" draggable={false} decoding="async" />
          </button>
        ))}
        <button
          ref={lensRef}
          type="button"
          className="pw-lens"
          aria-label={`Xem dự án ${current.title}`}
          onClick={(e) => openProject(e, active)}
          onPointerEnter={(e) => {
            if (e.pointerType === "touch") return;
            const m = motion.current;
            m.hovered = true;
            if (!m.drag && m.pendingOpen === null) m.target = Math.round(m.target);
          }}
          onPointerLeave={() => { motion.current.hovered = false; }}
        >
          {projects.map((project, i) => (
            <img
              key={project.id}
              ref={(el) => { slideRefs.current[i] = el; }}
              src={project.imageUrl}
              alt=""
              draggable={false}
              decoding="async"
            />
          ))}
        </button>
      </div>

      <p className="pw-hint">↔ Kéo để khám phá, nhấp để xem</p>

      <div className="pw-dock">
        <div className="pw-now">
          <span className="pw-num">{pad(active + 1)} / {pad(COUNT)}</span>
          <div className="min-w-0">
            <p>{current.title}</p>
            <p><small>{current.platform}, {current.year}</small></p>
          </div>
        </div>
        <div className="pw-ticks">
          {projects.map((project, i) => (
            <button
              key={project.id}
              type="button"
              className="pw-tick"
              aria-label={`Đến ${project.title}`}
              aria-current={i === active}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <div className="pw-ctrls">
          <button type="button" className="pw-round" aria-label="Dự án trước" onClick={() => step(-1)}>
            <ArrowLeft size={17} />
          </button>
          <button type="button" className="pw-round" aria-label="Dự án sau" onClick={() => step(1)}>
            <ArrowRight size={17} />
          </button>
          <button
            type="button"
            className="pw-round is-solid"
            aria-label={playing ? "Tạm dừng tự chạy" : "Tự chạy"}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
      </div>

      <dialog
        ref={modalRef}
        className="pw-modal"
        aria-label={viewed?.title}
        onClose={() => setViewing(null)}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      >
        {viewed && (
          <>
            <img className="pw-shot" src={viewed.imageUrl} alt={`Giao diện ${viewed.title}`} />
            <button type="button" className="pw-close" aria-label="Đóng" onClick={() => modalRef.current.close()}>
              <X size={18} />
            </button>
            <div className="pw-body">
              <div>
                <p className="pw-meta">{viewed.category}, {viewed.year}</p>
                <h3>{viewed.title}</h3>
                <p className="pw-text">{viewed.longDescription}</p>
              </div>
              <div className="pw-tech">
                <p className="pw-meta">Công nghệ</p>
                <p>{viewed.techStack.map((t) => t.name).join(", ")}</p>
                <div className="pw-actions">
                  {viewed.liveUrl && (
                    <a className="pw-btn is-main" href={viewed.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} /> Xem demo
                    </a>
                  )}
                  {HAS_DETAIL.has(viewed.id) && (
                    <Link className="pw-btn" to={`/project-detail/${viewed.id}`}>
                      <FileText size={16} /> Chi tiết
                    </Link>
                  )}
                </div>
              </div>
            </div>
            <div className="pw-thumbs">
              {projects.map((project, i) => (
                <button
                  key={project.id}
                  type="button"
                  className="pw-thumb"
                  aria-label={`Xem ${project.title}`}
                  aria-pressed={i === viewing}
                  onClick={() => view(i)}
                >
                  <img src={project.imageUrl} alt="" />
                </button>
              ))}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
};

export default Project;
