// Source: Spy UI – Animated React & Next.js UI Component Library | https://spyui.online
import * as React from "react"
import { cn } from "@/lib/utils"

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

export interface MarkerTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string;
  markerColor?: string;
}

export function MarkerText({ 
  text, 
  markerColor = "#FF4FD8", // Vibrant pink by default
  className, 
  ...props 
}: MarkerTextProps) {
  const id = React.useId().replace(/:/g, "");

  return (
    <>
      <style>{`
        .fx-marker-${id} {
          --marker-color: ${markerColor};
          
          position: relative;
          display: inline-block;
          font-family: inherit;
          font-weight: inherit;
          color: var(--foreground);
          z-index: 1;
          
          /* Smoothly animate the text popping up slightly */
          transition: transform 0.4s cubic-bezier(0.3, 1.5, 0.5, 1);
        }

        .fx-marker-${id}::before {
          content: "";
          position: absolute;
          left: -0.1em;
          bottom: 0.15em;
          height: 0.45em;
          width: calc(100% + 0.2em);
          
          /* Organic, hand-drawn marker shape */
          background: var(--marker-color);
          border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
          
          /* Start hidden and draw from the left */
          transform-origin: left center;
          transform: rotate(-1.5deg) scaleX(0);
          
          z-index: -1;
          opacity: 0.8;
          
          /* Super smooth drawing transition */
          transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.3s ease;
        }

        .fx-marker-${id}:hover {
          /* Add a slight dynamic bounce and tilt to the text */
          transform: translateY(-0.05em) rotate(-1deg);
        }

        .fx-marker-${id}:hover::before {
          /* Draw the marker fully */
          transform: rotate(-1.5deg) scaleX(1);
          opacity: 1;
        }
      `}</style>
      <span className={cn(`fx-marker-${id}`, className)} {...props}>
        {text}
      </span>
    </>
  )
}


export default MarkerText;
