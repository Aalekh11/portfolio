import React from 'react';
import { motion } from 'framer-motion';

export default function Canvas3D() {
  const panelStyle: React.CSSProperties = {
    width: '100%',
    minHeight: 480,
    borderRadius: 28,
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.12)',
    background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.95), rgba(2, 6, 23, 0.95))',
    boxShadow: '0 0 60px rgba(34, 211, 238, 0.16)',
    position: 'relative',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      style={panelStyle}
      className="shadow-[0_0_80px_rgba(34,211,238,0.14)]"
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at top left, rgba(34, 211, 238, 0.18), transparent 28%), radial-gradient(circle at bottom right, rgba(192, 132, 252, 0.15), transparent 32%)',
          pointerEvents: 'none',
        }}
      />

      <motion.div
        initial={{ y: 0 }}
        animate={{ y: [0, -6, 0], rotate: [0, 0.4, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'relative', padding: 20, height: '100%' }}
      >
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <span style={{ width: 10, height: 10, borderRadius: '999px', background: '#fb7185' }} />
          <span style={{ width: 10, height: 10, borderRadius: '999px', background: '#fde68a' }} />
          <span style={{ width: 10, height: 10, borderRadius: '999px', background: '#4ade80' }} />
        </div>

        <div style={{ borderRadius: 24, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(2, 6, 23, 0.84)', padding: 22, height: 'calc(100% - 44px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: 13, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#67e8f9', marginBottom: 10 }}>
            Selected Focus
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#f8fafc', lineHeight: 1.2, marginBottom: 12 }}>
            Product-led, motion-rich experiences
          </div>
          <div style={{ color: '#cbd5e1', fontSize: 16, lineHeight: 1.8, maxWidth: 360 }}>
            Full-stack delivery with thoughtful UI, strong architecture, and AI-assisted workflows that help turn ideas into polished product experiences.
          </div>

          <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {['React', 'TypeScript', 'Node.js', 'AI workflows',
              "Java Spring Boot"
            ].map((item) => (
              <span key={item} style={{ borderRadius: 999, border: '1px solid rgba(255,255,255,0.12)', padding: '8px 12px', fontSize: 13, color: '#e2e8f0', background: 'rgba(255,255,255,0.05)' }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
