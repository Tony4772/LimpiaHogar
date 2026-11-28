import React, { useState } from 'react';
import { Icon } from '../../components/Icon';
import { PayoutMethod, WalletTransaction } from '../../types';

interface MisGananciasViewProps {
  availableBalance: number;
  weeklyEarnings: number;
  payoutMethods: PayoutMethod[];
  transactions: WalletTransaction[];
  onWithdraw: (amount: number, targetLabel: string) => void;
  onAddPayoutMethod: (method: PayoutMethod) => void;
  onShowToast: (msg: string) => void;
}

type PeriodKey = 'semanal' | 'mensual' | 'historico';

const CHART_DATA: Record<
  PeriodKey,
  {
    dateRange: string;
    dailyAvg: string;
    goalLabel: string;
    tipsLabel: string;
    bars: { label: string; value: number; pct: number; isPeak?: boolean }[];
  }
> = {
  semanal: {
    dateRange: '14 - 20 Octubre',
    dailyAvg: 'S/ 144.00',
    goalLabel: 'Meta +15%',
    tipsLabel: 'S/ 45.00 (+6.2%)',
    bars: [
      { label: 'Lun', value: 120, pct: 55 },
      { label: 'Mar', value: 180, pct: 85, isPeak: true },
      { label: 'Mié', value: 96, pct: 44 },
      { label: 'Jue', value: 134, pct: 62 },
      { label: 'Vie', value: 110, pct: 50 },
      { label: 'Sáb', value: 80, pct: 36 },
      { label: 'Dom', value: 0, pct: 8 },
    ],
  },
  mensual: {
    dateRange: 'Octubre 2024',
    dailyAvg: 'S/ 685.00 / sem',
    goalLabel: 'Récord mensual',
    tipsLabel: 'S/ 178.00 (+8.4%)',
    bars: [
      { label: 'S1', value: 640, pct: 74 },
      { label: 'S2', value: 710, pct: 82 },
      { label: 'S3', value: 720, pct: 86, isPeak: true },
      { label: 'S4', value: 670, pct: 78 },
      { label: 'Bon', value: 120, pct: 26 },
      { label: 'Pro', value: 178, pct: 35 },
      { label: 'Meta', value: 800, pct: 95 },
    ],
  },
  historico: {
    dateRange: 'Últimos 6 meses',
    dailyAvg: 'S/ 2,640 / mes',
    goalLabel: 'Top 3% Lima',
    tipsLabel: 'S/ 890.00 acum.',
    bars: [
      { label: 'May', value: 2150, pct: 65 },
      { label: 'Jun', value: 2380, pct: 72 },
      { label: 'Jul', value: 2690, pct: 82 },
      { label: 'Ago', value: 2540, pct: 77 },
      { label: 'Sep', value: 2810, pct: 86 },
      { label: 'Oct', value: 3038, pct: 94, isPeak: true },
      { label: 'Nov', value: 480, pct: 18 },
    ],
  },
};

