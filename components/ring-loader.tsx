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

export interface RingLoaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function RingLoader({ className, ...props }: RingLoaderProps) {
  return (
    <>
      <style>{`
        .ld-ring{width:48px;height:48px;border-radius:50%;border:3px solid color-mix(in srgb,currentColor 18%,transparent);border-top-color:currentColor;animation:ring-loader-spin .9s linear infinite}
@keyframes ring-loader-spin{to{transform:rotate(360deg)}}
      `}</style>
      <div className={cn("", className)} {...props}>
        <div className="ld-ring"></div>
      </div>
    </>
  )
}


export default RingLoader;
