import React, { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, X, ChevronRight, Sparkles, CheckCircle2, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThematicAnimation } from './ThematicAnimations';

const getCategoryColor = (catId: string): string => {
  switch (catId) {
    case 'vyveski': return '#B39F85'; // Warm Gold
    case 'tablichki': return '#00f3ff'; // Electric Cyan
    case 'panels': return '#007AFF'; // Royal Blue
    case 'interior': return '#AF52DE'; // Deep Violet
    case 'stands': return '#FF3B30'; // Safety Red
    case 'facades': return '#34C759'; // Emerald Green
    case 'auto': return '#FF9500'; // Intense Orange
    case 'other': return '#ff0055'; // Neon Pink
    default: return '#B39F85';
  }
};

export interface CategoryItem {
  id: string;
  label: string;
  desc: string;
  priceInfo: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  video: string;
  description: string;
  basePrice: number;
  items: CategoryItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'vyveski',
    name: 'Вывески',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260518_203023_87a26602-2898-4acc-a396-c7a2b5ad84fd.mp4',
    description: 'Объемные световые буквы, неоновые вывески, световые короба и крышные установки премиального уровня. Изготовление под ключ по Постановлению 902-ПП.',
    basePrice: 85,
    items: [
      { id: 'obemnye-bukvy', label: 'Объемные буквы', desc: 'Светодиодные буквы из жидкого акрила с ярким ровным свечением.', priceInfo: 'от 85 ₽ / см высоты' },
      { id: 'svetovoy-korob', label: 'Световой короб', desc: 'Композитные и классические лайтбоксы с равномерной засветкой.', priceInfo: 'от 7 500 ₽ / кв.м' },
      { id: 'panel-kronshteyn', label: 'Панель-кронштейн | консоль', desc: 'Двухсторонние консольные вывески, монтируемые перпендикулярно фасаду.', priceInfo: 'от 9 800 ₽ / шт.' },
      { id: 'kryshnaya-ustanovka', label: 'Крышная установка', desc: 'Монументальные рекламные конструкции сверхкрупного формата для крыш.', priceInfo: 'от 185 000 ₽ / проект' },
      { id: 'retro-bukvy', label: 'Ретро буквы', desc: 'Дизайнерские вывески с винтажными лампами накаливания в стиле Loft.', priceInfo: 'от 12 500 ₽ / шт.' },
      { id: 'derevyannye-vyveski', label: 'Деревянные вывески', desc: 'Экологичные вывески из натурального благородного дерева с обжигом.', priceInfo: 'от 15 000 ₽ / шт.' },
      { id: 'neon-vyveski', label: 'Неоновые вывески', desc: 'Вывески из гибкого неона нового поколения на прозрачном акриле.', priceInfo: 'от 125 ₽ / см' }
    ]
  },
  {
    id: 'tablichki',
    name: 'Таблички и указатели',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_030111_a9e15665-d379-4a7f-8116-695bbe452ad1.mp4',
    description: 'Офисные, фасадные, навигационные таблички из статусных металлов, акрила и дерева. Прецизионная лазерная гравировка с заливкой эмалью.',
    basePrice: 850,
    items: [
      { id: 'inf-tablichki', label: 'Информационные таблички', desc: 'Офисные, кабинетные и уличные таблички с лазерной гравировкой.', priceInfo: 'от 850 ₽ / шт.' },
      { id: 'tablichka-iz-metalla', label: 'Табличка из металла', desc: 'Статусные латунные и стальные таблички премиум-класса.', priceInfo: 'от 3 500 ₽ / шт.' },
      { id: 'domovye-znaki', label: 'Домовые знаки', desc: 'Адресные указатели и аншлаги с подсветкой и без.', priceInfo: 'от 2 400 ₽ / шт.' },
      { id: 'alyuminievye-ramki', label: 'Алюминиевые рамки', desc: 'Клик-рамки для быстрой смены рекламных постеров.', priceInfo: 'от 1 200 ₽ / шт.' },
      { id: 'mobajly', label: 'Мобайлы', desc: 'Подвесные потолочные указатели для навигации в ТЦ и офисах.', priceInfo: 'от 1 800 ₽ / шт.' },
      { id: 'shtendery', label: 'Штендеры и стритлайны', desc: 'Мобильные уличные складные рекламные стойки-домики.', priceInfo: 'от 4 500 ₽ / шт.' }
    ]
  },
  {
    id: 'panels',
    name: 'Тонкие световые панели',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_161253_c72b1869-400f-45ed-ac0c-52f68c2ed5bd.mp4',
    description: 'Инновационные сверхтонкие световые короба толщиной от 12 мм с торцевой подсветкой. Идеальное решение для ярких витрин, ресторанов и банков.',
    basePrice: 9500,
    items: [
      { id: 'kristalajt', label: 'Кристалайт', desc: 'Световые панели с прозрачными светящимися торцами без рамы.', priceInfo: 'от 8 900 ₽ / шт.' },
      { id: 'frejmlajt', label: 'Фреймлайт', desc: 'Световые короба с открывающимся клик-профилем из алюминия.', priceInfo: 'от 9 500 ₽ / шт.' },
      { id: 'magnetik', label: 'Магнетик', desc: 'Премиум панели с защитным стеклом на мощных неодимовых магнитах.', priceInfo: 'от 11 500 ₽ / шт.' }
    ]
  },
  {
    id: 'interior',
    name: 'Интерьерная реклама',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260518_203415_b86e3f19-2aec-46cd-9a86-b64c40118e38.mp4',
    description: 'Комплексное VIP брендирование зон ресепшн, переговорных и шоурумов. Объемные логотипы, неоновый декор и оформление стен.',
    basePrice: 1500,
    items: [
      { id: 'vystavochnye-stendy', label: 'Выставочные стенды', desc: 'Проектирование и застройка эксклюзивных выставочных экспозиций.', priceInfo: 'от 45 000 ₽ / проект' },
      { id: 'applikaciya', label: 'Аппликация', desc: 'Плоттерная резка и нанесение виниловых пленок на перегородки.', priceInfo: 'от 1 500 ₽ / кв.м' },
      { id: 'napolnaya-grafika', label: 'Напольная графика', desc: 'Устойчивые к истиранию напольные наклейки и указатели.', priceInfo: 'от 2 200 ₽ / кв.м' }
    ]
  },
  {
    id: 'stands',
    name: 'Информационные стенды и пилоны',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_030111_a9e15665-d379-4a7f-8116-695bbe452ad1.mp4',
    description: 'Уличные и офисные информационные стенды, отдельно стоящие пилоны и стелы. Расчет ветровых нагрузок, надежные металлоконструкции.',
    basePrice: 3800,
    items: [
      { id: 'inf-stendy', label: 'Информационные стенды', desc: 'Стенды с прозрачными карманами для размещения обязательной информации.', priceInfo: 'от 3 800 ₽ / шт.' },
      { id: 'piloni', label: 'Пилоны', desc: 'Отдельно стоящие световые стелы и указатели малого формата.', priceInfo: 'от 45 000 ₽ / шт.' },
      { id: 'stely-azs', label: 'Стелы АЗС', desc: 'Высокотехнологичные отдельно стоящие конструкции с табло цен.', priceInfo: 'от 250 000 ₽ / шт.' }
    ]
  },
  {
    id: 'facades',
    name: 'Фасадное оформление',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_104800_bc43ae09-f494-43e3-97d7-2f8c1692cfd7.mp4',
    description: 'Комплексная облицовка фасадов зданий композитными кассетами, световые фризы, навесы и входные группы под ключ.',
    basePrice: 75000,
    items: [
      { id: 'vhodnaya-gruppa', label: 'Входная группа', desc: 'Оформление тамбура, дверей, козырька в едином фирменном стиле.', priceInfo: 'от 75 000 ₽ / проект' },
      { id: 'kozyrek', label: 'Козырек', desc: 'Защитные козырьки с интегрированной контурной диодной подсветкой.', priceInfo: 'от 38 000 ₽ / шт.' }
    ]
  },
  {
    id: 'auto',
    name: 'Брендирование авто',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_171347_f640c30d-ec21-426a-98bc-77e07c2c60cb.mp4',
    description: 'Профессиональное брендирование корпоративного, легкового и грузового транспорта. Оклейка литым винилом KPMF/Oracal.',
    basePrice: 15000,
    items: [
      { id: 'okleyka-avto', label: 'Оклейка автомобилей', desc: 'Полное и частичное брендирование легковых и коммерческих авто.', priceInfo: 'от 15 000 ₽ / шт.' }
    ]
  },
  {
    id: 'other',
    name: 'Другие услуги',
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_024928_1efd0b0d-6c02-45a8-8847-1030900c4f63.mp4',
    description: 'Печать баннеров, широкоформатная печать, услуги дизайна, монтаж, ремонт и юридическое согласование вывесок.',
    basePrice: 550,
    items: [
      { id: 'bannery', label: 'Баннеры', desc: 'Широкоформатная печать на прочной литой ткани с люверсами.', priceInfo: 'от 450 ₽ / кв.м' },
      { id: 'shirokoformatnaya-pechat', label: 'Широкоформатная печать', desc: 'Высокоточная печать на самоклейке, постере и бэклите.', priceInfo: 'от 550 ₽ / кв.м' },
      { id: 'dizajn', label: 'Дизайн', desc: 'Услуги графического дизайнера, разработка 3D фотопривязки.', priceInfo: 'от 2 000 ₽ / макет' },
      { id: 'montazh-vyvesok', label: 'Монтаж вывесок', desc: 'Профессиональный монтаж вывесок любой сложности с гарантией.', priceInfo: 'от 6 000 ₽' },
      { id: 'remont-vyvesok', label: 'Ремонт и обслуживание вывесок', desc: 'Диагностика, замена диодов, блоков питания, ремонт лица вывески.', priceInfo: 'от 3 000 ₽' },
      { id: 'soglasovaniya', label: 'Согласования и разрешения', desc: 'Юридическое сопровождение и регистрация вывесок в Комитете архитектуры.', priceInfo: 'от 15 000 ₽' },
      { id: 'teh-proekt', label: 'Разработка технического проекта', desc: 'Подготовка конструкторской документации КМ, КМД и электропроекта.', priceInfo: 'от 12 000 ₽' }
    ]
  }
];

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

