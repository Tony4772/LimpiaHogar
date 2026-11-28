import React, { useState } from 'react';
import { Icon } from './Icon';
import { DISTRICTS } from '../data/mockData';
import { ClientAddress } from '../types';

interface AddressModalProps {
  open: boolean;
  onClose: () => void;
  addresses: ClientAddress[];
  activeAddressId: string;
  onSelectAddress: (addr: ClientAddress) => void;
  onAddAddress: (addr: ClientAddress) => void;
}

export const AddressModal: React.FC<AddressModalProps> = ({
  open,
  onClose,
  addresses,
  activeAddressId,
  onSelectAddress,
  onAddAddress,
}) => {
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState('');
  const [street, setStreet] = useState('');
  const [district, setDistrict] = useState('Miraflores');
  const [reference, setReference] = useState('');

  if (!open) return null;

  const handleSaveNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!street.trim()) return;
    const newAddr: ClientAddress = {
      id: `addr-${Date.now()}`,
      label: label.trim() || 'Mi dirección',
      street: street.trim(),
      district,
      reference: reference.trim() || 'Lima Metropolitana',
    };
    onAddAddress(newAddr);
    setAdding(false);
    setLabel('');
    setStreet('');
    setReference('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-on-surface">
            {adding ? 'Nueva dirección en Lima' : 'Elige tu dirección'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </div>

        {!adding ? (
          <>
            <div className="space-y-2.5 max-h-[55vh] overflow-y-auto">
              {addresses.map((addr) => {
                const active = addr.id === activeAddressId;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => {
                      onSelectAddress(addr);
                      onClose();
                    }}
                    className={`w-full p-3.5 rounded-xl text-left flex items-start justify-between gap-3 transition-all ${
                      active
                        ? 'bg-primary-fixed/35 ring-2 ring-primary/35'
                        : 'bg-surface-container-low hover:bg-surface-container'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <Icon
                        name="location_on"
                        className={`text-[20px] mt-0.5 shrink-0 ${
                          active ? 'text-primary' : 'text-secondary'
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-[13px] font-bold text-on-surface">{addr.label}</p>
                        <p className="text-[13px] text-on-surface truncate">{addr.street}</p>
                        <p className="text-[11px] text-on-surface-variant">
                          {addr.district}, Lima • {addr.reference}
                        </p>
                      </div>
                    </div>
                    {active && <Icon name="check_circle" filled className="text-primary text-[20px] shrink-0" />}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setAdding(true)}
              className="w-full h-12 rounded-xl bg-surface-container text-primary text-[14px] font-bold flex items-center justify-center gap-1.5 hover:bg-surface-container-high transition-colors"
            >
              <Icon name="add_location_alt" className="text-[20px]" />
              <span>Agregar nueva dirección</span>
            </button>
          </>
        ) : (
          <form onSubmit={handleSaveNew} className="space-y-3">
            <div>
              <label className="text-[12px] font-bold text-on-surface-variant block mb-1">
                Etiqueta (ej. Casa, Dpto)
              </label>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Departamento"
                className="w-full h-11 px-3 rounded-xl bg-surface-container-low text-[14px] outline-none"
              />
            </div>
            <div>
              <label className="text-[12px] font-bold text-on-surface-variant block mb-1">
                Dirección exacta
              </label>
              <input
                type="text"
                required
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="Av. Pardo y Aliaga 640, Dpto 304"
                className="w-full h-11 px-3 rounded-xl bg-surface-container-low text-[14px] outline-none"
              />
            </div>
            <div>
              <label className="text-[12px] font-bold text-on-surface-variant block mb-1">
                Distrito
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-surface-container-low text-[14px] outline-none"
              >
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[12px] font-bold text-on-surface-variant block mb-1">
                Referencia
              </label>
              <input
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="Cerca al parque..."
                className="w-full h-11 px-3 rounded-xl bg-surface-container-low text-[14px] outline-none"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setAdding(false)}
                className="flex-1 h-11 rounded-xl bg-surface-container text-on-surface text-[13px] font-semibold"
              >
                Volver
              </button>
              <button
                type="submit"
                className="flex-1 h-11 rounded-xl bg-primary text-on-primary text-[13px] font-bold"
              >
                Guardar dirección
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
