import React, { useMemo, useState } from 'react';
import { Icon } from '../../components/Icon';
import { SmartImage } from '../../components/SmartImage';
import { DISTRICTS, SERVICE_CATEGORIES } from '../../data/mockData';
import { Specialist } from '../../types';

interface ProfesionalesViewProps {
  specialists: Specialist[];
  selectedDistrict: string;
  onSelectDistrict: (district: string) => void;
  onViewSpecialist: (specialist: Specialist) => void;
  onBookSpecialist: (specialist: Specialist) => void;
  onOpenChat: (specialist: Specialist) => void;
}

export const ProfesionalesView: React.FC<ProfesionalesViewProps> = ({
  specialists,
  selectedDistrict,
  onSelectDistrict,
  onViewSpecialist,
  onBookSpecialist,
  onOpenChat,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'price-asc' | 'distance'>('rating');

  const list = useMemo(() => {
    const filtered = specialists.filter((sp) => {
      const matchesQuery =
        !query.trim() ||
        sp.name.toLowerCase().includes(query.toLowerCase()) ||
        sp.specialtySubtitle.toLowerCase().includes(query.toLowerCase());
      const matchesDistrict =
        selectedDistrict === 'Todos' ||
        sp.district === selectedDistrict ||
        sp.coverageZones.includes(selectedDistrict);
      const matchesCat =
        selectedCategory === 'all' || sp.categories.includes(selectedCategory);
      return matchesQuery && matchesDistrict && matchesCat;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.hourlyRate - b.hourlyRate;
      if (sortBy === 'distance') return a.distanceKm - b.distanceKm;
      return b.rating - a.rating;
    });
  }, [specialists, query, selectedDistrict, selectedCategory, sortBy]);

  return (
    <div className="px-4 lg:px-6 pt-3 pb-8 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] lg:text-[26px] font-bold text-on-surface tracking-tight">
            Especialistas Verificadas
          </h1>
          <p className="text-[13px] text-on-surface-variant">
            100% acreditadas con DNI RENIEC y antecedentes PNP vigentes
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="text-[12px] text-on-surface-variant font-semibold">
            Ordenar:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'rating' | 'price-asc' | 'distance')}
            className="h-10 px-3 rounded-xl bg-surface-container-lowest text-[13px] font-semibold text-on-surface shadow-xs outline-none border border-outline-variant/20"
          >
            <option value="rating">Mejor calificación</option>
            <option value="price-asc">Menor tarifa/hora</option>
            <option value="distance">Más cercana</option>
          </select>
        </div>
      </div>

      {/* Search + Category Filter */}
      <div className="space-y-3">
        <div className="bg-surface-container-lowest shadow-sm rounded-xl px-3.5 py-2.5 flex items-center gap-2 border border-outline-variant/15">
          <Icon name="search" className="text-outline text-[22px]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre o especialidad (ej. planchado, cocina)..."
            className="bg-transparent border-none outline-none text-[14px] text-on-surface w-full placeholder:text-outline"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-2 rounded-full text-[12px] font-semibold shrink-0 transition-colors ${
              selectedCategory === 'all'
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container text-on-surface-variant'
            }`}
          >
            Todos los servicios
          </button>
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-full text-[12px] font-semibold shrink-0 flex items-center gap-1.5 transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-on-surface-variant'
              }`}
            >
              <Icon name={cat.icon} className="text-[15px]" />
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {['Todos', ...DISTRICTS].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => onSelectDistrict(d)}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold shrink-0 transition-colors ${
                selectedDistrict === d
                  ? 'bg-primary-fixed text-on-primary-fixed'
                  : 'bg-surface-container-low text-on-surface-variant'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Specialist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((sp) => (
          <div
            key={sp.id}
            className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-3"
          >
            <div className="space-y-3">
              <div
                onClick={() => onViewSpecialist(sp)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onViewSpecialist(sp);
                }}
                className="flex items-start gap-3 cursor-pointer group"
              >
                <div className="relative shrink-0">
                  <SmartImage
                    src={sp.avatar}
                    alt={sp.name}
                    className="w-16 h-16 rounded-full object-cover shadow-xs"
                  />
                  <span
                    className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${
                      sp.availableToday ? 'bg-primary-fixed-dim' : 'bg-secondary-fixed-dim'
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-[16px] font-bold text-on-surface truncate group-hover:text-primary transition-colors">
                      {sp.name}
                    </h2>
                    <span className="text-[20px] font-extrabold text-primary whitespace-nowrap tabular-nums">
                      S/ {sp.hourlyRate}
                      <span className="text-[11px] text-outline font-normal">/h</span>
                    </span>
                  </div>
                  <p className="text-[12px] text-on-surface-variant mt-0.5">{sp.specialtySubtitle}</p>
                  <div className="flex items-center gap-1.5 mt-1 text-[12px]">
                    <Icon name="star" filled className="text-[16px] text-tertiary" />
                    <span className="font-bold text-on-surface tabular-nums">{sp.rating.toFixed(2)}</span>
                    <span className="text-outline">({sp.serviceCount} servicios)</span>
                    <span className="text-outline">·</span>
                    <span className="text-outline">{sp.district}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <span className="bg-tertiary-fixed/40 text-on-tertiary-fixed text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Icon name="verified_user" className="text-[13px] text-tertiary" />
                  RENIEC & PNP OK
                </span>
                <span className="bg-surface-container-high text-on-surface-variant text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {sp.experienceYears} años exp.
                </span>
                <span className="bg-surface-container-high text-on-surface-variant text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {sp.availabilityLabel}
                </span>
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => onViewSpecialist(sp)}
                className="px-3.5 py-2.5 rounded-xl bg-surface-container text-on-surface text-[12px] font-semibold hover:bg-surface-container-high transition-colors min-h-[44px]"
              >
                Ver perfil
              </button>
              <button
                type="button"
                onClick={() => onBookSpecialist(sp)}
                className="flex-1 bg-primary text-on-primary py-2.5 px-3 rounded-xl text-[13px] font-semibold hover:bg-primary-container transition-colors flex items-center justify-center gap-1.5 min-h-[44px]"
              >
                <Icon name="calendar_month" className="text-[17px]" />
                <span>Reservar</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenChat(sp)}
                aria-label={`Chat con ${sp.shortName}`}
                className="w-11 h-11 rounded-xl bg-surface-container-low text-on-surface-variant flex items-center justify-center hover:bg-surface-container transition-colors shrink-0"
              >
                <Icon name="chat" className="text-[20px]" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
