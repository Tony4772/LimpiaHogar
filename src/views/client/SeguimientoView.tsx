import React, { useState } from 'react';
import { Icon } from '../../components/Icon';
import { SmartImage } from '../../components/SmartImage';
import { IMAGES } from '../../data/mockData';
import { ClientBooking, Specialist, TrackingStage } from '../../types';

interface SeguimientoViewProps {
  bookings: ClientBooking[];
  specialists: Specialist[];
  onCopyPin: (pin: string) => void;
  onOpenChat: (specialist: Specialist) => void;
  onAdvanceStage: (bookingId: string, nextStage: TrackingStage) => void;
  onShowToast: (message: string) => void;
  onBookAnother: () => void;
}

const STAGES: { id: TrackingStage; label: string; icon: string }[] = [
  { id: 'confirmado', label: 'Confirmado', icon: 'check' },
  { id: 'en-camino', label: 'En camino', icon: 'navigation' },
  { id: 'en-curso', label: 'En curso', icon: 'cleaning_services' },
  { id: 'finalizado', label: 'Finalizado', icon: 'task_alt' },
];

export const SeguimientoView: React.FC<SeguimientoViewProps> = ({
  bookings,
  specialists,
  onCopyPin,
  onOpenChat,
  onAdvanceStage,
  onShowToast,
  onBookAnother,
}) => {
  const [selectedBookingIndex, setSelectedBookingIndex] = useState(0);
  const [sosModalOpen, setSosModalOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);

  const activeBooking = bookings[selectedBookingIndex] || bookings[0];

  if (!activeBooking) {
    return (
      <div className="px-4 lg:px-6 py-10 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-surface-container mx-auto flex items-center justify-center text-primary">
          <Icon name="calendar_month" className="text-[32px]" />
        </div>
        <h2 className="text-[20px] font-bold text-on-surface">Aún no tienes reservas activas</h2>
        <p className="text-[14px] text-on-surface-variant max-w-md mx-auto">
          Explora nuestras especialistas verificadas en Lima y programa tu primer servicio de limpieza.
        </p>
        <button
          type="button"
          onClick={onBookAnother}
          className="px-5 py-3 rounded-xl bg-primary text-on-primary text-[14px] font-bold"
        >
          Explorar especialistas
        </button>
      </div>
    );
  }

  const specialist =
    specialists.find((s) => s.id === activeBooking.specialistId) || specialists[0];
  const stageIdx = STAGES.findIndex((s) => s.id === activeBooking.stage);
  const progressPercent = ((stageIdx + 1) / STAGES.length) * 100;

  const statusHeadlineMap: Record<TrackingStage, { badge: string; sub: string; icon: string }> = {
    confirmado: {
      badge: 'Reserva confirmada',
      sub: `Programado para ${activeBooking.dateLabel}`,
      icon: 'event_available',
    },
    'en-camino': {
      badge: 'En camino al domicilio',
      sub: `En aproximadamente ${activeBooking.etaMinutes} minutos`,
      icon: 'directions_walk',
    },
    'en-curso': {
      badge: 'Limpieza en curso',
      sub: `${specialist.shortName.split(' ')[0]} está trabajando en tu hogar`,
      icon: 'cleaning_services',
    },
    finalizado: {
      badge: 'Servicio finalizado',
      sub: '¡Tu hogar está impecable! Pago liberado.',
      icon: 'verified',
    },
  };

  const currentStatus = statusHeadlineMap[activeBooking.stage];
  const nextStage = STAGES[Math.min(STAGES.length - 1, stageIdx + 1)];

  return (
    <div className="flex flex-col w-full px-4 lg:px-6 pt-3 pb-10 space-y-4">
      {/* Booking switcher if multiple */}
      {bookings.length > 1 && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {bookings.map((bk, idx) => (
            <button
              key={bk.id}
              type="button"
              onClick={() => setSelectedBookingIndex(idx)}
              className={`px-3.5 py-2 rounded-full text-[12px] font-bold shrink-0 transition-colors ${
                idx === selectedBookingIndex
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container text-on-surface-variant'
              }`}
            >
              {bk.code} · {bk.dateLabel}
            </button>
          ))}
        </div>
      )}

      {/* 2-col desktop layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Status Hero, OTP PIN, Map */}
        <div className="lg:col-span-7 space-y-4">
          {/* Status & ETA Hero Card */}
          <div className="w-full bg-surface-container-lowest rounded-2xl p-4 shadow-md flex flex-col space-y-4 relative overflow-hidden">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-[12px] font-bold">{currentStatus.badge}</span>
              </div>
              <div className="flex items-center gap-1 text-on-surface-variant text-[12px] font-semibold">
                <Icon name="schedule" className="text-[16px]" />
                <span>Llegada aprox.</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 gap-3">
              <div>
                <p className="text-[26px] font-bold text-on-surface tracking-tight tabular-nums">
                  {activeBooking.etaTime}
                </p>
                <p className="text-[14px] text-primary font-semibold flex items-center gap-1 mt-0.5">
                  <Icon name={currentStatus.icon} className="text-[18px]" />
                  <span>{currentStatus.sub}</span>
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center text-primary shrink-0">
                <Icon name="electric_moped" className="text-[28px]" />
              </div>
            </div>

            {/* Step Progress Tracker */}
            <div className="pt-2">
              <div className="grid grid-cols-4 gap-1 relative">
                {STAGES.map((st, idx) => {
                  const completed = idx < stageIdx;
                  const current = idx === stageIdx;
                  return (
                    <div key={st.id} className="flex flex-col items-center text-center space-y-1">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          completed
                            ? 'bg-primary text-on-primary shadow-sm'
                            : current
                            ? 'bg-primary-container text-on-primary-container ring-4 ring-primary-fixed-dim/30 shadow-sm'
                            : 'bg-surface-container text-outline'
                        }`}
                      >
                        <Icon name={st.icon} className="text-[16px]" />
                      </div>
                      <span
                        className={`text-[10px] font-bold ${
                          current
                            ? 'text-primary'
                            : completed
                            ? 'text-on-surface'
                            : 'text-outline'
                        }`}
                      >
                        {st.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="w-full bg-surface-container h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div
                  className="bg-primary h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {activeBooking.stage !== 'finalizado' && (
                <div className="pt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onAdvanceStage(activeBooking.id, nextStage.id)}
                    className="text-[12px] font-semibold text-primary bg-primary-fixed/35 hover:bg-primary-fixed/60 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Simular avance: {nextStage.label} →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Safety OTP PIN Box */}
          <div className="w-full bg-tertiary-fixed text-on-tertiary-fixed rounded-2xl p-4 shadow-sm relative overflow-hidden">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed-dim/50 flex items-center justify-center shrink-0">
                <Icon name="verified_user" className="text-tertiary text-[22px]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-on-tertiary-fixed-variant uppercase tracking-wider">
                    Código de Ingreso Seguro
                  </span>
                  <button
                    type="button"
                    onClick={() => onCopyPin(activeBooking.pin)}
                    className="text-tertiary text-[12px] font-bold flex items-center gap-0.5 hover:underline px-2 py-1"
                  >
                    <Icon name="content_copy" className="text-[14px]" />
                    <span>Copiar</span>
                  </button>
                </div>
                <div className="my-1.5 flex items-center gap-2.5">
                  <span className="text-[24px] font-extrabold tracking-widest text-on-tertiary-fixed bg-surface-container-lowest/85 px-3 py-1 rounded-lg shadow-inner tabular-nums">
                    #{activeBooking.pin}
                  </span>
                  <span className="text-[11px] font-bold text-on-tertiary-fixed-variant">
                    PIN Verificador
                  </span>
                </div>
                <p className="text-[12px] text-on-tertiary-fixed leading-snug">
                  Pídele este código exacto a {specialist.shortName.split(' ')[0]} en la puerta o
                  conserjería antes de permitir el ingreso para garantizar que es tu especialista
                  acreditada.
                </p>
              </div>
            </div>
          </div>

          {/* Map / Proximity Visualizer */}
          <div className="w-full bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm flex flex-col">
            <div className="p-3 bg-surface-container-low flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <Icon name="near_me" className="text-primary text-[20px] shrink-0" />
                <span className="text-[12px] font-semibold text-on-surface truncate">
                  Destino: {activeBooking.address.street}, {activeBooking.address.district}
                </span>
              </div>
              <span className="text-[10px] font-bold bg-surface-container px-2 py-0.5 rounded text-on-surface-variant shrink-0">
                GPS Activo
              </span>
            </div>

            <div className="w-full h-52 relative overflow-hidden">
              <SmartImage
                src={IMAGES.map}
                alt={`Mapa de llegada a ${activeBooking.address.street}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-3.5 bg-surface-container-lowest/95 backdrop-blur-md rounded-xl p-2.5 shadow-md flex items-center gap-2.5 max-w-[85%]">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0">
                  <Icon name="home_pin" className="text-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-bold text-on-surface truncate">Tu Domicilio</p>
                  <p className="text-[11px] text-on-surface-variant truncate">
                    {activeBooking.address.street}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Specialist Card, Summary, SOS */}
        <div className="lg:col-span-5 space-y-4">
          {/* Specialist Profile Card */}
          <div className="w-full bg-surface-container-lowest rounded-2xl p-4 shadow-sm space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="relative shrink-0">
                <SmartImage
                  src={specialist.avatar}
                  alt={specialist.name}
                  className="w-16 h-16 rounded-full object-cover shadow-xs"
                />
                <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-primary-fixed-dim ring-2 ring-surface-container-lowest flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h2 className="text-[18px] font-semibold text-on-surface truncate">
                    {specialist.shortName}
                  </h2>
                  <Icon name="verified" filled className="text-primary text-[18px]" />
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="flex items-center gap-0.5 bg-surface-container px-1.5 py-0.5 rounded">
                    <Icon name="star" filled className="text-tertiary-container text-[14px]" />
                    <span className="text-[12px] font-semibold text-on-surface tabular-nums">
                      {specialist.rating.toFixed(2)}
                    </span>
                    <span className="text-[12px] text-outline">({specialist.serviceCount})</span>
                  </div>
                  <span className="text-outline text-[12px]">·</span>
                  <span className="text-[11px] text-primary font-semibold">Certificada DNI</span>
                </div>
                <p className="text-[12px] text-on-surface-variant mt-1 flex items-center gap-1">
                  <Icon name="directions_subway" className="text-[16px] text-outline" />
                  <span>{activeBooking.transportMode}</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onShowToast(`Llamada segura iniciada con ${specialist.shortName}...`)}
                className="h-11 bg-surface-container hover:bg-surface-container-high text-on-surface text-[13px] font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <Icon name="call" className="text-primary text-[20px]" />
                <span>Llamada segura</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenChat(specialist)}
                className="h-11 bg-primary text-on-primary hover:bg-primary-container text-[13px] font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Icon name="chat" className="text-[20px]" />
                <span>Chat en vivo</span>
              </button>
            </div>
          </div>

          {/* Booking Summary Card */}
          <div className="w-full bg-surface-container-lowest rounded-2xl p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-semibold text-on-surface">
                Resumen de la Reserva
              </span>
              <span className="text-[11px] bg-primary-fixed/60 text-on-primary-fixed-variant px-2.5 py-0.5 rounded-full font-bold tabular-nums">
                {activeBooking.code}
              </span>
            </div>

            <div className="bg-surface-container-low rounded-xl p-3 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[13px] font-bold text-on-surface">
                    {activeBooking.serviceTitle}
                  </p>
                  <p className="text-[12px] text-on-surface-variant">
                    Duración: {activeBooking.durationHours} horas programadas
                  </p>
                </div>
                <span className="text-[14px] text-primary font-bold tabular-nums shrink-0">
                  S/ {activeBooking.totalAmount.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between pt-1 flex-wrap gap-2">
                <div className="flex items-center gap-1.5 text-on-surface-variant">
                  <Icon name="schedule" className="text-[16px]" />
                  <span className="text-[12px]">{activeBooking.timeRange}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-surface-container px-2.5 py-0.5 rounded-md">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-[11px] font-semibold text-on-surface">
                    {activeBooking.paymentMethod === 'yape-plin'
                      ? 'Pagado con Yape'
                      : activeBooking.paymentMethod === 'tarjeta'
                      ? 'Pagado con Tarjeta'
                      : 'Efectivo al finalizar'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <div className="flex items-center gap-1 text-on-surface-variant">
                <Icon name="task_alt" className="text-primary text-[16px]" />
                <span className="text-[12px]">Productos ecológicos</span>
              </div>
              <div className="flex items-center gap-1 text-on-surface-variant">
                <Icon name="shield" className="text-primary text-[16px]" />
                <span className="text-[12px]">Seguro de daños S/ 5,000</span>
              </div>
            </div>
          </div>

          {/* Safety & Escalation Actions */}
          <div className="w-full space-y-3 pt-1">
            <div className="flex items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => setSosModalOpen(true)}
                className="flex-1 h-12 bg-error-container text-on-error-container rounded-xl text-[12px] font-bold flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
              >
                <Icon name="emergency" className="text-error text-[20px]" />
                <span>Asistencia SOS 24/7</span>
              </button>
              <button
                type="button"
                onClick={() => setHelpModalOpen(true)}
                className="flex-1 h-12 bg-surface-container text-on-surface-variant rounded-xl text-[12px] font-bold flex items-center justify-center gap-2 hover:bg-surface-container-high transition-colors"
              >
                <Icon name="report_problem" className="text-[20px]" />
                <span>Reprogramar / Ayuda</span>
              </button>
            </div>
            <p className="text-[12px] text-center text-outline px-2">
              Tu tranquilidad es nuestra prioridad. Cada servicio está monitoreado satelitalmente por
              la central de operaciones de LimpiaHogar Perú.
            </p>
          </div>
        </div>
      </div>

      {/* SOS Modal */}
      {sosModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSosModalOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-surface-container-lowest rounded-2xl p-5 shadow-2xl space-y-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-full bg-error-container text-error flex items-center justify-center mx-auto">
              <Icon name="emergency" className="text-[28px]" />
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-on-surface">
                Central de Seguridad LimpiaHogar
              </h3>
              <p className="text-[13px] text-on-surface-variant mt-1">
                ¿Necesitas asistencia inmediata para el servicio {activeBooking.code}? Nuestro equipo
                en Lima responderá en menos de 30 segundos.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setSosModalOpen(false);
                  onShowToast('Conectado con Central de Seguridad 24/7 — Operador asignado.');
                }}
                className="w-full h-11 rounded-xl bg-error text-on-error text-[14px] font-bold"
              >
                Solicitar llamada prioritaria ahora
              </button>
              <button
                type="button"
                onClick={() => setSosModalOpen(false)}
                className="w-full h-11 rounded-xl bg-surface-container text-on-surface text-[13px] font-semibold"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reschedule / Help Modal */}
      {helpModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setHelpModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-on-surface">Reprogramar o Ayuda</h3>
              <button
                type="button"
                onClick={() => setHelpModalOpen(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  setHelpModalOpen(false);
                  onShowToast('Solicitud de reprogramación enviada sin penalidad.');
                }}
                className="w-full p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-left flex items-center justify-between"
              >
                <div>
                  <p className="text-[14px] font-bold text-on-surface">Cambiar fecha u horario</p>
                  <p className="text-[12px] text-on-surface-variant">
                    Gratis hasta 2 horas antes del inicio
                  </p>
                </div>
                <Icon name="chevron_right" className="text-outline" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setHelpModalOpen(false);
                  onOpenChat(specialist);
                }}
                className="w-full p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-left flex items-center justify-between"
              >
                <div>
                  <p className="text-[14px] font-bold text-on-surface">
                    Escribir a {specialist.shortName.split(' ')[0]}
                  </p>
                  <p className="text-[12px] text-on-surface-variant">
                    Coordinar ingreso o instrucciones
                  </p>
                </div>
                <Icon name="chevron_right" className="text-outline" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
