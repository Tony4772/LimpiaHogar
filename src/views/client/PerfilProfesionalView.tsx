import React from 'react';
import { Icon } from '../../components/Icon';
import { SmartImage } from '../../components/SmartImage';
import { IMAGES } from '../../data/mockData';
import { Specialist } from '../../types';

interface PerfilProfesionalViewProps {
  specialist: Specialist;
  onBook: (specialist: Specialist) => void;
  onOpenChat: (specialist: Specialist) => void;
}

export const PerfilProfesionalView: React.FC<PerfilProfesionalViewProps> = ({
  specialist,
  onBook,
  onOpenChat,
}) => {
  return (
    <div className="flex flex-col w-full pb-28 px-3 lg:px-6 pt-2 space-y-5">
      {/* Top 2-col layout on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-5">
          {/* Hero Specialist Card */}
          <div className="relative bg-surface-container-lowest rounded-2xl shadow-md overflow-hidden p-4">
            <div className="flex items-start gap-4">
              <div className="relative shrink-0">
                <SmartImage
                  src={specialist.avatar}
                  alt={specialist.name}
                  className="w-20 h-20 rounded-full object-cover shadow-sm"
                />
                <span
                  className="absolute bottom-0 right-0 w-4 h-4 bg-primary-container rounded-full ring-2 ring-surface-container-lowest flex items-center justify-center"
                  title="En línea"
                >
                  <span className="w-2 h-2 bg-on-primary-container rounded-full" />
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h2 className="text-[19px] font-bold text-on-surface truncate">
                    {specialist.name}
                  </h2>
                  <Icon
                    name="verified"
                    filled
                    className="text-primary text-[18px] shrink-0"
                  />
                </div>
                <p className="text-[12px] text-on-surface-variant">
                  {specialist.age} años • {specialist.roleTitle}
                </p>
                <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                  <div className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed">
                    <Icon name="star" filled className="text-[15px] text-tertiary" />
                    <span className="text-[12px] font-bold text-tertiary tabular-nums">
                      {specialist.rating.toFixed(2)}
                    </span>
                  </div>
                  <span className="text-[12px] text-secondary truncate">
                    ({specialist.reviewCount} reseñas de hogares)
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 px-3 py-2 rounded-xl bg-primary-fixed/30 text-on-primary-fixed-variant">
              <Icon name="near_me" className="text-[18px] text-primary shrink-0" />
              <p className="text-[11px] font-semibold truncate">
                Disponible hoy en <strong className="font-bold">{specialist.availabilityBanner}</strong>
              </p>
            </div>
          </div>

          {/* 3-Column Metrics */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-surface-container-lowest p-3 rounded-xl shadow-sm text-center flex flex-col justify-center items-center">
              <Icon name="workspace_premium" className="text-primary text-[20px] mb-1" />
              <span className="text-[14px] font-bold text-on-surface">
                {specialist.experienceYears} años
              </span>
              <span className="text-[12px] text-secondary">Experiencia</span>
            </div>
            <div className="bg-surface-container-lowest p-3 rounded-xl shadow-sm text-center flex flex-col justify-center items-center">
              <Icon name="schedule" className="text-primary text-[20px] mb-1" />
              <span className="text-[14px] font-bold text-on-surface tabular-nums">
                {specialist.punctuality}
              </span>
              <span className="text-[12px] text-secondary">Puntualidad</span>
            </div>
            <div className="bg-surface-container-lowest p-3 rounded-xl shadow-sm text-center flex flex-col justify-center items-center">
              <Icon name="payments" className="text-tertiary text-[20px] mb-1" />
              <span className="text-[14px] font-bold text-on-surface tabular-nums">
                S/ {specialist.hourlyRate}
              </span>
              <span className="text-[12px] text-secondary">Por hora</span>
            </div>
          </div>

          {/* Bio */}
          <div>
            <h3 className="text-[18px] font-semibold text-on-surface mb-2">
              Acerca de {specialist.shortName.split(' ')[0]}
            </h3>
            <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm text-on-surface-variant text-[14px] leading-relaxed space-y-2.5">
              {specialist.bio.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          {/* Especialidades */}
          <div>
            <h3 className="text-[18px] font-semibold text-on-surface mb-2">Especialidades</h3>
            <div className="flex flex-wrap gap-2">
              {specialist.specialties.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-container text-on-surface shadow-xs"
                >
                  <Icon name={spec.icon} className="text-primary text-[18px]" />
                  <span className="text-[12px] font-semibold">{spec.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-5 space-y-5">
          {/* Verificación & Confianza Garantizada */}
          <div className="bg-surface-container-low rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-1.5 mb-3">
              <Icon name="security" filled className="text-primary text-[20px]" />
              <h3 className="text-[14px] font-bold text-on-surface tracking-tight">
                Verificación & Confianza Garantizada
              </h3>
            </div>
            <div className="space-y-2">
              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-surface-container-lowest">
                <div className="w-6 h-6 rounded-full bg-primary-fixed/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon name="check" className="text-primary text-[16px] font-bold" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-on-surface">
                    DNI Verificado por RENIEC
                  </p>
                  <p className="text-[12px] text-on-surface-variant">
                    Identidad biométrica validada en plataforma oficial.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-surface-container-lowest">
                <div className="w-6 h-6 rounded-full bg-primary-fixed/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon name="shield" className="text-primary text-[16px] font-bold" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-on-surface">
                    Certificado Único Laboral & PNP
                  </p>
                  <p className="text-[12px] text-on-surface-variant">
                    Sin antecedentes policiales, penales ni judiciales comprobado.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-surface-container-lowest">
                <div className="w-6 h-6 rounded-full bg-primary-fixed/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon name="health_and_safety" className="text-primary text-[16px] font-bold" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-on-surface">
                    Salud y Referencias Telefónicas
                  </p>
                  <p className="text-[12px] text-on-surface-variant">
                    Exámenes médicos al día y 3 hogares contactados con récord intachable.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Zonas de atención en Lima */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[18px] font-semibold text-on-surface">
                Zonas de atención en Lima
              </h3>
              <span className="text-[12px] text-primary font-bold">Cobertura activa</span>
            </div>
            <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm space-y-3">
              <div className="flex flex-wrap gap-2">
                {specialist.coverageZones.map((zone) => (
                  <span
                    key={zone}
                    className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface text-[12px] font-semibold flex items-center gap-1"
                  >
                    <Icon name="location_on" className="text-primary text-[14px]" />
                    {zone}
                  </span>
                ))}
              </div>
              <div className="w-full h-36 rounded-xl shadow-inner overflow-hidden relative">
                <SmartImage
                  src={IMAGES.map}
                  alt="Mapa de cobertura en Lima Moderna"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/70 to-transparent flex items-end p-2.5">
                  <span className="text-inverse-on-surface text-[11px] font-semibold bg-inverse-surface/85 px-2.5 py-1 rounded-md backdrop-blur-sm">
                    Ruta optimizada en Lima Moderna
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Opiniones verificadas */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[18px] font-semibold text-on-surface">
                Opiniones verificadas
              </h3>
              <span className="text-[12px] text-primary font-semibold">
                {specialist.reviewCount} valoraciones
              </span>
            </div>
            <div className="space-y-3">
              {specialist.reviews.map((rev) => (
                <div key={rev.id} className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container text-[12px] flex items-center justify-center font-bold">
                        {rev.initials}
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-on-surface">{rev.author}</p>
                        <p className="text-[12px] text-secondary">{rev.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-tertiary">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Icon key={idx} name="star" filled className="text-[16px]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[13px] text-on-surface-variant mt-2 leading-relaxed">
                    “{rev.comment}”
                  </p>
                  <span className="inline-block mt-2 text-[11px] font-semibold text-outline">
                    {rev.dateLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Dock */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-4 py-3 pb-safe">
        <div className="max-w-xl mx-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenChat(specialist)}
            aria-label={`Enviar mensaje a ${specialist.shortName}`}
            className="w-13 h-13 p-3 rounded-xl bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors flex items-center justify-center shrink-0 shadow-xs"
          >
            <Icon name="chat" className="text-[24px] text-secondary" />
          </button>
          <button
            type="button"
            onClick={() => onBook(specialist)}
            className="flex-1 h-13 px-4 rounded-xl bg-primary text-on-primary text-[14px] flex items-center justify-between shadow-md hover:bg-primary-container active:scale-[0.99] transition-all"
          >
            <div className="flex flex-col items-start leading-tight">
              <span className="font-bold">Reservar con {specialist.shortName.split(' ')[0]}</span>
              <span className="text-[11px] text-primary-fixed">Confirmación inmediata</span>
            </div>
            <span className="text-[18px] font-extrabold text-on-primary tabular-nums">
              S/ {specialist.hourlyRate}
              <span className="text-[12px] font-normal">/h</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
