"use client";
/* SPDX-License-Identifier: MIT
 * License scope: this source file only.
 * MIT License
 *
 * Copyright (c) 2026 Yugha S. (Spy UI)
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
// Source: Spy UI – Animated React & Next.js UI Component Library | https://spyui.online

import * as React from "react";

// DropZone — drag-and-drop file uploader with animated progress
// Supports drag states, file validation, and simulated upload progress

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, FileText, Trash2, UploadCloud, XCircle } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// ─── Types ─────────────────────────────────────────────────────────────────────

type UploadPhase = "idle" | "over" | "uploading" | "done" | "failed";

interface ValidationError {
  reason: string;
  code: "type" | "size" | "custom";
}

export interface DropZoneProps {
  accept?: string[];
  maxSizeMb?: number;
  simulateMs?: number;
  onSuccess?: (file: File) => void;
  onError?: (err: ValidationError) => void;
  validate?: (file: File) => ValidationError | null;
  className?: string;
}

// ─── Helpers ───────────────────────────────────────────────────────────────────

const DEFAULT_MAX_MB = 10;

function readableSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const exp = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / 1024 ** exp).toFixed(1)} ${units[exp]}`;
}

// ─── Sub-components ────────────────────────────────────────────────────────────

function UploadIcon() {
  return (
    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-100 ring-1 ring-zinc-200 dark:bg-zinc-800 dark:ring-zinc-700">
      <UploadCloud className="h-7 w-7 text-zinc-400" />
    </div>
  );
}

function ProgressRing({ pct }: { pct: number }) {
  const r = 20;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <svg viewBox="0 0 50 50" className="h-14 w-14 -rotate-90">
      <circle cx="25" cy="25" r={r} fill="none" stroke="currentColor" strokeWidth="4" className="text-zinc-200 dark:text-zinc-700" />
      <circle
        cx="25"
        cy="25"
        r={r}
        fill="none"
        stroke="#00bf63"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circ}`}
        style={{ transition: "stroke-dasharray 0.15s linear" }}
      />
    </svg>
  );
}

// ─── Main ──────────────────────────────────────────────────────────────────────

export function DropZone({
  accept,
  maxSizeMb = DEFAULT_MAX_MB,
  simulateMs = 2200,
  onSuccess,
  onError,
  validate,
  className,
}: DropZoneProps) {
  const [phase, setPhase] = useState<UploadPhase>("idle");
  const [pct, setPct] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [errMsg, setErrMsg] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const reset = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPhase("idle");
    setPct(0);
    setFile(null);
    setErrMsg("");
  }, []);

  const runUpload = useCallback(
    (f: File) => {
      setFile(f);
      setPhase("uploading");
      setPct(0);

      if (simulateMs === 0) {
        setPhase("done");
        onSuccess?.(f);
        return;
      }

      const tickMs = simulateMs / 20;
      timerRef.current = setInterval(() => {
        setPct((prev) => {
          const next = prev + 5;
          if (next >= 100) {
            clearInterval(timerRef.current!);
            setPhase("done");
            onSuccess?.(f);
            return 100;
          }
          return next;
        });
      }, tickMs);
    },
    [simulateMs, onSuccess]
  );

  const processFile = useCallback(
    (f: File) => {
      if (accept && accept.length > 0) {
        const ext = "." + f.name.split(".").pop()?.toLowerCase();
        const mimeOk = accept.some((a) => f.type.startsWith(a.replace("*", "")));
        const extOk = accept.some((a) => a === ext || a === f.type);
        if (!mimeOk && !extOk) {
          const err: ValidationError = { reason: `Unsupported file type (${f.type || ext})`, code: "type" };
          setErrMsg(err.reason);
          setPhase("failed");
          onError?.(err);
          return;
        }
      }

      if (f.size > maxSizeMb * 1024 * 1024) {
        const err: ValidationError = { reason: `File exceeds ${maxSizeMb} MB limit`, code: "size" };
        setErrMsg(err.reason);
        setPhase("failed");
        onError?.(err);
        return;
      }

      const custom = validate?.(f);
      if (custom) {
        setErrMsg(custom.reason);
        setPhase("failed");
        onError?.(custom);
        return;
      }

      runUpload(f);
    },
    [accept, maxSizeMb, validate, onError, runUpload]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setPhase("idle");
      const dropped = e.dataTransfer.files[0];
      if (dropped) processFile(dropped);
    },
    [processFile]
  );

  const onInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const picked = e.target.files?.[0];
      if (picked) processFile(picked);
      e.target.value = "";
    },
    [processFile]
  );

  return (
    <div
      className={cn(
        "relative flex h-72 w-full max-w-lg flex-col items-center justify-center overflow-hidden rounded-[1.75rem] border-2 border-dashed transition-all duration-200",
        phase === "over"
          ? "scale-[1.015] border-[#00bf63] bg-[#00bf63]/5"
          : phase === "failed"
          ? "border-red-400 bg-red-50 dark:bg-red-900/10"
          : phase === "done"
          ? "border-[#00bf63] bg-[#00bf63]/5"
          : "border-zinc-200 bg-white/60 backdrop-blur-sm dark:border-zinc-700 dark:bg-zinc-900/60",
        className
      )}
      onDragOver={(e) => { e.preventDefault(); setPhase("over"); }}
      onDragLeave={() => setPhase("idle")}
      onDrop={onDrop}
      onClick={() => phase === "idle" && inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        className="sr-only"
        accept={accept?.join(",")}
        onChange={onInputChange}
      />

      <AnimatePresence mode="wait">
        {phase === "idle" && (
          <motion.div
            key="idle"
            className="flex flex-col items-center gap-1 px-6 text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <UploadIcon />
            <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
              Drop a file here, or{" "}
              <span className="text-[#00bf63] underline underline-offset-2 cursor-pointer">browse</span>
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {accept ? accept.join(", ") : "Any file type"} · max {maxSizeMb} MB
            </p>
          </motion.div>
        )}

        {phase === "over" && (
          <motion.div
            key="over"
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <UploadCloud className="h-10 w-10 text-[#00bf63]" />
            <p className="text-sm font-semibold text-[#00bf63]">Release to upload</p>
          </motion.div>
        )}

        {phase === "uploading" && (
          <motion.div
            key="uploading"
            className="flex flex-col items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ProgressRing pct={pct} />
            <div className="text-center">
              <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {file?.name}
              </p>
              <p className="text-xs text-zinc-400">{pct}% uploaded</p>
            </div>
          </motion.div>
        )}

        {phase === "done" && file && (
          <motion.div
            key="done"
            className="flex flex-col items-center gap-3"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "backOut" }}
          >
            <CheckCircle2 className="h-10 w-10 text-[#00bf63]" />
            <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-4 py-2 shadow-sm dark:border-zinc-700 dark:bg-zinc-800/80">
              <FileText className="h-4 w-4 shrink-0 text-zinc-500" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-zinc-800 dark:text-zinc-100">{file.name}</p>
                <p className="text-xs text-zinc-400">{readableSize(file.size)}</p>
              </div>
              <button
                type="button"
                aria-label="Remove file"
                onClick={(e) => { e.stopPropagation(); reset(); }}
                className="ml-2 rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-red-500 dark:hover:bg-zinc-700"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}

        {phase === "failed" && (
          <motion.div
            key="failed"
            className="flex flex-col items-center gap-2 px-6 text-center"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <XCircle className="h-10 w-10 text-red-500" />
            <p className="text-sm font-medium text-red-600 dark:text-red-400">{errMsg}</p>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); reset(); }}
              className="mt-1 rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              Try again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default DropZone;
