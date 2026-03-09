import React from 'react';
import { Anchor, User, MapPin, Maximize2 } from 'lucide-react';
import type { Concession, ConcessionStatus } from '../../types';

interface Props { concession: Concession }

const statusConfig: Record<ConcessionStatus, { label: string; color: string }> = {
    aprobada: { label: 'Aprobada', color: '#34d399' },
    en_tramite: { label: 'En Trámite', color: '#f59e0b' },
    caducada: { label: 'Caducada', color: '#f87171' },
};

export const ConcessionPopup: React.FC<Props> = ({ concession }) => {
    const s = statusConfig[concession.status];
    return (
        <div className="w-72 rounded-xl overflow-hidden" style={{
            background: 'rgba(6, 12, 22, 0.95)',
            border: '1px solid rgba(167, 139, 250, 0.3)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.7), 0 0 20px rgba(167,139,250,0.1)',
            backdropFilter: 'blur(16px)',
        }}>
            {/* Header */}
            <div className="px-4 py-3 flex items-start gap-3" style={{
                background: 'linear-gradient(135deg, rgba(167,139,250,0.15) 0%, rgba(167,139,250,0.05) 100%)',
                borderBottom: '1px solid rgba(167,139,250,0.15)',
            }}>
                <div className="rounded-lg p-2 mt-0.5" style={{ background: 'rgba(167,139,250,0.12)', border: '1px solid rgba(167,139,250,0.25)' }}>
                    <Anchor size={16} color="#a78bfa" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white leading-tight">{concession.name}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium" style={{ background: `${s.color}25`, color: s.color, border: `1px solid ${s.color}40` }}>
                        {s.label}
                    </span>
                </div>
            </div>

            {/* Details */}
            <div className="p-4 space-y-2.5">
                <DetailRow icon={<User size={12} color="rgba(150,180,220,0.6)" />} label="Titular" value={concession.owner} />
                <DetailRow icon={<MapPin size={12} color="rgba(150,180,220,0.6)" />} label="Uso" value={concession.purpose} />
                <DetailRow icon={<Maximize2 size={12} color="rgba(150,180,220,0.6)" />} label="Superficie" value={`${concession.area} ha`} />
            </div>

            <div className="px-4 pb-3">
                <p className="text-xs" style={{ color: 'rgba(100,140,180,0.4)' }}>Fuente: DIRECTEMAR · SS.FF.AA.</p>
            </div>
        </div>
    );
};

const DetailRow: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
    <div className="flex items-start gap-2">
        <span className="mt-0.5 shrink-0">{icon}</span>
        <span className="text-xs shrink-0" style={{ color: 'rgba(150,180,220,0.6)', minWidth: '52px' }}>{label}</span>
        <span className="text-xs text-white font-medium">{value}</span>
    </div>
);
