/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AddressModal } from './components/AddressModal';
import { AppShell } from './components/AppShell';
import { LiveChatDrawer } from './components/LiveChatDrawer';
import { ToastBanner } from './components/ToastBanner';
import {
  IMAGES,
  INITIAL_ADDRESSES,
  INITIAL_AVAILABLE_SHIFTS,
  INITIAL_BOOKINGS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_PAYOUT_METHODS,
  INITIAL_SCHEDULED_SHIFTS,
  INITIAL_TRANSACTIONS,
  SPECIALISTS,
} from './data/mockData';
import {
  AppMode,
  AvailableShift,
  ChatMessage,
  ClientAddress,
  ClientBooking,
  ClientSubView,
  ClientTab,
  PayoutMethod,
  ProTab,
  ScheduledShift,
  Specialist,
  TrackingStage,
  WalletTransaction,
} from './types';
import { InicioView } from './views/client/InicioView';
import { MiPerfilClientView } from './views/client/MiPerfilClientView';
import { PerfilProfesionalView } from './views/client/PerfilProfesionalView';
import { ProfesionalesView } from './views/client/ProfesionalesView';
import { ReservarServicioView } from './views/client/ReservarServicioView';
import { SeguimientoView } from './views/client/SeguimientoView';
import { MiAgendaView } from './views/pro/MiAgendaView';
import { MiPerfilProView } from './views/pro/MiPerfilProView';
import { MisGananciasView } from './views/pro/MisGananciasView';
import { TurnosDisponiblesView } from './views/pro/TurnosDisponiblesView';

