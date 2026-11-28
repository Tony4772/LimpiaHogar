import React, { useMemo, useState } from 'react';
import { Icon } from '../../components/Icon';
import { SmartImage } from '../../components/SmartImage';
import {
  ClientAddress,
  ClientBooking,
  PaymentMethodId,
  Specialist,
} from '../../types';

interface ReservarServicioViewProps {
  specialist: Specialist;
  initialServiceTitle?: string;
  activeAddress: ClientAddress;
  onOpenAddressModal: () => void;
  onConfirmBooking: (booking: ClientBooking) => void;
}

const DATE_OPTIONS = [
  { id: 'hoy', top: 'Hoy', day: '22', month: 'Octubre', label: 'Hoy, 22 Octubre' },
  { id: 'manana', top: 'Mañana', day: '23', month: 'Octubre', label: 'Mañana, 23 Octubre' },
  { id: 'jueves', top: 'Jueves', day: '24', month: 'Octubre', label: 'Jueves, 24 Octubre' },
];

const SHIFT_OPTIONS = [
  {
    id: 'manana',
    title: 'Mañana',
    time: '8:00 AM - 1:00 PM',
    tag: 'Más solicitado',
    icon: 'wb_sunny',
  },
  {
    id: 'tarde',
    title: 'Tarde',
    time: '2:00 PM - 7:00 PM',
    tag: 'Disponible',
    icon: 'wb_twilight',
  },
];