export const Services3DSlider: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false);
  const [canScrollRight, setCanScrollRight] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Проверка возможностей прокрутки
  const updateScrollButtons = () => {
    const el = scrollContainerRef.current;
    if (el) {
      setCanScrollLeft(el.scrollLeft > 5);
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 5);
    }
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', updateScrollButtons);
      // Первичная проверка при монтировании
      setTimeout(updateScrollButtons, 300);
      window.addEventListener('resize', updateScrollButtons);
    }
    return () => {
      if (el) {
        el.removeEventListener('scroll', updateScrollButtons);
      }
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = el.clientWidth * 0.75;
      el.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleOpenCategory = (category: ServiceCategory, e: React.MouseEvent<HTMLElement>) => {
    setSelectedCategory(category);
    const target = e.currentTarget;
    setTimeout(() => {
      scrollToElementWithOffset(target);
    }, 100);
  };

  const handleCloseCategory = () => {
    setSelectedCategory(null);
  };

  const handleSelectService = (id: string) => {
    // Меняем хэш урла, это вызовет переход на детальную страницу в App.tsx
    window.location.hash = `#catalog/${id}`;
    handleCloseCategory();
    // Прокручиваем страницу вверх
    window.scrollTo(0, 0);
  };

  // Эффект блокировки прокрутки боди при открытом модальном окне категории
  useEffect(() => {
    if (selectedCategory) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [selectedCategory]);

  return (
    <div className="w-full relative py-2 select-none pointer-events-auto">
      
      {isMobile ? (
        /* Mobile: Beautiful Vertical Stack of Category Cards */
        <div className="w-full flex flex-col gap-4 px-4 select-none">
          {SERVICE_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={(e) => handleOpenCategory(cat, e)}
              className="relative flex flex-col justify-between p-5 rounded-2xl border border-white/10 bg-[#0E0D0C] overflow-hidden active:scale-[0.99] transition-transform duration-200 cursor-pointer min-h-[160px]"
            >
              {/* Radial backglow (static for mobile rendering speed) */}
              <div 
                className="absolute -right-20 -bottom-20 w-48 h-48 opacity-25 blur-3xl pointer-events-none z-0"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${getCategoryColor(cat.id)} 0%, transparent 70%)`
                }}
              />
              {/* Glowing vertical light strip accent */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ backgroundColor: getCategoryColor(cat.id), boxShadow: `0 0 10px ${getCategoryColor(cat.id)}` }} />
              
              <div className="flex items-start justify-between mb-2 z-10">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] font-mono text-amber-500 font-bold uppercase tracking-wider">
                    Категория
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {cat.name}
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#B39F85] font-bold">
                  от {cat.basePrice.toLocaleString()} ₽
                </span>
              </div>
              
              <p className="text-xs text-white/60 mb-4 leading-relaxed line-clamp-2 z-10">
                {cat.description}
              </p>
              
              <div className="flex items-center justify-between pt-3.5 border-t border-white/5 text-[10px] font-mono text-[#B39F85] uppercase tracking-wider z-10">
                <span>{cat.items.length} услуг</span>
                <span className="flex items-center gap-1 text-white font-bold">
                  Открыть меню услуг <ChevronRight className="w-3.5 h-3.5 text-amber-500" />
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* PC: Original Premium Horizontal Slider with 3D Signage animations */
        <>
          <div className="flex justify-end gap-3 max-w-7xl mx-auto px-6 mb-8 relative z-30">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className={`w-12 h-12 rounded-full border flex items-center justify-center backdrop-blur-md transition-all duration-300 active:scale-95 shadow-md ${
                !canScrollLeft 
                  ? 'opacity-30 cursor-not-allowed border-foreground/5 text-muted-foreground bg-black/5 dark:bg-white/5' 
                  : 'border-foreground/10 bg-black/40 dark:bg-white/5 text-foreground hover:bg-foreground hover:text-background cursor-pointer'
              }`}
              aria-label="Листать назад"
            >
              <ArrowLeft className="w-5 h-5 pointer-events-none" />
            </button>

            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className={`w-12 h-12 rounded-full border flex items-center justify-center backdrop-blur-md transition-all duration-300 active:scale-95 shadow-md ${
                !canScrollRight
                  ? 'opacity-30 cursor-not-allowed border-foreground/5 text-muted-foreground bg-black/5 dark:bg-white/5' 
                  : 'border-foreground/10 bg-black/40 dark:bg-white/5 text-foreground hover:bg-foreground hover:text-background cursor-pointer'
              }`}
              aria-label="Листать вперед"
            >
              <ArrowRight className="w-5 h-5 pointer-events-none" />
            </button>
          </div>

          <div
            ref={scrollContainerRef}
            className="w-full flex items-stretch gap-6 overflow-x-auto py-4 px-6 sm:px-12 scrollbar-none snap-x snap-mandatory"
            style={{ scrollBehavior: 'smooth' }}
          >
            {SERVICE_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                onClick={(e) => handleOpenCategory(cat, e)}
                className="flex-shrink-0 relative flex flex-col justify-between items-start p-6 sm:p-8 min-h-[460px] sm:min-h-[500px] w-[280px] sm:w-[350px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 cursor-pointer snap-start bg-[#0E0D0C] group"
              >
                {/* Custom Interactive Themed Vector Signage Animation */}
                <div className="absolute inset-0 w-full h-full bg-[#0E0D0C] overflow-hidden z-0 pointer-events-none group-hover:scale-105 transition-transform duration-700">
                  <ThematicAnimation type={cat.id} color={getCategoryColor(cat.id)} className="w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                  {/* Glowing vertical light strip accent */}
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] opacity-40 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundColor: getCategoryColor(cat.id), boxShadow: `0 0 10px ${getCategoryColor(cat.id)}` }} />
                </div>

                {/* Градиентные наложения */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-transparent z-0 pointer-events-none" />
                <div className="absolute inset-0 bg-black/10 z-0 transition-colors group-hover:bg-black/0 duration-500 pointer-events-none" />
                
                {/* Текстовые индикаторы */}
                <div className="relative z-10 flex flex-col items-start gap-1">
                  <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-md mb-2 font-bold uppercase tracking-widest">
                    Категория
                  </span>
                  <h3
                    className="text-4xl sm:text-5xl font-normal lowercase select-none text-white/95 leading-none"
                    style={{ fontFamily: "'Instrument Serif', serif", writingMode: 'vertical-lr', transform: 'rotate(180deg)' }}
                  >
                    {cat.name}
                  </h3>
                </div>

                {/* Нижняя часть карточки */}
                <div className="relative z-10 mt-auto w-full space-y-4">
                  <p className="text-xs text-white/70 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#B39F85] uppercase tracking-wider font-bold">
                    <span>от {cat.basePrice.toLocaleString()} ₽</span>
                    <span className="flex items-center gap-1 group-hover:text-white transition-colors">
                      {cat.items.length} услуг <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="w-full py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-black bg-white rounded-full transition-transform active:scale-95 duration-200">
                    Открыть меню услуг
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}

      {/* Анимированная страница-модальное окно выбранной категории */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedCategory && (
            <motion.div 
              key="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-2xl select-text overflow-y-auto cursor-pointer"
              style={{ zIndex: 999999 }}
              onClick={handleCloseCategory}
            >
              <motion.div 
                key="modal-card"
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 250 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl rounded-3xl bg-[#0C0B0A] border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.85)] flex flex-col lg:flex-row h-auto max-h-[92vh] sm:max-h-[85vh] lg:h-[75vh] lg:max-h-[680px] my-auto cursor-default overflow-y-auto lg:overflow-hidden"
              >
                {/* Кнопка закрытия */}
                <button
                  onClick={handleCloseCategory}
                  className="absolute top-4 right-4 z-50 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-white/10 text-white flex items-center justify-center border border-white/10 transition-colors cursor-pointer"
                  aria-label="Закрыть"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Левый боковой баннер с информацией о категории */}
                <div className="w-full lg:w-[40%] lg:h-full relative bg-black flex flex-col justify-between h-36 sm:h-44 lg:h-auto border-b lg:border-b-0 lg:border-r border-white/10 flex-shrink-0 overflow-hidden">
                  {/* Premium Animated Vector Signage Animation in modal banner */}
                  <div className="absolute inset-0 w-full h-full bg-[#0C0B0A] overflow-hidden pointer-events-none z-0 flex items-center justify-center">
                    <ThematicAnimation type={selectedCategory.id} color={getCategoryColor(selectedCategory.id)} className="w-full h-full opacity-70 absolute inset-0" />
                    {/* Neon frame border glow */}
                    <div className="absolute inset-y-0 left-0 w-[3px] opacity-80" style={{ backgroundColor: getCategoryColor(selectedCategory.id), boxShadow: `0 0 15px ${getCategoryColor(selectedCategory.id)}` }} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0A] via-[#0C0B0A]/40 to-black/30 pointer-events-none" />
                  
                  {/* Декоративный бейдж */}
                  <div className="relative p-5 z-10 hidden lg:block">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[10px] font-semibold text-white uppercase tracking-widest backdrop-blur-md">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      Направление фабрики
                    </div>
                  </div>

                  {/* Заголовок и описание */}
                  <div className="relative p-5 sm:p-6 lg:p-8 z-10 mt-auto">
                    <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-light lowercase mb-1 lg:mb-3" style={{ fontFamily: "'Instrument Serif', serif" }}>
                      {selectedCategory.name}
                    </h2>
                    <p className="text-white/70 text-xs sm:text-sm leading-relaxed max-w-sm hidden sm:block">
                      {selectedCategory.description}
                    </p>
                  </div>
                </div>

                {/* Правая часть - сетка доступных услуг в категории */}
                <div className="w-full lg:w-[60%] lg:h-full bg-[#0C0B0A] p-5 sm:p-8 lg:p-10 flex flex-col flex-1 min-h-0 lg:overflow-y-auto text-white">
                  <div className="mb-6">
                    <span className="text-[#B39F85] font-mono text-[10px] sm:text-xs tracking-wider uppercase font-bold flex items-center gap-2">
                      <LayoutGrid className="w-4 h-4 text-amber-500" />
                      Выберите интересующую продукцию:
                    </span>
                  </div>

                  <div className="space-y-3.5 flex-grow">
                    {selectedCategory.items.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleSelectService(item.id)}
                        className="group/item flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/15 transition-all duration-300 cursor-pointer gap-3 sm:gap-6"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm sm:text-base font-bold text-white group-hover/item:text-amber-400 transition-colors">
                              {item.label}
                            </h4>
                          </div>
                          <p className="text-xs text-white/50 leading-relaxed max-w-md">
                            {item.desc}
                          </p>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 border-white/5 pt-2 sm:pt-0">
                          <div className="text-right font-mono text-xs sm:text-sm font-semibold text-[#B39F85] sm:mr-2">
                            {item.priceInfo}
                          </div>
                          <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/5 text-white/80 group-hover/item:bg-white group-hover/item:text-black transition-colors">
                            <ChevronRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10 flex items-center gap-2 text-[10px] sm:text-xs text-white/40 font-mono">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>Каждое изделие конфигурируется индивидуально под ваши размеры</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

    </div>
  );
};
