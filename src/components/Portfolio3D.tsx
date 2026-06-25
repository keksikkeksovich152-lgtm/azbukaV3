import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Briefcase
} from 'lucide-react';
import { ThematicAnimation } from './ThematicAnimations';
import { motion, AnimatePresence } from 'framer-motion';

const scrollToElementWithOffset = (element: HTMLElement | null) => {
  if (!element) return;
  const headerOffset = window.innerWidth < 640 ? 80 : 100;
  const elementPosition = element.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  });
};

interface CaseDetail {
  title: string;
  client: string;
  video: string;
  category: string;
  year: string;
  desc: string;
  color: string;
  specs: {
    material: string;
    lighting: string;
    warranty: string;
    cert: string;
  };
}

const CARD_CASES: CaseDetail[] = [
  {
    title: 'Световые буквы',
    client: 'Velorah Studio',
    video: '',
    category: 'Наружная реклама',
    year: '2026',
    desc: 'Объемные световые буквы из жидкого акрила с контражурной диодной подсветкой на металлической подложке. Обеспечивают максимальную яркость и долговечность изделия.',
    color: '#FF3B30',
    specs: {
      material: 'Жидкий акрил, АКП',
      lighting: 'Контражур диод ELF 12V',
      warranty: 'Гарантия 5 лет по ГОСТ',
      cert: 'Постановление 902-ПП'
    }
  },
  {
    title: 'Брендирование авто',
    client: 'EngineTech',
    video: '',
    category: 'Транспортная оклейка',
    year: '2025',
    desc: 'Полная виниловая оклейка корпоративного автопарка с использованием износостойкой ламинации и светоотражающих элементов для круглосуточной видимости на дороге.',
    color: '#007AFF',
    specs: {
      material: 'Литой винил KPMF / 3M',
      lighting: 'Светоотражение 3M Scotch',
      warranty: 'Срок службы от 7 лет',
      cert: 'Защитная ламинация 100мк'
    }
  },
  {
    title: 'Интерьерный стенд',
    client: 'RoboTech Exhibition',
    video: '',
    category: 'Выставочные стенды',
    year: '2026',
    desc: 'Сложный интерактивный выставочный стенд со светодиодными порталами, встроенными мультимедиа-зонами и программируемой фоновой подсветкой.',
    color: '#34C759',
    specs: {
      material: 'МДФ премиум, клик-профиль',
      lighting: 'RGB диоды с контроллером',
      warranty: 'Пожарный класс КМ1',
      cert: 'Интерактивная мультимедиа'
    }
  },
  {
    title: 'Тонкий Лайтбокс',
    client: 'Bake & Coffee Co.',
    video: '',
    category: 'Интерьерная реклама',
    year: '2026',
    desc: 'Сверхтонкие световые панели FrameLight с алюминиевым клик-профилем для оперативной и легкой смены рекламных плакатов и яркой торцевой подсветкой.',
    color: '#FF9500',
    specs: {
      material: 'Анодированный клик-профиль',
      lighting: 'Торцевая LED линейка',
      warranty: 'Яркость до 5000 Lux',
      cert: 'Быстрая замена плаката'
    }
  },
  {
    title: 'Рекламная Стела',
    client: 'Сеть АЗС Энергия',
    video: '',
    category: 'Наружные конструкции',
    year: '2025',
    desc: '6-метровая отдельно стоящая рекламная стела со встроенной динамической диодной ценой, усиленным каркасом и антивандальным композитным покрытием.',
    color: '#AF52DE',
    specs: {
      material: 'Усиленный стальной каркас',
      lighting: 'Динамические цены LED',
      warranty: 'Ветровые нагрузки 32 м/с',
      cert: 'Проектная док. КМ / КМД'
    }
  },
  {
    title: 'Медиафасад',
    client: 'NeoPlaza Mall',
    video: '',
    category: 'Светодиодный фасад',
    year: '2026',
    desc: "Прозрачный светодиодный сетчатый медиафасад, интегрированный в панорамное остекление витрин торгового центра. Не перекрывает дневной свет внутри здания.",
    color: '#34C759',
    specs: {
      material: 'Сетчатый прозрачный АКП',
      lighting: 'SMD диоды высокой яркости',
      warranty: 'Прозрачность до 75%',
      cert: 'Энергоэффективность А++'
    }
  },
  {
    title: 'Премиум неон',
    client: 'Glow Bar & Lounge',
    video: '',
    category: 'Интерьерный неон',
    year: '2026',
    desc: "Дизайнерское интерьерное панно из высококачественного профессионального силиконового неона на прочной подложке из закаленного прозрачного акрила.",
    color: '#FF3B30',
    specs: {
      material: 'Профессиональный силикон',
      lighting: 'Диодный неон 120 шт/м',
      warranty: 'Ресурс работы 50к часов',
      cert: 'Безопасное питание 12V'
    }
  },
  {
    title: 'Пилоны Навигации',
    client: 'БЦ Кристалл',
    video: '',
    category: 'Внутренняя навигация',
    year: '2026',
    desc: "Навигационные интерьерные пилоны из нержавеющей шлифованной стали премиум-класса с фрезерованными световыми индексами и мягким рассеиванием.",
    color: '#007AFF',
    specs: {
      material: 'Шлифованная сталь AISI 304',
      lighting: 'Рассеиватель Plexiglas',
      warranty: 'Лазерная резка прецизион',
      cert: 'Эксклюзивный дизайн'
    }
  },
  {
    title: 'Архитектурный Пилон',
    client: 'Premium Residence',
    video: '',
    category: 'Входные группы',
    year: '2025',
    desc: "Монументальный архитектурный пилон входной группы из композитного материала и керамогранита со скрытыми диодными линиями подсветки швов.",
    color: '#AF52DE',
    specs: {
      material: 'Керамогранит, металлокаркас',
      lighting: 'Скрытые диодные швы',
      warranty: 'Морозостойкость F300',
      cert: 'Антивандальная защита'
    }
  },
  {
    title: 'Интерактивная Стена',
    client: 'TechSpace Solutions',
    video: '',
    category: 'Экспозиционные решения',
    year: '2026',
    desc: "Светодиодная интерактивная стена с программируемой динамической заливкой, реагирующей на приближение посетителей с помощью системы датчиков присутствия.",
    color: '#FF9500',
    specs: {
      material: 'LED панели HD разрешения',
      lighting: 'Датчики приближения/движ',
      warranty: 'Программируемая динамика',
      cert: 'Контроллер Novastar'
    }
  }
];

