"use client";

import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";

interface PdfCanvasViewerProps {
  pdfUrl: string;
  currentPage: number;
  onPageCountLoaded?: (count: number) => void;
}

declare global {
  interface Window {
    pdfjsLib: any;
  }
}

export default function PdfCanvasViewer({
  pdfUrl,
  currentPage,
  onPageCountLoaded,
}: PdfCanvasViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pdfDoc, setPdfDoc] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [scriptLoaded, setScriptLoaded] = useState<boolean>(false);

  // Initialize PDF.js worker once script is ready
  useEffect(() => {
    if (typeof window !== "undefined" && window.pdfjsLib) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.js";
      setScriptLoaded(true);
    }
  }, []);

  const handleScriptLoad = () => {
    if (window.pdfjsLib) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.js";
      setScriptLoaded(true);
    }
  };

  // Load PDF Document
  useEffect(() => {
    if (!scriptLoaded || !pdfUrl || !window.pdfjsLib) return;

    let isCancelled = false;
    setIsLoading(true);
    setLoadError(null);

    const loadingTask = window.pdfjsLib.getDocument(pdfUrl);
    loadingTask.promise
      .then((loadedDoc: any) => {
        if (!isCancelled) {
          setPdfDoc(loadedDoc);
          if (onPageCountLoaded) {
            onPageCountLoaded(loadedDoc.numPages);
          }
          setIsLoading(false);
        }
      })
      .catch((err: any) => {
        if (!isCancelled) {
          console.error("PDF loading error:", err);
          setLoadError(err.message || "Failed to load PDF");
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [scriptLoaded, pdfUrl, onPageCountLoaded]);

  // Render specific Page to Canvas
  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;

    let renderTask: any = null;
    const pageNumber = Math.min(Math.max(1, currentPage), pdfDoc.numPages);

    pdfDoc.getPage(pageNumber).then((page: any) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const context = canvas.getContext("2d");
      if (!context) return;

      // Base target width: 820px (Crisp 2x HiDPI resolution)
      const baseViewport = page.getViewport({ scale: 1 });
      const scale = 820 / baseViewport.width;
      const viewport = page.getViewport({ scale });

      // HiDPI backing store
      const outputScale = window.devicePixelRatio || 1;
      canvas.width = Math.floor(viewport.width * outputScale);
      canvas.height = Math.floor(viewport.height * outputScale);
      canvas.style.width = "100%";
      canvas.style.height = "auto";

      const transform = outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : null;

      const renderContext = {
        canvasContext: context,
        transform: transform,
        viewport: viewport,
      };

      renderTask = page.render(renderContext);
      renderTask.promise.catch((err: any) => {
        if (err.name !== "RenderingCancelledException") {
          console.error("PDF render error:", err);
        }
      });
    });

    return () => {
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, currentPage]);

  return (
    <>
      <Script
        src="/pdfjs/pdf.js"
        strategy="afterInteractive"
        onLoad={handleScriptLoad}
      />

      <div className="w-full h-full min-h-[1160px] relative bg-white flex flex-col items-center justify-start pointer-events-none">
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 z-10 gap-3">
            <div className="w-8 h-8 border-4 border-[#e05688] border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-bold text-slate-600 font-mono">
              Loading NCERT PDF (Page {currentPage})...
            </span>
          </div>
        )}

        {loadError ? (
          <div className="w-full h-full min-h-[1160px] flex flex-col items-center justify-center p-6 text-center text-slate-500">
            <p className="text-sm font-bold text-rose-500 mb-2">Could not render page canvas</p>
            <p className="text-xs max-w-sm mb-4">{loadError}</p>
            <iframe
              src={pdfUrl}
              className="w-full h-[1160px] border-none"
              title="Fallback PDF Viewer"
            />
          </div>
        ) : (
          <canvas ref={canvasRef} className="block w-full h-auto bg-white shadow-sm" />
        )}
      </div>
    </>
  );
}
