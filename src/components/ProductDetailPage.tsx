import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  ShieldCheck, 
  Award, 
  Clock, 
  Wrench, 
  Sliders, 
  Layers, 
  Send,
  Sun,
  Moon
} from 'lucide-react';
import { getProductData } from '../data/catalogData';
import { ThematicAnimation } from './ThematicAnimations';
import { PhoneInputWithCountry } from './PhoneInputWithCountry';

interface ProductDetailPageProps {
  productId: string;
  onBack: () => void;
  theme: 'light' | 'dark';
  setTheme: React.Dispatch<React.SetStateAction<'dark' | 'light'>>;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  onBack,
  theme,
  setTheme
}) => {
  const product = getProductData(productId);

  // Калькуляторные состояния в зависимости от товара
  const [sizeHeight, setCalcSizeHeight] = useState<number>(30); // Высота в см для букв/неона
  const [sizeWidth, setCalcSizeWidth] = useState<number>(150);  // Ширина в см для коробов/баннеров
  const [sizeLength, setCalcSizeLength] = useState<number>(100); // Высота в см для коробов/баннеров
  
  // Калькулятор для авто
  const [vehicleType, setVehicleType] = useState<string>('sedan'); // sedan, crossover, van, truck
  const [wrapCoverage, setWrapCoverage] = useState<string>('partial'); // full, partial, logo

  // Калькулятор для табличек
  const [plaqueSize, setPlaqueSize] = useState<string>('a4'); // a5, a4, a3, a2
  const [plaqueMaterialIdx, setPlaqueMaterialIdx] = useState<number>(0);

  // Общие селекторы материалов и опций подсветки
  const [materialIdx, setMaterialIdx] = useState<number>(0);
  const [suboptionIdx, setSuboptionIdx] = useState<number>(0);
  
  // Монтаж и согласование
  const [includeInstallation, setIncludeInstallation] = useState<boolean>(true);
  const [includeCoordination, setIncludeCoordination] = useState<boolean>(false);

  // Форма заказа
  const [orderName, setOrderName] = useState<string>('');
  const [orderPhone, setOrderPhone] = useState<string>('');
  const [orderEmail, setOrderEmail] = useState<string>('');
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  // Прокручиваем страницу наверх при открытии нового товара
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  // Вычисление динамической стоимости на основе параметров
  const calculatePrice = () => {
    let price = product.basePrice;

    // Специфический расчет для объемных букв / неона (по высоте / длине)
    if (productId === 'obemnye-bukvy' || productId === 'neon-vyveski' || productId === 'retro-bukvy') {
      price = sizeHeight * product.basePrice;
    } 
    // Расчет для коробов, баннеров, фасадов, печати (по площади)
    else if (productId === 'svetovoy-korob' || productId === 'bannery' || productId === 'shirokoformatnaya-pechat' || productId === 'fasady' || productId === 'vhodnaya-gruppa' || productId === 'kozyrek') {
      const sqMeters = (sizeWidth * sizeLength) / 10000;
      price = Math.round(sqMeters * product.basePrice);
      // Установим минимальный порог цены
      if (price < product.basePrice) {
        price = product.basePrice;
      }
    }
    // Расчет для брендирования автомобилей
    else if (productId === 'okleyka-avto' || productId.includes('avto')) {
      let vehicleMultiplier = 1;
      if (vehicleType === 'crossover') vehicleMultiplier = 1.3;
      if (vehicleType === 'van') vehicleMultiplier = 1.8;
      if (vehicleType === 'truck') vehicleMultiplier = 2.5;

      let coverageMultiplier = 0.5;
      if (wrapCoverage === 'full') coverageMultiplier = 1;
      if (wrapCoverage === 'logo') coverageMultiplier = 0.25;

      price = Math.round(product.basePrice * vehicleMultiplier * coverageMultiplier);
    }
    // Расчет для табличек
    else if (productId.includes('tablich') || productId.includes('ramki') || productId.includes('znaki')) {
      let sizeMultiplier = 1;
      if (plaqueSize === 'a5') sizeMultiplier = 0.7;
      if (plaqueSize === 'a3') sizeMultiplier = 1.6;
      if (plaqueSize === 'a2') sizeMultiplier = 2.4;

      price = Math.round(product.basePrice * sizeMultiplier);
    }

    // Мультипликаторы выбранных опций
    const matFactor = 1 + (materialIdx * 0.15);
    const suboptFactor = 1 + (suboptionIdx * 0.12);
    price = Math.round(price * matFactor * suboptFactor);

    // Дополнительные чекбоксы монтажа и согласования
    if (includeInstallation) {
      price += Math.max(3000, Math.round(price * 0.18)); // Монтаж 18% от стоимости, но не менее 3000р
    }
    if (includeCoordination) {
      price += 15000; // Регистрация 15000р
    }

    return price;
  };

  const currentPrice = calculatePrice();

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderPhone.trim()) return;
    setFormSubmitted(true);
  };

  // Текст спецификации заказа для менеджера
  const getOrderSpecification = () => {
    let spec = `${product.title}. `;
    if (productId === 'obemnye-bukvy' || productId === 'neon-vyveski' || productId === 'retro-bukvy') {
      spec += `Высота: ${sizeHeight} см. `;
    } else if (productId === 'okleyka-avto' || productId.includes('avto')) {
      const vNames: Record<string, string> = { sedan: 'Легковое авто', crossover: 'Внедорожник/Кроссовер', van: 'Фургон/Газель', truck: 'Грузовой транспорт' };
      const cNames: Record<string, string> = { full: 'Полная оклейка кузова', partial: 'Частичное брендирование', logo: 'Нанесение логотипов' };
      spec += `Тип авто: ${vNames[vehicleType]}, Площадь покрытия: ${cNames[wrapCoverage]}. `;
    } else if (productId.includes('tablich') || productId.includes('ramki') || productId.includes('znaki')) {
      spec += `Формат: ${plaqueSize.toUpperCase()}. `;
    } else {
      spec += `Размеры: ${sizeWidth}см х ${sizeLength}см (${((sizeWidth*sizeLength)/10000).toFixed(2)} кв.м). `;
    }

    spec += `Материал: ${product.materials[materialIdx]}. Подсветка/Конструктив: ${product.suboptions[suboptionIdx]}. `;
    spec += `Монтаж: ${includeInstallation ? 'Да' : 'Нет'}. Согласование: ${includeCoordination ? 'Да' : 'Нет'}. `;
    spec += `Смета: ${currentPrice.toLocaleString()} руб.`;
    return spec;
  };

  return (
    <div className="relative min-h-screen w-full bg-background text-foreground transition-colors duration-500 overflow-x-hidden pt-28 pb-20 select-text">
      
      {/* Шапка подстраницы */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-8 md:py-5 max-w-[1920px] mx-auto pointer-events-none">
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between px-6 py-4 rounded-full liquid-glass pointer-events-auto backdrop-blur-md">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer group"
          >
            <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform" />
            <span>Назад на Главную</span>
          </button>

          <a href="#home" onClick={onBack} className="text-xl sm:text-2xl tracking-tight text-foreground" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Азбука Рекламы<sup className="text-[10px] ml-0.5">®</sup>
          </a>

          <button
            onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
            className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold liquid-glass text-foreground border border-foreground/10 hover:scale-[1.03] transition-all cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun size={14} className="text-[#FF9500]" />
            ) : (
              <Moon size={14} className="text-[#5856D6]" />
            )}
            <span className="hidden xs:inline">{theme === 'dark' ? 'Кремовый свет' : 'Глубокий космос'}</span>
          </button>
        </div>
      </nav>

      {/* Контент подстраницы */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 mt-6">
        
        {/* Хлебные крошки */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B39F85] mb-6">
          <a href="#home" className="hover:text-foreground transition-colors cursor-pointer">Главная</a>
          <ChevronRight size={12} />
          <a href="#catalog" className="hover:text-foreground transition-colors cursor-pointer">Каталог</a>
          <ChevronRight size={12} />
          <span className="text-foreground font-bold">{product.title}</span>
        </div>

        {/* Сетка описания */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Левая колонка - Видео/Иллюстрация и Описание */}
          <div className="lg:col-span-6 space-y-8">
            <div className="relative rounded-3xl overflow-hidden aspect-video border border-foreground/10 shadow-2xl bg-black">
              <ThematicAnimation type={`${productId} ${product.category}`} color="#B39F85" className="absolute inset-0 w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 border border-white/10 text-[9px] font-bold text-white uppercase tracking-widest backdrop-blur-md z-10">
                <Sparkles className="w-3 h-3 text-amber-400" />
                Собственное производство
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-normal leading-none tracking-tight text-foreground" style={{ fontFamily: "'Instrument Serif', serif" }}>
                {product.title}
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Технические Характеристики */}
            <div className="p-6 sm:p-8 rounded-3xl bg-foreground/[0.03] border border-foreground/10 space-y-4">
              <h3 className="text-lg font-bold tracking-tight text-foreground font-sans flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#B39F85]" />
                Технические спецификации изделия:
              </h3>
              <ul className="space-y-3 pl-1">
                {product.techSpecs.map((spec, i) => (
                  <li key={i} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-3 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Преимущества бизнеса */}
            <div className="p-6 sm:p-8 rounded-3xl bg-foreground/[0.03] border border-foreground/10 space-y-4">
              <h3 className="text-lg font-bold tracking-tight text-foreground font-sans flex items-center gap-2">
                <Award className="w-5 h-5 text-[#B39F85]" />
                Наши гарантии и преимущества:
              </h3>
              <ul className="space-y-3 pl-1">
                {product.advantages.map((adv, i) => (
                  <li key={i} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-3 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Правая колонка - Интерактивный Калькулятор Сметы */}
          <div className="lg:col-span-6 space-y-8">
            <div className="p-6 sm:p-10 rounded-3xl liquid-glass border border-foreground/10 space-y-6 sm:space-y-8">
              <h3 className="text-xl sm:text-2xl font-bold font-sans text-foreground pb-4 border-b border-foreground/10 flex items-center gap-3">
                <Sliders className="w-5 h-5 text-[#B39F85]" />
                Конфигуратор и расчет сметы
              </h3>

              {/* 1. Специфический выбор параметров в зависимости от продукта */}
              <div className="space-y-6">
                
                {/* Калькулятор для объемных букв */}
                {productId === 'obemnye-bukvy' && (
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <label className="text-sm sm:text-base uppercase tracking-wider font-bold text-muted-foreground font-mono">Высота букв</label>
                      <span className="text-base sm:text-lg font-bold text-foreground font-mono">{sizeHeight || 30} см</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="120" 
                      value={sizeHeight || 30} 
                      onChange={(e) => setCalcSizeHeight(Number(e.target.value))} 
                      className="w-full accent-foreground bg-foreground/15 h-1.5 rounded-full appearance-none cursor-pointer" 
                    />
                    <div className="flex justify-between text-xs text-muted-foreground font-mono mt-1.5">
                      <span>10 см</span>
                      <span>120 см</span>
                    </div>
                  </div>
                )}

                {/* Калькулятор для световых коробов и баннеров */}
                {(productId === 'svetovoy-korob' || productId === 'bannery' || productId === 'wide-format-print') && (
                  <div className="flex flex-col gap-6">
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <label className="text-sm sm:text-base uppercase tracking-wider font-bold text-muted-foreground font-mono">Высота (см)</label>
                        <span className="text-base sm:text-lg font-bold text-foreground font-mono">{sizeHeight} см</span>
                      </div>
                      <input 
                        type="range" 
                        min="30" 
                        max="300" 
                        value={sizeHeight} 
                        onChange={(e) => setCalcSizeHeight(Number(e.target.value))} 
                        className="w-full accent-foreground bg-foreground/15 h-1.5 rounded-full appearance-none cursor-pointer" 
                      />
                      <div className="flex justify-between text-xs text-muted-foreground font-mono mt-1.5">
                        <span>30 см</span>
                        <span>300 см</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <label className="text-sm sm:text-base uppercase tracking-wider font-bold text-muted-foreground font-mono">Ширина (см)</label>
                        <span className="text-base sm:text-lg font-bold text-foreground font-mono">{sizeWidth} см</span>
                      </div>
                      <input 
                        type="range" 
                        min="50" 
                        max="800" 
                        value={sizeWidth} 
                        onChange={(e) => setCalcSizeWidth(Number(e.target.value))} 
                        className="w-full accent-foreground bg-foreground/15 h-1.5 rounded-full appearance-none cursor-pointer" 
                      />
                      <div className="flex justify-between text-xs text-muted-foreground font-mono mt-1.5">
                        <span>50 см</span>
                        <span>800 см</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Калькулятор для автомобилей */}
                {(productId === 'okleyka-avto' || productId.includes('avto')) && (
                  <div className="space-y-6">
                    <div>
                      <label className="text-xs sm:text-sm uppercase tracking-wider font-bold text-muted-foreground font-mono block mb-3">Класс автотранспорта</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'sedan', label: 'Седан / Легковое' },
                          { id: 'crossover', label: 'Внедорожник / SUV' },
                          { id: 'van', label: 'Коммерческий фургон' },
                          { id: 'truck', label: 'Грузовой транспорт' }
                        ].map((v) => (
                          <button
                            key={v.id}
                            onClick={() => setVehicleType(v.id)}
                            className={`py-2 px-3 text-center rounded-xl border text-xs transition-all duration-300 ${
                              vehicleType === v.id
                                ? 'bg-foreground text-background border-foreground font-bold'
                                : 'bg-foreground/5 text-foreground border-foreground/10 hover:bg-foreground/10'
                            }`}
                          >
                            {v.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs sm:text-sm uppercase tracking-wider font-bold text-muted-foreground font-mono block mb-3">Объем покрытия пленкой</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'logo', label: 'Логотипы' },
                          { id: 'partial', label: 'Частично' },
                          { id: 'full', label: 'Полная закатка' }
                        ].map((c) => (
                          <button
                            key={c.id}
                            onClick={() => setWrapCoverage(c.id)}
                            className={`py-2 px-3 text-center rounded-xl border text-xs transition-all duration-300 ${
                              wrapCoverage === c.id
                                ? 'bg-foreground text-background border-foreground font-bold'
                                : 'bg-foreground/5 text-foreground border-foreground/10 hover:bg-foreground/10'
                            }`}
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Калькулятор для табличек */}
                {(productId.includes('tablich') || productId.includes('ramki') || productId.includes('znaki')) && (
                  <div>
                    <label className="text-xs sm:text-sm uppercase tracking-wider font-bold text-muted-foreground font-mono block mb-3">Формат изделия</label>
                    <div className="grid grid-cols-4 gap-2">
                      {['a5', 'a4', 'a3', 'a2'].map((size) => (
                        <button
                          key={size}
                          onClick={() => setPlaqueSize(size)}
                          className={`py-2 px-3 text-center rounded-xl border text-xs uppercase transition-all duration-300 font-mono ${
                            plaqueSize === size
                              ? 'bg-foreground text-background border-foreground font-bold'
                              : 'bg-foreground/5 text-foreground border-foreground/10 hover:bg-foreground/10'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Выбор основы/материала */}
                <div>
                  <label className="text-xs sm:text-sm uppercase tracking-wider font-bold text-muted-foreground font-mono block mb-3">Материал несущей конструкции</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.materials.map((mat, i) => (
                      <button
                        key={i}
                        onClick={() => setMaterialIdx(i)}
                        className={`py-3 px-4 text-left rounded-xl border text-xs sm:text-sm transition-all duration-300 ${
                          materialIdx === i
                            ? 'bg-foreground text-background border-foreground font-bold'
                            : 'bg-foreground/5 text-foreground border-foreground/10 hover:bg-foreground/10'
                        }`}
                      >
                        {mat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Выбор опций/подсветки */}
                <div>
                  <label className="text-xs sm:text-sm uppercase tracking-wider font-bold text-muted-foreground font-mono block mb-3">Технология исполнения и крепление</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.suboptions.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => setSuboptionIdx(i)}
                        className={`py-3 px-4 text-left rounded-xl border text-xs sm:text-sm transition-all duration-300 ${
                          suboptionIdx === i
                            ? 'bg-foreground text-background border-foreground font-bold'
                            : 'bg-foreground/5 text-foreground border-foreground/10 hover:bg-foreground/10'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Услуги под ключ */}
                <div className="border-t border-foreground/10 pt-5 space-y-4">
                  <label className="text-xs sm:text-sm uppercase tracking-wider font-bold text-muted-foreground font-mono block">Дополнительные работы</label>
                  
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={includeInstallation} 
                      onChange={(e) => setIncludeInstallation(e.target.checked)} 
                      className="w-4.5 h-4.5 accent-foreground rounded border-foreground/15" 
                    />
                    <div>
                      <span className="text-xs sm:text-sm font-bold text-foreground block">Монтаж и сборка нашими альпинистами</span>
                      <span className="text-[10px] text-muted-foreground block">Включает весь силовой крепеж, запуск и гарантию</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={includeCoordination} 
                      onChange={(e) => setIncludeCoordination(e.target.checked)} 
                      className="w-4.5 h-4.5 accent-foreground rounded border-foreground/15" 
                    />
                    <div>
                      <span className="text-xs sm:text-sm font-bold text-foreground block">Официальное согласование в администрации под ключ</span>
                      <span className="text-[10px] text-muted-foreground block">Разработка техпроекта и получение ордера (+15 000 ₽)</span>
                    </div>
                  </label>
                </div>

              </div>

              {/* Отображение цены и форма отправки */}
              <div className="border-t border-foreground/10 pt-6 space-y-5">
                <div className="flex justify-between items-center p-4 rounded-2xl bg-foreground/5 border border-foreground/10">
                  <div>
                    <span className="text-[10px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-widest block">Ориентировочный расчет</span>
                    <span className="text-[9px] text-muted-foreground/60 block">с учетом выбранных опций</span>
                  </div>
                  <span className="text-2xl sm:text-4xl font-extrabold text-[#B39F85]" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                    {currentPrice.toLocaleString()} ₽
                  </span>
                </div>

                {!formSubmitted ? (
                  <form onSubmit={handleOrderSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input 
                        type="text" 
                        placeholder="Ваше Имя" 
                        required
                        value={orderName}
                        onChange={(e) => setOrderName(e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl bg-foreground/5 text-foreground placeholder:text-muted-foreground/60 border border-foreground/15 focus:outline-none focus:border-foreground text-xs sm:text-sm font-medium"
                      />
                      <PhoneInputWithCountry 
                        value={orderPhone}
                        onChange={(val) => setOrderPhone(val)}
                      />
                    </div>
                    <button 
                      type="submit" 
                      className="luxury-shimmer w-full bg-foreground text-background py-4.5 rounded-xl font-bold uppercase tracking-wider text-xs sm:text-sm hover:scale-[1.01] active:scale-[0.99] transition-transform flex items-center justify-center gap-2"
                    >
                      <Send size={16} />
                      Запустить вывеску в производство
                    </button>
                    <p className="text-[10px] text-muted-foreground/50 text-center leading-normal px-2">
                      При отправке заявки Вы получаете закрепленную скидку 10% на все монтажные работы в этом месяце.
                    </p>
                  </form>
                ) : (
                  <div className="p-8 text-center rounded-3xl bg-foreground/5 border border-foreground/10 text-foreground relative overflow-hidden backdrop-blur-xl flex flex-col items-center">
                    {/* Premium backing radial glow */}
                    <div className="absolute -inset-10 opacity-30 bg-radial from-[#B39F85]/20 via-transparent to-transparent blur-xl pointer-events-none" />
                    
                    {/* Elegant micro-animation */}
                    <div className="relative w-24 h-24 flex items-center justify-center mb-4">
                      <svg viewBox="0 0 100 100" className="w-full h-full">
                        <defs>
                          <style>{`
                            @keyframes draw-circle-pd {
                              0% { stroke-dashoffset: 283; transform: rotate(-90deg); }
                              100% { stroke-dashoffset: 0; transform: rotate(270deg); }
                            }
                            @keyframes draw-check-pd {
                              0% { stroke-dashoffset: 36; }
                              100% { stroke-dashoffset: 0; }
                            }
                            @keyframes line-burst-pd {
                              0% { stroke-dasharray: 0 40; stroke-dashoffset: 0; opacity: 0; }
                              35% { stroke-dasharray: 10 30; stroke-dashoffset: -5; opacity: 1; }
                              100% { stroke-dasharray: 0 40; stroke-dashoffset: -30; opacity: 0; }
                            }
                            .anim-circle-pd {
                              stroke-dasharray: 283;
                              stroke-dashoffset: 283;
                              transform-origin: 50px 50px;
                              animation: draw-circle-pd 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                            }
                            .anim-check-pd {
                              stroke-dasharray: 36;
                              stroke-dashoffset: 36;
                              animation: draw-check-pd 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.7s forwards;
                            }
                            .particle-line-pd {
                              stroke-dasharray: 0 40;
                              stroke-dashoffset: 0;
                              animation: line-burst-pd 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.8s forwards;
                            }
                          `}</style>
                        </defs>

                        {/* Sparkles / confetti */}
                        <g transform="translate(50, 50)">
                          <line x1="0" y1="0" x2="0" y2="-30" className="particle-line-pd" stroke="#B39F85" strokeWidth="1.5" strokeLinecap="round" />
                          <line x1="0" y1="0" x2="21" y2="-21" className="particle-line-pd" stroke="#B39F85" strokeWidth="1.5" strokeLinecap="round" style={{ animationDelay: '0.85s' }} />
                          <line x1="0" y1="0" x2="30" y2="0" className="particle-line-pd" stroke="#B39F85" strokeWidth="1.5" strokeLinecap="round" style={{ animationDelay: '0.9s' }} />
                          <line x1="0" y1="0" x2="21" y2="21" className="particle-line-pd" stroke="#B39F85" strokeWidth="1.5" strokeLinecap="round" style={{ animationDelay: '0.95s' }} />
                          <line x1="0" y1="0" x2="0" y2="30" className="particle-line-pd" stroke="#B39F85" strokeWidth="1.5" strokeLinecap="round" style={{ animationDelay: '1s' }} />
                          <line x1="0" y1="0" x2="-21" y2="21" className="particle-line-pd" stroke="#B39F85" strokeWidth="1.5" strokeLinecap="round" style={{ animationDelay: '1.05s' }} />
                          <line x1="0" y1="0" x2="-30" y2="0" className="particle-line-pd" stroke="#B39F85" strokeWidth="1.5" strokeLinecap="round" style={{ animationDelay: '1.1s' }} />
                          <line x1="0" y1="0" x2="-21" y2="-21" className="particle-line-pd" stroke="#B39F85" strokeWidth="1.5" strokeLinecap="round" style={{ animationDelay: '1.15s' }} />
                        </g>

                        {/* Success Check circle */}
                        <circle 
                          cx="50" 
                          cy="50" 
                          r="40" 
                          fill="none" 
                          stroke="#B39F85" 
                          strokeWidth="3.5" 
                          strokeLinecap="round"
                          className="anim-circle-pd"
                          style={{ filter: 'drop-shadow(0 0 6px rgba(179, 159, 133, 0.4))' }}
                        />

                        {/* Accent glow line inside */}
                        <path 
                          d="M32 50 L44 62 L68 38" 
                          fill="none" 
                          stroke="#FFF" 
                          strokeWidth="4.5" 
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="anim-check-pd"
                          style={{ filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.6))' }}
                        />
                      </svg>
                    </div>

                    <h4 className="text-xl font-bold mb-2">Спецификация передана технологам!</h4>
                    <p className="text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed mb-4">
                      Мы получили ваш расчет по продукту <span className="text-[#B39F85] font-bold">"{product.title}"</span> на сумму {currentPrice.toLocaleString()} ₽. Менеджер свяжется с вами в течение 10 минут по номеру {orderPhone} для согласования замера.
                    </p>
                    <button 
                      onClick={() => setFormSubmitted(false)}
                      className="px-6 py-2 rounded-xl bg-foreground text-background text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      Рассчитать еще раз
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
