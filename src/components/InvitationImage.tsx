import { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface InvitationImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  maxWidth?: number;
}

export function InvitationImage({
  src,
  alt,
  title,
  className = '',
  maxWidth = 480,
}: InvitationImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let cancelled = false;
    setIsLoaded(false);
    setHasError(false);

    const img = new Image();
    img.referrerPolicy = 'no-referrer';

    img.onload = () => {
      if (cancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const naturalW = img.naturalWidth || maxWidth;
      const naturalH = img.naturalHeight || Math.round(maxWidth * (4 / 3));
      const targetW = Math.min(maxWidth, naturalW);
      const targetH = Math.round(targetW * (naturalH / naturalW));

      canvas.width = targetW;
      canvas.height = targetH;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, targetW, targetH);
      ctx.drawImage(img, 0, 0, targetW, targetH);

      // Draw repeating diagonal watermark directly into the preview pixels
      ctx.save();
      const fontSize = Math.max(13, Math.round(targetW * 0.036));
      ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const angle = (-28 * Math.PI) / 180;
      ctx.translate(targetW / 2, targetH / 2);
      ctx.rotate(angle);

      const stepX = Math.round(targetW * 0.58);
      const stepY = Math.round(targetH * 0.22);
      const label = 'MP DESIGNER · AMOSTRA';

      for (let y = -targetH; y <= targetH; y += stepY) {
        for (let x = -targetW; x <= targetW; x += stepX) {
          const offsetX = Math.round(y / stepY) % 2 === 0 ? 0 : Math.round(stepX / 2);
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
          ctx.strokeText(label, x + offsetX, y);

          ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
          ctx.fillText(label, x + offsetX, y);
        }
      }
      ctx.restore();

      setIsLoaded(true);
    };

    img.onerror = () => {
      if (!cancelled) {
        setHasError(true);
      }
    };

    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [isVisible, src, maxWidth]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-500 p-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
        onContextMenu={(e) => e.preventDefault()}
      >
        <ImageOff className="w-6 h-6 mb-2 text-slate-400" strokeWidth={1.5} />
        <span className="text-sm font-medium text-slate-700">{title}</span>
        <span className="text-xs text-slate-500 mt-1">Modelo editável no Canva Free</span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full select-none ${!isLoaded ? 'bg-slate-100 animate-pulse' : ''}`}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className={`block select-none pointer-events-none ${className}`}
      />
    </div>
  );
}