export default function App() {
  const [mode, setMode] = useState<AppMode>('client');
  const [clientTab, setClientTab] = useState<ClientTab>('inicio');
  const [clientSubView, setClientSubView] = useState<ClientSubView>('none');
  const [proTab, setProTab] = useState<ProTab>('servicios-disponibles');

  const [selectedSpecialist, setSelectedSpecialist] = useState<Specialist>(SPECIALISTS[0]);
  const [preselectedServiceTitle, setPreselectedServiceTitle] = useState<string>(
    'Limpieza Integral Doméstica'
  );
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Miraflores');

  // Addresses
  const [addresses, setAddresses] = useState<ClientAddress[]>(INITIAL_ADDRESSES);
  const [activeAddress, setActiveAddress] = useState<ClientAddress>(INITIAL_ADDRESSES[0]);
  const [addressModalOpen, setAddressModalOpen] = useState(false);

  // Client Bookings
  const [bookings, setBookings] = useState<ClientBooking[]>(INITIAL_BOOKINGS);

  // Pro State
  const [proOnline, setProOnline] = useState(true);
  const [availableShifts, setAvailableShifts] = useState<AvailableShift[]>(
    INITIAL_AVAILABLE_SHIFTS
  );
  const [scheduledShifts, setScheduledShifts] = useState<ScheduledShift[]>(
    INITIAL_SCHEDULED_SHIFTS
  );
  const [availableBalance, setAvailableBalance] = useState<number>(480);
  const [weeklyEarnings, setWeeklyEarnings] = useState<number>(720);
  const [payoutMethods, setPayoutMethods] = useState<PayoutMethod[]>(INITIAL_PAYOUT_METHODS);
  const [transactions, setTransactions] = useState<WalletTransaction[]>(INITIAL_TRANSACTIONS);

  // Chat State
  const [chatSpecialist, setChatSpecialist] = useState<Specialist | null>(null);
  const [chatMessages, setChatMessages] =
    useState<Record<string, ChatMessage[]>>(INITIAL_CHAT_MESSAGES);

  // Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3000);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const handleViewSpecialist = (sp: Specialist) => {
    setSelectedSpecialist(sp);
    setClientSubView('perfil-profesional');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookSpecialist = (sp: Specialist, serviceTitle?: string) => {
    setSelectedSpecialist(sp);
    setPreselectedServiceTitle(serviceTitle || 'Limpieza Integral Doméstica');
    setClientSubView('reservar-servicio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmBooking = (newBooking: ClientBooking) => {
    setBookings((prev) => [newBooking, ...prev]);

    if (newBooking.specialistId === 'rosa-huaman') {
      const newShift: ScheduledShift = {
        id: `sch-${Date.now()}`,
        dayKey: 'mar-22',
        dayTitle: newBooking.dateLabel,
        title: newBooking.serviceTitle,
        status: 'confirmado',
        countdownLabel: 'Nueva reserva confirmada',
        timeRange: newBooking.timeRange,
        hoursLabel: `${newBooking.durationHours} horas de labor`,
        clientName: 'Mariana Costa',
        clientAvatar: IMAGES.mariana,
        clientRating: 4.95,
        address: `${newBooking.address.street}, ${newBooking.address.district}`,
        district: newBooking.address.district,
        earnings: newBooking.totalAmount - 5,
        payoutMethodLabel:
          newBooking.paymentMethod === 'yape-plin' ? 'Acreditación Yape / Plin' : 'Pago protegido',
        payoutTimingLabel: 'Inmediata al culminar',
        instructions: `“${newBooking.accessNotes}”`,
        pinCode: newBooking.pin,
        isPrimary: false,
      };
      setScheduledShifts((prev) => [newShift, ...prev]);
    }

    setClientSubView('none');
    setClientTab('reservas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`¡Reserva ${newBooking.code} confirmada con éxito!`);
  };

  const handleCopyPin = (pin: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(pin).catch(() => {});
    }
    showToast(`Código PIN #${pin} copiado`);
  };

  const handleAdvanceBookingStage = (bookingId: string, nextStage: TrackingStage) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              stage: nextStage,
              etaMinutes: nextStage === 'en-camino' ? 12 : 0,
            }
          : b
      )
    );
    const labelMap: Record<TrackingStage, string> = {
      confirmado: 'Confirmado',
      'en-camino': 'Especialista en camino al domicilio',
      'en-curso': 'Servicio de limpieza iniciado',
      finalizado: 'Servicio finalizado y pago liberado',
    };
    showToast(labelMap[nextStage]);
  };

  const handleAcceptProShift = (shift: AvailableShift) => {
    setAvailableShifts((prev) => prev.filter((s) => s.id !== shift.id));
    const newScheduled: ScheduledShift = {
      id: `sch-${Date.now()}`,
      dayKey: shift.dayKey,
      dayTitle: shift.timeLabel,
      title: shift.title,
      status: 'confirmado',
      countdownLabel: shift.isUrgent ? 'Nuevo turno aceptado' : undefined,
      timeRange: shift.timeLabel,
      hoursLabel: `${shift.hours} horas de labor`,
      clientName: shift.clientName,
      clientAvatar: IMAGES.mariana,
      clientRating: shift.clientRating,
      address: `${shift.addressHint}, ${shift.district}`,
      district: shift.district,
      earnings: shift.netPay,
      payoutMethodLabel: 'Acreditación Yape / Plin',
      payoutTimingLabel: 'Inmediata al culminar',
      instructions: `“${shift.suppliesNote}. ${shift.homeSizeNote}.”`,
      transitLabel: `A ${shift.distanceKm} km de tu ubicación`,
      pinCode: String(Math.floor(1000 + Math.random() * 9000)),
      isPrimary: true,
    };
    setScheduledShifts((prev) => [newScheduled, ...prev]);
    showToast(`Turno aceptado: ${shift.title} (S/ ${shift.netPay.toFixed(2)})`);
  };

  const handleAdvanceProShiftStatus = (shiftId: string) => {
    let targetShift: ScheduledShift | undefined;
    setScheduledShifts((prev) =>
      prev.map((s) => {
        if (s.id !== shiftId) return s;
        const order: ScheduledShift['status'][] = [
          'confirmado',
          'en-camino',
          'en-curso',
          'finalizado',
        ];
        const nextIdx = Math.min(order.length - 1, order.indexOf(s.status) + 1);
        const nextStatus = order[nextIdx];
        targetShift = { ...s, status: nextStatus };
        return targetShift;
      })
    );

    if (targetShift) {
      const updated = targetShift as ScheduledShift;
      if (updated.id === 'sch-1') {
        setBookings((prev) =>
          prev.map((b, i) => (i === 0 ? { ...b, stage: updated.status } : b))
        );
      }

      if (updated.status === 'en-camino') {
        showToast(`Viaje iniciado rumbo a ${updated.district}.`);
      } else if (updated.status === 'en-curso') {
        showToast('Limpieza marcada en curso.');
      } else if (updated.status === 'finalizado') {
        setAvailableBalance((b) => b + updated.earnings);
        setWeeklyEarnings((w) => w + updated.earnings);
        setTransactions((prev) => [
          {
            id: `tx-${Date.now()}`,
            title: `${updated.title} - ${updated.clientName}`,
            subtitle: `${updated.district} • Ahora`,
            amount: updated.earnings,
            isCredit: true,
            durationOrStatus: updated.hoursLabel,
            paidVia: 'Acreditación inmediata',
            icon: 'check_circle',
          },
          ...prev,
        ]);
        showToast(`¡Turno completado! +S/ ${updated.earnings.toFixed(2)} acreditados.`);
      }
    }
  };

  const handleWithdraw = (amount: number, targetLabel: string) => {
    setAvailableBalance((prev) => Math.max(0, prev - amount));
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title: `Retiro a ${targetLabel}`,
        subtitle: 'Hoy • Transferencia instantánea',
        amount,
        isCredit: false,
        durationOrStatus: 'Sin cargo',
        icon: 'arrow_outward',
      },
      ...prev,
    ]);
    showToast(`Transferencia de S/ ${amount.toFixed(2)} a ${targetLabel} procesada.`);
  };

  const handleSendChatMessage = (text: string) => {
    if (!chatSpecialist) return;
    const id = chatSpecialist.id;
    const nowMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'user',
      text,
      time: 'Ahora',
    };
    setChatMessages((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), nowMsg],
    }));

    setTimeout(() => {
      const reply: ChatMessage = {
        id: `m-r-${Date.now()}`,
        sender: 'specialist',
        text: `¡Recibido! Muchas gracias por avisarme, nos vemos pronto.`,
        time: 'Ahora',
      };
      setChatMessages((prev) => ({
        ...prev,
        [id]: [...(prev[id] || []), reply],
      }));
    }, 800);
  };

  const handleModeChange = (newMode: AppMode) => {
    setMode(newMode);
    setClientSubView('none');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(
      newMode === 'pro'
        ? 'Cambiaste a LimpiaHogar Pro (Rosa Huamán)'
        : 'Cambiaste a LimpiaHogar Cliente (Mariana)'
    );
  };

  const subViewTitle =
    clientSubView === 'perfil-profesional'
      ? 'Perfil Profesional'
      : clientSubView === 'reservar-servicio'
      ? 'Flujo De Reserva'
      : undefined;

  return (
    <>
      <AppShell
        mode={mode}
        onModeChange={handleModeChange}
        clientTab={clientTab}
        onClientTabChange={(tab) => {
          setClientSubView('none');
          setClientTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        clientSubView={clientSubView}
        subViewTitle={subViewTitle}
        onBackFromSubView={() => setClientSubView('none')}
        proTab={proTab}
        onProTabChange={(tab) => {
          setProTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        activeAddress={activeAddress}
        onOpenAddressModal={() => setAddressModalOpen(true)}
        proOnline={proOnline}
        onToggleProOnline={() => {
          setProOnline((v) => !v);
          showToast(!proOnline ? 'Ahora estás en línea para recibir turnos' : 'Disponibilidad en pausa');
        }}
      >
        {mode === 'client' ? (
          clientSubView === 'perfil-profesional' ? (
            <PerfilProfesionalView
              specialist={selectedSpecialist}
              onBook={(sp) => handleBookSpecialist(sp)}
              onOpenChat={(sp) => setChatSpecialist(sp)}
            />
          ) : clientSubView === 'reservar-servicio' ? (
            <ReservarServicioView
              specialist={selectedSpecialist}
              initialServiceTitle={preselectedServiceTitle}
              activeAddress={activeAddress}
              onOpenAddressModal={() => setAddressModalOpen(true)}
              onConfirmBooking={handleConfirmBooking}
            />
          ) : clientTab === 'inicio' ? (
            <InicioView
              specialists={SPECIALISTS}
              activeAddress={activeAddress}
              selectedDistrict={selectedDistrict}
              onSelectDistrict={setSelectedDistrict}
              onOpenAddressModal={() => setAddressModalOpen(true)}
              onViewSpecialist={handleViewSpecialist}
              onBookSpecialist={handleBookSpecialist}
              onOpenChat={(sp) => setChatSpecialist(sp)}
              onViewAllServices={() => setClientTab('profesionales')}
            />
          ) : clientTab === 'profesionales' ? (
            <ProfesionalesView
              specialists={SPECIALISTS}
              selectedDistrict={selectedDistrict}
              onSelectDistrict={setSelectedDistrict}
              onViewSpecialist={handleViewSpecialist}
              onBookSpecialist={(sp) => handleBookSpecialist(sp)}
              onOpenChat={(sp) => setChatSpecialist(sp)}
            />
          ) : clientTab === 'reservas' ? (
            <SeguimientoView
              bookings={bookings}
              specialists={SPECIALISTS}
              onCopyPin={handleCopyPin}
              onOpenChat={(sp) => setChatSpecialist(sp)}
              onAdvanceStage={handleAdvanceBookingStage}
              onShowToast={showToast}
              onBookAnother={() => setClientTab('profesionales')}
            />
          ) : (
            <MiPerfilClientView
              activeAddress={activeAddress}
              bookingCount={bookings.length}
              onOpenAddressModal={() => setAddressModalOpen(true)}
              onSwitchToPro={() => handleModeChange('pro')}
              onShowToast={showToast}
            />
          )
        ) : proTab === 'servicios-disponibles' ? (
          <TurnosDisponiblesView
            isOnline={proOnline}
            onToggleOnline={() => {
              setProOnline((v) => !v);
              showToast(!proOnline ? 'Conectada para servicios' : 'Disponibilidad pausada');
            }}
            availableShifts={availableShifts}
            completedTodayCount={2}
            earningsToday={96}
            onAcceptShift={handleAcceptProShift}
            onShowToast={showToast}
          />
        ) : proTab === 'agenda' ? (
          <MiAgendaView
            scheduledShifts={scheduledShifts}
            onAdvanceShiftStatus={handleAdvanceProShiftStatus}
            onShowToast={showToast}
          />
        ) : proTab === 'ganancias' ? (
          <MisGananciasView
            availableBalance={availableBalance}
            weeklyEarnings={weeklyEarnings}
            payoutMethods={payoutMethods}
            transactions={transactions}
            onWithdraw={handleWithdraw}
            onAddPayoutMethod={(pm) => {
              setPayoutMethods((prev) => [...prev, pm]);
              showToast(`Método de cobro "${pm.title}" vinculado.`);
            }}
            onShowToast={showToast}
          />
        ) : (
          <MiPerfilProView
            onSwitchToClient={() => handleModeChange('client')}
            onShowToast={showToast}
          />
        )}
      </AppShell>

      <AddressModal
        open={addressModalOpen}
        onClose={() => setAddressModalOpen(false)}
        addresses={addresses}
        activeAddressId={activeAddress.id}
        onSelectAddress={(addr) => {
          setActiveAddress(addr);
          setSelectedDistrict(addr.district);
          showToast(`Dirección actualizada: ${addr.street}`);
        }}
        onAddAddress={(addr) => {
          setAddresses((prev) => [addr, ...prev]);
          setActiveAddress(addr);
          setSelectedDistrict(addr.district);
          showToast(`Dirección agregada: ${addr.street}`);
        }}
      />

      <LiveChatDrawer
        open={Boolean(chatSpecialist)}
        onClose={() => setChatSpecialist(null)}
        peerName={chatSpecialist?.shortName || ''}
        peerAvatar={chatSpecialist?.avatar || ''}
        peerSubtitle={`${chatSpecialist?.district || 'Lima'} • Especialista Verificada`}
        messages={chatSpecialist ? chatMessages[chatSpecialist.id] || [] : []}
        onSendMessage={handleSendChatMessage}
      />

      <ToastBanner message={toastMessage} />
    </>
  );
}
