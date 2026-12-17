import React, { useRef, useState, useEffect } from 'react';

/**
 * Interactive 3D perspective tilt card with cursor-following spotlight sheen.
 * Respects prefers-reduced-motion automatically via CSS and pointer checks.
 */
export function Tilt3DCard({
  children,
  className = '',
  style = {},
  maxTilt = 8,
  scale = 1.015,
  onClick,
  id,
}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale},${scale},${scale})`);
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      id={id}
      className={`tilt-3d-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform,
        ...style,
      }}
    >
      <div
        className="tilt-3d-glare"
        aria-hidden="true"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, var(--ws-glare, rgba(255,255,255,0.16)), transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}

/**
 * Scroll-triggered Motion UI reveal wrapper with spring easing.
 */
export function MotionReveal({
  children,
  delay = 0,
  variant = 'up', // 'up' | 'pop' | 'left'
  className = '',
  style = {},
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`motion-reveal motion-${variant} ${visible ? 'is-visible' : ''} ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Ambient 3D spatial backdrop with floating gradient orbs & perspective grid.
 */
export function SpatialBackdrop() {
  return (
    <div className="spatial-backdrop" aria-hidden="true">
      <div className="spatial-grid-plane" />
      <div className="spatial-orb spatial-orb-1" />
      <div className="spatial-orb spatial-orb-2" />
      <div className="spatial-orb spatial-orb-3" />
    </div>
  );
}
