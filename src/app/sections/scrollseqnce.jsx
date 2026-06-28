"use client";

import { useEffect, useRef, useState } from "react";
import { frames } from "./frames";

export default function ScrollSequence({ onProgress, onLoadingComplete }) {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const onProgressRef = useRef(onProgress);
  const onLoadingCompleteRef = useRef(onLoadingComplete);

  useEffect(() => {
    onProgressRef.current = onProgress;
  }, [onProgress]);

  useEffect(() => {
    onLoadingCompleteRef.current = onLoadingComplete;
  }, [onLoadingComplete]);

  const frameCount = 240;
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);

  // Load images
  useEffect(() => {
    const loadedImages = [];
    let count = 0;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = frames[i].src;

      img.onload = () => {
        count++;
        setLoadedCount(count);
        if (onProgressRef.current) onProgressRef.current(count, frameCount);
        if (count === frameCount) {
          setIsLoading(false);
          if (onLoadingCompleteRef.current) onLoadingCompleteRef.current();
        }
      };

      img.onerror = () => {
        count++;
        setLoadedCount(count);
        if (onProgressRef.current) onProgressRef.current(count, frameCount);
        if (count === frameCount) {
          setIsLoading(false);
          if (onLoadingCompleteRef.current) onLoadingCompleteRef.current();
        }
      };

      loadedImages.push(img);
    }

    setImages(loadedImages);
  }, []);

  // Set up canvas and scroll logic
  useEffect(() => {
    if (isLoading || images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      // Normalize coordinate system to use CSS pixels
      ctx.scale(dpr, dpr);
      drawFrame(Math.round(currentFrameRef.current));
    };

    const drawFrame = (index) => {
      const img = images[index];
      const logicalWidth = window.innerWidth;
      const logicalHeight = window.innerHeight;

      // Check if image is valid and loaded successfully
      const hasImage = img && img.complete && img.naturalWidth > 0;

      if (hasImage) {
        const imgWidth = img.width;
        const imgHeight = img.height;
        const imgRatio = imgWidth / imgHeight;
        const canvasRatio = logicalWidth / logicalHeight;

        let drawWidth, drawHeight, drawX, drawY;

        if (canvasRatio > imgRatio) {
          drawWidth = logicalWidth;
          drawHeight = logicalWidth / imgRatio;
          drawX = 0;
          drawY = (logicalHeight - drawHeight) / 2;
        } else {
          drawHeight = logicalHeight;
          drawWidth = logicalHeight * imgRatio;
          drawX = (logicalWidth - drawWidth) / 2;
          drawY = 0;
        }

        ctx.clearRect(0, 0, logicalWidth, logicalHeight);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      } else {
        // High-fidelity Generative Fallback: Vector Flow Waves and Space Grid
        const isLight = document.body.classList.contains("theme-light");
        const themeColor = isLight ? "#365440" : "#8fa483";
        const gridColor = isLight ? "rgba(54, 84, 64, 0.08)" : "rgba(143, 164, 131, 0.05)";
        const waveColor1 = isLight ? "rgba(54, 84, 64, 0.15)" : "rgba(143, 164, 131, 0.16)";
        const waveColor2 = isLight ? "rgba(54, 84, 64, 0.07)" : "rgba(143, 164, 131, 0.08)";

        ctx.clearRect(0, 0, logicalWidth, logicalHeight);

        // 1. Draw modern perspective 3D grid line system
        ctx.strokeStyle = gridColor;
        ctx.lineWidth = 1;

        const gridSpacing = 70;
        const scrollPercent = index / (frameCount - 1);
        const yOffset = (scrollPercent * 300) % gridSpacing;
        const xOffset = (scrollPercent * 100) % gridSpacing;

        // Vertical lines
        for (let x = -gridSpacing; x < logicalWidth + gridSpacing; x += gridSpacing) {
          ctx.beginPath();
          ctx.moveTo(x - xOffset, 0);
          ctx.lineTo(x - xOffset, logicalHeight);
          ctx.stroke();
        }

        // Horizontal lines
        for (let y = -gridSpacing; y < logicalHeight + gridSpacing; y += gridSpacing) {
          ctx.beginPath();
          ctx.moveTo(0, y - yOffset);
          ctx.lineTo(logicalWidth, y - yOffset);
          ctx.stroke();
        }

        // 2. Draw organic morphing "energy wave streams"
        ctx.lineWidth = 2.5;
        
        // Add glow only in dark mode to preserve contrast in light mode
        if (!isLight) {
          ctx.shadowBlur = 12;
          ctx.shadowColor = themeColor;
        }

        const waveY = logicalHeight * 0.55;
        const waveAmplitude = 80 + Math.sin(scrollPercent * Math.PI * 4) * 35;

        // Wave Stream 1
        ctx.beginPath();
        ctx.strokeStyle = waveColor1;
        for (let x = 0; x < logicalWidth; x += 4) {
          const angle = (x * 0.0025) + (scrollPercent * Math.PI * 5);
          const y = waveY + Math.sin(angle) * waveAmplitude * Math.cos(x * 0.001);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Wave Stream 2
        ctx.beginPath();
        ctx.strokeStyle = waveColor2;
        ctx.lineWidth = 1.5;
        for (let x = 0; x < logicalWidth; x += 4) {
          const angle = (x * 0.004) - (scrollPercent * Math.PI * 7) + 2.5;
          const y = waveY + Math.sin(angle) * (waveAmplitude * 0.6) * Math.sin(x * 0.0015);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Reset canvas shadow filter
        ctx.shadowBlur = 0;
      }
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const mainEl = document.querySelector("main");
      const maxScroll = mainEl
        ? mainEl.scrollHeight - (window.innerHeight * 1.2)
        : document.documentElement.scrollHeight - window.innerHeight;

      const scrollPercent = maxScroll > 0 ? scrollY / maxScroll : 0;
      targetFrameRef.current = Math.min(frameCount - 1, Math.max(0, scrollPercent * (frameCount - 1)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    let animationFrameId;
    const updateFrame = () => {
      const ease = 0.12;
      const diff = targetFrameRef.current - currentFrameRef.current;

      if (Math.abs(diff) > 0.02) {
        currentFrameRef.current += diff * ease;
        drawFrame(Math.round(currentFrameRef.current));
      }

      animationFrameId = requestAnimationFrame(updateFrame);
    };

    updateFrame();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLoading, images]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full object-cover z-0 bg-transparent pointer-events-none"
    />
  );
}
