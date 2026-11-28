import React, { useMemo, useState } from 'react';
import { Icon } from '../../components/Icon';
import { SmartImage } from '../../components/SmartImage';
import { IMAGES } from '../../data/mockData';
import { ScheduledShift } from '../../types';

interface MiAgendaViewProps {
  scheduledShifts: ScheduledShift[];
  onAdvanceShiftStatus: (shiftId: string) => void;
  onShowToast: (msg: string) => void;
}

const WEEK_DAYS = [
  { key: 'lun-21', label: 'Lun', num: '21' },
  { key: 'mar-22', label: 'Mar', num: '22' },
  { key: 'mie-23', label: 'Mié', num: '23' },
  { key: 'jue-24', label: 'Jue', num: '24' },
  { key: 'vie-25', label: 'Vie', num: '25' },
  { key: 'sab-26', label: 'Sáb', num: '26' },
];

export const MiAgendaView: React.FC<MiAgendaViewProps> = ({
  scheduledShifts,
  onAdvanceShiftStatus,
  onShowToast,
}) => {
  const [selectedDayKey, setSelectedDayKey] = useState('mar-22');
  const [pinModalShift, setPinModalShift] = useState<ScheduledShift | null>(null);

  const dayShifts = useMemo(
    () => scheduledShifts.filter((s) => s.dayKey === selectedDayKey),
    [scheduledShifts, selectedDayKey]
  );

  const dayEarnings = useMemo(
    () => dayShifts.reduce((acc, s) => acc + s.earnings, 0),
    [dayShifts]
  );

  const primaryShift = dayShifts[0];
  const secondaryShifts = dayShifts.slice(1);
  const selectedDayInfo = WEEK_DAYS.find((d) => d.key === selectedDayKey) || WEEK_DAYS[1];

  const getTripButtonConfig = (shift: ScheduledShift) => {
    if (shift.status === 'confirmado') {
      return {
        label: 'Iniciar viaje / En camino',
        icon: 'navigation',
        cls: 'bg-primary text-on-primary hover:bg-primary-container',
      };
    }
    if (shift.status === 'en-camino') {
      return {
        label: `Viaje en curso a ${shift.district} (Iniciar limpieza)`,
        icon: 'near_me',
        cls: 'bg-primary-container text-on-primary-container',
      };
    }
    if (shift.status === 'en-curso') {
      return {
        label: 'Limpieza en curso (Finalizar turno)',
        icon: 'cleaning_services',
        cls: 'bg-tertiary text-on-tertiary',
      };
    }
    return {
      label: 'Turno finalizado y acreditado',
      icon: 'task_alt',
      cls: 'bg-surface-container-high text-primary',
    };
  };

  return (
    <div className="flex flex-col w-full px-4 lg:px-6 pt-3 pb-10 space-y-5">
      {/* Top Banner & Calendar Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Dynamic Motivational Banner */}
        <div className="lg:col-span-5 p-4 rounded-2xl bg-surface-container-low shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 text-on-primary-fixed">
              <Icon name="stars" filled className="text-[20px]" />
            </div>
            <div className="min-w-0">
              <p className="text-[18px] font-semibold text-on-surface truncate leading-tight">
                ¡Hola, Rosa!
              </p>
              <p className="text-[12px] text-on-surface-variant truncate">
                Nivel Diamante • Puntualidad 99.4%
              </p>
            </div>
          </div>
          <div className="bg-primary/10 px-3 py-1.5 rounded-full text-right shrink-0">
            <span className="text-[10px] text-primary uppercase font-bold tracking-wider block">
              {selectedDayInfo.label} {selectedDayInfo.num}
            </span>
            <p className="text-[18px] text-primary leading-none font-bold tabular-nums">
              S/ {dayEarnings}
            </p>
          </div>
        </div>

        {/* Weekly Calendar Carousel */}
        <section className="lg:col-span-7">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Icon name="calendar_month" className="text-primary text-[18px]" />
              <span className="text-[14px] text-on-surface font-bold">Octubre 2024</span>
            </div>
            <span className="text-[11px] font-semibold text-on-surface-variant">Semana 43</span>
          </div>

          <div className="grid grid-cols-6 gap-2">
            {WEEK_DAYS.map((day) => {
              const count = scheduledShifts.filter((s) => s.dayKey === day.key).length;
              const active = selectedDayKey === day.key;
              return (
                <button
                  key={day.key}
                  type="button"
                  onClick={() => setSelectedDayKey(day.key)}
                  className={`flex flex-col items-center justify-center py-2.5 px-1.5 rounded-xl transition-all ${
                    active
                      ? 'bg-primary text-on-primary shadow-md ring-2 ring-primary/30'
                      : 'bg-surface-container-lowest text-on-surface-variant shadow-sm hover:bg-surface-container-low'
                  }`}
                >
                  <span
                    className={`text-[10px] font-bold uppercase ${
                      active ? 'text-on-primary/85' : ''
                    }`}
                  >
                    {day.label}
                  </span>
                  <span className="text-[18px] font-bold my-0.5 tabular-nums">{day.num}</span>
                  <div className="flex items-center gap-0.5 h-2">
                    {count === 0 ? (
                      <span className="w-1.5 h-1.5 rounded-full bg-outline-variant" />
                    ) : (
                      Array.from({ length: Math.min(3, count) }).map((_, i) => (
                        <span
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${
                            active ? 'bg-primary-fixed' : 'bg-primary'
                          }`}
                        />
                      ))
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Scheduled Services Summary Bar */}
      <div className="flex items-center justify-between bg-surface-container-high px-4 py-2.5 rounded-xl">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          <span className="text-[13px] text-on-surface font-semibold">
            {dayShifts.length}{' '}
            {dayShifts.length === 1 ? 'servicio programado' : 'servicios programados'} para el{' '}
            {selectedDayInfo.label} {selectedDayInfo.num}
          </span>
        </div>
        <span className="text-[11px] text-on-surface-variant font-bold bg-surface-container-lowest px-2.5 py-0.5 rounded-full">
          {selectedDayInfo.label} {selectedDayInfo.num}
        </span>
      </div>

      {dayShifts.length === 0 ? (
        <div className="bg-surface-container-lowest rounded-2xl p-8 text-center shadow-sm space-y-2">
          <Icon name="event_available" className="text-[36px] text-outline" />
          <h2 className="text-[17px] font-bold text-on-surface">Día libre en tu agenda</h2>
          <p className="text-[13px] text-on-surface-variant">
            No tienes turnos programados para este día. Revisa la pestaña Servicios para aceptar nuevos turnos.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Primary Active Turn Card */}
          {primaryShift && (
            <div className="lg:col-span-7 relative bg-surface-container-lowest rounded-2xl shadow-md p-4 overflow-hidden space-y-4">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary to-primary-fixed" />

              <div className="flex items-start justify-between gap-2 pt-1">
                <div>
                  {primaryShift.countdownLabel && (
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Icon name="timer" className="text-tertiary text-[18px]" />
                      <span className="text-[13px] text-tertiary font-bold tracking-tight">
                        {primaryShift.countdownLabel}
                      </span>
                    </div>
                  )}
                  <h2 className="text-[18px] text-on-surface font-bold">{primaryShift.title}</h2>
                </div>
                <div className="bg-primary-container/15 text-primary px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
                  <Icon name="verified" filled className="text-[14px]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    {primaryShift.status === 'confirmado'
                      ? 'Confirmado'
                      : primaryShift.status === 'en-camino'
                      ? 'En camino'
                      : primaryShift.status === 'en-curso'
                      ? 'En curso'
                      : 'Finalizado'}
                  </span>
                </div>
              </div>

              {/* Time & Duration */}
              <div className="flex flex-wrap items-center gap-2 bg-surface-container-low p-2 rounded-xl">
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-surface-container-lowest rounded-lg shadow-xs">
                  <Icon name="schedule" className="text-primary text-[18px]" />
                  <span className="text-[12px] text-on-surface font-bold tabular-nums">
                    {primaryShift.timeRange}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-on-surface-variant flex items-center gap-1">
                  <Icon name="timelapse" className="text-[14px]" />
                  {primaryShift.hoursLabel}
                </span>
              </div>

              {/* Client Profile & Address */}
              <div className="flex items-start gap-3 p-3 bg-surface-container-low/70 rounded-xl">
                <SmartImage
                  src={primaryShift.clientAvatar}
                  alt={primaryShift.clientName}
                  className="w-12 h-12 rounded-full object-cover shrink-0 shadow-xs"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[16px] text-on-surface font-bold truncate">
                      {primaryShift.clientName}
                    </h3>
                    <div className="flex items-center gap-1 text-tertiary">
                      <Icon name="star" filled className="text-[14px]" />
                      <span className="text-[12px] font-bold tabular-nums">
                        {primaryShift.clientRating}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-1 mt-1 text-on-surface-variant">
                    <Icon name="location_on" className="text-[16px] text-primary shrink-0 mt-0.5" />
                    <p className="text-[12px] leading-tight text-on-surface">
                      {primaryShift.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Earnings Highlight */}
              <div className="flex items-center justify-between p-3 bg-primary/5 rounded-xl">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                    <Icon name="payments" className="text-[20px]" />
                  </div>
                  <div>
                    <p className="text-[10px] text-on-surface-variant uppercase font-bold">
                      Ganancia estimada
                    </p>
                    <p className="text-[22px] text-primary leading-tight font-extrabold tabular-nums">
                      S/ {primaryShift.earnings.toFixed(2)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-semibold text-on-surface-variant bg-surface-container-lowest px-2 py-1 rounded-md shadow-xs block">
                    {primaryShift.payoutMethodLabel}
                  </span>
                  <span className="text-[11px] text-primary font-semibold mt-0.5 inline-block">
                    {primaryShift.payoutTimingLabel}
                  </span>
                </div>
              </div>

              {/* Client Directives */}
              <div className="bg-surface-container-high/60 p-3 rounded-xl">
                <div className="flex items-center gap-1.5 mb-1 text-on-surface font-semibold">
                  <Icon name="chat_bubble_outline" className="text-tertiary-container text-[18px]" />
                  <span className="text-[12px]">Instrucciones del cliente:</span>
                </div>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">
                  {primaryShift.instructions}
                </p>
              </div>

              {/* Route Map Thumbnail */}
              <div className="relative w-full h-28 rounded-xl overflow-hidden">
                <SmartImage
                  src={IMAGES.map}
                  alt={`Ruta hacia ${primaryShift.address}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent flex items-end justify-between p-2.5">
                  <span className="text-[11px] text-surface-container-lowest font-semibold flex items-center gap-1">
                    <Icon name="near_me" className="text-[14px] text-primary-fixed" />
                    {primaryShift.transitLabel || `Rumbo a ${primaryShift.district}`}
                  </span>
                  <span className="bg-surface-container-lowest/90 text-on-surface text-[10px] font-bold px-2 py-0.5 rounded-full">
                    Tráfico fluido
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2">
                {(() => {
                  const cfg = getTripButtonConfig(primaryShift);
                  return (
                    <button
                      type="button"
                      disabled={primaryShift.status === 'finalizado'}
                      onClick={() => onAdvanceShiftStatus(primaryShift.id)}
                      className={`w-full min-h-[50px] px-4 rounded-xl shadow-md text-[14px] font-semibold flex items-center justify-center gap-2 transition-colors ${cfg.cls}`}
                    >
                      <Icon name={cfg.icon} className="text-[20px]" />
                      <span>{cfg.label}</span>
                    </button>
                  );
                })()}

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onShowToast(`Abriendo ruta GPS hacia ${primaryShift.address}...`)
                    }
                    className="min-h-[44px] bg-surface-container text-on-surface text-[13px] font-semibold rounded-xl flex items-center justify-center gap-1.5 hover:bg-surface-container-high transition-colors"
                  >
                    <Icon name="map" className="text-primary text-[18px]" />
                    <span>Google Maps</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onShowToast(`Canal seguro abierto con ${primaryShift.clientName}.`)
                    }
                    className="min-h-[44px] bg-surface-container text-on-surface text-[13px] font-semibold rounded-xl flex items-center justify-center gap-1.5 hover:bg-surface-container-high transition-colors"
                  >
                    <Icon name="perm_phone_msg" className="text-primary text-[18px]" />
                    <span>Llamada / Chat</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setPinModalShift(primaryShift)}
                  className="w-full py-2.5 px-3.5 bg-secondary-container text-on-secondary-container rounded-xl text-[13px] font-semibold flex items-center justify-between mt-1 hover:bg-secondary-fixed transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Icon name="pin" className="text-[18px]" />
                    <span>Mi código de acreditación al cliente</span>
                  </div>
                  <span className="text-[18px] font-extrabold tracking-widest text-on-secondary-fixed tabular-nums">
                    {primaryShift.pinCode}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Right Column: Secondary Shifts + Protection Policy */}
          <div className="lg:col-span-5 space-y-4">
            {secondaryShifts.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-[15px] text-on-surface font-bold">
                    Siguientes turnos del día
                  </h3>
                  <span className="text-[11px] font-semibold text-on-surface-variant">
                    {secondaryShifts.length} programado(s)
                  </span>
                </div>

                {secondaryShifts.map((shift) => (
                  <div
                    key={shift.id}
                    className="bg-surface-container-lowest rounded-2xl shadow-sm p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <SmartImage
                          src={shift.clientAvatar}
                          alt={shift.clientName}
                          className="w-10 h-10 rounded-full object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="text-[16px] text-on-surface font-bold truncate">
                            {shift.clientName}
                          </h4>
                          <p className="text-[12px] text-on-surface-variant flex items-center gap-1">
                            <Icon name="pin_drop" className="text-[14px] text-primary" />
                            <span>{shift.district}, Lima</span>
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[20px] text-primary font-extrabold tabular-nums">
                          S/ {shift.earnings.toFixed(2)}
                        </span>
                        <span className="text-[11px] font-semibold text-on-surface-variant block">
                          {shift.hoursLabel}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between bg-surface-container-low px-3 py-2 rounded-xl">
                      <div className="flex items-center gap-1.5 text-on-surface">
                        <Icon name="schedule" className="text-[16px] text-secondary" />
                        <span className="text-[12px] font-semibold tabular-nums">
                          {shift.timeRange}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-primary">
                        <Icon name="check_circle" filled className="text-[14px]" />
                        <span className="text-[10px] font-bold uppercase">Confirmado</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Trust & Fairness Policy Footer */}
            <div className="bg-surface-container-low rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                  <Icon name="shield" filled className="text-[15px]" />
                </div>
                <h4 className="text-[14px] text-on-surface font-bold">
                  Políticas de Protección Pro
                </h4>
              </div>
              <p className="text-[12px] text-on-surface-variant leading-relaxed mb-3">
                Compensación garantizada de{' '}
                <span className="font-bold text-on-surface">S/ 25.00</span> por cancelaciones dentro
                de las 2 horas previas y bonificación por tiempo de espera mayor a 15 minutos en
                portería.
              </p>
              <div className="flex items-center gap-4 text-primary text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() =>
                    onShowToast('Reglamento LimpiaHogar Pro 2026: 100% cobertura en ruta.')
                  }
                  className="flex items-center gap-0.5 hover:underline"
                >
                  <span>Ver reglamento completo</span>
                  <Icon name="arrow_forward" className="text-[14px]" />
                </button>
                <button
                  type="button"
                  onClick={() => onShowToast('Conectando con Central de Ayuda Pro...')}
                  className="flex items-center gap-0.5 hover:underline text-secondary"
                >
                  <Icon name="support_agent" className="text-[14px]" />
                  <span>Central de Ayuda</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Accreditation PIN Modal */}
      {pinModalShift && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
          onClick={() => setPinModalShift(null)}
        >
          <div
            className="bg-surface-container-lowest w-full max-w-sm rounded-2xl p-6 shadow-2xl text-center flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-2">
              <Icon name="verified_user" className="text-[28px]" />
            </div>
            <h3 className="text-[18px] text-on-surface font-bold">Código de Acreditación</h3>
            <p className="text-[13px] text-on-surface-variant mt-1 mb-4">
              Muestra este código de 4 dígitos a {pinModalShift.clientName} al llegar al domicilio
              para validar tu identidad de especialista LimpiaHogar Pro.
            </p>
            <div className="bg-surface-container-high py-3 px-8 rounded-xl tracking-widest text-primary text-[28px] font-extrabold mb-4 tabular-nums">
              {pinModalShift.pinCode.split('').join(' ')}
            </div>
            <button
              type="button"
              onClick={() => setPinModalShift(null)}
              className="w-full py-3 bg-primary text-on-primary rounded-xl text-[14px] font-bold"
            >
              Entendido, volver a agenda
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
