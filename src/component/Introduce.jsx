import React, { useRef } from "react";
import { ArrowRight, Facebook, Github, MessageSquare } from "lucide-react";
import { projectData } from "@/lib/projectData";
import "./Introduce.css";

const SOCIALS = [
  { icon: Github, href: "https://github.com/nguyendinhdo148", label: "GitHub" },
  { icon: Facebook, href: "https://www.facebook.com/nguyen.inh.o.284334/", label: "Facebook" },
  { icon: MessageSquare, href: "https://zalo.me/0869122385", label: "Zalo" },
];

const STATS = [
  { value: "Kỹ sư", label: "Công nghệ thông tin" },
  { value: "3.3", label: "GPA tốt nghiệp" },
  { value: String(projectData.length).padStart(2, "0"), label: "Dự án đã làm" },
];

const MAX_TILT = 9; // độ

// Bụi vàng bay quanh khung: vị trí cố định để render luôn giống nhau
const DUST = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  size: 2 + ((i * 7) % 3),
  duration: `${7 + ((i * 5) % 6)}s`,
  delay: `${-((i * 13) % 11)}s`,
  drift: `${((i * 17) % 40) - 20}px`,
}));

// Ảnh đại diện: mở màn bằng vạch vàng quét lên, nghiêng 3D có chiều sâu,
// đốm sáng theo chuột, viền ánh kim chạy vòng và bụi vàng bay lên
const Portrait = () => {
  const ref = useRef(null);

  const onPointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.classList.add("is-tracking");
    el.style.setProperty("--ry", `${(x - 0.5) * MAX_TILT * 2}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * MAX_TILT * 2}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--px", `${(0.5 - x) * 18}px`);
    el.style.setProperty("--py", `${(0.5 - y) * 18}px`);
  };

  const onPointerLeave = () => {
    const el = ref.current;
    el.classList.remove("is-tracking");
    ["--rx", "--ry"].forEach((v) => el.style.setProperty(v, "0deg"));
    ["--px", "--py"].forEach((v) => el.style.setProperty(v, "0px"));
  };

  return (
    <div
      ref={ref}
      className="avt-tilt relative mx-auto w-60 sm:w-72 md:w-full md:max-w-[340px]"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="avt-float">
        <div className="avt-stack relative">
          <div
            className="avt-glow absolute -inset-16 rounded-full bg-[radial-gradient(closest-side,hsl(var(--primary)/0.25),transparent)] blur-2xl"
            aria-hidden="true"
          />
          <div
            className="avt-ring avt-ring-back absolute -inset-2.5 md:-inset-3 rounded-full"
            aria-hidden="true"
          />
          <div
            className="avt-ring avt-ring-front absolute -inset-6 md:-inset-8 rounded-full"
            aria-hidden="true"
          />

          <div className="avt-dust absolute -inset-x-10 -top-12 bottom-0" aria-hidden="true">
            {DUST.map((d, i) => (
              <span
                key={i}
                style={{
                  left: d.left,
                  width: d.size,
                  height: d.size,
                  "--dur": d.duration,
                  "--delay": d.delay,
                  "--drift": d.drift,
                }}
              />
            ))}
          </div>

          <div className="avt-photo relative aspect-square overflow-hidden rounded-full bg-card shadow-[0_30px_80px_-20px_rgb(0_0_0/0.85)]">
            <img
              src="/avatar.png"
              alt="Chân dung Nguyễn Đình Đô"
              fetchPriority="high"
              className="h-full w-full object-cover object-[50%_62%]"
            />
            <span className="avt-spot" aria-hidden="true" />
          </div>
          <span className="avt-scan-wrap absolute inset-0 overflow-hidden rounded-full" aria-hidden="true">
            <span className="avt-scan" />
          </span>

          <div className="avt-badge absolute -left-6 sm:-left-10 bottom-4 flex items-center gap-2 rounded-full border border-foreground/10 bg-background/80 px-4 py-2 text-[11px] sm:text-xs font-medium text-foreground/90 backdrop-blur-md shadow-lg">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            IT Support &amp; Software Solutions
          </div>
        </div>
      </div>
    </div>
  );
};

export const Introduce = () => (
  <section
    id="introduce"
    className="relative w-full max-w-6xl mx-auto px-5 sm:px-6 min-h-[calc(100svh-7rem)] grid md:grid-cols-[1.15fr_0.85fr] items-center gap-12 md:gap-16 pb-16 text-left"
  >
    {/* Nội dung */}
    <div className="order-2 md:order-1">
      <p className="opacity-0 animate-fade-in flex items-center gap-3 text-[11px] sm:text-xs font-medium tracking-[0.32em] uppercase text-primary">
        <span className="h-px w-10 bg-primary/70" />
        Portfolio
      </p>

      <h1 className="opacity-0 animate-fade-in-delay-1 mt-6">
        <span className="block text-lg sm:text-xl font-light text-foreground/65">Xin chào, tôi là</span>
        <span className="block mt-2 font-display text-[44px] sm:text-6xl lg:text-7xl font-medium leading-[1.05] tracking-tight text-foreground">
          Nguyễn <em className="italic font-normal text-primary">Đình Đô</em>
        </span>
      </h1>

      <p className="opacity-0 animate-fade-in-delay-2 mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-foreground/70">
        IT phần cứng &amp; phần mềm. Tôi phân tích yêu cầu, tối ưu quy trình, làm việc với dữ liệu
        và đưa ra giải pháp công nghệ gọn gàng cho doanh nghiệp.
      </p>

      <div className="opacity-0 animate-fade-in-delay-3 mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
        <a
          href="#projects"
          className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_hsl(var(--primary)/0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_50px_-12px_hsl(var(--primary)/0.75)]"
        >
          Xem dự án
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>
        <a
          href="#contact"
          className="text-sm font-medium text-foreground/80 underline decoration-primary/50 underline-offset-8 transition-colors hover:text-primary hover:decoration-primary"
        >
          Liên hệ với tôi
        </a>
        <div className="flex items-center gap-1 sm:ml-auto md:ml-0">
          {SOCIALS.map(({ icon, href, label }) => {
            const Icon = icon;
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="w-10 h-10 grid place-items-center rounded-full text-foreground/60 transition-colors hover:text-primary hover:bg-foreground/5"
              >
                <Icon className="w-[18px] h-[18px]" />
              </a>
            );
          })}
        </div>
      </div>

      <dl className="opacity-0 animate-fade-in-delay-4 mt-12 grid grid-cols-3 max-w-lg border-t border-foreground/10 pt-6">
        {STATS.map((stat, i) => (
          <div key={stat.label} className={i > 0 ? "pl-4 sm:pl-6 border-l border-foreground/10" : ""}>
            <dt className="sr-only">{stat.label}</dt>
            <dd className="font-display text-2xl sm:text-3xl text-foreground">{stat.value}</dd>
            <dd className="mt-1 text-[11px] sm:text-xs text-foreground/55 leading-snug">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </div>

    {/* Chân dung trong khung vòm, có hiệu ứng (xem Introduce.css) */}
    <div className="order-1 md:order-2 opacity-0 animate-fade-in-delay-1">
      <Portrait />
    </div>
  </section>
);

export default Introduce;
