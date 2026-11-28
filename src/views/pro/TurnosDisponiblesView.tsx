import React, { useMemo, useState } from 'react';
import { Icon } from '../../components/Icon';
import { SmartImage } from '../../components/SmartImage';
import { IMAGES } from '../../data/mockData';
import { AvailableShift } from '../../types';

interface TurnosDisponiblesViewProps {
  isOnline: boolean;
  onToggleOnline: () => void;
  availableShifts: AvailableShift[];
  completedTodayCount: number;
  earningsToday: number;
  onAcceptShift: (shift: AvailableShift) => void;
  onShowToast: (msg: string) => void;
}

const PRO_DISTRICTS = ['Miraflores', 'San Isidro', 'Surco', 'San Borja', 'Todos'];

export const TurnosDisponiblesView: React.FC<TurnosDisponiblesViewProps> = ({
  isOnline,
  onToggleOnline,
  availableShifts,
  completedTodayCount,
  earningsToday,
  onAcceptShift,
  onShowToast,
}) => {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Todos');
  const [inspectShift, setInspectShift] = useState<AvailableShift | null>(null);

  const filteredShifts = useMemo(() => {
    if (selectedDistrict === 'Todos') return availableShifts;
    return availableShifts.filter((s) => s.district === selectedDistrict);
  }, [availableShifts, selectedDistrict]);

  return (
    <div className="flex flex-col w-full px-4 lg:px-6 pt-3 pb-8 space-y-5">
      {/* Top 2-col split on desktop: Saludo + Toggle & Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Saludo & Conectividad del Pro */}
        <section className="lg:col-span-6 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                <SmartImage
                  src={IMAGES.rosa}
                  alt="Rosa Huamán"
                  className="w-12 h-12 rounded-full object-cover shadow-sm"
                />
                <span
                  className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-surface ${
                    isOnline ? 'bg-primary-container' : 'bg-outline'
                  }`}
                />
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5">
                  <h1 className="text-[18px] font-semibold text-on-surface truncate">
                    ¡Hola, Rosa!
                  </h1>
                  <Icon name="verified" filled className="text-tertiary text-[18px] shrink-0" />
                </div>
                <p className="text-[12px] text-on-surface-variant flex items-center gap-1 truncate">
                  <Icon name="shield" className="text-[14px] text-primary shrink-0" />
                  <span>DNI verificado • Nivel Diamante</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className={`w-2 h-2 rounded-full ${isOnline ? 'bg-primary' : 'bg-outline'}`}
              />
              <span className="text-[10px] text-primary uppercase tracking-wider font-bold">
                {isOnline ? 'En Vivo' : 'Pausa'}
              </span>
            </div>
          </div>

          {/* Toggle de Disponibilidad */}
          <div
            className={`rounded-2xl p-3.5 flex items-center justify-between transition-colors ${
              isOnline ? 'bg-primary/10' : 'bg-surface-container'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  isOnline
                    ? 'bg-primary-container text-on-primary-container'
                    : 'bg-surface-container-high text-on-surface-variant'
                }`}
              >
                <Icon name="radio_button_checked" className="text-[20px]" />
              </div>
              <div className="flex flex-col">
                <span className="text-[14px] font-semibold text-on-surface">
                  {isOnline ? 'Conectada para servicios' : 'Disponibilidad pausada'}
                </span>
                <span className="text-[12px] text-primary">
                  {isOnline
                    ? 'Recibiendo turnos con prioridad'
                    : 'Actívala para recibir nuevas solicitudes'}
                </span>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isOnline}
              aria-label="Cambiar disponibilidad"
              onClick={onToggleOnline}
              className={`w-12 h-7 rounded-full p-1 flex items-center transition-colors shrink-0 ${
                isOnline ? 'bg-primary' : 'bg-secondary'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-surface shadow-md transform transition-transform ${
                  isOnline ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </section>

        {/* Métricas Rápidas del Día */}
        <section className="lg:col-span-6 grid grid-cols-3 gap-2.5">
          <div className="bg-surface-container-lowest rounded-2xl p-3.5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">Hoy</span>
              <Icon name="payments" className="text-[18px] text-primary" />
            </div>
            <div className="mt-2">
              <span className="text-[18px] lg:text-[22px] font-extrabold text-primary block tabular-nums">
                S/ {earningsToday.toFixed(2)}
              </span>
              <span className="text-[11px] text-on-surface-variant">Ganancias</span>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-3.5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">Labor</span>
              <Icon name="task_alt" className="text-[18px] text-secondary" />
            </div>
            <div className="mt-2">
              <span className="text-[18px] lg:text-[22px] font-bold text-on-surface block tabular-nums">
                {completedTodayCount} turnos
              </span>
              <span className="text-[11px] text-on-surface-variant">Completados</span>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-3.5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">
                Reputación
              </span>
              <Icon name="star" filled className="text-[18px] text-tertiary-container" />
            </div>
            <div className="mt-2">
              <span className="text-[18px] lg:text-[22px] font-bold text-on-surface flex items-center gap-0.5 tabular-nums">
                4.96
                <Icon name="star" filled className="text-[15px] text-tertiary-container" />
              </span>
              <span className="text-[11px] text-on-surface-variant">128 reseñas</span>
            </div>
          </div>
        </section>
      </div>

      {/* Filtro Rápido por Distritos */}
      <section className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-semibold text-on-surface">Distritos preferidos</span>
          <button
            type="button"
            onClick={() => setSelectedDistrict('Todos')}
            className="text-[11px] font-bold text-primary flex items-center gap-0.5 hover:underline"
          >
            <Icon name="tune" className="text-[14px]" />
            <span>Ver todos</span>
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 -mx-4 px-4 lg:mx-0 lg:px-0">
          {PRO_DISTRICTS.map((dist) => {
            const active = selectedDistrict === dist;
            return (
              <button
                key={dist}
                type="button"
                onClick={() => setSelectedDistrict(dist)}
                className={`shrink-0 px-3.5 py-2 rounded-full text-[12px] font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {dist}
              </button>
            );
          })}
        </div>
      </section>

      {/* Solicitudes de Turnos en Tiempo Real */}
      <section className="flex flex-col gap-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-[18px] font-semibold text-on-surface">Turnos en vivo</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold tabular-nums">
              {filteredShifts.length} cercanos
            </span>
          </div>
          <span className="text-[11px] font-semibold text-on-surface-variant flex items-center gap-1">
            <Icon name="sync" className="text-[14px] text-primary" />
            <span>Actualizado</span>
          </span>
        </div>

        {filteredShifts.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-2xl p-6 text-center shadow-sm space-y-2">
            <Icon name="work_history" className="text-[36px] text-primary" />
            <p className="text-[15px] font-bold text-on-surface">
              No hay más turnos pendientes en {selectedDistrict}
            </p>
            <p className="text-[13px] text-on-surface-variant">
              Los turnos que aceptaste ya están disponibles en tu Agenda.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {filteredShifts.map((shift) => (
              <article
                key={shift.id}
                className={`bg-surface-container-lowest rounded-2xl p-4 flex flex-col justify-between gap-3 relative overflow-hidden ${
                  shift.isUrgent ? 'shadow-md ring-1 ring-primary/25' : 'shadow-sm'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        shift.isUrgent
                          ? 'bg-primary-fixed text-on-primary-fixed'
                          : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      <Icon name={shift.badgeIcon} className="text-[13px] text-primary" />
                      {shift.badgeLabel}
                    </span>
                    <span className="text-[11px] font-semibold text-on-surface-variant flex items-center gap-0.5 tabular-nums">
                      <Icon name="near_me" className="text-[14px] text-primary" />
                      a {shift.distanceKm} km
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="text-[17px] font-semibold text-on-surface leading-tight">
                      {shift.title}
                    </h3>
                    <div className="flex items-center gap-1 text-on-surface-variant text-[12px]">
                      <Icon name="location_on" className="text-[16px] text-primary shrink-0" />
                      <span className="truncate">
                        {shift.district} • {shift.addressHint}
                      </span>
                    </div>
                  </div>

                  {/* Resumen de Pago y Duración */}
                  <div className="bg-surface-container-low rounded-xl p-3 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-on-surface-variant">
                        Pago neto garantizado
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-[22px] text-primary font-extrabold tabular-nums">
                          S/ {shift.netPay.toFixed(2)}
                        </span>
                        <span className="text-[11px] font-semibold text-on-surface-variant">
                          / {shift.hours} hrs
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] font-bold text-on-surface-variant">
                        Inicio solicitado
                      </span>
                      <span className="text-[13px] text-on-surface font-bold flex items-center gap-1">
                        <Icon name="schedule" className="text-[15px] text-tertiary" />
                        {shift.timeLabel}
                      </span>
                    </div>
                  </div>

                  {/* Confianza & Detalles */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold">
                      <Icon name="verified_user" className="text-[14px]" />
                      <span>Cliente: {shift.clientName}</span>
                      <span className="flex items-center text-tertiary font-bold ml-0.5 tabular-nums">
                        {shift.clientRating}
                        <Icon name="star" filled className="text-[12px] ml-0.5" />
                      </span>
                    </div>
                    {shift.petNote && (
                      <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-[10px] font-bold">
                        <Icon name="pets" className="text-[14px] text-tertiary" />
                        <span>{shift.petNote}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant text-[10px] font-semibold">
                      <Icon name="apartment" className="text-[13px] text-primary" />
                      <span>{shift.homeSizeNote}</span>
                    </div>
                  </div>
                </div>

                {/* Botones de Acción */}
                <div className="grid grid-cols-5 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setInspectShift(shift)}
                    className="col-span-2 min-h-[46px] rounded-xl bg-surface-container-high text-on-surface text-[13px] font-semibold flex items-center justify-center gap-1 hover:bg-surface-container-highest transition-colors"
                  >
                    <Icon name="visibility" className="text-[18px]" />
                    <span>Revisar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onAcceptShift(shift)}
                    className="col-span-3 min-h-[46px] rounded-xl bg-primary text-on-primary text-[13px] font-semibold shadow-sm flex items-center justify-center gap-1.5 hover:bg-primary-container transition-colors"
                  >
                    <Icon name="check_circle" className="text-[19px]" />
                    <span>Aceptar turno</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Protección activa para ti */}
      <section className="flex flex-col gap-2.5 pt-1">
        <div className="flex items-center gap-1.5">
          <Icon name="health_and_safety" className="text-[18px] text-primary" />
          <h3 className="text-[14px] font-bold text-on-surface">Protección activa para ti</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-surface-container-lowest rounded-2xl p-3.5 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-tertiary-container/15 text-tertiary flex items-center justify-center shrink-0">
              <Icon name="health_and_safety" className="text-[22px]" />
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] text-on-surface font-bold truncate">
                  Seguro contra Accidentes Rímac
                </span>
                <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full font-bold shrink-0">
                  ACTIVO
                </span>
              </div>
              <p className="text-[12px] text-on-surface-variant leading-snug mt-0.5">
                Cobertura médica completa desde tu partida hasta el fin del turno.
              </p>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-3.5 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <Icon name="support_agent" className="text-[22px]" />
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] text-on-surface font-bold truncate">
                  Soporte y Monitoreo 24/7
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onShowToast('Línea directa SOS Ruta activa — Central LimpiaHogar Lima.')
                  }
                  className="text-error text-[11px] font-bold flex items-center gap-0.5 hover:underline shrink-0"
                >
                  <Icon name="call" className="text-[13px]" />
                  <span>SOS Ruta</span>
                </button>
              </div>
              <p className="text-[12px] text-on-surface-variant leading-snug mt-0.5">
                Botón de pánico y asistencia por WhatsApp con nuestro equipo local en Lima.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shift Inspection Modal */}
      {inspectShift && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setInspectShift(null)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                  Detalle del turno
                </span>
                <h3 className="text-[18px] font-bold text-on-surface mt-0.5">
                  {inspectShift.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectShift(null)}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <div className="bg-surface-container-low rounded-xl p-3.5 space-y-2 text-[13px]">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Cliente</span>
                <span className="font-bold text-on-surface">
                  {inspectShift.clientName} ({inspectShift.clientRating} ★)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Distrito</span>
                <span className="font-semibold text-on-surface">
                  {inspectShift.district} ({inspectShift.distanceKm} km)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Horario</span>
                <span className="font-semibold text-on-surface">{inspectShift.timeLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Inmueble</span>
                <span className="font-semibold text-on-surface">{inspectShift.homeSizeNote}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Insumos</span>
                <span className="font-semibold text-on-surface">{inspectShift.suppliesNote}</span>
              </div>
              <div className="pt-2 border-t border-outline-variant/20 flex justify-between items-baseline">
                <span className="font-bold text-on-surface">Pago neto garantizado</span>
                <span className="text-[20px] font-extrabold text-primary tabular-nums">
                  S/ {inspectShift.netPay.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setInspectShift(null)}
                className="flex-1 h-12 rounded-xl bg-surface-container text-on-surface text-[14px] font-semibold"
              >
                Cerrar
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = inspectShift;
                  setInspectShift(null);
                  onAcceptShift(target);
                }}
                className="flex-1 h-12 rounded-xl bg-primary text-on-primary text-[14px] font-bold"
              >
                Aceptar turno
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
