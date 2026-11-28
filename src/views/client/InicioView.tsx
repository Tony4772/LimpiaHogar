import React, { useMemo, useState } from 'react';
import { Icon } from '../../components/Icon';
import { SmartImage } from '../../components/SmartImage';
import {
  CLIENT_TESTIMONIALS,
  DISTRICTS,
  SERVICE_CATEGORIES,
} from '../../data/mockData';
import { ClientAddress, Specialist } from '../../types';

interface InicioViewProps {
  specialists: Specialist[];
  activeAddress: ClientAddress;
  selectedDistrict: string;
  onSelectDistrict: (district: string) => void;
  onOpenAddressModal: () => void;
  onViewSpecialist: (specialist: Specialist) => void;
  onBookSpecialist: (specialist: Specialist, preselectedCategory?: string) => void;
  onOpenChat: (specialist: Specialist) => void;
  onViewAllServices: () => void;
}

export const InicioView: React.FC<InicioViewProps> = ({
  specialists,
  activeAddress,
  selectedDistrict,
  onSelectDistrict,
  onOpenAddressModal,
  onViewSpecialist,
  onBookSpecialist,
  onOpenChat,
  onViewAllServices,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeQuickFilter, setActiveQuickFilter] = useState<'all' | 'pnp' | 'top' | 'today'>('all');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [petFriendlyOnly, setPetFriendlyOnly] = useState(false);

  const filteredSpecialists = useMemo(() => {
    return specialists.filter((sp) => {
      const matchesSearch =
        !searchQuery.trim() ||
        sp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sp.specialtySubtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sp.district.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDistrict =
        selectedDistrict === 'Todos' ||
        sp.district === selectedDistrict ||
        sp.coverageZones.includes(selectedDistrict);

      const matchesQuick =
        activeQuickFilter === 'all' ||
        (activeQuickFilter === 'pnp' && true) ||
        (activeQuickFilter === 'top' && sp.rating >= 4.8) ||
        (activeQuickFilter === 'today' && sp.availableToday);

      const matchesPet = !petFriendlyOnly || sp.petFriendly;

      return matchesSearch && matchesDistrict && matchesQuick && matchesPet;
    });
  }, [specialists, searchQuery, selectedDistrict, activeQuickFilter, petFriendlyOnly]);

  return (
    <div className="flex flex-col w-full pb-8 px-4 lg:px-6 pt-3 space-y-6">
      {/* 1. Saludo, Ubicación actual y Selector de Distritos */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col min-w-0">
            <h1 className="text-[26px] lg:text-[32px] font-bold text-on-surface tracking-tight leading-tight flex items-center gap-1.5">
              <span>Hola, Mariana</span>
              <span className="inline-block text-[22px]" aria-hidden="true">👋</span>
            </h1>
            <button
              type="button"
              onClick={onOpenAddressModal}
              className="flex items-center gap-1 text-on-surface-variant mt-0.5 text-left group min-h-[32px]"
            >
              <Icon name="near_me" className="text-primary text-[18px] shrink-0" />
              <span className="text-[14px] font-semibold text-on-surface truncate group-hover:text-primary transition-colors">
                {activeAddress.street}
              </span>
              <Icon name="keyboard_arrow_down" className="text-primary text-[18px] shrink-0" />
            </button>
          </div>
          <div className="bg-primary-fixed/40 px-3 py-1.5 rounded-full flex items-center gap-1.5 shrink-0 shadow-xs">
            <Icon name="verified_user" filled className="text-primary text-[14px]" />
            <span className="text-[10px] font-bold text-on-primary-fixed-variant uppercase tracking-wider whitespace-nowrap">
              Lima Segura
            </span>
          </div>
        </div>

        {/* Chips de Distritos Cercanos */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-1 -mx-4 px-4 lg:mx-0 lg:px-0">
          {DISTRICTS.map((dist) => {
            const isSelected = selectedDistrict === dist;
            return (
              <button
                key={dist}
                type="button"
                onClick={() => onSelectDistrict(isSelected ? 'Todos' : dist)}
                className={`px-3.5 py-2 rounded-full text-[12px] font-semibold flex items-center gap-1 shrink-0 transition-all whitespace-nowrap min-h-[36px] ${
                  isSelected
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {isSelected && <Icon name="check" className="text-[15px]" />}
                <span>{dist}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Desktop 2-column top workspace split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* 2. Barra de Búsqueda Rápida + Filtros */}
        <section className="lg:col-span-6 flex flex-col justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-surface-container-lowest shadow-sm rounded-xl px-3.5 py-2.5 flex items-center gap-2 border border-outline-variant/15 focus-within:ring-2 focus-within:ring-primary/30 transition-shadow">
              <Icon name="search" className="text-outline text-[22px] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por servicio o especialista..."
                className="bg-transparent border-none outline-none text-[14px] text-on-surface w-full placeholder:text-outline"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="text-outline hover:text-on-surface"
                >
                  <Icon name="close" className="text-[18px]" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setFilterDrawerOpen(true)}
              aria-label="Abrir filtros"
              className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-colors ${
                petFriendlyOnly
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'
              }`}
            >
              <Icon name="tune" className="text-[20px]" />
            </button>
          </div>

          {/* Quick filter buttons */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-[11px] font-bold text-outline shrink-0 uppercase tracking-wide">
              Filtros:
            </span>
            <button
              type="button"
              onClick={() => setActiveQuickFilter(activeQuickFilter === 'pnp' ? 'all' : 'pnp')}
              className={`text-[11px] font-bold px-2.5 py-1.5 rounded-lg shrink-0 flex items-center gap-1 transition-colors whitespace-nowrap ${
                activeQuickFilter === 'pnp'
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              <Icon
                name="verified_user"
                className={`text-[14px] ${activeQuickFilter === 'pnp' ? 'text-on-primary' : 'text-tertiary'}`}
              />
              <span>DNI PNP 100%</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveQuickFilter(activeQuickFilter === 'top' ? 'all' : 'top')}
              className={`text-[11px] font-bold px-2.5 py-1.5 rounded-lg shrink-0 flex items-center gap-1 transition-colors whitespace-nowrap ${
                activeQuickFilter === 'top'
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              <Icon
                name="star"
                filled
                className={`text-[14px] ${activeQuickFilter === 'top' ? 'text-on-primary' : 'text-tertiary'}`}
              />
              <span>4.8+ estrellas</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveQuickFilter(activeQuickFilter === 'today' ? 'all' : 'today')}
              className={`text-[11px] font-bold px-2.5 py-1.5 rounded-lg shrink-0 flex items-center gap-1 transition-colors whitespace-nowrap ${
                activeQuickFilter === 'today'
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              <Icon
                name="bolt"
                className={`text-[14px] ${activeQuickFilter === 'today' ? 'text-on-primary' : 'text-primary'}`}
              />
              <span>Hoy mismo</span>
            </button>
          </div>
        </section>

        {/* 3. Banner Garantía LimpiaHogar */}
        <section className="lg:col-span-6">
          <div className="h-full bg-gradient-to-r from-primary via-primary-container to-surface-tint rounded-2xl p-4 text-on-primary shadow-md relative overflow-hidden flex items-center">
            <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 pointer-events-none" />
            <div className="absolute right-12 top-2 w-16 h-16 rounded-full bg-white/5 pointer-events-none" />
            <div className="relative z-10 flex gap-3.5 items-start">
              <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
                <Icon name="verified" className="text-[26px] text-primary-fixed" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[18px] font-bold tracking-tight">
                    Garantía de Confianza
                  </span>
                  <span className="bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                    Oficial
                  </span>
                </div>
                <p className="text-[12px] text-on-primary-container mt-1 opacity-95 leading-relaxed">
                  100% profesionales verificadas con antecedentes penales y policiales ante la{' '}
                  <strong>PNP</strong>. Tu tranquilidad y tu hogar en manos expertas.
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-3">
                  <div className="flex items-center gap-1">
                    <Icon name="security" className="text-[16px] text-primary-fixed" />
                    <span className="text-[11px] font-bold text-on-primary-container">
                      Seguro S/ 10,000
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="sentiment_very_satisfied" className="text-[16px] text-primary-fixed" />
                    <span className="text-[11px] font-bold text-on-primary-container">
                      Re-limpieza gratis
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 4. Categorías de Servicios */}
      <section className="flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-[18px] font-semibold text-on-surface">Servicios para tu hogar</h2>
            <p className="text-[12px] text-on-surface-variant">Tarifas transparentes por hora</p>
          </div>
          <button
            type="button"
            onClick={onViewAllServices}
            className="text-[13px] font-semibold text-primary hover:underline py-1 px-2"
          >
            Ver todos
          </button>
        </div>

        <div className="flex lg:grid lg:grid-cols-4 gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 py-1">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onBookSpecialist(specialists[0], cat.title)}
              className="w-40 lg:w-auto shrink-0 bg-surface-container-lowest rounded-2xl p-3.5 shadow-sm flex flex-col justify-between text-left hover:shadow-md active:scale-[0.98] transition-all cursor-pointer"
            >
              <div
                className={`w-12 h-12 rounded-xl ${cat.bgClass} flex items-center justify-center ${cat.iconColorClass} mb-3`}
              >
                <Icon name={cat.icon} className="text-[26px]" />
              </div>
              <div>
                <span className="text-[14px] font-semibold text-on-surface block leading-tight">
                  {cat.title}
                </span>
                <span className="text-[12px] text-on-surface-variant mt-0.5 block">
                  {cat.subtitle}
                </span>
              </div>
              <div className="mt-3 bg-surface-container-low rounded-lg px-2 py-1.5 flex items-baseline justify-between w-full">
                <span className="text-[10px] font-bold text-outline">Desde</span>
                <span className="text-[13px] text-primary font-bold tabular-nums">
                  S/ {cat.priceFrom}
                  <span className="text-[11px] text-outline font-normal">/h</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Especialistas Verificados Cerca de Ti */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[18px] font-semibold text-on-surface">Especialistas cerca de ti</h2>
            <p className="text-[12px] text-on-surface-variant">
              {selectedDistrict === 'Todos'
                ? 'Disponibles en Lima Metropolitana'
                : `Disponibles en ${selectedDistrict} y distritos vecinos`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFilterDrawerOpen(true)}
            className="flex items-center gap-1 text-primary hover:underline px-2 py-1"
          >
            <Icon name="tune" className="text-[18px]" />
            <span className="text-[12px] font-semibold">Filtrar</span>
          </button>
        </div>

        {filteredSpecialists.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-2xl p-6 text-center shadow-sm space-y-2">
            <Icon name="search_off" className="text-[36px] text-outline" />
            <p className="text-[15px] font-semibold text-on-surface">
              No encontramos especialistas con esos filtros
            </p>
            <p className="text-[13px] text-on-surface-variant">
              Prueba seleccionando otro distrito o limpiando los filtros rápidos.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveQuickFilter('all');
                setPetFriendlyOnly(false);
                onSelectDistrict('Todos');
              }}
              className="mt-2 px-4 py-2 rounded-xl bg-primary text-on-primary text-[13px] font-semibold"
            >
              Mostrar todas las especialistas
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredSpecialists.map((sp) => (
              <article
                key={sp.id}
                className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-3 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col gap-3">
                  <div
                    onClick={() => onViewSpecialist(sp)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') onViewSpecialist(sp);
                    }}
                    className="flex gap-3 cursor-pointer group"
                  >
                    <div className="relative shrink-0 w-16 h-16">
                      <SmartImage
                        src={sp.avatar}
                        alt={`Retrato de ${sp.name}`}
                        className="w-16 h-16 rounded-full object-cover shadow-inner"
                      />
                      <span
                        className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${
                          sp.availableToday ? 'bg-primary-fixed-dim' : 'bg-secondary-fixed-dim'
                        }`}
                        title={sp.availableToday ? 'Disponible hoy' : 'Próximos días'}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h3 className="text-[17px] font-semibold text-on-surface truncate group-hover:text-primary transition-colors">
                          {sp.shortName}
                        </h3>
                        <span className="text-[22px] font-extrabold text-primary whitespace-nowrap tabular-nums leading-none">
                          S/ {sp.hourlyRate}
                          <span className="text-[12px] text-outline font-normal">/h</span>
                        </span>
                      </div>
                      <p className="text-[12px] text-on-surface-variant truncate">
                        {sp.specialtySubtitle}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                        <Icon name="star" filled className="text-[16px] text-tertiary" />
                        <span className="text-[12px] font-semibold text-on-surface tabular-nums">
                          {sp.rating.toFixed(2)}
                        </span>
                        <span className="text-[12px] text-outline">
                          ({sp.serviceCount} servicios)
                        </span>
                        <span className="text-outline text-xs">·</span>
                        <span className="text-[12px] text-outline">
                          {sp.district} ({sp.distanceKm} km)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Insignias de confianza */}
                  <div className="flex flex-wrap gap-1.5">
                    <span className="bg-tertiary-fixed/40 text-on-tertiary-fixed text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Icon name="verified_user" className="text-[13px] text-tertiary" />
                      DNI PNP Validado
                    </span>
                    {sp.ecoProducts && (
                      <span className="bg-surface-container-high text-on-surface-variant text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Icon name="eco" className="text-[13px] text-primary" />
                        Productos Eco-Friendly
                      </span>
                    )}
                    {sp.petFriendly && (
                      <span className="bg-surface-container-high text-on-surface-variant text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Icon name="pets" className="text-[13px] text-secondary" />
                        Pet Friendly
                      </span>
                    )}
                    <span className="bg-surface-container-high text-on-surface-variant text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {sp.availabilityLabel}
                    </span>
                  </div>

                  {/* Reseña destacada */}
                  <div className="bg-surface-container-low p-2.5 rounded-xl flex items-start gap-2">
                    <Icon name="format_quote" className="text-[18px] text-primary shrink-0" />
                    <p className="text-[12px] text-on-surface-variant italic leading-snug">
                      "{sp.quotePreview}"
                    </p>
                  </div>
                </div>

                {/* Botones de acción */}
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onBookSpecialist(sp)}
                    className="flex-1 bg-primary text-on-primary py-2.5 px-3 rounded-xl text-[13px] font-semibold shadow-sm hover:bg-primary-container transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap min-h-[44px]"
                  >
                    <Icon name="calendar_month" className="text-[18px]" />
                    <span>Reservar con {sp.shortName.split(' ')[0]}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenChat(sp)}
                    aria-label={`Chatear con ${sp.shortName}`}
                    className="w-11 h-11 bg-surface-container text-on-surface-variant rounded-xl flex items-center justify-center shrink-0 hover:bg-surface-container-high transition-colors"
                  >
                    <Icon name="chat" className="text-[20px]" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 6. Testimonios Recientes en Lima */}
      <section className="flex flex-col">
        <div className="mb-3">
          <div className="flex items-center gap-1.5">
            <Icon name="forum" className="text-primary text-[20px]" />
            <h2 className="text-[18px] font-semibold text-on-surface">Experiencias en Lima</h2>
          </div>
          <p className="text-[12px] text-on-surface-variant">
            Lo que dicen tus vecinas y vecinos
          </p>
        </div>

        <div className="flex lg:grid lg:grid-cols-3 gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 py-1">
          {CLIENT_TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="w-72 lg:w-auto shrink-0 bg-surface-container-low rounded-2xl p-4 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex text-tertiary">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Icon
                        key={n}
                        name={n <= Math.floor(t.rating) ? 'star' : 'star_half'}
                        filled={n <= Math.floor(t.rating)}
                        className="text-[16px]"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-outline">{t.dateLabel}</span>
                </div>
                <p className="text-[13px] text-on-surface leading-snug">"{t.quote}"</p>
              </div>

              <div className="flex items-center gap-2 mt-3 pt-2">
                <div
                  className={`w-8 h-8 rounded-full ${t.avatarBg} flex items-center justify-center text-[12px] font-bold shrink-0`}
                >
                  {t.initials}
                </div>
                <div className="min-w-0">
                  <span className="text-[12px] font-semibold text-on-surface block truncate">
                    {t.author}
                  </span>
                  <span className="text-[11px] text-outline block">{t.district}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Métodos de pago locales aceptados */}
      <section>
        <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Icon name="payments" className="text-primary text-[24px]" />
            <div className="flex flex-col">
              <span className="text-[13px] font-semibold text-on-surface">
                Pagos 100% Seguros
              </span>
              <span className="text-[12px] text-outline">
                Paga con Yape, Plin o Tarjeta
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="bg-surface-container px-2.5 py-1 rounded-md text-[11px] text-on-surface-variant font-bold">
              YAPE
            </span>
            <span className="bg-surface-container px-2.5 py-1 rounded-md text-[11px] text-on-surface-variant font-bold">
              PLIN
            </span>
            <span className="bg-surface-container px-2 py-1 rounded-md text-[11px] text-on-surface-variant flex items-center">
              <Icon name="credit_card" className="text-[16px]" />
            </span>
          </div>
        </div>
      </section>

      {/* Filter Modal */}
      {filterDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setFilterDrawerOpen(false)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-on-surface">Filtrar especialistas</h3>
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low cursor-pointer">
                <div className="flex items-center gap-2.5">
                  <Icon name="pets" className="text-primary text-[20px]" />
                  <div>
                    <p className="text-[13px] font-bold text-on-surface">
                      Solo especialistas Pet Friendly
                    </p>
                    <p className="text-[11px] text-on-surface-variant">
                      Experiencia con perros y gatos
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={petFriendlyOnly}
                  onChange={(e) => setPetFriendlyOnly(e.target.checked)}
                  className="w-5 h-5 accent-primary rounded cursor-pointer"
                />
              </label>

              <div>
                <p className="text-[12px] font-bold text-on-surface-variant mb-2">
                  Distrito de cobertura
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {['Todos', ...DISTRICTS].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => onSelectDistrict(d)}
                      className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${
                        selectedDistrict === d
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setPetFriendlyOnly(false);
                  setActiveQuickFilter('all');
                  onSelectDistrict('Todos');
                }}
                className="flex-1 h-11 rounded-xl bg-surface-container text-on-surface text-[13px] font-semibold"
              >
                Limpiar
              </button>
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(false)}
                className="flex-1 h-11 rounded-xl bg-primary text-on-primary text-[13px] font-bold"
              >
                Aplicar ({filteredSpecialists.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
