import React from 'react';

interface AnimationProps {
  type: string;
  color?: string;
  className?: string;
}

export const ThematicAnimation: React.FC<AnimationProps> = ({ type, color = '#B39F85', className = '' }) => {
  const normType = type.toLowerCase().trim();

  // Determine if this is a direct category from "Our Services"
  const isDirectServiceCategory = ['letters', 'lightbox', 'auto', 'stela', 'navigation', 'exhibition'].includes(normType);

  // Define unique colors for fallback cases if color is empty
  const cleanColor = color || '#B39F85';

  // ---------------------------------------------------------
  // SPECIAL SERVICE CATEGORY ANIMATIONS ("Our Services")
  // ---------------------------------------------------------

  // 1. VOLUMETRIC LETTERS ('letters') - 3D Neon Letter Outlines
  if (normType === 'letters') {
    return (
      <div 
        className={`relative w-full h-full overflow-hidden ${className}`}
        style={{
          background: `radial-gradient(circle at 50% 50%, ${cleanColor}3E 0%, ${cleanColor}12 50%, #060506 100%)`
        }}
      >
        {/* Subtle background technical grid */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:15px_15px]" />
        
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full z-10 p-6">
          <defs>
            <filter id="neon-glow-letters" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <style>{`
              @keyframes flicker-letter {
                0%, 100% { opacity: 0.9; stroke-width: 1.5px; }
                50% { opacity: 0.4; stroke-width: 1px; }
                85% { opacity: 0.95; }
              }
              @keyframes float-letter-3d {
                0%, 100% { transform: translateY(0px) rotate(2deg); }
                50% { transform: translateY(-4px) rotate(-2deg); }
              }
              .letter-glow-line {
                filter: url(#neon-glow-letters);
                stroke-linecap: round;
                stroke-linejoin: round;
              }
            `}</style>
          </defs>

          {/* Isometric glowing letter contours (e.g., stylized "L" and "D") */}
          <g style={{ transformOrigin: '50px 50px', animation: 'float-letter-3d 5s infinite ease-in-out' }}>
            {/* Outer isometric box shadow */}
            <path d="M 20,40 L 40,30 L 80,45 L 60,55 Z" fill="none" stroke={`${cleanColor}1C`} strokeWidth="1" />
            
            {/* Styled Dimensional letter L outline */}
            <path 
              d="M 30,35 L 30,65 L 55,65 L 55,58 L 38,58 L 38,35 Z" 
              fill="none" 
              stroke={cleanColor} 
              strokeWidth="2.5" 
              className="letter-glow-line"
              style={{ animation: 'flicker-letter 4s infinite alternate ease-in-out' }}
            />
            
            {/* Inner secondary glowing outline */}
            <path 
              d="M 45,45 L 45,52 L 50,52 Z" 
              fill="none" 
              stroke="#FFF" 
              strokeWidth="1" 
              opacity="0.8" 
            />

            {/* Orbiting star particles */}
            <circle cx="30" cy="35" r="1.5" fill="#FFF" style={{ filter: `drop-shadow(0 0 3px ${cleanColor})` }} />
            <circle cx="55" cy="65" r="1.5" fill="#FFF" style={{ filter: `drop-shadow(0 0 3px ${cleanColor})` }} />
          </g>
        </svg>
      </div>
    );
  }

  // 2. LIGHTBOXES ('lightbox') - Glowing 3D Glass Panel Frame
  if (normType === 'lightbox') {
    return (
      <div 
        className={`relative w-full h-full overflow-hidden ${className}`}
        style={{
          background: `radial-gradient(circle at 50% 50%, ${cleanColor}45 0%, ${cleanColor}15 52%, #050406 100%)`
        }}
      >
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]" />
        
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full z-10 p-5">
          <defs>
            <style>{`
              @keyframes shine-slide {
                0% { stroke-dashoffset: 180; }
                100% { stroke-dashoffset: -180; }
              }
              @keyframes float-box {
                0%, 100% { transform: translateY(0px) rotateX(10deg) rotateY(15deg); }
                50% { transform: translateY(-5px) rotateX(15deg) rotateY(10deg); }
              }
            `}</style>
          </defs>

          {/* Luminous Lightbox Frame in Isometric View */}
          <g style={{ transformOrigin: '50px 50px', transformStyle: 'preserve-3d', animation: 'float-box 6s infinite ease-in-out' }}>
            {/* Background solid panel glow */}
            <polygon points="25,35 75,25 85,65 35,75" fill={`${cleanColor}1A`} stroke={`${cleanColor}40`} strokeWidth="1" />
            
            {/* Glowing neon border lines */}
            <polygon 
              points="25,35 75,25 85,65 35,75" 
              fill="none" 
              stroke={cleanColor} 
              strokeWidth="2.5" 
              style={{ filter: `drop-shadow(0 0 5px ${cleanColor})` }}
            />

            {/* Luminous Core Poster glow */}
            <polygon points="30,38 70,30 78,62 38,70" fill={`${cleanColor}2E`} />

            {/* Diagonal moving glare line on poster */}
            <line 
              x1="20" y1="20" x2="90" y2="90" 
              stroke="#FFF" 
              strokeWidth="1.5" 
              opacity="0.4"
              strokeDasharray="40 100"
              style={{ animation: 'shine-slide 4s infinite linear' }}
            />

            {/* Frame corners */}
            <circle cx="25" cy="35" r="1.2" fill="#FFF" />
            <circle cx="75" cy="25" r="1.2" fill="#FFF" />
            <circle cx="85" cy="65" r="1.2" fill="#FFF" />
            <circle cx="35" cy="75" r="1.2" fill="#FFF" />
          </g>
        </svg>
      </div>
    );
  }

  // 3. VEHICLE WRAPPING ('auto') - Aerodynamic Speed Tunnel Trails
  if (normType === 'auto') {
    return (
      <div 
        className={`relative w-full h-full overflow-hidden ${className}`}
        style={{
          background: `radial-gradient(circle at 35% 45%, ${cleanColor}45 0%, ${cleanColor}12 48%, #040305 100%)`
        }}
      >
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]" />
        
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full z-10 opacity-90">
          <defs>
            <style>{`
              @keyframes dash-flow {
                0% { stroke-dashoffset: 160; }
                100% { stroke-dashoffset: 0; }
              }
              @keyframes opacity-vibe {
                0%, 100% { opacity: 0.7; }
                50% { opacity: 0.95; }
              }
            `}</style>
          </defs>

          {/* Dynamic speed tunnels wrapping layout */}
          <g stroke={cleanColor} fill="none" strokeLinecap="round">
            {/* Dynamic Streamlines */}
            <path 
              d="M -10,35 Q 35,25 75,55 T 110,40" 
              strokeWidth="2.5" 
              strokeDasharray="20 40"
              style={{ animation: 'dash-flow 3.5s infinite linear, opacity-vibe 3s infinite ease-in-out', filter: `drop-shadow(0 0 4px ${cleanColor})` }} 
            />
            <path 
              d="M -10,45 Q 30,35 70,65 T 110,50" 
              strokeWidth="1.2" 
              strokeDasharray="30 50"
              opacity="0.75"
              style={{ animation: 'dash-flow 2.8s infinite linear' }} 
            />
            <path 
              d="M -10,25 Q 40,15 80,45 T 110,30" 
              strokeWidth="0.8" 
              strokeDasharray="15 35"
              opacity="0.45"
              style={{ animation: 'dash-flow 4.5s infinite linear' }} 
            />
          </g>
        </svg>
      </div>
    );
  }

  // 4. ADVERTISING STELAS ('stela') - Monolith vertical laser pulse
  if (normType === 'stela') {
    return (
      <div 
        className={`relative w-full h-full overflow-hidden ${className}`}
        style={{
          background: `radial-gradient(circle at 50% 60%, ${cleanColor}40 0%, ${cleanColor}12 50%, #030204 100%)`
        }}
      >
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:15px_15px]" />
        
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full z-10 p-4">
          <defs>
            <style>{`
              @keyframes float-pyl {
                0%, 100% { transform: translateY(0) scaleY(1); }
                50% { transform: translateY(-3px) scaleY(1.02); }
              }
              @keyframes bubble-up {
                0% { cy: 85; opacity: 0; r: 1; }
                10% { opacity: 0.8; }
                90% { opacity: 0.6; }
                100% { cy: 15; opacity: 0; r: 2.2; }
              }
            `}</style>
          </defs>

          {/* Perspective grid base */}
          <ellipse cx="50" cy="85" rx="35" ry="8" fill="none" stroke={`${cleanColor}33`} strokeWidth="0.8" />
          <ellipse cx="50" cy="85" rx="20" ry="4" fill="none" stroke={`${cleanColor}22`} strokeWidth="0.5" />

          {/* Glowing Vertical Column */}
          <g style={{ transformOrigin: '50px 85px', animation: 'float-pyl 4.5s infinite ease-in-out' }}>
            {/* Monolith main body */}
            <polygon points="44,85 46,20 54,20 56,85" fill={`${cleanColor}20`} stroke={cleanColor} strokeWidth="1.5" style={{ filter: `drop-shadow(0 0 4px ${cleanColor})` }} />
            
            {/* Center glowing line */}
            <line x1="50" y1="85" x2="50" y2="20" stroke="#FFF" strokeWidth="0.8" opacity="0.8" />

            {/* Rising glowing particles inside stela */}
            <circle cx="48" cy="80" r="1.2" fill="#FFF" style={{ animation: 'bubble-up 3s infinite linear' }} />
            <circle cx="52" cy="70" r="1.5" fill="#FFF" style={{ animation: 'bubble-up 2.4s infinite linear', animationDelay: '0.8s' }} />
            <circle cx="49" cy="85" r="1" fill="#FFF" style={{ animation: 'bubble-up 3.8s infinite linear', animationDelay: '1.4s' }} />
          </g>
        </svg>
      </div>
    );
  }

  // 5. INTERNAL NAVIGATION ('navigation') - Ripple Directional chevrons
  if (normType === 'navigation') {
    return (
      <div 
        className={`relative w-full h-full overflow-hidden ${className}`}
        style={{
          background: `radial-gradient(circle at 50% 50%, ${cleanColor}45 0%, ${cleanColor}12 48%, #040305 100%)`
        }}
      >
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:18px_18px]" />
        
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full z-10 p-6">
          <defs>
            <style>{`
              @keyframes pulse-ring-nav {
                0% { transform: scale(0.6); opacity: 0; }
                50% { opacity: 0.8; }
                100% { transform: scale(1.15); opacity: 0; }
              }
              @keyframes chevron-slide {
                0%, 100% { transform: translateY(0); opacity: 0.3; }
                50% { transform: translateY(-5px); opacity: 1; }
              }
            `}</style>
          </defs>

          {/* Floating navigation ring */}
          <g style={{ transformOrigin: '50px 50px' }}>
            <circle cx="50" cy="50" r="30" fill="none" stroke={cleanColor} strokeWidth="1" style={{ animation: 'pulse-ring-nav 4s infinite linear' }} />
            <circle cx="50" cy="50" r="30" fill="none" stroke={cleanColor} strokeWidth="0.5" style={{ animation: 'pulse-ring-nav 4s infinite linear', animationDelay: '2s' }} />
            
            {/* Elegant glowing compass star */}
            <path d="M 50,25 L 53,47 L 75,50 L 53,53 L 50,75 L 47,53 L 25,50 L 47,47 Z" fill={`${cleanColor}1A`} stroke={cleanColor} strokeWidth="1" />
            <circle cx="50" cy="50" r="2.5" fill="#FFF" style={{ filter: `drop-shadow(0 0 4px ${cleanColor})` }} />

            {/* Glowing directional arrows */}
            <path 
              d="M 45,15 L 50,10 L 55,15" 
              fill="none" 
              stroke={cleanColor} 
              strokeWidth="2.2" 
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ animation: 'chevron-slide 2.5s infinite ease-in-out', filter: `drop-shadow(0 0 3px ${cleanColor})` }}
            />
          </g>
        </svg>
      </div>
    );
  }

  // 6. EXHIBITION STANDS ('exhibition') - Isometric structural grid frame
  if (normType === 'exhibition') {
    return (
      <div 
        className={`relative w-full h-full overflow-hidden ${className}`}
        style={{
          background: `radial-gradient(circle at 50% 50%, ${cleanColor}40 0%, ${cleanColor}15 52%, #050406 100%)`
        }}
      >
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:15px_15px]" />
        
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full z-10 p-5">
          <defs>
            <style>{`
              @keyframes float-exh {
                0%, 100% { transform: translateY(0px) rotateY(-5deg); }
                50% { transform: translateY(-4px) rotateY(5deg); }
              }
              @keyframes beam-spark {
                0%, 100% { opacity: 0.3; stroke-width: 0.8px; }
                50% { opacity: 0.85; stroke-width: 1.5px; }
              }
            `}</style>
          </defs>

          {/* 3D Wireframe Grid Stage */}
          <g style={{ transformOrigin: '50px 50px', animation: 'float-exh 5.5s infinite ease-in-out' }}>
            {/* Stage bottom platform */}
            <polygon points="15,65 50,50 85,65 50,80" fill={`${cleanColor}10`} stroke={`${cleanColor}30`} strokeWidth="1" />
            
            {/* Structural wire pillars */}
            <line x1="15" y1="65" x2="15" y2="30" stroke={cleanColor} strokeWidth="1" style={{ animation: 'beam-spark 3s infinite ease-in-out' }} />
            <line x1="50" y1="50" x2="50" y2="15" stroke={cleanColor} strokeWidth="1" />
            <line x1="85" y1="65" x2="85" y2="30" stroke={cleanColor} strokeWidth="1" style={{ animation: 'beam-spark 3s infinite ease-in-out', animationDelay: '1.5s' }} />
            
            {/* Stage ceiling frame */}
            <polygon points="15,30 50,15 85,30 50,45" fill="none" stroke={cleanColor} strokeWidth="1.2" style={{ filter: `drop-shadow(0 0 4px ${cleanColor})` }} />

            {/* Glowing spotlight core in center */}
            <circle cx="50" cy="45" r="2" fill="#FFF" style={{ filter: `drop-shadow(0 0 5px ${cleanColor})` }} />
            
            {/* Light beam projection downward */}
            <polygon points="50,45 35,70 65,70" fill={`url(#beam-gradient-${cleanColor.replace('#','')})`} opacity="0.15" />
            
            <linearGradient id={`beam-gradient-${cleanColor.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={cleanColor} stopOpacity="1" />
              <stop offset="100%" stopColor={cleanColor} stopOpacity="0" />
            </linearGradient>
          </g>
        </svg>
      </div>
    );
  }

  // ---------------------------------------------------------
  // GENERAL VIBRANT STYLES FOR THE PORTFOLIO CARDS
  // ---------------------------------------------------------

  // Determine standard style mappings for cases (e.g., from Portfolio or details)
  let styleType = 'wave';
  if (normType.includes('stela') || normType.includes('pylon') || normType.includes('tablichki') || normType.includes('plates') || normType.includes('navigation') || normType.includes('1') || normType.includes('3') || normType.includes('exhibition') || normType.includes('stands')) {
    styleType = 'grid';
  } else if (normType.includes('letters') || normType.includes('bukvy') || normType.includes('box') || normType.includes('lightbox') || normType.includes('panels') || normType.includes('0') || normType.includes('4')) {
    styleType = 'rings';
  } else if (normType.includes('auto') || normType.includes('van') || normType.includes('transport') || normType.includes('facade') || normType.includes('wall') || normType.includes('2')) {
    styleType = 'wave';
  } else {
    // Elegant fallback layout
    styleType = 'wave';
  }

  // 1. COSMIC WAVE / NEON SWEEP STYLE (Matches Card 1 perfectly)
  if (styleType === 'wave') {
    return (
      <div 
        className={`relative w-full h-full overflow-hidden ${className}`}
        style={{
          background: `radial-gradient(circle at 35% 45%, ${cleanColor}52 0%, ${cleanColor}1A 45%, #050405 100%)`
        }}
      >
        {/* Soft atmospheric backlight overlays for ultimate vibrant glows */}
        <div 
          className="absolute inset-0 opacity-[0.3] blur-[30px] pointer-events-none transition-all duration-1000"
          style={{
            background: `radial-gradient(circle at 75% 60%, ${cleanColor} 0%, transparent 60%)`
          }}
        />
        <div 
          className="absolute inset-0 opacity-[0.25] blur-[40px] pointer-events-none transition-all duration-1000"
          style={{
            background: `radial-gradient(circle at 20% 30%, ${cleanColor}E0 0%, transparent 50%)`
          }}
        />

        {/* Technical blueprint grid overlay */}
        <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]" />

        {/* Beautiful vector smooth wave curve */}
        <svg viewBox="0 0 200 120" preserveAspectRatio="none" className="absolute inset-0 w-full h-full z-10 opacity-95">
          <defs>
            <linearGradient id={`wave-gradient-${cleanColor.replace('#','')}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff" stopOpacity={0.3} />
              <stop offset="40%" stopColor={cleanColor} stopOpacity={0.9} />
              <stop offset="65%" stopColor={cleanColor} stopOpacity={1} />
              <stop offset="100%" stopColor="#000" stopOpacity={0.1} />
            </linearGradient>
            <filter id={`wave-glow-${cleanColor.replace('#','')}`} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" result="blur1" />
              <feGaussianBlur stdDeviation="10" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <style>{`
              @keyframes path-pulse-wave {
                0%, 100% { stroke-width: 2.8px; opacity: 0.9; }
                50% { stroke-width: 4px; opacity: 1; }
              }
              .neon-wave-line-vibrant {
                animation: path-pulse-wave 4s infinite ease-in-out;
              }
              @keyframes spark-drift {
                0% { stroke-dashoffset: 240; }
                100% { stroke-dashoffset: 0; }
              }
              .sparkle-trail {
                stroke-dasharray: 8 120;
                animation: spark-drift 5s infinite linear;
              }
            `}</style>
          </defs>

          {/* Strong Glowing underlying path */}
          <path 
            d="M -10,95 Q 60,85 110,55 T 210,15" 
            fill="none" 
            stroke={cleanColor} 
            strokeWidth="9" 
            opacity="0.5" 
            filter={`url(#wave-glow-${cleanColor.replace('#','')})`}
          />
          <path 
            d="M -10,95 Q 60,85 110,55 T 210,15" 
            fill="none" 
            stroke={`url(#wave-gradient-${cleanColor.replace('#','')})`} 
            strokeWidth="3.2" 
            className="neon-wave-line-vibrant"
            strokeLinecap="round"
          />

          {/* Intensely glowing white core trail */}
          <path 
            d="M -10,95 Q 60,85 110,55 T 210,15" 
            fill="none" 
            stroke="#FFF" 
            strokeWidth="1.2" 
            className="sparkle-trail"
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 5px ${cleanColor})` }}
          />

          {/* Secondary parallel wave path for extra depth */}
          <path 
            d="M -10,105 Q 50,95 100,65 T 210,25" 
            fill="none" 
            stroke={cleanColor} 
            strokeWidth="1.5" 
            opacity="0.45" 
          />
        </svg>

        {/* Dynamic ambient drifting star particles for high visual fidelity */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          <div className="absolute top-[25%] left-[20%] w-1.5 h-1.5 rounded-full bg-white opacity-40 blur-[0.5px] animate-pulse" style={{ animationDuration: '3s' }} />
          <div className="absolute top-[65%] left-[75%] w-2 h-2 rounded-full bg-white opacity-50 blur-[0.5px] animate-pulse" style={{ animationDuration: '4s', animationDelay: '1s' }} />
          <div className="absolute top-[45%] left-[50%] w-1 h-1 rounded-full bg-white opacity-30 blur-[0.5px] animate-pulse" style={{ animationDuration: '2.5s', animationDelay: '1.5s' }} />
        </div>

        {/* Premium gloss highlight sheen overlay */}
        <div className="absolute top-0 left-0 right-0 h-2/3 bg-gradient-to-b from-white/[0.08] to-transparent pointer-events-none" />
      </div>
    );
  }

  // 2. PERSPECTIVE GRID / VIRTUAL HORIZON STAGE (Matches Card 2 perfectly)
  if (styleType === 'grid') {
    return (
      <div 
        className={`relative w-full h-full overflow-hidden ${className}`}
        style={{
          background: `radial-gradient(circle at 50% 60%, ${cleanColor}45 0%, ${cleanColor}1C 50%, #030204 100%)`
        }}
      >
        {/* Luminous atmospheric lighting */}
        <div 
          className="absolute inset-x-0 bottom-0 h-[85%] opacity-45 blur-[35px] pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 100%, ${cleanColor} 0%, transparent 70%)`
          }}
        />
        <div 
          className="absolute w-56 h-56 rounded-full opacity-[0.22] blur-[40px] pointer-events-none"
          style={{
            left: '10%',
            top: '10%',
            background: `radial-gradient(circle, ${cleanColor} 0%, transparent 70%)`
          }}
        />

        {/* Horizon glowing light beam bar */}
        <div 
          className="absolute w-full h-[3px] opacity-70 blur-[1px] z-20" 
          style={{
            top: '35%',
            backgroundColor: '#FFF',
            boxShadow: `0 0 15px ${cleanColor}, 0 0 6px ${cleanColor}`
          }}
        />

        {/* Futuristic perspective horizon grid */}
        <svg viewBox="0 0 200 120" preserveAspectRatio="none" className="absolute inset-0 w-full h-full z-10 opacity-95">
          <defs>
            <linearGradient id={`grid-fade-${cleanColor.replace('#','')}`} x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor={cleanColor} stopOpacity={0.9} />
              <stop offset="50%" stopColor={cleanColor} stopOpacity={0.4} />
              <stop offset="100%" stopColor={cleanColor} stopOpacity={0.02} />
            </linearGradient>
            <style>{`
              @keyframes grid-shimmer-fast {
                0% { opacity: 0.55; }
                50% { opacity: 0.9; }
                100% { opacity: 0.55; }
              }
              .persp-grid-vibrant {
                animation: grid-shimmer-fast 3.5s infinite ease-in-out;
              }
              @keyframes line-glow-fast {
                0% { stroke-dashoffset: 220; }
                100% { stroke-dashoffset: 0; }
              }
              .glow-pulse-line-vibrant {
                stroke-dasharray: 50 100;
                animation: line-glow-fast 5s infinite linear;
              }
            `}</style>
          </defs>

          {/* Perspective Lines from a vanishing point above horizon (100, 35) */}
          <g stroke={`url(#grid-fade-${cleanColor.replace('#','')})`} strokeWidth="1.2" className="persp-grid-vibrant">
            {/* Perspective vertical radiating rays */}
            <line x1="100" y1="35" x2="-60" y2="125" />
            <line x1="100" y1="35" x2="-20" y2="125" strokeWidth="1.3" />
            <line x1="100" y1="35" x2="15" y2="125" />
            <line x1="100" y1="35" x2="50" y2="125" />
            <line x1="100" y1="35" x2="85" y2="125" strokeWidth="1.4" />
            <line x1="100" y1="35" x2="115" y2="125" strokeWidth="1.4" />
            <line x1="100" y1="35" x2="150" y2="125" />
            <line x1="100" y1="35" x2="185" y2="125" />
            <line x1="100" y1="35" x2="220" y2="125" strokeWidth="1.3" />
            <line x1="100" y1="35" x2="260" y2="125" />

            {/* Horizontal Grid lines getting exponentially closer to horizon */}
            <line x1="-60" y1="46" x2="260" y2="46" strokeWidth="0.4" opacity="0.3" />
            <line x1="-60" y1="52" x2="260" y2="52" strokeWidth="0.5" opacity="0.4" />
            <line x1="-60" y1="60" x2="260" y2="60" strokeWidth="0.7" opacity="0.5" />
            <line x1="-60" y1="71" x2="260" y2="71" strokeWidth="0.9" opacity="0.6" />
            <line x1="-60" y1="86" x2="260" y2="86" strokeWidth="1.1" opacity="0.8" />
            <line x1="-60" y1="105" x2="260" y2="105" strokeWidth="1.4" opacity="1" />
          </g>

          {/* Active laser-sweep lines pulsing down */}
          <path 
            d="M 100,35 L 15,125 M 100,35 L 185,125" 
            fill="none" 
            stroke="#FFF" 
            strokeWidth="1.8" 
            className="glow-pulse-line-vibrant opacity-90" 
            style={{ filter: `drop-shadow(0 0 4px ${cleanColor})` }}
          />
        </svg>
      </div>
    );
  }

  // 3. 3D CONCENTRIC ORBITAL RINGS STYLE
  if (styleType === 'rings') {
    return (
      <div 
        className={`relative w-full h-full overflow-hidden ${className}`}
        style={{
          background: `radial-gradient(circle at 50% 50%, ${cleanColor}4D 0%, ${cleanColor}1E 46%, #040305 100%)`
        }}
      >
        {/* Vivid ambient backing glow */}
        <div 
          className="absolute inset-0 opacity-[0.3] blur-[40px] pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${cleanColor} 0%, transparent 65%)`
          }}
        />

        {/* Delicate technical blueprint overlay */}
        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:18px_18px]" />

        <svg viewBox="0 0 200 120" preserveAspectRatio="none" className="absolute inset-0 w-full h-full z-10">
          <defs>
            <style>{`
              @keyframes rotate-ring-vibrant-1 {
                0% { transform: rotate(0deg) scale(0.95); }
                50% { transform: rotate(180deg) scale(1.06); }
                100% { transform: rotate(360deg) scale(0.95); }
              }
              @keyframes rotate-ring-vibrant-2 {
                0% { transform: rotate(360deg) scale(1.04); }
                50% { transform: rotate(180deg) scale(0.94); }
                100% { transform: rotate(0deg) scale(1.04); }
              }
              .spinning-ring-vibrant-1 {
                transform-origin: 100px 60px;
                animation: rotate-ring-vibrant-1 16s infinite linear;
              }
              .spinning-ring-vibrant-2 {
                transform-origin: 100px 60px;
                animation: rotate-ring-vibrant-2 11s infinite linear;
              }
            `}</style>
          </defs>

          {/* Nested orbital ellipses with beautiful high-intensity glows */}
          <g className="spinning-ring-vibrant-1" opacity="0.85">
            <ellipse cx="100" cy="60" rx="76" ry="24" fill="none" stroke={cleanColor} strokeWidth="1.5" strokeDasharray="120 70" style={{ filter: `drop-shadow(0 0 5px ${cleanColor})` }} />
            <circle cx="176" cy="60" r="3.5" fill="#FFF" style={{ filter: `drop-shadow(0 0 5px ${cleanColor})` }} />
          </g>

          <g className="spinning-ring-vibrant-2" opacity="0.65">
            <ellipse cx="100" cy="60" rx="54" ry="17" fill="none" stroke={cleanColor} strokeWidth="1" strokeDasharray="50 50" />
            <circle cx="46" cy="60" r="2.5" fill="#FFF" style={{ filter: `drop-shadow(0 0 4px ${cleanColor})` }} />
          </g>

          {/* Core ring with brilliant outline */}
          <ellipse cx="100" cy="60" rx="34" ry="11" fill="none" stroke="#FFF" strokeWidth="2" style={{ filter: `drop-shadow(0 0 6px ${cleanColor})` }} />
        </svg>
      </div>
    );
  }

  // Fallback beautiful flow layout
  return (
    <div 
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 50%, ${cleanColor}38 0%, #030303 100%)`
      }}
    />
  );
};
