"use client";

import { motion } from "framer-motion";

export function LoadingSkeleton() {
  return (
    <div className="skeleton-wrapper" aria-label="Loading cloud data..." aria-busy="true">
      {/* Center chart skeleton */}
      <div className="skeleton-card">
        <div className="skeleton-line skeleton-line--wide" />
        <div className="skeleton-line skeleton-line--narrow" />
        <div className="skeleton-bars">
          {[65, 30, 50, 20, 40, 25].map((h, i) => (
            <motion.div
              key={i}
              className="skeleton-bar"
              style={{ height: `${h}%` }}
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 1.4, delay: i * 0.1, repeat: Infinity }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        .skeleton-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          min-block-size: 400px;
        }
        .skeleton-card {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border-subtle);
          border-radius: var(--radius-xl);
          padding: 24px;
          inline-size: clamp(260px, 38vw, 440px);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .skeleton-line {
          block-size: 16px;
          border-radius: var(--radius-sm);
          background: color-mix(in srgb, var(--color-border-subtle) 80%, transparent);
          animation: pulse 1.4s ease-in-out infinite;
        }
        .skeleton-line--wide { inline-size: 60%; }
        .skeleton-line--narrow { inline-size: 35%; }
        .skeleton-bars {
          display: flex;
          align-items: flex-end;
          gap: 10px;
          block-size: 120px;
          padding-block-start: 12px;
        }
        .skeleton-bar {
          flex: 1;
          background: color-mix(in srgb, var(--color-accent-success) 25%, transparent);
          border-radius: var(--radius-sm);
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </div>
  );
}
