"use client";

import { useEffect, useRef, useCallback, useState } from "react";

interface ImageSequenceCanvasProps {
  frameCount: number;
  basePath: string;
  progress: number; // 0 to 1
  className?: string;
}

export default function ImageSequenceCanvas({
  frameCount,
  basePath,
  progress,
  className = "",
}: ImageSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const loadedRef = useRef<Set<number>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const rafRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(-1);

  const getFramePath = useCallback(
    (index: number) => {
      const paddedIndex = String(index + 1).padStart(4, "0");
      return `${basePath}/frame_${paddedIndex}.jpg`;
    },
    [basePath]
  );

  // Preload images
  useEffect(() => {
    const images: (HTMLImageElement | null)[] = new Array(frameCount).fill(null);
    imagesRef.current = images;
    let loaded = 0;

    const loadImage = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          images[index] = img;
          loadedRef.current.add(index);
          loaded++;
          setLoadProgress(loaded / frameCount);
          if (loaded >= frameCount * 0.15) {
            setIsLoading(false);
          }
          resolve();
        };
        img.onerror = () => {
          loaded++;
          setLoadProgress(loaded / frameCount);
          resolve();
        };
        img.src = getFramePath(index);
      });
    };

    // Load first frame immediately, then batch the rest
    const loadAll = async () => {
      // Priority: load first, middle, and last frames first
      const priorityFrames = [0, Math.floor(frameCount / 4), Math.floor(frameCount / 2), Math.floor(frameCount * 3 / 4), frameCount - 1];
      await Promise.all(priorityFrames.map(loadImage));

      // Then load remaining frames in order, in batches of 10
      const remaining = Array.from({ length: frameCount }, (_, i) => i)
        .filter((i) => !priorityFrames.includes(i));

      for (let i = 0; i < remaining.length; i += 10) {
        const batch = remaining.slice(i, i + 10);
        await Promise.all(batch.map(loadImage));
      }
    };

    loadAll();

    return () => {
      imagesRef.current = [];
      loadedRef.current.clear();
    };
  }, [frameCount, getFramePath]);

  // Render frame on progress change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const frameIndex = Math.min(
      Math.floor(progress * (frameCount - 1)),
      frameCount - 1
    );

    if (frameIndex === lastFrameRef.current) return;
    lastFrameRef.current = frameIndex;

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      let img = imagesRef.current[frameIndex];

      // If exact frame not loaded, find nearest loaded frame
      if (!img) {
        for (let offset = 1; offset < frameCount; offset++) {
          const before = frameIndex - offset;
          const after = frameIndex + offset;
          if (before >= 0 && imagesRef.current[before]) {
            img = imagesRef.current[before];
            break;
          }
          if (after < frameCount && imagesRef.current[after]) {
            img = imagesRef.current[after];
            break;
          }
        }
      }

      if (img) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const displayWidth = canvas.clientWidth;
        const displayHeight = canvas.clientHeight;

        if (
          canvas.width !== displayWidth * dpr ||
          canvas.height !== displayHeight * dpr
        ) {
          canvas.width = displayWidth * dpr;
          canvas.height = displayHeight * dpr;
          ctx.scale(dpr, dpr);
        }

        ctx.clearRect(0, 0, displayWidth, displayHeight);

        // Draw image maintaining aspect ratio, centered
        const imgAspect = img.width / img.height;
        const canvasAspect = displayWidth / displayHeight;

        let drawWidth: number, drawHeight: number, drawX: number, drawY: number;
        if (imgAspect > canvasAspect) {
          drawWidth = displayWidth;
          drawHeight = displayWidth / imgAspect;
          drawX = 0;
          drawY = (displayHeight - drawHeight) / 2;
        } else {
          drawHeight = displayHeight;
          drawWidth = displayHeight * imgAspect;
          drawX = (displayWidth - drawWidth) / 2;
          drawY = 0;
        }

        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      }
    });

    return () => cancelAnimationFrame(rafRef.current);
  }, [progress, frameCount]);

  // Handle resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new ResizeObserver(() => {
      lastFrameRef.current = -1; // Force redraw
    });

    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`relative ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <div className="w-48 h-0.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-apple-blue transition-all duration-300 rounded-full"
              style={{ width: `${loadProgress * 100}%` }}
            />
          </div>
          <span className="text-xs text-apple-muted mt-3 tracking-wide">
            Loading experience...
          </span>
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="w-full h-full sequence-canvas"
        style={{ opacity: isLoading ? 0.3 : 1, transition: "opacity 0.5s ease" }}
      />
    </div>
  );
}
