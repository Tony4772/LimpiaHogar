import React from 'react';
import { Icon } from '../../components/Icon';
import { SmartImage } from '../../components/SmartImage';
import { IMAGES } from '../../data/mockData';
import { ClientAddress } from '../../types';

interface MiPerfilClientViewProps {
  activeAddress: ClientAddress;
  bookingCount: number;
  onOpenAddressModal: () => void;
  onSwitchToPro: () => void;
  onShowToast: (msg: string) => void;
}

export const MiPerfilClientView: React.FC<MiPerfilClientViewProps> = ({
  activeAddress,
  bookingCount,
  onOpenAddressModal,
  onSwitchToPro,
  onShowToast,
}) => {
  return (
    <div className="px-4 lg:px-6 pt-3 pb-10 space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: User Card + Switch to Pro */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <SmartImage
              src={IMAGES.mariana}
              alt="Mariana Costa"
              className="w-18 h-18 rounded-full object-cover shadow-xs shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h1 className="text-[20px] font-bold text-on-surface truncate">Mariana Costa</h1>
              <p className="text-[13px] text-on-surface-variant">mariana.costa@lima.pe</p>
              <div className="flex items-center gap-2 mt-2 text-[12px]">
                <span className="bg-primary-fixed/50 text-on-primary-fixed-variant font-bold px-2.5 py-0.5 rounded-full">
                  Cliente Verificada
                </span>
                <span className="text-on-surface-variant font-semibold tabular-nums">
                  {bookingCount} {bookingCount === 1 ? 'reserva' : 'reservas'}
                </span>
              </div>
            </div>
          </div>

          {/* Switch to LimpiaHogar Pro */}
          <div className="bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-2xl p-5 shadow-md space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
                Modo Especialista
              </span>
              <Icon name="cleaning_services" className="text-primary-fixed text-[24px]" />
            </div>
            <div>
              <h2 className="text-[18px] font-bold">LimpiaHogar Pro — Vista Especialista</h2>
              <p className="text-[13px] text-on-primary-container opacity-95 mt-1">
                Explora la aplicación desde la perspectiva de Rosa Huamán: turnos en vivo, agenda
                semanal, billetera Yape/BCP y carné digital.
              </p>
            </div>
            <button
              type="button"
              onClick={onSwitchToPro}
              className="w-full h-12 rounded-xl bg-surface-container-lowest text-primary font-bold text-[14px] flex items-center justify-center gap-2 shadow-sm hover:bg-primary-fixed transition-colors"
            >
              <Icon name="swap_horiz" className="text-[20px]" />
              <span>Cambiar a LimpiaHogar Pro</span>
            </button>
          </div>
        </div>

        {/* Right: Addresses, Payments & Support */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-bold text-on-surface flex items-center gap-2">
                <Icon name="location_on" className="text-primary text-[20px]" />
                <span>Dirección principal</span>
              </h2>
              <button
                type="button"
                onClick={onOpenAddressModal}
                className="text-[13px] font-bold text-primary hover:underline"
              >
                Administrar
              </button>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low flex items-center justify-between gap-3">
              <div>
                <p className="text-[14px] font-bold text-on-surface">{activeAddress.street}</p>
                <p className="text-[12px] text-on-surface-variant">
                  {activeAddress.district}, Lima • Ref: {activeAddress.reference}
                </p>
              </div>
              <span className="text-[11px] font-bold bg-primary-fixed/50 text-on-primary-fixed px-2.5 py-1 rounded-full shrink-0">
                Activa
              </span>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm space-y-3">
            <h2 className="text-[16px] font-bold text-on-surface flex items-center gap-2">
              <Icon name="payments" className="text-primary text-[20px]" />
              <span>Métodos de pago guardados</span>
            </h2>
            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-surface-container-low flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Icon name="qr_code_scanner" className="text-tertiary-container text-[22px]" />
                  <div>
                    <p className="text-[13px] font-bold text-on-surface">Yape • 998 *** 412</p>
                    <p className="text-[11px] text-on-surface-variant">Predeterminado sin comisión</p>
                  </div>
                </div>
                <Icon name="check_circle" filled className="text-primary text-[20px]" />
              </div>
              <div className="p-3 rounded-xl bg-surface-container-low flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Icon name="credit_card" className="text-secondary text-[22px]" />
                  <div>
                    <p className="text-[13px] font-bold text-on-surface">Visa BCP •••• 4821</p>
                    <p className="text-[11px] text-on-surface-variant">Expira 09/28</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onShowToast('Tarjeta verificada y lista para reservas.')}
                  className="text-[12px] font-semibold text-primary hover:underline"
                >
                  Verificar
                </button>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm space-y-2">
            <button
              type="button"
              onClick={() => onShowToast('Póliza de Seguro Integral Rímac activa hasta S/ 10,000.')}
              className="w-full p-3 rounded-xl hover:bg-surface-container-low flex items-center justify-between text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <Icon name="shield" className="text-primary text-[20px]" />
                <div>
                  <p className="text-[14px] font-semibold text-on-surface">
                    Cobertura Garantía LimpiaHogar
                  </p>
                  <p className="text-[12px] text-on-surface-variant">
                    Seguro contra daños y re-limpieza gratuita
                  </p>
                </div>
              </div>
              <Icon name="chevron_right" className="text-outline" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
