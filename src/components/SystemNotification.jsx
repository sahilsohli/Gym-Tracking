import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';

export default function SystemNotification() {
  const { notifications, removeNotification } = useGameStore();

  return (
    <div style={{
       position: 'fixed',
       top: '40px',
       left: '50%',
       transform: 'translateX(-50%)',
       zIndex: 100000,
       pointerEvents: 'none',
       display: 'flex',
       flexDirection: 'column',
       gap: 15,
       width: '100%',
       maxWidth: '500px',
       padding: '0 20px'
    }}>
      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, scale: 0.8, y: -50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            style={{
               background: 'rgba(5, 5, 12, 0.95)',
               border: `2px solid ${n.type === 'error' ? '#ef4444' : 'var(--neon-purple)'}`,
               boxShadow: `0 0 30px ${n.type === 'error' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(168, 85, 247, 0.3)'}`,
               padding: '24px',
               borderRadius: '16px',
               pointerEvents: 'auto',
               position: 'relative',
               overflow: 'hidden',
               backdropFilter: 'blur(10px)'
            }}
          >
            {/* Scanlines Effect */}
            <div style={{
               position: 'absolute',
               inset: 0,
               background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0px, transparent 1px, transparent 2px)',
               pointerEvents: 'none'
            }} />

            <div style={{ 
               display: 'flex', 
               flexDirection: 'column', 
               gap: 8,
               position: 'relative',
               zIndex: 2
            }}>
               <div style={{ 
                  fontSize: '0.6rem', 
                  fontWeight: 900, 
                  letterSpacing: '4px', 
                  color: n.type === 'error' ? '#ef4444' : 'var(--neon-purple)',
                  fontFamily: 'var(--font-display)',
                  textTransform: 'uppercase'
               }}>
                  [ SYSTEM {n.type === 'error' ? 'REJECTION' : 'NOTIFICATION'} ]
               </div>
               <div style={{ 
                  fontSize: '1rem', 
                  fontWeight: 700, 
                  color: 'white',
                  fontFamily: 'var(--font-main)',
                  lineHeight: '1.4'
               }}>
                  {n.message}
               </div>
            </div>

            {/* Closing Indicator Bar */}
            <motion.div 
               initial={{ width: '100%' }}
               animate={{ width: 0 }}
               transition={{ duration: 4, ease: 'linear' }}
               style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  height: '3px',
                  background: n.type === 'error' ? '#ef4444' : 'var(--neon-purple)',
                  opacity: 0.6
               }}
            />

            <button 
               onClick={() => removeNotification(n.id)}
               style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  background: 'transparent',
                  border: 'none',
                  color: 'rgba(255,255,255,0.3)',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  fontWeight: 900
               }}
            >
               ✕
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
