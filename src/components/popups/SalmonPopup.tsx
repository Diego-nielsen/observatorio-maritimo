import React from 'react';
import { Fish, Building2, Weight, AlertTriangle, CheckCircle, ShieldOff, Shield, Calendar } from 'lucide-react';
import type { SalmonCenter, SanitaryStatus } from '../../types';

interface Props { center: SalmonCenter }

const sanitaryConfig: Record<SanitaryStatus, { label: string; color: string; Icon: React.ElementType }> = {
    'Sin alertas': { label: 'Sin Alertas', color: '#34d399', Icon: CheckCircle },
    'Alerta ISA': { label: 'Alerta ISA', color: '#f59e0b', Icon: AlertTriangle },
    'Alerta BKD': { label: 'Alerta BKD', color: '#fb923c', Icon: AlertTriangle },
    'Cuarentena': { label: 'Cuarentena', color: '#f87171', Icon: ShieldOff },
};

const speciesColor: Record<string, string> = {
    'Salmón del Atlántico': '#60a5fa',
    'Coho': '#34d399',
    'Trucha Arcoíris': '#f472b6',
};

export const SalmonPopup: React.FC<Props> = ({ center }) => {
    const san = sanitaryConfig[center.sanitaryStatus];
    const SanIcon = san.Icon;
    const spColor = speciesColor[center.species] || '#94a3b8';

    return (
        <div className="w-72 rounded-xl overflow-hidden" style={{
            background: 'rgba(6, 12, 22, 0.95)',
            border: '1px solid rgba(52, 211, 153, 0.3)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.7), 0 0 20px rgba(52,211,153,0.1)',
            backdropFilter: 'blur(16px)',
        }}>
            {/* Header */}
            <div className="px-4 py-3 flex items-start gap-3" style={{
                background: 'linear-gradient(135deg, rgba(52,211,153,0.15) 0%, rgba(52,211,153,0.05) 100%)',
                borderBottom: '1px solid rgba(52,211,153,0.15)',
            }}>
                <div className="rounded-lg p-2 mt-0.5" style={{ background: 'rgba(52,211,153,0.12)', border: '1px solid rgba(52,211,153,0.25)' }}>
                    <Fish size={16} color="#34d399" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white leading-tight">{center.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: 'rgba(100,200,160,0.7)' }}>{center.region}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                    <SanIcon size={12} color={san.color} />
                    <span className="text-xs font-medium" style={{ color: san.color }}>{san.label}</span>
                </div>
            </div>

            {/* Species badge */}
            <div className="px-4 pt-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: `${spColor}18`, color: spColor, border: `1px solid ${spColor}35` }}>
                    <Fish size={10} />
                    {center.species}
                </span>
            </div>

            {/* Metrics */}
            <div className="p-4 grid grid-cols-2 gap-3">
                <Metric icon={<Weight size={13} color="#f59e0b" />} label="Biomasa" value={`${center.biomass.toLocaleString('es-CL')} t`} accent="#f59e0b" />
                <Metric icon={<Fish size={13} color="#60a5fa" />} label="N° Peces" value={center.fish.toLocaleString('es-CL')} accent="#60a5fa" />
            </div>

            <div className="px-4 pb-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                    <Building2 size={10} color="rgba(100,140,180,0.5)" />
                    <span className="text-xs" style={{ color: 'rgba(100,140,180,0.5)' }}>{center.company}</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Calendar size={10} color="rgba(100,140,180,0.4)" />
                    <span className="text-xs" style={{ color: 'rgba(100,140,180,0.4)' }}>{center.lastInspection}</span>
                </div>
            </div>
            <div className="px-4 pb-3">
                <p className="text-xs" style={{ color: 'rgba(100,140,180,0.4)' }}>Fuente: SERNAPESCA</p>
            </div>
        </div>
    );
};

const Metric: React.FC<{ icon: React.ReactNode; label: string; value: string; accent: string }> = ({ icon, label, value, accent }) => (
    <div className="rounded-lg px-3 py-2" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-1.5 mb-1">
            {icon}
            <span className="text-xs" style={{ color: 'rgba(150,180,220,0.7)' }}>{label}</span>
        </div>
        <p className="text-sm font-semibold" style={{ color: accent }}>{value}</p>
    </div>
);
