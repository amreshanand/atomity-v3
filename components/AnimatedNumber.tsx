"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface Props {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedNumber({ value, prefix="", suffix="", duration=1600, className="" }: Props) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin:"-5% 0px" });
  const raf = useRef<number|null>(null);

  useEffect(()=>{
    if (!inView) return;
    const start = performance.now();
    const run = (now: number) => {
      const p = Math.min((now-start)/duration,1);
      const e = 1-(1-p)**4;
      setDisplay(e*value);
      if (p<1) raf.current = requestAnimationFrame(run);
    };
    raf.current = requestAnimationFrame(run);
    return ()=>{ if(raf.current) cancelAnimationFrame(raf.current); };
  },[inView,value,duration]);

  const fmt = Math.round(display).toLocaleString();
  return <span ref={ref} className={className}>{prefix}{fmt}{suffix}</span>;
}
