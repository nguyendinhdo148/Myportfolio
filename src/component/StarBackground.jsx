import { useState, useEffect, useCallback, useRef } from "react";

/* =====================
   TYPES
===================== */
/**
 * @typedef {Object} Star
 * @property {number} id
 * @property {number} size
 * @property {number} x
 * @property {number} y
 * @property {number} opacity
 * @property {number} animationDuration
 * @property {number} twinkleDelay
 */



export const StarBackground = () => {
  const [stars, setStars] = useState([]);

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  /* =====================
     STARS
  ===================== */
  const generateStars = useCallback(() => {
    const numberOfStars = isMobile ? 80 : 140;
    const newStars = [];

    for (let i = 0; i < numberOfStars; i++) {
      newStars.push({
        id: i,
        size: Math.random() * 2 + 0.5,
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.6 + 0.4,
        animationDuration: Math.random() * 4 + 3,
        twinkleDelay: Math.random() * 5,
      });
    }

    setStars(newStars);
  }, [isMobile]);

  /* =====================
     INIT + RESIZE
  ===================== */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    generateStars();

    // Chỉ tạo lại khi đổi chiều rộng. Trên điện thoại, lúc lướt thanh địa chỉ co giãn
    // làm bắn "resize" theo chiều cao; tạo lại lúc đó khiến nền bị giật.
    let lastWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      generateStars();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [generateStars]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Background stars */}
      {stars.map((star) => (
        <div
          key={`star-${star.id}`}
          className={`star ${
            star.id % 3 === 0 ? "animate-pulse-subtle" : ""
          }`}
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.x}%`,
            top: `${star.y}%`,
            opacity: star.opacity,
            animationDuration: `${star.animationDuration}s`,
            animationDelay: `${star.twinkleDelay}s`,
          }}
        />
      ))}

      <ShootingStars />
    </div>
  );
};

/* =====================
   SHOOTING STARS
   Sinh ngẫu nhiên từng sao băng: mỗi sao bay đúng một lần với vị trí, góc,
   độ dài, tốc độ khác nhau rồi tự biến mất. Không có sao nào đứng chờ.
===================== */
const rand = (min, max) => Math.random() * (max - min) + min;

const ShootingStars = () => {
  const [items, setItems] = useState([]);
  const nextId = useRef(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mobile = window.innerWidth < 768;
    let timer;

    const spawn = () => {
      // Tab đang ẩn thì không sinh thêm, tránh dồn cả loạt khi quay lại
      if (!document.hidden) {
        const bright = Math.random() < 0.25; // thỉnh thoảng có sao sáng, dài hơn
        const item = {
          id: nextId.current++,
          x: rand(-5, 85),
          y: rand(-10, 45),
          angle: rand(205, 228),
          length: bright ? rand(160, 240) : rand(70, 150),
          distance: rand(mobile ? 300 : 500, mobile ? 560 : 950),
          duration: bright ? rand(1.8, 2.6) : rand(1.3, 2.1),
          thickness: bright ? 2 : rand(1, 1.6),
        };
        setItems((list) => [...list.slice(-10), item]);
      }
      // Khoảng nghỉ ngẫu nhiên, thỉnh thoảng có 2 sao bay gần nhau
      const gap = Math.random() < 0.25 ? rand(200, 600) : rand(mobile ? 1200 : 600, mobile ? 3200 : 2200);
      timer = setTimeout(spawn, gap);
    };

    timer = setTimeout(spawn, rand(300, 1200));
    return () => clearTimeout(timer);
  }, []);

  const remove = (id) => setItems((list) => list.filter((it) => it.id !== id));

  return items.map((s) => (
    <div
      key={s.id}
      className="shooting-star"
      onAnimationEnd={() => remove(s.id)}
      style={{
        left: `${s.x}%`,
        top: `${s.y}%`,
        width: `${s.length}px`,
        height: `${s.thickness}px`,
        "--angle": `${s.angle}deg`,
        "--distance": `${s.distance}px`,
        animationDuration: `${s.duration}s`,
      }}
    />
  ));
};
