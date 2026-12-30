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
import React from "react";
import { Fingerprint } from "lucide-react";

export function FingerprintAuthButton({ children, onClick, className = "" }: { children: React.ReactNode, onClick?: () => void, className?: string }) {
  return (
    <button
      onClick={onClick}
      className={`group relative w-48 h-16 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden active:scale-95 transition-transform ${className}`}
    >
      <span className="relative z-20 text-zinc-400 group-hover:text-transparent transition-colors duration-300 font-medium">
        {children}
      </span>

      {/* Fingerprint SVG Background (hidden by default) */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
        <Fingerprint size={32} strokeWidth={1.5} className="text-emerald-500 opacity-30" aria-hidden="true" />
      </div>

      {/* Sweeping Laser Line */}
      <div className="absolute left-0 right-0 h-0.5 bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.5)] z-20 opacity-0 group-hover:opacity-100 transition-opacity group-hover:animate-[scan_2s_ease-in-out_infinite]"></div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scan {
          0%, 100% { top: 10%; }
          50% { top: 90%; }
        }
      `}} />
    </button>
  );
}


export default FingerprintAuthButton;
