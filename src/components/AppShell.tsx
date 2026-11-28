import React, { useState } from 'react';
import { AppMode, ClientAddress, ClientSubView, ClientTab, ProTab } from '../types';
import { BrandLogo } from './BrandLogo';
import { Icon } from './Icon';
import { SmartImage } from './SmartImage';
import { IMAGES } from '../data/mockData';

interface AppShellProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  clientTab: ClientTab;
  onClientTabChange: (tab: ClientTab) => void;
  clientSubView: ClientSubView;
  subViewTitle?: string;
  onBackFromSubView: () => void;
  proTab: ProTab;
  onProTabChange: (tab: ProTab) => void;
  activeAddress: ClientAddress;
  onOpenAddressModal: () => void;
  proOnline: boolean;
  onToggleProOnline: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  mode,
  onModeChange,
  clientTab,
  onClientTabChange,
  clientSubView,
  subViewTitle,
  onBackFromSubView,
  proTab,
  onProTabChange,
  activeAddress,
  onOpenAddressModal,
  proOnline,
  onToggleProOnline,
  children,
}) => {
  const [notifOpen, setNotifOpen] = useState(false);

  const clientNavItems: { id: ClientTab; label: string; icon: string }[] = [
    { id: 'inicio', label: 'Inicio', icon: 'home' },
    { id: 'profesionales', label: 'Profesionales', icon: 'group_search' },
    { id: 'reservas', label: 'Reservas', icon: 'calendar_month' },
    { id: 'mi-perfil', label: 'Mi Perfil', icon: 'person' },
  ];

  const proNavItems: { id: ProTab; label: string; icon: string }[] = [
    { id: 'servicios-disponibles', label: 'Servicios', icon: 'work_outline' },
    { id: 'agenda', label: 'Agenda', icon: 'calendar_today' },
    { id: 'ganancias', label: 'Ganancias', icon: 'account_balance_wallet' },
    { id: 'mi-cuenta', label: 'Mi Cuenta', icon: 'badge' },
  ];

  const clientSectionTitleMap: Record<ClientTab, string> = {
    inicio: 'Inicio',
    profesionales: 'Profesionales',
    reservas: 'Reservas',
    'mi-perfil': 'Mi Perfil',
  };

  const proSectionTitleMap: Record<ProTab, string> = {
    'servicios-disponibles': 'Servicios Disponibles',
    agenda: 'Agenda',
    ganancias: 'Ganancias',
    'mi-cuenta': 'Mi Cuenta',
  };

  const isStackScreen = mode === 'client' && clientSubView !== 'none';

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top Header */}
      <header className="fixed top-0 inset-x-0 z-40 pt-safe bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="max-w-6xl mx-auto h-16 px-4 lg:px-6 flex items-center justify-between gap-4">
          {isStackScreen ? (
            <div className="flex items-center gap-1 min-w-0">
              <button
                type="button"
                onClick={onBackFromSubView}
                aria-label="Volver"
                className="w-11 h-11 flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors shrink-0"
              >
                <Icon name="arrow_back" className="text-[24px]" />
              </button>
              <BrandLogo size="sm" />
              <h1 className="text-[18px] font-semibold text-on-surface ml-2 truncate">
                {subViewTitle}
              </h1>
            </div>
          ) : mode === 'client' ? (
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => onClientTabChange('inicio')}
                className="flex items-center gap-2 text-left focus:outline-none shrink-0"
              >
                <BrandLogo size="sm" />
              </button>
              <button
                type="button"
                onClick={onOpenAddressModal}
                className="flex flex-col min-w-0 text-left group"
              >
                <div className="flex items-center gap-1">
                  <Icon name="location_on" className="text-primary text-[18px] shrink-0" />
                  <span className="text-[14px] font-semibold text-on-surface truncate group-hover:text-primary transition-colors">
                    {activeAddress.district}, Lima
                  </span>
                  <Icon name="expand_more" className="text-on-surface-variant text-[16px] shrink-0" />
                </div>
                <span className="text-[10px] font-bold text-outline uppercase tracking-wider">
                  {clientSectionTitleMap[clientTab]}
                </span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandLogo size="sm" showText isPro />
              <span className="hidden sm:inline-block text-outline-variant">·</span>
              <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider truncate">
                {proSectionTitleMap[proTab]}
              </span>
            </div>
          )}

          {/* Desktop Center Navigation */}
          {!isStackScreen && (
            <nav className="hidden lg:flex items-center gap-6" aria-label="Navegación principal">
              {mode === 'client'
                ? clientNavItems.map((item) => {
                    const active = clientTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onClientTabChange(item.id)}
                        className={`flex items-center gap-1.5 text-[14px] font-semibold py-2 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                          active
                            ? 'text-primary border-primary'
                            : 'text-on-surface-variant border-transparent hover:text-on-surface'
                        }`}
                      >
                        <Icon name={item.icon} filled={active} className="text-[19px]" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })
                : proNavItems.map((item) => {
                    const active = proTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onProTabChange(item.id)}
                        className={`flex items-center gap-1.5 text-[14px] font-semibold py-2 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                          active
                            ? 'text-primary border-primary'
                            : 'text-on-surface-variant border-transparent hover:text-on-surface'
                        }`}
                      >
                        <Icon name={item.icon} filled={active} className="text-[19px]" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
            </nav>
          )}

          {/* Header Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {mode === 'pro' && (
              <button
                type="button"
                onClick={onToggleProOnline}
                className={`min-h-[40px] px-3 py-1 rounded-full flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  proOnline
                    ? 'bg-surface-container-low text-primary'
                    : 'bg-surface-container text-on-surface-variant'
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    proOnline ? 'bg-primary' : 'bg-outline'
                  }`}
                />
                <span className="text-[12px] font-bold">
                  {proOnline ? 'En línea' : 'Pausado'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              aria-label="Notificaciones"
              className="w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors relative"
            >
              <Icon name="notifications" className="text-[22px]" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-error" />
            </button>

            <button
              type="button"
              onClick={() =>
                mode === 'client'
                  ? onClientTabChange('mi-perfil')
                  : onProTabChange('mi-cuenta')
              }
              aria-label="Perfil de usuario"
              className="w-11 h-11 flex items-center justify-center rounded-full"
            >
              <SmartImage
                src={mode === 'client' ? IMAGES.mariana : IMAGES.rosa}
                alt={mode === 'client' ? 'Mariana Costa' : 'Rosa Huamán'}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-primary/20"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full pt-16 pb-24 lg:pb-12">
        <div className="max-w-6xl mx-auto w-full">{children}</div>
      </main>

      {/* Mobile Bottom Tab Bar (Hidden on stack screens or desktop) */}
      {!isStackScreen && (
        <nav
          aria-label="Navegación inferior"
          className="lg:hidden fixed bottom-0 inset-x-0 z-40 pb-safe bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_-2px_12px_rgba(0,0,0,0.05)]"
        >
          <div className="h-16 px-3 flex items-center justify-around">
            {mode === 'client'
              ? clientNavItems.map((item) => {
                  const active = clientTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onClientTabChange(item.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex flex-col items-center justify-center min-w-[64px] min-h-[44px] gap-0.5 transition-colors ${
                        active
                          ? 'text-primary font-semibold'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      <Icon name={item.icon} filled={active} className="text-[24px]" />
                      <span className="text-[10px] font-bold tracking-wide">{item.label}</span>
                    </button>
                  );
                })
              : proNavItems.map((item) => {
                  const active = proTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onProTabChange(item.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex flex-col items-center justify-center min-w-[64px] min-h-[44px] gap-0.5 transition-colors ${
                        active
                          ? 'text-primary font-bold'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <Icon name={item.icon} filled={active} className="text-[22px]" />
                      <span className="text-[10px] font-bold tracking-wide">{item.label}</span>
                    </button>
                  );
                })}
          </div>
        </nav>
      )}

      {/* Notifications Modal */}
      {notifOpen && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setNotifOpen(false)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-on-surface">Notificaciones</h2>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <div className="space-y-2.5">
              {mode === 'client' ? (
                <>
                  <div className="p-3 rounded-xl bg-primary-fixed/30 flex items-start gap-3">
                    <Icon name="electric_moped" className="text-primary text-[22px] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[13px] font-bold text-on-surface">
                        Rosa Huamán está en camino
                      </p>
                      <p className="text-[12px] text-on-surface-variant">
                        Llegada estimada a Av. Larco 743 en 18 minutos. PIN #4829.
                      </p>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-surface-container-low flex items-start gap-3">
                    <Icon name="verified_user" className="text-tertiary text-[22px] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[13px] font-bold text-on-surface">
                        Certificado PNP renovado
                      </p>
                      <p className="text-[12px] text-on-surface-variant">
                        Todas las especialistas disponibles en Miraflores cuentan con antecedentes verificados.
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-3 rounded-xl bg-primary-fixed/30 flex items-start gap-3">
                    <Icon name="bolt" className="text-primary text-[22px] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[13px] font-bold text-on-surface">
                        Nueva solicitud en Miraflores
                      </p>
                      <p className="text-[12px] text-on-surface-variant">
                        Limpieza Profunda hoy a las 2:30 PM — Pago neto S/ 102.00.
                      </p>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-surface-container-low flex items-start gap-3">
                    <Icon name="favorite" filled className="text-tertiary text-[22px] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[13px] font-bold text-on-surface">
                        ¡Recibiste una propina de S/ 15.00!
                      </p>
                      <p className="text-[12px] text-on-surface-variant">
                        Mariana C. calificó tu servicio con 5 estrellas vía Yape.
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="pt-2 border-t border-outline-variant/20 flex items-center justify-between">
              <span className="text-[12px] text-on-surface-variant">
                Modo actual: <strong>{mode === 'client' ? 'Cliente (Mariana)' : 'Especialista Pro (Rosa)'}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setNotifOpen(false);
                  onModeChange(mode === 'client' ? 'pro' : 'client');
                }}
                className="text-[12px] font-bold text-primary hover:underline px-2 py-1"
              >
                Cambiar a {mode === 'client' ? 'Modo Pro' : 'Modo Cliente'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
