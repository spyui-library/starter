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

// LiveNotifications — Real-time animated notification feed component

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { User, Bell, CheckCircle2 } from "lucide-react";

// Mock data for social proof notifications
const NOTIFICATIONS = [
  {
    id: 1,
    title: "New Booking",
    message: "John D. just booked a funnel consultation.",
    time: "Just now",
    icon: <CalendarIcon className="w-5 h-5 text-blue-500" />
  },
  {
    id: 2,
    title: "Project Completed",
    message: "SaaS VSL delivered for TechFlow Inc.",
    time: "2m ago",
    icon: <CheckCircle2 className="w-5 h-5 text-green-500" />
  },
  {
    id: 3,
    title: "New Member",
    message: "Sarah M. joined the private community.",
    time: "5m ago",
    icon: <User className="w-5 h-5 text-purple-500" />
  },
  {
    id: 4,
    title: "Revenue Milestone",
    message: "$240K funnel case study published.",
    time: "10m ago",
    icon: <TrendingUpIcon className="w-5 h-5 text-yellow-500" />
  }
];

function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );
}

function TrendingUpIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

export default function LiveNotifications() {
  const [visibleNotifications, setVisibleNotifications] = useState<typeof NOTIFICATIONS>([]);

  useEffect(() => {
    // Initial delay before showing the first notification
    const initialTimer = setTimeout(() => {
      setVisibleNotifications([NOTIFICATIONS[0]]);
    }, 100);

    // Interval to cycle through notifications
    const interval = setInterval(() => {
      setVisibleNotifications((prev) => {
        if (prev.length === 0) return [NOTIFICATIONS[0]];
        
        // Find the index of the most recently added notification
        const lastId = prev[0].id;
        const currentIndex = NOTIFICATIONS.findIndex(n => n.id === lastId);
        const nextIndex = (currentIndex + 1) % NOTIFICATIONS.length;
        
        // Add new to top, keep max 3
        const newStack = [NOTIFICATIONS[nextIndex], ...prev].slice(0, 3);
        return newStack;
      });
    }, 2500);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="relative flex min-h-[300px] w-full items-center justify-center pointer-events-none z-40">
      <div className="relative w-72 sm:w-80 flex items-end justify-center h-full pb-10">
        <AnimatePresence>
        {visibleNotifications.map((notif, index) => {
          // Calculate dynamic styles based on position in stack
          const isTop = index === 0;
          const scale = 1 - index * 0.05;
          const opacity = 1 - index * 0.3;
          const yOffset = index * -10;

          return (
            <motion.div
              key={notif.id}
              layout
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ 
                opacity: opacity, 
                y: yOffset, 
                scale: scale,
                zIndex: 10 - index
              }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
              transition={{ 
                type: "spring", 
                stiffness: 300, 
                damping: 25,
                mass: 1
              }}
              className="absolute bottom-10 w-full"
              style={{ originY: 1, transformOrigin: "bottom center" }}
            >
              <div className={`flex items-start gap-3 p-4 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-border/50 backdrop-blur-xl transition-all duration-300 ${isTop ? 'bg-background/90' : 'bg-background/60'}`}>
                <div className="shrink-0 p-2 rounded-2xl bg-foreground/5">
                  {notif.icon}
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="text-sm font-bold text-foreground truncate">{notif.title}</p>
                    <span className="text-[10px] font-medium text-foreground/40 whitespace-nowrap">{notif.time}</span>
                  </div>
                  <p className="text-xs font-medium text-foreground/60 leading-tight">
                    {notif.message}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
        </AnimatePresence>
      </div>
    </div>
  );
}