export const MisGananciasView: React.FC<MisGananciasViewProps> = ({
  availableBalance,
  weeklyEarnings,
  payoutMethods,
  transactions,
  onWithdraw,
  onAddPayoutMethod,
  onShowToast,
}) => {
  const [period, setPeriod] = useState<PeriodKey>('semanal');
  const [withdrawTarget, setWithdrawTarget] = useState<'Yape / Plin' | 'BCP / Interbank' | null>(
    null
  );
  const [withdrawAmount, setWithdrawAmount] = useState<string>('');
  const [newMethodModal, setNewMethodModal] = useState(false);
  const [newMethodLabel, setNewMethodLabel] = useState('');
  const [newMethodAccount, setNewMethodAccount] = useState('');

  const chart = CHART_DATA[period];

  const openWithdrawModal = (target: 'Yape / Plin' | 'BCP / Interbank') => {
    setWithdrawTarget(target);
    setWithdrawAmount(availableBalance > 0 ? String(availableBalance) : '0');
  };

  const confirmWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(withdrawAmount);
    if (!withdrawTarget || Number.isNaN(numeric) || numeric <= 0 || numeric > availableBalance) {
      onShowToast('Ingresa un monto válido dentro de tu saldo disponible.');
      return;
    }
    onWithdraw(numeric, withdrawTarget);
    setWithdrawTarget(null);
  };

  const handleAddMethod = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMethodLabel.trim() || !newMethodAccount.trim()) return;
    onAddPayoutMethod({
      id: `pm-${Date.now()}`,
      type: 'bank',
      title: newMethodLabel.trim(),
      badge: 'Verificado',
      details: `${newMethodAccount.trim()} • Titular validada`,
    });
    setNewMethodLabel('');
    setNewMethodAccount('');
    setNewMethodModal(false);
  };

  return (
    <div className="flex flex-col w-full px-4 lg:px-6 pt-4 pb-10 space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Balance Hero Card + Transparency + Payout Methods */}
        <div className="lg:col-span-5 space-y-4">
          {/* Balance Hero Card */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-primary-container text-on-primary p-5 shadow-md">
            <div className="absolute -right-6 -bottom-6 w-36 h-36 rounded-full bg-white/10 blur-xl pointer-events-none" />
            <div className="absolute top-3 right-3 text-white/20">
              <Icon name="account_balance_wallet" filled className="text-[64px]" />
            </div>

            <div className="relative z-10 flex flex-col">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 bg-white/15 px-2.5 py-1 rounded-full backdrop-blur-md">
                  <Icon name="verified" className="text-[16px] text-primary-fixed" />
                  <span className="text-[10px] font-bold tracking-wide text-white uppercase">
                    Billetera Pro Activa
                  </span>
                </div>
                <span className="text-[12px] font-semibold text-white/85">Retiro 24/7</span>
              </div>

              <div className="mt-4">
                <p className="text-[12px] font-semibold text-white/90">
                  Saldo disponible para retiro
                </p>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-[30px] font-extrabold text-white tracking-tight tabular-nums">
                    S/ {availableBalance.toFixed(2)}
                  </span>
                  <span className="text-[11px] font-bold text-white/75">PEN</span>
                </div>
              </div>

              {/* Weekly Summary Pill */}
              <div className="mt-4 p-3 rounded-xl bg-black/15 backdrop-blur-md flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <Icon name="trending_up" className="text-primary-fixed text-[18px]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-semibold text-white/80">
                      Ganancias de esta semana
                    </span>
                    <span className="text-[15px] font-bold text-white tabular-nums">
                      S/ {weeklyEarnings.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-white/90 font-semibold block">
                    18h trabajadas
                  </span>
                  <span className="text-[11px] font-bold text-primary-fixed">5 turnos compl.</span>
                </div>
              </div>

              {/* Action CTAs inside Card */}
              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  disabled={availableBalance <= 0}
                  onClick={() => openWithdrawModal('Yape / Plin')}
                  className="w-full min-h-[48px] px-4 rounded-xl bg-surface-container-lowest text-primary text-[13px] font-bold flex items-center justify-center gap-2 shadow-sm hover:bg-primary-fixed transition-colors disabled:opacity-60"
                >
                  <Icon name="bolt" filled className="text-[20px] text-tertiary-container" />
                  <span>Transferir a mi Yape / Plin al instante</span>
                  <span className="text-[10px] bg-primary-fixed-dim/40 text-primary px-2 py-0.5 rounded-full font-bold whitespace-nowrap">
                    Sin comisión
                  </span>
                </button>
                <button
                  type="button"
                  disabled={availableBalance <= 0}
                  onClick={() => openWithdrawModal('BCP / Interbank')}
                  className="w-full min-h-[44px] px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-60"
                >
                  <Icon name="account_balance" className="text-[18px]" />
                  <span>Transferir a BCP / Interbank</span>
                </button>
              </div>
            </div>
          </div>

          {/* Transparency Guarantee Banner */}
          <div className="bg-surface-container-low rounded-2xl p-3.5 flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 text-primary">
              <Icon name="verified_user" className="text-[20px]" />
            </div>
            <div className="flex flex-col flex-1">
              <div className="flex items-center gap-1">
                <span className="text-[12px] font-bold text-on-surface">Transparencia total</span>
                <Icon name="check_circle" filled className="text-[14px] text-primary" />
              </div>
              <p className="text-[12px] text-on-surface-variant leading-snug mt-0.5">
                LimpiaHogar garantiza tu tarifa completa sin cobros ocultos por hora trabajada.
              </p>
            </div>
          </div>

          {/* Associated Payout Methods */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-[18px] font-semibold text-on-surface">Métodos de cobro</span>
              <button
                type="button"
                onClick={() => setNewMethodModal(true)}
                className="text-[12px] text-primary font-bold flex items-center gap-0.5 hover:underline"
              >
                <Icon name="add_circle" className="text-[18px]" />
                <span>Nuevo</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {payoutMethods.map((pm) => (
                <div
                  key={pm.id}
                  className="bg-surface-container-lowest rounded-2xl p-3 shadow-sm flex items-center justify-between"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        pm.type === 'yape'
                          ? 'bg-tertiary-container/15 text-tertiary-container'
                          : 'bg-secondary-container/40 text-secondary'
                      }`}
                    >
                      <Icon
                        name={pm.type === 'yape' ? 'phone_iphone' : 'account_balance'}
                        className="text-[22px]"
                      />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[14px] font-bold text-on-surface truncate">
                          {pm.title}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase shrink-0 ${
                            pm.type === 'yape'
                              ? 'bg-primary-fixed-dim/30 text-primary'
                              : 'bg-surface-container-high text-on-surface-variant'
                          }`}
                        >
                          {pm.badge}
                        </span>
                      </div>
                      <span className="text-[12px] text-on-surface-variant">{pm.details}</span>
                    </div>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 ml-2">
                    <Icon name="check" filled className="text-[16px]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Chart + Recent Activity + Motivational Footnote */}
        <div className="lg:col-span-7 space-y-5">
          {/* Period Segmented Switcher */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-[18px] font-semibold text-on-surface">Rendimiento</span>
              <span className="text-[11px] font-bold text-primary">{chart.dateRange}</span>
            </div>
            <div className="bg-surface-container-low p-1 rounded-xl flex items-center gap-1">
              {(
                [
                  { id: 'semanal', label: 'Semanal' },
                  { id: 'mensual', label: 'Mensual' },
                  { id: 'historico', label: 'Histórico' },
                ] as { id: PeriodKey; label: string }[]
              ).map((tab) => {
                const active = period === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPeriod(tab.id)}
                    className={`flex-1 py-2 rounded-lg text-[12px] text-center transition-all ${
                      active
                        ? 'font-bold bg-surface-container-lowest text-primary shadow-sm'
                        : 'font-semibold text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bar Chart Card */}
          <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  Promedio diario
                </span>
                <span className="text-[20px] text-on-surface font-bold tabular-nums">
                  {chart.dailyAvg}
                </span>
              </div>
              <div className="flex items-center gap-1 text-primary-container bg-surface-container-low px-2.5 py-1 rounded-lg">
                <Icon name="celebration" className="text-[16px]" />
                <span className="text-[11px] font-bold">{chart.goalLabel}</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="grid grid-cols-7 gap-2 items-end h-36 px-1">
                {chart.bars.map((b) => (
                  <div
                    key={b.label}
                    className={`flex flex-col items-center gap-1.5 h-full justify-end group ${
                      b.value === 0 ? 'opacity-60' : ''
                    }`}
                  >
                    <span
                      className={`text-[11px] tabular-nums ${
                        b.isPeak
                          ? 'text-primary font-bold'
                          : 'text-on-surface-variant group-hover:text-primary font-semibold'
                      }`}
                    >
                      {b.value}
                    </span>
                    <div
                      className={`w-full rounded-t-md transition-all duration-300 ${
                        b.value === 0
                          ? 'bg-surface-container'
                          : b.isPeak
                          ? 'bg-primary'
                          : 'bg-primary/25 group-hover:bg-primary'
                      }`}
                      style={{ height: `${b.pct}%` }}
                    />
                    <span
                      className={`text-[11px] ${
                        b.isPeak ? 'text-primary font-bold' : 'text-on-surface-variant'
                      }`}
                    >
                      {b.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between bg-surface-container-low p-2.5 rounded-xl text-on-surface">
              <div className="flex items-center gap-1.5">
                <Icon name="star" className="text-[16px] text-tertiary" />
                <span className="text-[12px] text-on-surface-variant">Propinas acumuladas:</span>
              </div>
              <span className="text-[12px] font-bold text-tertiary tabular-nums">
                {chart.tipsLabel}
              </span>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-[18px] font-semibold text-on-surface">Actividad reciente</span>
              <span className="text-[11px] text-primary font-bold">
                {transactions.length} movimientos
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="bg-surface-container-lowest rounded-2xl p-3.5 shadow-sm flex flex-col gap-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                          tx.isCredit
                            ? tx.tipAmount
                              ? 'bg-primary-fixed text-primary'
                              : 'bg-surface-container-high text-on-surface'
                            : 'bg-error-container/30 text-error'
                        }`}
                      >
                        <Icon name={tx.icon} className="text-[20px]" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[14px] font-bold text-on-surface truncate">
                          {tx.title}
                        </span>
                        <span className="text-[12px] text-on-surface-variant">{tx.subtitle}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end shrink-0">
                      <span
                        className={`text-[16px] font-bold tabular-nums ${
                          tx.isCredit ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        {tx.isCredit ? '+' : '-'} S/ {tx.amount.toFixed(2)}
                      </span>
                      <span
                        className={`text-[11px] ${
                          tx.isCredit ? 'text-on-surface-variant' : 'text-primary font-semibold'
                        }`}
                      >
                        {tx.durationOrStatus}
                      </span>
                    </div>
                  </div>

                  {tx.tipAmount && (
                    <div className="bg-tertiary-fixed/30 rounded-xl p-2.5 flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5">
                        <Icon name="favorite" filled className="text-[16px] text-tertiary" />
                        <span className="text-[12px] font-bold text-on-tertiary-fixed-variant tabular-nums">
                          Propina cliente: + S/ {tx.tipAmount.toFixed(2)}
                        </span>
                      </div>
                      {tx.paidVia && (
                        <div className="flex items-center gap-1.5 bg-surface-container-lowest px-2.5 py-0.5 rounded-full shadow-xs">
                          <span className="w-2 h-2 rounded-full bg-primary" />
                          <span className="text-[10px] font-bold text-on-surface">
                            {tx.paidVia}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Motivational Delight Footnote */}
          <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center shrink-0 text-tertiary">
              <Icon name="workspace_premium" filled className="text-[26px]" />
            </div>
            <div className="flex flex-col">
              <span className="text-[14px] font-bold text-on-surface">
                ¡Excelente semana, Rosa!
              </span>
              <p className="text-[12px] text-on-surface-variant">
                Mantienes 5.0 estrellas de calificación y el 100% de tus clientes te han recomendado.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Withdraw Modal */}
      {withdrawTarget && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setWithdrawTarget(null)}
        >
          <form
            onSubmit={confirmWithdraw}
            className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-on-surface">
                Transferir a {withdrawTarget}
              </h3>
              <button
                type="button"
                onClick={() => setWithdrawTarget(null)}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <div className="bg-surface-container-low p-3.5 rounded-xl flex justify-between items-center">
              <span className="text-[13px] text-on-surface-variant">Saldo disponible</span>
              <span className="text-[18px] font-extrabold text-primary tabular-nums">
                S/ {availableBalance.toFixed(2)}
              </span>
            </div>

            <div>
              <label
                htmlFor="withdraw-input"
                className="text-[12px] font-bold text-on-surface-variant block mb-1.5"
              >
                Monto a transferir (PEN)
              </label>
              <input
                id="withdraw-input"
                type="number"
                step="1"
                min="1"
                max={availableBalance}
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-surface-container-low text-[18px] font-bold text-on-surface outline-none focus:ring-2 focus:ring-primary/30 tabular-nums"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setWithdrawTarget(null)}
                className="flex-1 h-12 rounded-xl bg-surface-container text-on-surface text-[14px] font-semibold"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 h-12 rounded-xl bg-primary text-on-primary text-[14px] font-bold"
              >
                Confirmar retiro
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Payout Method Modal */}
      {newMethodModal && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setNewMethodModal(false)}
        >
          <form
            onSubmit={handleAddMethod}
            className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-on-surface">Agregar método de cobro</h3>
              <button
                type="button"
                onClick={() => setNewMethodModal(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[12px] font-bold text-on-surface-variant block mb-1">
                  Banco o Billetera
                </label>
                <input
                  type="text"
                  required
                  value={newMethodLabel}
                  onChange={(e) => setNewMethodLabel(e.target.value)}
                  placeholder="Ej. Cuenta Interbank Soles o Plin"
                  className="w-full h-11 px-3 rounded-xl bg-surface-container-low text-[14px] text-on-surface outline-none"
                />
              </div>
              <div>
                <label className="text-[12px] font-bold text-on-surface-variant block mb-1">
                  Número de cuenta / CCI / Celular
                </label>
                <input
                  type="text"
                  required
                  value={newMethodAccount}
                  onChange={(e) => setNewMethodAccount(e.target.value)}
                  placeholder="Ej. ***-****-89"
                  className="w-full h-11 px-3 rounded-xl bg-surface-container-low text-[14px] text-on-surface outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-primary text-on-primary text-[14px] font-bold"
            >
              Guardar método
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
