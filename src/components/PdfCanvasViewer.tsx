"use client";

import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";

interface PdfCanvasViewerProps {
  pdfUrl: string;
  currentPage: number;
  onPageCountLoaded?: (count: number) => void;
  isBlankPage?: boolean;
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
  isBlankPage = false,
}: PdfCanvasViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pdfDoc, setPdfDoc] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(!isBlankPage);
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
    if (isBlankPage) {
      setIsLoading(false);
      return;
    }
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
  }, [scriptLoaded, pdfUrl, onPageCountLoaded, isBlankPage]);

  // Render specific Page to Canvas
  useEffect(() => {
    if (isBlankPage || !pdfDoc || !canvasRef.current) return;

    let renderTask: any = null;
    const pageNumber = Math.min(Math.max(1, currentPage), pdfDoc.numPages);

    pdfDoc.getPage(pageNumber).then((page: any) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const context = canvas.getContext("2d");
      if (!context) return;

      // Fit exactly to standard 800px width with natural aspect ratio
      const baseViewport = page.getViewport({ scale: 1 });
      const targetWidth = 800;
      const scale = targetWidth / baseViewport.width;
      const viewport = page.getViewport({ scale });

      // HiDPI backing store for sharp text rendering
      const outputScale = window.devicePixelRatio || 1;
      canvas.width = Math.floor(viewport.width * outputScale);
      canvas.height = Math.floor(viewport.height * outputScale);
      canvas.style.width = `${targetWidth}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;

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
  }, [pdfDoc, currentPage, isBlankPage]);

  // Render Blank A4 Sheet
  if (isBlankPage) {
    return (
      <div className="w-[800px] h-[1130px] bg-white relative flex flex-col pointer-events-none p-10 border border-slate-200 shadow-sm">
        <div className="border-2 border-dashed border-slate-300 rounded-xl w-full h-full p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b-2 border-slate-200 pb-4">
            <div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">WORKSHEET PRACTICE SHEET</h3>
              <p className="text-xs text-slate-500 font-medium">Extra Space for Calculations, Notes & Solutions</p>
            </div>
            <div className="text-right text-xs text-slate-400 font-mono">
              <span>Date: ____________</span>
              <br />
              <span>Score: ______ / ______</span>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center text-slate-300 font-bold text-sm select-none">
            [ Blank A4 Practice Sheet • Place Blank Boxes or MCQ Checkpoints here ]
          </div>
          <div className="text-center text-[10px] text-slate-400 font-mono border-t border-slate-200 pt-3">
            NextSem Academy • Self-Paced Learning Worksheet
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Script
        src="/pdfjs/pdf.js"
        strategy="afterInteractive"
        onLoad={handleScriptLoad}
      />

      <div className="w-[800px] min-h-[1130px] relative bg-white flex flex-col items-center justify-start pointer-events-none">
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 z-10 gap-3">
            <div className="w-8 h-8 border-4 border-[#e05688] border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-bold text-slate-600 font-mono">
              Loading NCERT Page {currentPage}...
            </span>
          </div>
        )}

        {loadError ? (
          <div className="w-full min-h-[1130px] flex flex-col items-center justify-center p-6 text-center text-slate-500">
            <p className="text-sm font-bold text-rose-500 mb-2">Could not render page canvas</p>
            <p className="text-xs max-w-sm mb-4">{loadError}</p>
            <iframe
              src={pdfUrl}
              className="w-full h-[1130px] border-none"
              title="Fallback PDF Viewer"
            />
          </div>
        ) : (
          <canvas ref={canvasRef} className="block w-[800px] h-auto bg-white" />
        )}
      </div>
    </>
  );
}
