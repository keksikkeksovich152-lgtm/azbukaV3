import React, { useState } from 'react';
import { Phone, Mail, FileText, CheckCircle2, ChevronRight, Download } from 'lucide-react';

interface AllServicesCatalogProps {
  onNavigate: (productId: string) => void;
}

interface CatalogColumn {
  title: string;
  items: { label: string; id: string; isHash?: boolean }[];
}

export const AllServicesCatalog: React.FC<AllServicesCatalogProps> = ({ onNavigate }) => {
  const [downloadSuccess, setDownloadSubmitted] = useState(false);

  const handleDownloadPrice = () => {
    setDownloadSubmitted(true);
    setTimeout(() => {
      setDownloadSubmitted(false);
    }, 6000);
  };

  const columns: CatalogColumn[] = [
    {
      title: 'Вывески',
      items: [
        { label: 'Объемные буквы', id: 'obemnye-bukvy' },
        { label: 'Световой короб', id: 'svetovoy-korob' },
        { label: 'Панель-кронштейн | консоль', id: 'panel-kronshteyn' },
        { label: 'Крышная установка', id: 'kryshnaya-ustanovki' },
        { label: 'Ретро буквы и декоративные буквы', id: 'retro-bukvy' },
        { label: 'Деревянные вывески', id: 'derevyannye-vyveski' },
        { label: 'Неон', id: 'neon-vyveski' }
      ]
    },
    {
      title: 'Таблички и указатели',
      items: [
        { label: 'Алюминиевые рамки для постеров', id: 'alyuminievye-ramki' },
        { label: 'Домовые знаки', id: 'domovye-znaki' },
        { label: 'Информационные таблички и указатели', id: 'inf-tablichki' },
        { label: 'Мобайлы', id: 'mobajly' },
        { label: 'Табличка из металла', id: 'tablichka-iz-metalla' },
        { label: 'Штендеры и стритлайны', id: 'shtendery' }
      ]
    },
    {
      title: 'Другие услуги',
      items: [
        { label: 'Баннеры', id: 'bannery' },
        { label: 'Дизайн', id: 'dizajn' },
        { label: 'Монтаж вывесок', id: 'montazh-vyvesok' },
        { label: 'Оклейка автомобилей', id: 'okleyka-avto' },
        { label: 'Разработка технического проекта вывески', id: 'teh-proekt' },
        { label: 'Ремонт и обслуживание вывесок', id: 'remont-vyvesok' },
        { label: 'Согласования и разрешения', id: 'soglasovaniya' },
        { label: 'Широкоформатная печать', id: 'shirokoformatnaya-pechat' }
      ]
    },
    {
      title: 'Информационные стелы стенды и щиты- Объемные буквы',
      items: [
        { label: 'Информационные стенды', id: 'inf-stendy' },
        { label: 'Пилоны', id: 'piloni' },
        { label: 'Стелы АЗС', id: 'stely-azs' }
      ]
    },
    {
      title: 'Тонкие световые панели',
      items: [
        { label: 'Кристалайт', id: 'kristalajt' },
        { label: 'Магнетик', id: 'magnetik' },
        { label: 'Фреймлайт', id: 'frejmlajt' }
      ]
    },
    {
      title: 'Информация на сайте',
      items: [
        { label: 'Главная страница', id: 'home', isHash: true },
        { label: 'Каталог услуг', id: 'services', isHash: true },
        { label: 'Способы оплаты и доставка', id: 'calculator', isHash: true },
        { label: 'Контакты', id: 'contact', isHash: true }
      ]
    },
    {
      title: 'Фасадное оформление',
      items: [
        { label: 'Входная группа', id: 'vhodnaya-gruppa' },
        { label: 'Козырек', id: 'kozyrek' }
      ]
    },
    {
      title: 'Интерьерная реклама',
      items: [
        { label: 'Аппликация', id: 'applikaciya' },
        { label: 'Выставочные стенды', id: 'vystavochnye-stendy' },
        { label: 'Напольная графика', id: 'napolnaya-grafika' }
      ]
    }
  ];

  return (
    <section className="relative py-24 bg-background text-foreground border-t border-foreground/5 z-10 transition-colors duration-500">
      <div className="max-w-7xl lg:max-w-[1340px] px-6 sm:px-8 md:px-12 mx-auto">
        
        {/* Главный заголовок каталога */}
        <div className="mb-14">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-normal leading-tight text-foreground tracking-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Все услуги фабрики рекламы
          </h2>
          <p className="text-muted-foreground text-xs sm:text-sm max-w-2xl mt-3 leading-relaxed font-medium">
            Полный справочник выпускаемой продукции. Каждая ссылка ведет на отдельную страницу товара с подробными спецификациями, возможностью гибкого конфигурирования материалов и расчета стоимости.
          </p>
        </div>

        {/* Сетка колонок */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {/* Первая группа - 3 колонки (Вывески, Таблички, Другие услуги) */}
          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 border-b border-foreground/10 pb-2 flex items-center justify-between">
              <span>{columns[0].title}</span>
              <span className="text-[10px] font-mono text-[#B39F85]">01</span>
            </h3>
            <ul className="space-y-3">
              {columns[0].items.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-muted-foreground hover:text-foreground text-xs sm:text-sm text-left hover:translate-x-1.5 transition-all duration-300 font-medium cursor-pointer block w-full py-0.5"
                  >
                    — {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 border-b border-foreground/10 pb-2 flex items-center justify-between">
              <span>{columns[1].title}</span>
              <span className="text-[10px] font-mono text-[#B39F85]">02</span>
            </h3>
            <ul className="space-y-3">
              {columns[1].items.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-muted-foreground hover:text-foreground text-xs sm:text-sm text-left hover:translate-x-1.5 transition-all duration-300 font-medium cursor-pointer block w-full py-0.5"
                  >
                    — {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 border-b border-foreground/10 pb-2 flex items-center justify-between">
              <span>{columns[2].title}</span>
              <span className="text-[10px] font-mono text-[#B39F85]">03</span>
            </h3>
            <ul className="space-y-3">
              {columns[2].items.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-muted-foreground hover:text-foreground text-xs sm:text-sm text-left hover:translate-x-1.5 transition-all duration-300 font-medium cursor-pointer block w-full py-0.5"
                  >
                    — {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Вторая группа колонок (Стелы, Световые панели, Информация) */}
          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 border-b border-foreground/10 pb-2 flex items-center justify-between leading-snug">
              <span>{columns[3].title}</span>
              <span className="text-[10px] font-mono text-[#B39F85]">04</span>
            </h3>
            <ul className="space-y-3">
              {columns[3].items.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-muted-foreground hover:text-foreground text-xs sm:text-sm text-left hover:translate-x-1.5 transition-all duration-300 font-medium cursor-pointer block w-full py-0.5"
                  >
                    — {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 border-b border-foreground/10 pb-2 flex items-center justify-between">
              <span>{columns[4].title}</span>
              <span className="text-[10px] font-mono text-[#B39F85]">05</span>
            </h3>
            <ul className="space-y-3">
              {columns[4].items.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-muted-foreground hover:text-foreground text-xs sm:text-sm text-left hover:translate-x-1.5 transition-all duration-300 font-medium cursor-pointer block w-full py-0.5"
                  >
                    — {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 border-b border-foreground/10 pb-2 flex items-center justify-between">
              <span>{columns[5].title}</span>
              <span className="text-[10px] font-mono text-[#B39F85]">06</span>
            </h3>
            <ul className="space-y-3">
              {columns[5].items.map((item, idx) => (
                <li key={idx}>
                  {item.isHash ? (
                    <a
                      href={`#${item.id}`}
                      className="text-muted-foreground hover:text-foreground text-xs sm:text-sm text-left hover:translate-x-1.5 transition-all duration-300 font-medium cursor-pointer block w-full py-0.5"
                    >
                      — {item.label}
                    </a>
                  ) : (
                    <button
                      onClick={() => onNavigate(item.id)}
                      className="text-muted-foreground hover:text-foreground text-xs sm:text-sm text-left hover:translate-x-1.5 transition-all duration-300 font-medium cursor-pointer block w-full py-0.5"
                    >
                      — {item.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Третья группа (Фасады, Интерьерная реклама, Контакты) */}
          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 border-b border-foreground/10 pb-2 flex items-center justify-between">
              <span>{columns[6].title}</span>
              <span className="text-[10px] font-mono text-[#B39F85]">07</span>
            </h3>
            <ul className="space-y-3">
              {columns[6].items.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-muted-foreground hover:text-foreground text-xs sm:text-sm text-left hover:translate-x-1.5 transition-all duration-300 font-medium cursor-pointer block w-full py-0.5"
                  >
                    — {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 border-b border-foreground/10 pb-2 flex items-center justify-between">
              <span>{columns[7].title}</span>
              <span className="text-[10px] font-mono text-[#B39F85]">08</span>
            </h3>
            <ul className="space-y-3">
              {columns[7].items.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-muted-foreground hover:text-foreground text-xs sm:text-sm text-left hover:translate-x-1.5 transition-all duration-300 font-medium cursor-pointer block w-full py-0.5"
                  >
                    — {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Девятый блок (Контакты из макета в скриншоте) */}
          <div className="p-6 sm:p-8 rounded-2xl bg-foreground/[0.02] border border-foreground/10 space-y-6">
            <h3 className="text-lg font-bold tracking-tight text-[#B39F85] uppercase tracking-widest font-mono">
              Информация и связи
            </h3>
            
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#B39F85] flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-wider text-muted-foreground">Телефон отдела продаж</span>
                  <a href="tel:+79671342218" className="text-sm sm:text-base font-extrabold text-foreground hover:text-[#B39F85] transition-colors">
                    +7 (967) 134-22-18
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#B39F85] flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-wider text-muted-foreground">Электронная почта</span>
                  <a href="mailto:info@abcrek.ru" className="text-sm sm:text-base font-extrabold text-foreground hover:text-[#B39F85] transition-colors font-mono">
                    info@abcrek.ru
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-2">
              {downloadSuccess ? (
                <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-semibold flex items-center gap-2 animate-fade-in">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>Прайс-лист успешно скачан в PDF!</span>
                </div>
              ) : (
                <button
                  onClick={handleDownloadPrice}
                  className="w-full flex items-center justify-center gap-2 border-2 border-foreground/20 hover:border-foreground rounded-full py-3.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer bg-transparent hover:bg-foreground hover:text-background"
                >
                  <Download className="w-4 h-4" />
                  <span>Скачать прайс на всю продукцию</span>
                </button>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