export const ReservarServicioView: React.FC<ReservarServicioViewProps> = ({
  specialist,
  initialServiceTitle = 'Limpieza Integral Doméstica',
  activeAddress,
  onOpenAddressModal,
  onConfirmBooking,
}) => {
  const [selectedDateId, setSelectedDateId] = useState('hoy');
  const [selectedShiftId, setSelectedShiftId] = useState('manana');
  const [dormCount, setDormCount] = useState(2);
  const [bathCount, setBathCount] = useState(2);
  const [includeSupplies, setIncludeSupplies] = useState(false);
  const [includeIroning, setIncludeIroning] = useState(false);
  const [accessNotes, setAccessNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('yape-plin');
  const [submitting, setSubmitting] = useState(false);

  const recommendedHours = useMemo(() => {
    const calculated = 2 + Math.ceil((dormCount + bathCount) * 0.5);
    return Math.min(8, Math.max(3, calculated));
  }, [dormCount, bathCount]);

  const suppliesCost = includeSupplies ? 15 : 0;
  const ironingCost = includeIroning ? specialist.hourlyRate : 0;
  const serviceFee = 5;
  const baseServiceCost = recommendedHours * specialist.hourlyRate;
  const totalCost = baseServiceCost + suppliesCost + ironingCost + serviceFee;

  const selectedDate = DATE_OPTIONS.find((d) => d.id === selectedDateId) || DATE_OPTIONS[0];
  const selectedShift = SHIFT_OPTIONS.find((s) => s.id === selectedShiftId) || SHIFT_OPTIONS[0];

  const handleSubmit = () => {
    if (submitting) return;
    setSubmitting(true);

    setTimeout(() => {
      const randomPin = String(Math.floor(1000 + Math.random() * 9000));
      const randomCode = `#LH-${Math.floor(10000 + Math.random() * 89999)}`;
      const totalHours = recommendedHours + (includeIroning ? 1 : 0);

      const newBooking: ClientBooking = {
        id: `bk-${Date.now()}`,
        code: randomCode,
        pin: randomPin,
        specialistId: specialist.id,
        serviceTitle: initialServiceTitle,
        dateLabel: selectedDate.label,
        shiftLabel: selectedShift.title,
        timeRange:
          selectedShift.id === 'manana'
            ? `8:00 AM - ${8 + totalHours}:00 ${8 + totalHours >= 12 ? 'PM' : 'AM'}`
            : `2:00 PM - ${2 + totalHours}:00 PM`,
        durationHours: totalHours,
        dormCount,
        bathCount,
        includeSupplies,
        includeIroning,
        address: activeAddress,
        accessNotes: accessNotes.trim() || 'Timbre en recepción. Dejar DNI en conserjería.',
        paymentMethod,
        totalAmount: totalCost,
        stage: 'confirmado',
        etaTime: selectedShift.id === 'manana' ? '08:00 AM' : '02:00 PM',
        etaMinutes: 25,
        transportMode: 'Ruta verificada GPS',
      };

      onConfirmBooking(newBooking);
      setSubmitting(false);
    }, 650);
  };

  return (
    <div className="flex flex-col w-full pb-32 px-4 lg:px-6 pt-2 space-y-5">
      {/* Progress Stepper Tracker */}
      <div className="pt-1">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
            Paso 2 de 2 • Confirmación
          </span>
          <span className="text-[11px] font-bold text-on-surface-variant flex items-center gap-1">
            <Icon name="verified_user" filled className="text-[14px] text-primary" />
            Reserva Protegida
          </span>
        </div>
        <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
          <div className="bg-primary h-full rounded-full w-full transition-all duration-500" />
        </div>
      </div>

      {/* Responsive 2-col layout on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left column: Specialist, Date/Shift, Home Details */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Specialist Card */}
          <section className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary-fixed/20 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-center gap-3.5 relative z-10">
              <div className="relative shrink-0">
                <SmartImage
                  src={specialist.avatar}
                  alt={specialist.name}
                  className="w-14 h-14 rounded-full object-cover shadow-xs"
                />
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-primary rounded-full border-2 border-surface-container-lowest flex items-center justify-center">
                  <span className="w-1.5 h-1.5 bg-surface-container-lowest rounded-full" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h2 className="text-[18px] font-semibold text-on-surface truncate">
                    {specialist.shortName}
                  </h2>
                  <span className="text-[15px] text-primary font-bold shrink-0 tabular-nums">
                    S/ {specialist.hourlyRate}
                    <span className="text-[12px] text-on-surface-variant font-normal">/h</span>
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 mt-1">
                  <div className="inline-flex items-center gap-0.5 bg-tertiary-fixed/60 px-2 py-0.5 rounded-md text-on-tertiary-fixed">
                    <Icon name="star" filled className="text-[13px] text-tertiary" />
                    <span className="text-[12px] font-semibold tabular-nums">
                      {specialist.rating.toFixed(2)}
                    </span>
                    <span className="text-[11px] text-on-tertiary-fixed-variant ml-0.5">
                      ({specialist.reviewCount})
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 bg-surface-container-high px-2 py-0.5 rounded-md text-primary text-[11px] font-bold">
                    <Icon name="verified" filled className="text-[13px]" />
                    DNI & Antecedentes OK
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-3 bg-surface-container-low rounded-xl p-2.5 flex items-center justify-between text-on-surface-variant">
              <div className="flex items-center gap-1.5 min-w-0">
                <Icon name="workspace_premium" className="text-primary text-[18px] shrink-0" />
                <span className="text-[12px] truncate">{initialServiceTitle}</span>
              </div>
              <span className="text-[11px] text-primary font-semibold shrink-0 ml-2">
                Top Especialista
              </span>
            </div>
          </section>

          {/* 2. When do you need it? */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-on-surface flex items-center gap-2">
                <Icon name="calendar_month" className="text-primary text-[20px]" />
                <span>¿Cuándo necesitas el servicio?</span>
              </h3>
              <span className="text-[10px] text-primary uppercase font-bold tracking-wider">
                Lima, PE
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {DATE_OPTIONS.map((d) => {
                const active = selectedDateId === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedDateId(d.id)}
                    className={`flex flex-col items-center justify-center p-2.5 rounded-xl shadow-sm text-center transition-all min-h-[74px] ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-bold ${
                        active ? 'opacity-90' : 'text-on-surface-variant'
                      }`}
                    >
                      {d.top}
                    </span>
                    <span className="text-[20px] font-bold leading-tight my-0.5 tabular-nums">
                      {d.day}
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        active ? '' : 'text-on-surface-variant'
                      }`}
                    >
                      {d.month}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2 mt-1">
              <span className="text-[12px] font-semibold text-on-surface-variant">
                Turno de inicio:
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {SHIFT_OPTIONS.map((shift) => {
                  const active = selectedShiftId === shift.id;
                  return (
                    <button
                      key={shift.id}
                      type="button"
                      onClick={() => setSelectedShiftId(shift.id)}
                      className={`flex items-start gap-2.5 p-3 rounded-xl text-left shadow-sm transition-all ${
                        active
                          ? 'bg-surface-container-high text-on-surface ring-2 ring-primary/30'
                          : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                      }`}
                    >
                      <Icon
                        name={shift.icon}
                        className={`text-[20px] mt-0.5 ${
                          active ? 'text-primary' : 'text-secondary'
                        }`}
                      />
                      <div className="flex flex-col">
                        <span className="text-[14px] font-bold">{shift.title}</span>
                        <span className="text-[12px] text-on-surface-variant">{shift.time}</span>
                        <span
                          className={`text-[10px] font-bold mt-1 ${
                            active ? 'text-primary' : 'text-on-surface-variant'
                          }`}
                        >
                          {shift.tag}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. Home Details & Calculations */}
          <section className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-on-surface flex items-center gap-2">
                <Icon name="roofing" className="text-primary text-[20px]" />
                <span>Detalles de tu hogar</span>
              </h3>
              <span className="bg-surface-container-high text-on-surface text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                Dpto / Casa
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Dormitorios */}
              <div className="bg-surface-container-low p-3 rounded-xl flex flex-col justify-between gap-2">
                <div className="flex items-center gap-1.5 text-on-surface">
                  <Icon name="bed" className="text-primary text-[18px]" />
                  <span className="text-[12px] font-semibold">Dormitorios</span>
                </div>
                <div className="flex items-center justify-between bg-surface-container-lowest rounded-lg p-1">
                  <button
                    type="button"
                    aria-label="Reducir dormitorios"
                    onClick={() => setDormCount((c) => Math.max(1, c - 1))}
                    className="w-9 h-9 rounded-md bg-surface-container-high text-on-surface flex items-center justify-center active:scale-95 transition-transform"
                  >
                    <Icon name="remove" className="text-[16px]" />
                  </button>
                  <span className="text-[18px] font-bold text-on-surface tabular-nums">
                    {dormCount}
                  </span>
                  <button
                    type="button"
                    aria-label="Aumentar dormitorios"
                    onClick={() => setDormCount((c) => Math.min(6, c + 1))}
                    className="w-9 h-9 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center active:scale-95 transition-transform"
                  >
                    <Icon name="add" className="text-[16px]" />
                  </button>
                </div>
              </div>

              {/* Baños */}
              <div className="bg-surface-container-low p-3 rounded-xl flex flex-col justify-between gap-2">
                <div className="flex items-center gap-1.5 text-on-surface">
                  <Icon name="bathtub" className="text-primary text-[18px]" />
                  <span className="text-[12px] font-semibold">Baños</span>
                </div>
                <div className="flex items-center justify-between bg-surface-container-lowest rounded-lg p-1">
                  <button
                    type="button"
                    aria-label="Reducir baños"
                    onClick={() => setBathCount((c) => Math.max(1, c - 1))}
                    className="w-9 h-9 rounded-md bg-surface-container-high text-on-surface flex items-center justify-center active:scale-95 transition-transform"
                  >
                    <Icon name="remove" className="text-[16px]" />
                  </button>
                  <span className="text-[18px] font-bold text-on-surface tabular-nums">
                    {bathCount}
                  </span>
                  <button
                    type="button"
                    aria-label="Aumentar baños"
                    onClick={() => setBathCount((c) => Math.min(5, c + 1))}
                    className="w-9 h-9 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center active:scale-95 transition-transform"
                  >
                    <Icon name="add" className="text-[16px]" />
                  </button>
                </div>
              </div>
            </div>

            {/* Recommendation banner */}
            <div className="bg-primary-container/10 p-3 rounded-xl flex items-center gap-2.5 text-primary">
              <Icon name="timer" filled className="text-[20px] shrink-0" />
              <div className="flex-1">
                <span className="text-[13px] font-bold tabular-nums">
                  {recommendedHours} horas recomendadas
                </span>
                <p className="text-[12px] text-on-surface-variant">
                  Suficiente para {dormCount} {dormCount === 1 ? 'cuarto' : 'cuartos'}, {bathCount}{' '}
                  {bathCount === 1 ? 'baño' : 'baños'}, sala y cocina pulcros.
                </p>
              </div>
            </div>

            {/* Add-ons */}
            <div className="flex flex-col gap-2 pt-1">
              <span className="text-[13px] font-semibold text-on-surface">
                Servicios complementarios:
              </span>
              <label className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors select-none">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={includeSupplies}
                    onChange={(e) => setIncludeSupplies(e.target.checked)}
                    className="w-5 h-5 rounded accent-primary cursor-pointer"
                  />
                  <div className="flex flex-col">
                    <span className="text-[13px] font-semibold text-on-surface">
                      Incluir insumos básicos
                    </span>
                    <span className="text-[12px] text-on-surface-variant">
                      Desinfectante, paños microfibra, limpiador multiusos
                    </span>
                  </div>
                </div>
                <span className="text-[13px] text-primary font-bold shrink-0 ml-2 tabular-nums">
                  +S/ 15
                </span>
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors select-none">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={includeIroning}
                    onChange={(e) => setIncludeIroning(e.target.checked)}
                    className="w-5 h-5 rounded accent-primary cursor-pointer"
                  />
                  <div className="flex flex-col">
                    <span className="text-[13px] font-semibold text-on-surface">
                      Planchado de prendas
                    </span>
                    <span className="text-[12px] text-on-surface-variant">
                      Agrega 1 hora de servicio especializado
                    </span>
                  </div>
                </div>
                <span className="text-[13px] text-primary font-bold shrink-0 ml-2 tabular-nums">
                  +S/ {specialist.hourlyRate}
                </span>
              </label>
            </div>
          </section>
        </div>

        {/* Right column: Address, Payment, Breakdown */}
        <div className="lg:col-span-5 space-y-5">
          {/* 4. Address & Delivery */}
          <section className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-on-surface flex items-center gap-2">
                <Icon name="location_on" className="text-primary text-[20px]" />
                <span>Dirección del servicio</span>
              </h3>
              <button
                type="button"
                onClick={onOpenAddressModal}
                className="text-[12px] text-primary font-bold hover:underline px-2 py-1"
              >
                Cambiar
              </button>
            </div>

            <div className="bg-surface-container-low p-3 rounded-xl flex items-start gap-2.5">
              <Icon name="apartment" className="text-secondary text-[22px] mt-0.5 shrink-0" />
              <div>
                <p className="text-[14px] font-semibold text-on-surface">{activeAddress.street}</p>
                <p className="text-[12px] text-on-surface-variant">
                  {activeAddress.district}, Lima • Referencia: {activeAddress.reference}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="building-notes"
                className="text-[11px] font-bold text-on-surface-variant"
              >
                Instrucciones para conserjería o acceso:
              </label>
              <div className="relative">
                <input
                  id="building-notes"
                  type="text"
                  value={accessNotes}
                  onChange={(e) => setAccessNotes(e.target.value)}
                  placeholder="Ej. Dejar DNI en recepción, timbre 402..."
                  className="w-full h-11 pl-3 pr-9 bg-surface-container-low rounded-xl text-[13px] text-on-surface placeholder:text-outline outline-none focus:bg-surface-container transition-colors"
                />
                <Icon name="key" className="absolute right-3 top-3 text-[18px] text-outline" />
              </div>
            </div>
          </section>

          {/* 5. Payment Methods */}
          <section className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-on-surface flex items-center gap-2">
                <Icon name="account_balance_wallet" className="text-primary text-[20px]" />
                <span>Método de pago</span>
              </h3>
              <span className="text-[11px] font-bold text-primary">Seguro</span>
            </div>

            <div className="flex flex-col gap-2">
              {[
                {
                  id: 'yape-plin' as PaymentMethodId,
                  title: 'Yape / Plin',
                  badge: 'Rápido',
                  subtitle: 'Sin comisión por QR o número celular',
                  icon: 'qr_code_scanner',
                  iconColor: 'text-tertiary-container',
                },
                {
                  id: 'tarjeta' as PaymentMethodId,
                  title: 'Tarjeta Débito / Crédito',
                  subtitle: 'Visa, Mastercard, Amex',
                  icon: 'credit_card',
                  iconColor: 'text-secondary',
                },
                {
                  id: 'efectivo' as PaymentMethodId,
                  title: 'Efectivo al finalizar',
                  subtitle: 'Entrega directa al especialista',
                  icon: 'payments',
                  iconColor: 'text-secondary',
                },
              ].map((method) => {
                const selected = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex items-center justify-between p-3 rounded-xl text-left transition-all ${
                      selected
                        ? 'bg-surface-container-high ring-2 ring-primary/30'
                        : 'bg-surface-container-low hover:bg-surface-container'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-surface-container-lowest shadow-xs flex items-center justify-center shrink-0">
                        <Icon name={method.icon} className={`text-[24px] ${method.iconColor}`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[14px] font-bold text-on-surface">
                            {method.title}
                          </span>
                          {method.badge && (
                            <span className="bg-tertiary-fixed text-on-tertiary-fixed text-[10px] px-1.5 py-0.5 rounded font-bold">
                              {method.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[12px] text-on-surface-variant">{method.subtitle}</p>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        selected ? 'bg-primary' : 'bg-surface-container-high'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          selected ? 'bg-on-primary' : 'bg-transparent'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="bg-surface-container-low p-3 rounded-xl flex items-start gap-2.5">
              <Icon name="shield" filled className="text-primary text-[20px] mt-0.5 shrink-0" />
              <p className="text-[12px] text-on-surface-variant leading-snug">
                <strong className="text-on-surface font-semibold">Garantía LimpiaHogar:</strong>{' '}
                Retenemos tu pago de forma segura y solo se transfiere a la profesional una vez que
                confirmes tu satisfacción.
              </p>
            </div>
          </section>

          {/* 6. Price Breakdown */}
          <section className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col gap-2.5">
            <h3 className="text-[18px] font-semibold text-on-surface mb-1">
              Desglose de precios
            </h3>
            <div className="flex justify-between items-center text-on-surface text-[14px]">
              <span>
                {recommendedHours} horas de servicio (S/ {specialist.hourlyRate}/h)
              </span>
              <span className="font-semibold tabular-nums">S/ {baseServiceCost.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-on-surface text-[14px]">
              <span className="text-on-surface-variant">
                {includeSupplies
                  ? 'Productos básicos incluidos'
                  : 'Productos de limpieza (El cliente provee)'}
              </span>
              <span className="font-semibold tabular-nums">S/ {suppliesCost.toFixed(2)}</span>
            </div>
            {includeIroning && (
              <div className="flex justify-between items-center text-on-surface text-[14px]">
                <span className="text-on-surface-variant">Planchado de prendas (+1 hora)</span>
                <span className="font-semibold tabular-nums">S/ {ironingCost.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between items-center text-on-surface text-[14px]">
              <span className="text-on-surface-variant flex items-center gap-1">
                Tarifa de servicio y seguro integral
                <Icon name="help" className="text-[15px] text-outline" />
              </span>
              <span className="font-semibold tabular-nums">S/ {serviceFee.toFixed(2)}</span>
            </div>

            <div className="h-px bg-surface-container-high my-1" />

            <div className="flex justify-between items-baseline pt-1">
              <div>
                <span className="text-[17px] text-on-surface font-bold">Total a pagar</span>
                <p className="text-[12px] text-outline">Incluye IGV y cobertura de seguro</p>
              </div>
              <span className="text-[24px] font-extrabold text-primary tabular-nums">
                S/ {totalCost.toFixed(2)}
              </span>
            </div>
          </section>
        </div>
      </div>

      {/* 7. Sticky Booking Bottom Dock */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest shadow-[0_-4px_20px_rgba(0,0,0,0.08)] pb-safe">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-[10px] text-on-surface-variant uppercase font-bold">
              Total estimado
            </span>
            <span className="text-[24px] font-extrabold text-on-surface leading-none tabular-nums">
              S/ {totalCost.toFixed(2)}
            </span>
            <span className="text-[11px] text-primary font-semibold flex items-center gap-0.5 mt-0.5">
              <Icon name="lock" className="text-[13px]" />
              Pago retenido y seguro
            </span>
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={handleSubmit}
            className="flex-1 max-w-[260px] h-[52px] bg-primary text-on-primary rounded-xl text-[14px] font-bold flex items-center justify-center gap-2 hover:bg-primary-container shadow-md transition-all disabled:opacity-75"
          >
            {submitting ? (
              <>
                <Icon name="sync" className="text-[20px] animate-spin" />
                <span>Procesando...</span>
              </>
            ) : (
              <>
                <span>Confirmar y Reservar</span>
                <Icon name="arrow_forward" className="text-[20px]" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
