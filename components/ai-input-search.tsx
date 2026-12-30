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

// PromptBox — a resizable AI chat input with toolbar actions
// Auto-grows with content, supports attachment and web-search toggle

import { AnimatePresence, motion } from "motion/react";
import { Globe, Paperclip, SendHorizonal } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface PromptBoxProps {
  placeholder?: string;
  onSend?: (text: string) => void;
  className?: string;
}

const MIN_H = 52;
const MAX_H = 200;

function autoSize(el: HTMLTextAreaElement | null) {
  if (!el) return;
  el.style.height = `${MIN_H}px`;
  el.style.height = `${Math.min(el.scrollHeight, MAX_H)}px`;
  el.style.overflowY = el.scrollHeight > MAX_H ? "auto" : "hidden";
}

export function PromptBox({ placeholder = "Ask anything…", onSend, className }: PromptBoxProps) {
  const [text, setText] = useState("");
  const [webSearch, setWebSearch] = useState(false);
  const [focused, setFocused] = useState(false);
  const ref = useRef<HTMLTextAreaElement>(null);

  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend?.(trimmed);
    setText("");
    autoSize(ref.current);
  };

  return (
    <div className={cn("w-full max-w-xl", className)}>
      <div
        className={cn(
          "relative flex flex-col overflow-hidden rounded-2xl transition-shadow duration-200",
          "bg-zinc-100 dark:bg-zinc-800",
          focused
            ? "ring-2 ring-zinc-900/10 border-zinc-900 shadow-[0_0_0_3px_rgba(0,0,0,0.05)] dark:ring-zinc-100/10 dark:border-zinc-100 dark:shadow-[0_0_0_3px_rgba(255,255,255,0.05)]"
            : "ring-1 ring-black/8 dark:ring-white/8"
        )}
        onClick={() => ref.current?.focus()}
      >
        {/* Textarea */}
        <textarea
          ref={ref}
          value={text}
          rows={1}
          placeholder={placeholder}
          className="w-full resize-none bg-transparent px-4 pt-3.5 pb-2 text-sm text-zinc-900 placeholder-zinc-400 outline-none dark:text-zinc-100 dark:placeholder-zinc-500"
          style={{ minHeight: MIN_H, maxHeight: MAX_H }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => {
            setText(e.target.value);
            autoSize(ref.current);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
        />

        {/* Toolbar */}
        <div className="flex items-center justify-between px-3 py-2">
          {/* Left tools */}
          <div className="flex items-center gap-1.5">
            {/* Attach file */}
            <label className="cursor-pointer rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-200 hover:text-zinc-700 dark:hover:bg-zinc-700 dark:hover:text-zinc-200">
              <Paperclip className="h-4 w-4" />
              <input type="file" className="sr-only" />
            </label>

            {/* Web search toggle */}
            <button
              type="button"
              aria-pressed={webSearch}
              onClick={() => setWebSearch((v) => !v)}
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs font-medium transition-all duration-200",
                webSearch
                  ? "border-[#00bf63]/40 bg-[#00bf63]/10 text-[#00bf63]"
                  : "border-transparent bg-zinc-200 text-zinc-400 hover:text-zinc-600 dark:bg-zinc-700 dark:hover:text-zinc-300"
              )}
            >
              <motion.span
                animate={{ rotate: webSearch ? 360 : 0, scale: webSearch ? 1.1 : 1 }}
                transition={{ type: "spring", stiffness: 240, damping: 22 }}
              >
                <Globe className="h-3.5 w-3.5" />
              </motion.span>
              <AnimatePresence>
                {webSearch && (
                  <motion.span
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "auto", opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="overflow-hidden whitespace-nowrap"
                  >
                    Web search
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Send */}
          <button
            type="button"
            aria-label="Send message"
            onClick={submit}
            className={cn(
              "rounded-xl p-2 transition-all duration-150",
              text.trim()
                ? "bg-[#00bf63] text-white shadow-sm hover:bg-[#00a855]"
                : "bg-zinc-200 text-zinc-400 dark:bg-zinc-700"
            )}
          >
            <SendHorizonal className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default PromptBox;