export const Portfolio3D: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = CARD_CASES[activeIndex];
  const totalCount = CARD_CASES.length;

  const [isMobile, setIsMobile] = useState(false);
  const mobileContainerRef = useRef<HTMLDivElement>(null);

  // Touch and Drag states
  const [dragStartX, setDragStartX] = useState<number | null>(null);
  const [dragStartY, setDragStartY] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // High-performance synced refs to prevent stale closures in RequestAnimationFrame loop
  const isHoveredRef = useRef(false);
  const dragStartXRef = useRef<number | null>(null);
  const flippedIndicesRef = useRef<Record<number, boolean>>({});

  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    dragStartXRef.current = dragStartX;
  }, [dragStartX]);

  const cardsRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frameId = useRef<number>(0);
  
  // Continuous scroll progress
  const progress = useRef<number>(0);

  // Flip and interactive rotation tracking
  const [flippedIndices, setFlippedIndices] = useState<Record<number, boolean>>({});

  useEffect(() => {
    flippedIndicesRef.current = flippedIndices;
  }, [flippedIndices]);
  const hasDragged = useRef(false);
  const dragRotY = useRef(0);
  const dragRotX = useRef(0);
  const dragStartRotY = useRef(0);
  const dragStartRotX = useRef(0);
  const flipAngles = useRef<number[]>(CARD_CASES.map(() => 0));

  // Track mouse coordinates for interactive 3D parallax tilt with inertia damping
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Responsive state containing card dimensions
  const [metrics, setMetrics] = useState({
    cardW: 460,
    cardH: 290,
  });

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const isMobileView = w < 640;
      setIsMobile(isMobileView);

      let cardW = isMobileView ? 320 : 460;
      let cardH = isMobileView ? 200 : 290;

      setMetrics({ cardW, cardH });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalCount);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalCount) % totalCount);
  };

  // Safe non-blocking Touch Handlers for Mobile (No scroll hijacking)
  const handleTouchStart = (e: React.TouchEvent) => {
    const val = e.touches[0].clientX;
    setDragStartX(val);
    setDragStartY(e.touches[0].clientY);
    dragStartXRef.current = val;
    dragStartRotY.current = dragRotY.current;
    dragStartRotX.current = dragRotX.current;
    hasDragged.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isMobile) {
      // Disable touch-drag card rotation and swipe-switching on mobile.
      // This allows natural vertical page scrolling and completely prevents "epileptic fits".
      return;
    }
    if (dragStartXRef.current === null || dragStartY === null) return;
    
    const diffX = e.touches[0].clientX - dragStartXRef.current;
    const diffY = e.touches[0].clientY - dragStartY;

    if (Math.abs(diffX) > 8 || Math.abs(diffY) > 8) {
      hasDragged.current = true;
    }

    // Horizontal touch drag rotates around Y-axis
    dragRotY.current = dragStartRotY.current + diffX * 1.2;

    // Vertical touch drag rotates around X-axis
    dragRotX.current = dragStartRotX.current - diffY * 1.2;

    // Swipe up/down by > 160px to switch card
    if (Math.abs(diffY) > 160) {
      if (diffY > 0) {
        handlePrev(); // swipe down -> previous
      } else {
        handleNext(); // swipe up -> next
      }
      setDragStartX(null);
      setDragStartY(null);
      dragStartXRef.current = null;
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const val = e.clientX;
    setDragStartX(val);
    setDragStartY(e.clientY);
    dragStartXRef.current = val;
    dragStartRotY.current = dragRotY.current;
    dragStartRotX.current = dragRotX.current;
    hasDragged.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (dragStartXRef.current === null || dragStartY === null) return;
    const diffX = e.clientX - dragStartXRef.current;
    const diffY = e.clientY - dragStartY;

    if (Math.abs(diffX) > 8 || Math.abs(diffY) > 8) {
      hasDragged.current = true;
    }

    // Horizontal mouse drag rotates around Y-axis
    dragRotY.current = dragStartRotY.current + diffX * 1.2;

    // Vertical mouse drag rotates around X-axis
    dragRotX.current = dragStartRotX.current - diffY * 1.2;

    // Vertical mouse drag scrolls carousel if large deliberate move
    if (Math.abs(diffY) > 160) {
      if (diffY > 0) {
        handlePrev();
      } else {
        handleNext();
      }
      setDragStartX(null);
      setDragStartY(null);
      dragStartXRef.current = null;
    }
  };

  const handleMouseUp = () => {
    setDragStartX(null);
    setDragStartY(null);
    dragStartXRef.current = null;
  };

  const lastWheelTime = useRef(0);
  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - lastWheelTime.current < 350) return;
    lastWheelTime.current = now;

    if (e.deltaY > 0) {
      handleNext();
    } else if (e.deltaY < 0) {
      handlePrev();
    }
  };

  // Keep a ref of activeIndex to access inside renderLoop without rebuilds
  const activeIndexRef = useRef(activeIndex);
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Compute positions, rotations, and visual rules at 60fps
  const renderLoop = () => {
    // Smoothly snap to the activeIndex
    let diff = activeIndexRef.current - progress.current;
    
    // Solve circular wrapping for shortest path transition
    const halfCount = totalCount / 2;
    while (diff > halfCount) diff -= totalCount;
    while (diff < -halfCount) diff += totalCount;
    
    progress.current += diff * 0.12;

    // Smoothly interpolate current mouse variables towards their target positions (damping/inertia logic)
    mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.08;
    mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.08;

    // Smoothly decelerate active drag Y and X rotation to 0 when released AND not hovered
    if (dragStartXRef.current === null && !isHoveredRef.current) {
      dragRotY.current += (0 - dragRotY.current) * 0.12;
      dragRotX.current += (0 - dragRotX.current) * 0.12;
    }

    const cards = cardsRefs.current;
    const { cardH } = metrics;

    const continuousProgress = progress.current;
    
    // No auto-play/auto-scrolling anymore, so virtual index is just the continuousProgress
    let virtualActiveIndex = continuousProgress;

    for (let i = 0; i < totalCount; i++) {
      const card = cards[i];
      if (!card) continue;

      // Solve circular wrapping to get closest representation in [-totalCount/2, totalCount/2]
      let offset = i - virtualActiveIndex;
      const halfCount = totalCount / 2;
      while (offset > halfCount) offset -= totalCount;
      while (offset < -halfCount) offset += totalCount;

      const absOffset = Math.abs(offset);

      // Visibility thresholds (from empty space to empty space)
      if (isMobile) {
        if (absOffset > 1.2) {
          card.style.visibility = 'hidden';
          continue;
        } else {
          card.style.visibility = 'visible';
        }
      } else {
        if (absOffset > 2.2) {
          card.style.visibility = 'hidden';
          continue;
        } else {
          card.style.visibility = 'visible';
        }
      }

      // Spacing gap between cards
      const gap = isMobile ? 16 : 30;

      // Calculate vertical position (Y)
      const y = offset * (cardH + gap);
      
      // Calculate depth position (Z) receding into distance
      const z = -absOffset * 110;

      // Calculate base rotation X: top cards tilt backward, bottom cards tilt backward
      const baseRotX = offset * 14;

      // Animate flip state smoothly for each card
      const targetFlipAngle = flippedIndicesRef.current[i] ? 180 : 0;
      if (!flipAngles.current[i] && flipAngles.current[i] !== 0) {
        flipAngles.current[i] = 0;
      }
      flipAngles.current[i] += (targetFlipAngle - flipAngles.current[i]) * 0.12;

      // Mouse interactive tilt 3D (amplified when hovered)
      const centerFactor = Math.max(0, 1 - absOffset);
      const maxTiltY = isHoveredRef.current ? 26 : 15;
      const maxTiltX = isHoveredRef.current ? 18 : 12;
      const activeTiltX = -mouse.current.y * maxTiltX * centerFactor;
      const activeTiltY = mouse.current.x * maxTiltY * centerFactor;

      // Apply drag X-axis and Y-axis rotation only to the active card
      const activeDragRotX = i === activeIndexRef.current ? dragRotX.current : 0;
      const activeDragRotY = i === activeIndexRef.current ? dragRotY.current : 0;

      const totalRotX = baseRotX + activeTiltX + activeDragRotX;
      const totalRotY = flipAngles.current[i] + activeTiltY + activeDragRotY;

      // Set z-index based on depth
      card.style.zIndex = Math.round(z - absOffset * 10).toString();
      
      // Opacity fades out symmetrically to give "из пустоты в пустоту" feel
      const opacity = Math.max(0, 1 - absOffset * 0.75);
      card.style.opacity = opacity.toFixed(2);

      // Apply gorgeous 3D transform matrix
      card.style.transform = `translateY(${y.toFixed(2)}px) translateZ(${z.toFixed(2)}px) rotateX(${totalRotX.toFixed(2)}deg) rotateY(${totalRotY.toFixed(2)}deg) rotateZ(-3deg)`;
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Screen-space cursor offset relative to window center, clamped to [-1.0, 1.0] range
      const rx = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const ry = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      mouse.current.targetX = Math.max(-1, Math.min(1, rx));
      mouse.current.targetY = Math.max(-1, Math.min(1, ry));
    };

    const handleMouseLeave = () => {
      // Return gently to center orientation when mouse focus is lost or moves away
      mouse.current.targetX = 0;
      mouse.current.targetY = 0;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const tick = () => {
      renderLoop();
      frameId.current = requestAnimationFrame(tick);
    };

    frameId.current = requestAnimationFrame(tick);
    return () => {
      if (frameId.current) cancelAnimationFrame(frameId.current);
    };
  }, [metrics, isMobile]);

  const handleConsultationScroll = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      const msgTextarea = document.querySelector('textarea[placeholder*="Описание задачи"]') as HTMLTextAreaElement;
      if (msgTextarea) {
        msgTextarea.value = `Здравствуйте! Меня заинтересовал проект "${activeProject.title}" (${activeProject.category}) для заказчика "${activeProject.client}". Хочу обсудить аналогичное решение.`;
        const event = new Event('input', { bubbles: true });
        msgTextarea.dispatchEvent(event);
      }
    }
  };

  // Slices for 3D volumetric depth with 30% reduced thickness
  // Span from -1.47px to 1.47px creates an extremely premium real 3D volume feel
  // Slices for 3D volumetric depth with 30% reduced thickness
  // Span from -1.47px to 1.47px creates an extremely premium real 3D volume feel.
  // On mobile, we reduce this to exactly 2 faces (front and back) to save 60% of rendering layers for performance.
  const thicknessLayers = isMobile ? [-1.5, 1.5] : [-1.47, -0.73, 0, 0.73, 1.47];

  if (isMobile) {
    const project = CARD_CASES[activeIndex];
    const isFlipped = !!flippedIndices[activeIndex];

    return (
      <div ref={mobileContainerRef} className="w-full max-w-4xl mx-auto px-4">
        <div className="relative w-full flex flex-col items-center py-2">
          
          {/* Top Row for Mobile: Navigation & Arrows on top of deck */}
          <div className="w-full max-w-[340px] flex items-center justify-between mb-4 px-1 z-30">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-foreground/[0.03] border border-foreground/5 shadow-sm backdrop-blur-md">
              <Briefcase size={12} className="text-[#B39F85]" />
              <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#B39F85] font-bold">
                Проект {activeIndex + 1}/{totalCount}
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-foreground/[0.03] border border-foreground/5 p-1 rounded-xl">
              <button
                onClick={() => {
                  handlePrev();
                  setTimeout(() => {
                    scrollToElementWithOffset(mobileContainerRef.current);
                  }, 50);
                }}
                className="p-1.5 rounded-lg hover:bg-foreground/5 text-foreground transition-all active:scale-90 cursor-pointer"
                title="Назад"
              >
                <ChevronLeft size={16} />
              </button>
              <div className="w-[1px] h-3 bg-foreground/10" />
              <button
                onClick={() => {
                  handleNext();
                  setTimeout(() => {
                    scrollToElementWithOffset(mobileContainerRef.current);
                  }, 50);
                }}
                className="p-1.5 rounded-lg hover:bg-foreground/5 text-foreground transition-all active:scale-90 cursor-pointer"
                title="Вперед"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Simple 2D Card Container with pristine 3D flip card animation */}
          <div 
            className="relative w-full max-w-[340px] h-[340px] flex items-center justify-center select-none"
            style={{ perspective: '1000px' }}
          >
            <div 
              className="w-full h-full relative transition-transform duration-500 ease-out cursor-pointer"
              style={{ 
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
              }}
              onClick={() => {
                setFlippedIndices(prev => ({
                  ...prev,
                  [activeIndex]: !prev[activeIndex]
                }));
                setTimeout(() => {
                  scrollToElementWithOffset(mobileContainerRef.current);
                }, 50);
              }}
            >
              {/* FRONT FACE */}
              <div 
                className="absolute inset-0 rounded-[24px] border border-white/10 overflow-hidden bg-gradient-to-br from-[#121110] to-[#0A0908] p-6 flex flex-col justify-between"
                style={{ 
                  backfaceVisibility: 'hidden',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.15)'
                }}
              >
                {/* Year Badge */}
                <div 
                  className="absolute right-5 top-5 px-3 py-1 rounded-md border text-[10px] font-mono font-black tracking-widest uppercase z-30"
                  style={{ 
                    borderColor: `${project.color}df`, 
                    color: '#ffffff',
                    textShadow: `0 0 5px ${project.color}`,
                    boxShadow: `0 0 10px ${project.color}40, inset 0 0 6px ${project.color}20`
                  }}
                >
                  {project.year}
                </div>

                {/* Info */}
                <div className="flex flex-col mt-1">
                  <span className="text-[8px] font-mono tracking-widest text-[#B39F85] uppercase font-black">ФАБРИКА ВЕЛОРА</span>
                  <span className="text-[10px] text-white/80 font-semibold font-mono mt-1 uppercase tracking-wider">{project.category}</span>
                </div>

                {/* Colored Radial Backglow (no SVG animations for mobile speed) */}
                <div 
                  className="absolute -inset-10 opacity-30 blur-2xl pointer-events-none z-0"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${project.color} 0%, transparent 65%)`
                  }}
                />

                <div className="z-10">
                  <h4 className="text-base font-black tracking-tight text-white leading-tight uppercase mb-2">
                    {project.title}
                  </h4>
                  <div className="flex flex-col">
                    <span className="text-[7px] font-mono tracking-wider text-white/40 uppercase">ЗАКАЗЧИК</span>
                    <span className="text-xs font-black text-white/95 truncate font-sans">
                      {project.client}
                    </span>
                  </div>
                </div>

                {/* Clean corner color dot */}
                <div className="absolute right-6 bottom-6 w-2 h-2 rounded-full" style={{ backgroundColor: project.color }} />
              </div>

              {/* BACK FACE */}
              <div 
                className="absolute inset-0 rounded-[24px] border border-white/10 overflow-hidden bg-gradient-to-br from-[#0D0C0B] to-[#050404] p-6 flex flex-col justify-between"
                style={{ 
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.15)'
                }}
              >
                {/* Back Face Background Radial Glow */}
                <div 
                  className="absolute -inset-10 opacity-15 blur-2xl pointer-events-none z-0"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${project.color} 0%, transparent 60%)`
                  }}
                />

                {/* Top Row */}
                <div className="flex items-center justify-between border-b border-white/10 pb-2 z-10">
                  <span className="text-[8px] font-mono tracking-widest text-[#B39F85] uppercase font-bold truncate max-w-[50%]">
                    {project.category}
                  </span>
                  <span className="text-[8px] font-mono text-white/50 uppercase font-medium truncate max-w-[45%] text-right">
                    {project.client}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-center py-2 z-10">
                  <h4 className="text-xs font-black text-white tracking-tight uppercase leading-tight">
                    {project.title}
                  </h4>
                  <p className="text-[10px] text-white/85 font-sans leading-relaxed mt-1.5 overflow-y-auto" style={{ maxHeight: '100px' }}>
                    {project.desc}
                  </p>
                </div>

                {/* Tech Specs */}
                <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[9px] border-t border-white/10 pt-2 z-10 font-mono">
                  <div className="flex flex-col min-w-0">
                    <span className="text-[6px] text-white/40 uppercase font-bold">МАТЕРИАЛ</span>
                    <span className="text-white/85 font-bold truncate leading-tight">{project.specs.material}</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[6px] text-white/40 uppercase font-bold">ПОДСВЕТКА</span>
                    <span className="text-white/85 font-bold truncate leading-tight">{project.specs.lighting}</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[6px] text-white/40 uppercase font-bold">ГАРАНТИЯ</span>
                    <span className="text-white/85 font-bold truncate leading-tight">{project.specs.warranty}</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[6px] text-white/40 uppercase font-bold">СТАНДАРТ</span>
                    <span className="text-white/85 font-bold truncate leading-tight">{project.specs.cert}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Bullet Indicators */}
          <div className="flex items-center gap-1.5 mt-4 mb-6 z-30">
            {CARD_CASES.map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveIndex(idx);
                    setTimeout(() => {
                      scrollToElementWithOffset(mobileContainerRef.current);
                    }, 50);
                  }}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    isActive ? 'bg-[#B39F85] w-6' : 'bg-foreground/20 hover:bg-foreground/40 w-2'
                  }`}
                  title={`Слайд ${idx + 1}`}
                />
              );
            })}
          </div>

          {/* Centered CTA */}
          <div className="w-full flex flex-col items-center pt-2 z-20">
            <button
              onClick={handleConsultationScroll}
              className="px-8 py-3.5 rounded-2xl bg-foreground text-background font-black text-xs uppercase tracking-widest hover:opacity-90 active:scale-[0.99] transition-all flex items-center gap-2.5 shadow-xl cursor-pointer"
            >
              <Sparkles size={14} className="text-[#B39F85]" />
              <span>Хочу аналогичный проект</span>
            </button>
          </div>

          {/* Info tip */}
          <div className="mt-4 text-center text-[10px] font-mono text-muted-foreground/50 px-4">
            <span>*Нажмите на карту, чтобы перевернуть её. Используйте стрелки или индикаторы для переключения.</span>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6">
      {/* Outer Premium Section Frame (Borderless/Transparent) */}
      <div className="relative w-full flex flex-col items-center py-4">
        {/* Decorative Background Glows */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#B39F85]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-foreground/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full flex flex-col items-center relative z-10">
          
          {/* Top Row for PC & Mobile: Navigation & Arrows on top of deck */}
          <div className="w-full max-w-[340px] sm:max-w-[480px] flex items-center justify-between mb-4 px-1 z-30">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-foreground/[0.03] border border-foreground/5 shadow-sm backdrop-blur-md">
              <Briefcase size={12} className="text-[#B39F85]" />
              <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.15em] text-[#B39F85] font-bold">
                Проект {activeIndex + 1}/{totalCount}
              </span>
            </div>

            {/* Navigation Arrows directly above the deck */}
            <div className="flex items-center gap-1.5 bg-foreground/[0.03] border border-foreground/5 p-1 rounded-xl">
              <button
                onClick={handlePrev}
                className="p-1.5 rounded-lg hover:bg-foreground/5 text-foreground transition-all active:scale-90 cursor-pointer"
                title="Назад"
              >
                <ChevronLeft size={16} />
              </button>
              <div className="w-[1px] h-3 bg-foreground/10" />
              <button
                onClick={handleNext}
                className="p-1.5 rounded-lg hover:bg-foreground/5 text-foreground transition-all active:scale-90 cursor-pointer"
                title="Вперед"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* 3D PERSPECTIVE ENVIRONMENT FRAME */}
          <div 
            className="relative w-full max-w-[340px] sm:max-w-[500px] h-[360px] sm:h-[500px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
            style={{ perspective: '1350px' }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
            onMouseEnter={() => {
              setIsHovered(true);
              isHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              setIsHovered(false);
              isHoveredRef.current = false;
              handleMouseUp();
            }}
            onWheel={handleWheel}
          >
            {/* Inner 3D Stage */}
            <div 
              className="w-full h-full relative flex items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {CARD_CASES.map((project, idx) => {
                return (
                  <div
                    key={idx}
                    ref={(el) => { cardsRefs.current[idx] = el; }}
                    className="absolute select-none cursor-pointer"
                    style={{
                      width: `${metrics.cardW}px`,
                      height: `${metrics.cardH}px`,
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'visible',
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (hasDragged.current) return;
                      
                      const activeIdx = activeIndexRef.current;
                      if (idx !== activeIdx) {
                        setActiveIndex(idx);
                        scrollToElementWithOffset(e.currentTarget);
                      } else {
                        // Toggle flip state on clean click or tap release
                        setFlippedIndices((prev) => {
                          const next = {
                            ...prev,
                            [idx]: !prev[idx]
                          };
                          flippedIndicesRef.current = next;
                          return next;
                        });
                        scrollToElementWithOffset(e.currentTarget);
                      }
                    }}
                  >
                    {/* Build physical 3D volumetric thickness by dense parallel layering */}
                    {thicknessLayers.map((zOffset, layerIdx) => {
                      const isFrontFace = layerIdx === thicknessLayers.length - 1;
                      const isBackFace = layerIdx === 0;

                      // Middle structural slices to simulate 3D depth/volume
                      if (!isFrontFace && !isBackFace) {
                        return (
                          <div
                            key={layerIdx}
                            className="absolute inset-0 rounded-[24px] border border-white/5 pointer-events-none overflow-hidden"
                            style={{
                              backgroundColor: '#1C1B1A',
                              transform: `translateZ(${zOffset}px)`,
                            }}
                          />
                        );
                      }

                      // Front Face slice
                      if (isFrontFace) {
                        return (
                          <div
                            key={layerIdx}
                            className="absolute inset-0 rounded-[24px] border border-white/10 pointer-events-none overflow-hidden bg-gradient-to-br from-[#121110] to-[#0A0908]"
                            style={{
                              transform: `translateZ(${zOffset}px)`,
                              backfaceVisibility: 'hidden',
                              boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.15)',
                            }}
                          >
                            {/* Technical Backgrid Overlay */}
                            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#FFF_1px,transparent_1px),linear-gradient(to_bottom,#FFF_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none z-10" />

                            {/* Canvas/SVG Animated content */}
                            <div className="absolute inset-0 w-full h-full pointer-events-none opacity-40 transition-opacity">
                              {(!isMobile || idx === activeIndex) && (
                                <ThematicAnimation
                                  type={`${project.category} ${project.title}`}
                                  color={project.color}
                                  className="w-full h-full scale-[1.02]"
                                />
                              )}
                            </div>

                            {/* Colored Radial Backglow */}
                            <div 
                              className="absolute -inset-10 opacity-35 blur-2xl pointer-events-none z-0"
                              style={{
                                background: `radial-gradient(circle at 50% 50%, ${project.color} 0%, transparent 65%)`
                              }}
                            />

                            {/* Neon Year Badge replacing the ГОСТ ПРЕМИУМ tag */}
                            <div 
                              className="absolute right-5 top-5 px-3 py-1 rounded-md border text-[10px] sm:text-[11px] font-mono font-black tracking-widest uppercase z-30 transition-all"
                              style={{ 
                                borderColor: `${project.color}df`, 
                                color: '#ffffff',
                                textShadow: `0 0 5px ${project.color}, 0 0 10px ${project.color}`,
                                boxShadow: `0 0 12px ${project.color}50, inset 0 0 8px ${project.color}30`
                              }}
                            >
                              {project.year}
                            </div>

                             {/* Card Texts Overlay */}
                             <div className="absolute inset-0 p-6 flex flex-col justify-between z-20 bg-gradient-to-t from-black/95 via-black/25 to-black/40">
                               
                               {/* Top Meta Row */}
                               <div className="flex items-start justify-between">
                                 <div className="flex flex-col">
                                   <span className="text-[8px] sm:text-[9px] font-mono tracking-widest text-[#B39F85] uppercase font-black">ФАБРИКА ВЕЛОРА</span>
                                   <span className="text-[10px] sm:text-[11px] text-white/80 font-semibold font-mono mt-1 uppercase tracking-wider">{project.category}</span>
                                 </div>
                               </div>
 
                               {/* Bottom Info Row */}
                               <div className="flex items-end justify-between">
                                 <div className="min-w-0 pr-4">
                                   <h4 className="text-sm sm:text-lg font-black tracking-tight text-white leading-tight truncate uppercase">
                                     {project.title}
                                   </h4>
                                   
                                   <div className="flex flex-col mt-1.5">
                                     <span className="text-[7px] sm:text-[8px] font-mono tracking-wider text-white/40 uppercase">ЗАКАЗЧИК</span>
                                     <span className="text-xs sm:text-sm font-black text-white/95 truncate font-sans">
                                       {project.client}
                                     </span>
                                   </div>
                                 </div>
                               </div>
 
                             </div>

                            {/* Clean corner detail replacing credit-card circles */}
                            <div className="absolute right-6 bottom-6 w-2 h-2 rounded-full opacity-60" style={{ backgroundColor: project.color }} />

                            {/* Surface reflective flare */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.02] to-white/0 pointer-events-none" />
                          </div>
                        );
                      }

                      // Back Face slice
                      if (isBackFace) {
                        return (
                          <div
                            key={layerIdx}
                            className="absolute inset-0 rounded-[24px] border border-white/10 pointer-events-none overflow-hidden bg-gradient-to-br from-[#0D0C0B] to-[#050404]"
                            style={{
                              transform: `translateZ(${zOffset}px) rotateY(180deg)`,
                              backfaceVisibility: 'hidden',
                              boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.15)',
                            }}
                          >
                            {/* Back Face Background Radial Glow */}
                            <div 
                              className="absolute -inset-10 opacity-20 blur-2xl pointer-events-none z-0"
                              style={{
                                background: `radial-gradient(circle at 50% 50%, ${project.color} 0%, transparent 60%)`
                              }}
                            />

                            {/* Back Face Information Layout */}
                            <div className="absolute inset-0 p-6 flex flex-col justify-between z-20">
                              
                              {/* Top row */}
                              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                                <span className="text-[8px] sm:text-[9px] font-mono tracking-widest text-[#B39F85] uppercase font-bold truncate max-w-[50%]">
                                  {project.category}
                                </span>
                                <span className="text-[8px] sm:text-[9px] font-mono text-white/50 uppercase font-medium truncate max-w-[45%] text-right">
                                  {project.client}
                                </span>
                              </div>

                              {/* Title and Detailed Info */}
                              <div className="flex-1 flex flex-col justify-center py-2.5 min-h-0">
                                <h4 className="text-xs sm:text-base font-black text-white tracking-tight uppercase leading-tight">
                                  {project.title}
                                </h4>
                                <p className="text-[10px] sm:text-[11px] text-white/80 font-sans leading-relaxed mt-1.5 overflow-y-auto pr-1 select-text pointer-events-auto" style={{ maxHeight: '90px' }}>
                                  {project.desc}
                                </p>
                              </div>

                              {/* Tech Specifications */}
                              <div className="grid grid-cols-2 gap-x-2.5 gap-y-2 text-[9px] sm:text-[10px] border-t border-white/10 pt-2.5 font-mono">
                                <div className="flex flex-col min-w-0">
                                  <span className="text-[6px] sm:text-[7px] text-white/40 uppercase font-bold">МАТЕРИАЛ</span>
                                  <span className="text-white/85 font-bold truncate leading-tight">{project.specs.material}</span>
                                </div>
                                <div className="flex flex-col min-w-0">
                                  <span className="text-[6px] sm:text-[7px] text-white/40 uppercase font-bold">ПОДСВЕТКА</span>
                                  <span className="text-white/85 font-bold truncate leading-tight">{project.specs.lighting}</span>
                                </div>
                                <div className="flex flex-col min-w-0">
                                  <span className="text-[6px] sm:text-[7px] text-white/40 uppercase font-bold">ГАРАНТИЯ</span>
                                  <span className="text-white/85 font-bold truncate leading-tight">{project.specs.warranty}</span>
                                </div>
                                <div className="flex flex-col min-w-0">
                                  <span className="text-[6px] sm:text-[7px] text-white/40 uppercase font-bold">СТАНДАРТ</span>
                                  <span className="text-white/85 font-bold truncate leading-tight">{project.specs.cert}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      }

                      return null;
                    })}
                  </div>
                );
              })}
            </div>

            {/* Wheel/Swipe visual cue */}
            <AnimatePresence>
              {isHovered && !isMobile && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-black/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-[10px] font-bold text-white/80 flex items-center gap-1.5 shadow-xl pointer-events-none z-40 font-mono tracking-wide"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B39F85] animate-ping" />
                  ЛИСТАЙТЕ ВВЕРХ ИЛИ ВНИЗ
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Centered Pagination Bullet Indicators */}
          <div className="flex items-center gap-1.5 mt-4 mb-6 z-30">
            {CARD_CASES.map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    isActive ? 'bg-[#B39F85] w-6' : 'bg-foreground/20 hover:bg-foreground/40 w-2'
                  }`}
                  title={`Слайд ${idx + 1}`}
                />
              );
            })}
          </div>

          {/* Centered Premium CTA Button */}
          <div className="w-full flex flex-col items-center pt-2 z-20">
            <button
              onClick={handleConsultationScroll}
              className="px-8 py-3.5 rounded-2xl bg-foreground text-background font-black text-xs sm:text-sm uppercase tracking-widest hover:opacity-90 active:scale-[0.99] transition-all flex items-center gap-2.5 shadow-xl cursor-pointer"
            >
              <Sparkles size={14} className="text-[#B39F85]" />
              <span>Хочу аналогичный проект</span>
            </button>
          </div>

          {/* Mobile swipe info */}
          <div className="mt-4 text-center text-[10px] font-mono text-muted-foreground/50 px-4">
            <span>{isMobile ? "*Нажмите на активную карту, чтобы перевернуть её. Используйте стрелки или индикаторы для переключения." : "*Листайте колесом мыши или перетаскивайте для вращения. Кликните для переворота."}</span>
          </div>

        </div>
      </div>
    </div>
  );
};
