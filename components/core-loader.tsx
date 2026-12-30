"use client"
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

import * as React from "react"
import { cn } from "@/lib/utils"

export interface CoreLoaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function CoreLoader({ className, ...props }: CoreLoaderProps) {
  return (
    <>
      <style>{`
        .ld-core-loader-core{width:20px;height:20px;border-radius:50%;background:currentColor;animation:core-loader-core 1.4s ease-in-out infinite}
@keyframes core-loader-core{0%,to{box-shadow:0 0 color-mix(in srgb,currentColor 35%,transparent);transform:scale(1)}50%{box-shadow:0 0 0 18px transparent;transform:scale(.8)}}
      `}</style>
      <div className={cn("", className)} {...props}>
        <div className="ld-core-loader-core"></div>
      </div>
    </>
  )
}


export default CoreLoader;
