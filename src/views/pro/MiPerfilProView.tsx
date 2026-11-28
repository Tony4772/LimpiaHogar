import React, { useState } from 'react';
import { Icon } from '../../components/Icon';
import { SmartImage } from '../../components/SmartImage';
import { DISTRICTS, IMAGES } from '../../data/mockData';

interface MiPerfilProViewProps {
  onSwitchToClient: () => void;
  onShowToast: (msg: string) => void;
}

export const MiPerfilProView: React.FC<MiPerfilProViewProps> = ({
  onSwitchToClient,
  onShowToast,
}) => {
  const [hourlyRate, setHourlyRate] = useState(24);
  const [coveredZones, setCoveredZones] = useState<string[]>([
    'Miraflores',
    'San Isidro',
    'Santiago de Surco',
    'San Borja',
  ]);
  const [acceptsPets, setAcceptsPets] = useState(true);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [idCardModalOpen, setIdCardModalOpen] = useState(false);

  const toggleZone = (zone: string) => {
    setCoveredZones((prev) =>
      prev.includes(zone) ? prev.filter((z) => z !== zone) : [...prev, zone]
    );
  };

  return (
    <div className="flex flex-col w-full px-4 lg:px-6 pt-4 pb-12 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Profile Hero + Performance + Work Preferences */}
        <div className="lg:col-span-6 space-y-5">
          {/* Profile Header Hero Card */}
          <section className="bg-surface-container-lowest rounded-2xl p-4 shadow-md flex flex-col gap-4 relative overflow-hidden">
            <div className="absolute -right-12 -top-12 w-36 h-36 bg-primary-fixed/20 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-start gap-4 relative z-10">
              <div className="relative shrink-0">
                <SmartImage
                  src={IMAGES.rosa}
                  alt="Rosa Huamán Sánchez"
                  className="w-20 h-20 rounded-full object-cover shadow-sm bg-surface-container"
                />
                <span
                  className="absolute bottom-0 right-0 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-on-primary shadow-sm"
                  title="Especialista Verificada"
                >
                  <Icon name="verified" filled className="text-[14px]" />
                </span>
              </div>

              <div className="flex flex-col min-w-0 flex-1">
                <h1 className="text-[18px] font-bold text-on-surface truncate">
                  Rosa Huamán Sánchez
                </h1>
                <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                  <span className="inline-flex items-center gap-1 bg-tertiary-fixed text-on-tertiary-fixed px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                    <Icon name="military_tech" filled className="text-[13px]" />
                    Nivel Oro
                  </span>
                  <span className="inline-flex items-center gap-1 bg-primary-fixed-dim/40 text-on-primary-fixed-variant px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                    <Icon name="check_circle" filled className="text-[13px]" />
                    Verificada
                  </span>
                </div>

                <div className="mt-2.5 flex items-baseline gap-1.5">
                  <span className="text-[11px] font-semibold text-on-surface-variant">
                    Tarifa configurada:
                  </span>
                  <span className="text-[24px] font-extrabold text-primary leading-none tabular-nums">
                    S/ {hourlyRate}
                  </span>
                  <span className="text-[12px] text-on-surface-variant">/ hora</span>
                </div>
              </div>
            </div>

            {/* Trust Metrics Strip */}
            <div className="grid grid-cols-2 gap-2 bg-surface-container-low rounded-xl p-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed shrink-0">
                  <Icon name="star" filled className="text-[18px]" />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="text-[14px] text-on-surface font-bold leading-tight tabular-nums">
                    4.98 ★
                  </span>
                  <span className="text-[12px] text-on-surface-variant truncate">
                    184 servicios
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                  <Icon name="timer" className="text-[18px]" />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="text-[14px] text-primary font-bold leading-tight tabular-nums">
                    100%
                  </span>
                  <span className="text-[12px] text-on-surface-variant truncate">Puntualidad</span>
                </div>
              </div>
            </div>
          </section>

          {/* Performance Stats */}
          <section>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-[13px] font-bold text-on-surface uppercase tracking-wider">
                Desempeño Acumulado
              </h2>
              <span className="text-[11px] text-primary font-bold flex items-center gap-1">
                <Icon name="insights" className="text-[14px]" />
                Actualizado hoy
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="bg-surface-container-lowest p-3.5 rounded-2xl shadow-sm flex flex-col items-center text-center">
                <span className="text-[20px] text-primary font-bold leading-tight tabular-nums">
                  184
                </span>
                <span className="text-[11px] font-semibold text-on-surface-variant mt-1 leading-tight">
                  Hogares atendidos
                </span>
              </div>
              <div className="bg-surface-container-lowest p-3.5 rounded-2xl shadow-sm flex flex-col items-center text-center">
                <span className="text-[20px] text-tertiary-container font-bold leading-tight tabular-nums">
                  98%
                </span>
                <span className="text-[11px] font-semibold text-on-surface-variant mt-1 leading-tight">
                  Clientes recurrentes
                </span>
              </div>
              <div className="bg-surface-container-lowest p-3.5 rounded-2xl shadow-sm flex flex-col items-center text-center">
                <span className="text-[20px] text-primary-container font-bold leading-tight tabular-nums">
                  0
                </span>
                <span className="text-[11px] font-semibold text-on-surface-variant mt-1 leading-tight">
                  Reportes de incidentes
                </span>
              </div>
            </div>
          </section>

          {/* Preferences & Work Zone */}
          <section className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm flex flex-col gap-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon name="tune" className="text-primary text-[20px]" />
                <h2 className="text-[18px] font-semibold text-on-surface">
                  Preferencias de Trabajo
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditModalOpen(true)}
                className="text-primary text-[12px] font-bold flex items-center gap-1 hover:underline px-2 py-1"
              >
                <Icon name="edit" className="text-[16px]" />
                <span>Editar</span>
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-on-surface-variant">
                Zonas de cobertura preferidas:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {coveredZones.map((zone) => (
                  <span
                    key={zone}
                    className="bg-surface-container text-on-surface px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1"
                  >
                    <Icon name="location_on" className="text-[13px] text-primary" />
                    {zone}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="bg-surface-container-low p-3 rounded-xl flex items-center gap-2">
                <Icon name="calendar_month" className="text-primary text-[20px]" />
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] font-bold text-on-surface-variant">
                    Disponibilidad
                  </span>
                  <span className="text-[12px] text-on-surface font-bold truncate">
                    Lunes a Sábado
                  </span>
                </div>
              </div>
              <div className="bg-surface-container-low p-3 rounded-xl flex items-center gap-2">
                <Icon name="pets" className="text-primary text-[20px]" />
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] font-bold text-on-surface-variant">
                    Con mascotas
                  </span>
                  <span className="text-[12px] text-on-surface font-bold">
                    {acceptsPets ? 'Acepta (Sí)' : 'Solo sin mascotas'}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Credentials, Reviews, Digital ID, Switch Mode */}
        <div className="lg:col-span-6 space-y-5">
          {/* Validated Credentials Section */}
          <section>
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <Icon name="verified_user" filled className="text-primary text-[20px]" />
                <h2 className="text-[18px] font-semibold text-on-surface">
                  Certificaciones y Documentos
                </h2>
              </div>
              <span className="text-[11px] bg-primary-fixed text-on-primary-fixed px-2.5 py-0.5 rounded-full font-bold">
                4/4 Activos
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {[
                {
                  icon: 'badge',
                  iconBg: 'bg-primary-fixed/40 text-primary',
                  title: 'DNI Verificado RENIEC',
                  badge: 'Aprobado',
                  desc: 'Biometría facial confirmada con firma electrónica. Documento vigente.',
                },
                {
                  icon: 'gavel',
                  iconBg: 'bg-primary-fixed/40 text-primary',
                  title: 'Antecedentes PNP y Judiciales',
                  badge: 'Vigente',
                  desc: 'Renovación semestral automatizada. Registro limpio y sin observaciones.',
                },
                {
                  icon: 'school',
                  iconBg: 'bg-tertiary-fixed text-on-tertiary-fixed',
                  title: 'Capacitación LimpiaHogar Pro',
                  badge: 'Aprobado',
                  desc: 'Manejo de productos ecológicos, desinfección segura y etiqueta de atención.',
                },
                {
                  icon: 'health_and_safety',
                  iconBg: 'bg-secondary-fixed text-on-secondary-fixed',
                  title: 'Salud Ocupacional',
                  badge: 'Apto',
                  desc: 'Evaluación médica preventiva y esquema de vacunación al día.',
                },
              ].map((doc) => (
                <div
                  key={doc.title}
                  className="bg-surface-container-lowest p-3.5 rounded-2xl shadow-sm flex items-start gap-3"
                >
                  <div
                    className={`w-10 h-10 rounded-xl ${doc.iconBg} flex items-center justify-center shrink-0`}
                  >
                    <Icon name={doc.icon} className="text-[22px]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[14px] text-on-surface font-bold truncate">
                        {doc.title}
                      </h3>
                      <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">
                        {doc.badge}
                      </span>
                    </div>
                    <p className="text-[12px] text-on-surface-variant mt-0.5">{doc.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Client Reviews Section */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon name="reviews" className="text-tertiary-container text-[20px]" />
                <h2 className="text-[18px] font-semibold text-on-surface">
                  Reseñas de Clientes
                </h2>
              </div>
              <span className="text-[12px] text-primary font-bold">142 verificadas</span>
            </div>

            <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container font-bold flex items-center justify-center text-[12px]">
                    CV
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[13px] text-on-surface font-bold">Claudia V.</span>
                    <span className="text-[11px] text-on-surface-variant">
                      Miraflores • Hace 2 días
                    </span>
                  </div>
                </div>
                <div className="flex items-center text-tertiary-container">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Icon key={i} name="star" filled className="text-[16px]" />
                  ))}
                </div>
              </div>
              <p className="text-[13px] text-on-surface italic">
                “Doña Rosa fue impecable y súper puntual. Cuidó cada detalle en mi sala y cocina con
                mucha delicadeza. Muy confiable, sin duda la vuelvo a contratar.”
              </p>
            </div>

            <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface font-bold flex items-center justify-center text-[12px]">
                    MR
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[13px] text-on-surface font-bold">Manuel R.</span>
                    <span className="text-[11px] text-on-surface-variant">
                      San Isidro • La semana pasada
                    </span>
                  </div>
                </div>
                <div className="flex items-center text-tertiary-container">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Icon key={i} name="star" filled className="text-[16px]" />
                  ))}
                </div>
              </div>
              <p className="text-[13px] text-on-surface italic">
                “Trato muy amable y respetuoso. Mis perritos estuvieron súper tranquilos con ella.
                Trabajo 10/10.”
              </p>
            </div>
          </section>

          {/* Action Dock */}
          <section className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setIdCardModalOpen(true);
                onShowToast('Carné digital generado con código QR de verificación.');
              }}
              className="w-full min-h-[52px] bg-primary text-on-primary rounded-xl text-[14px] font-bold flex items-center justify-center gap-2 shadow-md hover:bg-primary-container transition-colors"
            >
              <Icon name="download_for_offline" className="text-[20px]" />
              <span>Descargar carné digital oficial</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onShowToast('Línea directa Defensoría de la Especialista disponible 24/7.')
              }
              className="bg-surface-container-low p-3.5 rounded-xl flex items-center justify-between text-on-surface hover:bg-surface-container transition-colors text-left"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">
                  <Icon name="support_agent" className="text-[20px]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[13px] font-bold text-on-surface">
                    Soporte y Defensoría de la Especialista
                  </span>
                  <span className="text-[12px] text-on-surface-variant">
                    Línea directa 24/7 y asesoría legal
                  </span>
                </div>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant text-[20px]" />
            </button>

            <button
              type="button"
              onClick={onSwitchToClient}
              className="w-full min-h-[46px] bg-surface-container-lowest border border-outline-variant/40 text-on-surface rounded-xl text-[13px] font-bold flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors"
            >
              <Icon name="swap_horiz" className="text-primary text-[20px]" />
              <span>Volver a Modo Cliente (Mariana)</span>
            </button>
          </section>
        </div>
      </div>

      {/* Edit Preferences Modal */}
      {editModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setEditModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-on-surface">
                Editar preferencias de trabajo
              </h3>
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[12px] font-bold text-on-surface-variant block mb-1.5">
                  Tarifa por hora (S/)
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setHourlyRate((r) => Math.max(18, r - 1))}
                    className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center"
                  >
                    <Icon name="remove" />
                  </button>
                  <span className="text-[22px] font-extrabold text-primary tabular-nums">
                    S/ {hourlyRate}
                  </span>
                  <button
                    type="button"
                    onClick={() => setHourlyRate((r) => Math.min(45, r + 1))}
                    className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center"
                  >
                    <Icon name="add" />
                  </button>
                </div>
              </div>

              <div>
                <span className="text-[12px] font-bold text-on-surface-variant block mb-1.5">
                  Distritos de cobertura
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {DISTRICTS.map((d) => {
                    const active = coveredZones.includes(d);
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => toggleZone(d)}
                        className={`px-3 py-1.5 rounded-full text-[12px] font-semibold ${
                          active
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low cursor-pointer">
                <span className="text-[13px] font-semibold text-on-surface">
                  Aceptar hogares con mascotas
                </span>
                <input
                  type="checkbox"
                  checked={acceptsPets}
                  onChange={(e) => setAcceptsPets(e.target.checked)}
                  className="w-5 h-5 accent-primary"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={() => {
                setEditModalOpen(false);
                onShowToast('Preferencias actualizadas correctamente.');
              }}
              className="w-full h-12 rounded-xl bg-primary text-on-primary text-[14px] font-bold"
            >
              Guardar cambios
            </button>
          </div>
        </div>
      )}

      {/* Digital ID Card Modal */}
      {idCardModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIdCardModalOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-br from-primary to-primary-container p-5 text-on-primary text-center space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-white/20 px-2.5 py-0.5 rounded-full">
                Carné Digital Oficial LimpiaHogar Pro
              </span>
              <div className="pt-2">
                <SmartImage
                  src={IMAGES.rosa}
                  alt="Rosa Huamán"
                  className="w-20 h-20 rounded-full object-cover mx-auto ring-4 ring-white/30"
                />
              </div>
              <h3 className="text-[18px] font-bold">Rosa Huamán Sánchez</h3>
              <p className="text-[12px] text-primary-fixed font-semibold">
                ID Acreditación: LH-PRO-48291 • RENIEC & PNP OK
              </p>
            </div>
            <div className="p-5 flex flex-col items-center space-y-3 text-center">
              <div className="w-32 h-32 rounded-2xl bg-surface-container-low flex flex-col items-center justify-center border border-outline-variant/30">
                <Icon name="qr_code_2" className="text-[84px] text-on-surface" />
              </div>
              <p className="text-[12px] text-on-surface-variant">
                Presenta este código QR en portería o conserjería para verificar tu identidad en
                tiempo real.
              </p>
              <button
                type="button"
                onClick={() => setIdCardModalOpen(false)}
                className="w-full h-11 rounded-xl bg-primary text-on-primary text-[14px] font-bold"
              >
                Cerrar carné
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
