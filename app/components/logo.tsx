"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
  enablePathGlow?: boolean;
  enableEyeGlow?: boolean;
  enableColorShift?: boolean;
  enableEntryAnimation?: boolean;
  pathColor?: string;
  eyeColor?: string;
  animationDuration?: number;
}

const Logo = ({ 
  width = 200, 
  height = 200, 
  className = '',
  enablePathGlow = true,
  enableEyeGlow = true,
  enableColorShift = true,
  enableEntryAnimation = true,
  pathColor = '#2563eb',
  eyeColor = '#2563eb',
  animationDuration = 2
}: LogoProps) => {
  return (
    <motion.svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 200 200"
      width={width}
      height={height}
      className={className}
      initial={enableEntryAnimation ? { scale: 0.8, opacity: 0 } : { scale: 1, opacity: 1 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={enableEntryAnimation ? { duration: 0.8, ease: "easeOut" } : { duration: 0 }}
    >
      <defs>
        <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: pathColor, stopOpacity: 1 }}>
            {enableColorShift && (
              <motion.animate
                attributeName="stop-color"
                values={`${pathColor}; #3b82f6; ${pathColor}`}
                dur={`${animationDuration}s`}
                repeatCount="indefinite"
              />
            )}
          </stop>
          <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }}>
            {enableColorShift && (
              <motion.animate
                attributeName="stop-color"
                values="#3b82f6; ${pathColor}; #3b82f6"
                dur={`${animationDuration}s`}
                repeatCount="indefinite"
              />
            )}
          </stop>
        </linearGradient>
        
        {enablePathGlow && (
          <filter id="pathGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feFlood floodColor={pathColor} floodOpacity="0.3" result="color"/>
            <feComposite in="color" in2="blur" operator="in" result="glow"/>
            <feMerge>
              <feMergeNode in="glow"/>
              <feMergeNode in="glow"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        )}
        
        {enableEyeGlow && (
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        )}

        {enableEyeGlow && (
          <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor={eyeColor} stopOpacity="0.6">
              <animate 
                attributeName="stop-opacity"
                values="0.6;0.2;0.6"
                dur={`${animationDuration}s`}
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="100%" stopColor={eyeColor} stopOpacity="0"/>
          </radialGradient>
        )}
      </defs>

      <g transform="translate(100,100)">
        <motion.path 
          d="M-30,0 C-30,-20 -10,-20 0,-10 C10,0 30,0 30,-20 C30,-40 0,-40 -15,-20 C-30,0 -30,20 -15,20 C0,20 10,0 20,-10 C30,-20 30,0 30,0"
          fill="none"
          stroke={pathColor}
          strokeWidth="12"
          strokeLinecap="round"
          strokeOpacity="0.1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: animationDuration, ease: "easeInOut" }}
        />
        
        <motion.path 
          d="M-30,0 C-30,-20 -10,-20 0,-10 C10,0 30,0 30,-20 C30,-40 0,-40 -15,-20 C-30,0 -30,20 -15,20 C0,20 10,0 20,-10 C30,-20 30,0 30,0"
          fill="none"
          stroke="url(#flowGradient)"
          strokeWidth="8"
          strokeLinecap="round"
          filter={enablePathGlow ? "url(#pathGlow)" : undefined}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: animationDuration, ease: "easeInOut" }}
        />
        
        {enablePathGlow && (
          <motion.path 
            d="M-30,0 C-30,-20 -10,-20 0,-10 C10,0 30,0 30,-20 C30,-40 0,-40 -15,-20 C-30,0 -30,20 -15,20 C0,20 10,0 20,-10 C30,-20 30,0 30,0"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0.3, 0.5, 0.3] }}
            transition={{ 
              pathLength: { duration: animationDuration, ease: "easeInOut" },
              opacity: { duration: animationDuration, repeat: Infinity, ease: "easeInOut" }
            }}
          />
        )}
        
        <g filter={enableEyeGlow ? "url(#glow)" : undefined}>
          {enableEyeGlow && (
            <motion.circle 
              cx="-15" 
              cy="-5" 
              r="8" 
              fill="url(#eyeGlow)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            />
          )}
          <motion.circle 
            cx="-15" 
            cy="-5" 
            r="4" 
            fill={eyeColor}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [1, 0.7, 1],
              fill: enableColorShift ? [eyeColor, '#60a5fa', eyeColor] : eyeColor
            }}
            transition={{ 
              duration: animationDuration,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </g>

        <g filter={enableEyeGlow ? "url(#glow)" : undefined}>
          {enableEyeGlow && (
            <motion.circle 
              cx="5" 
              cy="-5" 
              r="8" 
              fill="url(#eyeGlow)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            />
          )}
          <motion.circle 
            cx="5" 
            cy="-5" 
            r="4" 
            fill={eyeColor}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [1, 0.7, 1],
              fill: enableColorShift ? [eyeColor, '#93c5fd', eyeColor] : eyeColor
            }}
            transition={{ 
              duration: animationDuration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.3
            }}
          />
        </g>
      </g>
    </motion.svg>
  );
};

export default Logo;