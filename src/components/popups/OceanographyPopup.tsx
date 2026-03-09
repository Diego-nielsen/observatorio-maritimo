import React from 'react';
import { Thermometer, Wind, Waves, Droplets, Clock, CheckCircle, AlertTriangle, WifiOff } from 'lucide-react';
import type { BuoyStation } from '../../types';

interface Props { station: BuoyStation }

const statusMap = {
    operational: { icon: CheckCircle, label: 'Operacional', color: '#34d399' },
    warning: { icon: AlertTriangle, label: 'Alerta', color: '#f59e0b' },
    offline: { icon: WifiOff, label: 'Fuera de línea', color: '#f87171' },
};

export const OceanographyPopup: React.FC<Props> = ({ station }) => {
    const s = statusMap[station.status];
    const StatusIcon = s.icon;
    return (
        <div className="w-72 rounded-xl overflow-hidden" style={{
            background: 'rgba(6, 12, 22, 0.95)',
            border: '1px solid rgba(0, 200, 255, 0.3)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.7), 0 0 20px rgba(0,200,255,0.1)',
            backdropFilter: 'blur(16px)',
        }}>
            {/* Header */}
            <div className="px-4 py-3 flex items-center gap-3" style={{
                background: 'linear-gradient(135deg, rgba(0,200,255,0.15) 0%, rgba(0,123,230,0.08) 100%)',
                borderBottom: '1px solid rgba(0,200,255,0.15)',
            }}>
                <div className="rounded-lg p-2" style={{ background: 'rgba(0,200,255,0.12)', border: '1px solid rgba(0,200,255,0.25)' }}>
                    <Waves size={16} color="#00c8ff" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{station.name}</p>
                    <p className="text-xs" style={{ color: 'rgba(100,180,240,0.7)' }}>ID: {station.id}</p>
                </div>
                <div className="flex items-center gap-1">
                    <StatusIcon size={12} color={s.color} />
                    <span className="text-xs font-medium" style={{ color: s.color }}>{s.label}</span>
                </div>
            </div>

            {/* Metrics grid */}
            <div className="p-4 grid grid-cols-2 gap-3">
                <Metric icon={<Thermometer size={13} color="#f97316" />} label="Temp. Agua" value={`${station.waterTemp}°C`} accent="#f97316" />
                <Metric icon={<Wind size={13} color="#60a5fa" />} label="Viento" value={`${station.windSpeed} km/h ${station.windDir}`} accent="#60a5fa" />
                <Metric icon={<Waves size={13} color="#00c8ff" />} label="Ola" value={`${station.waveHeight} m`} accent="#00c8ff" />
                <Metric icon={<Droplets size={13} color="#818cf8" />} label="Salinidad" value={`${station.salinity} PSU`} accent="#818cf8" />
            </div>

            {/* Timestamp */}
            <div className="px-4 pb-3 flex items-center gap-1.5">
                <Clock size={10} color="rgba(100,140,180,0.5)" />
                <p className="text-xs" style={{ color: 'rgba(100,140,180,0.5)' }}>
                    {new Date(station.timestamp).toLocaleString('es-CL', { dateStyle: 'short', timeStyle: 'short' })}
                </p>
                <span className="ml-auto text-xs" style={{ color: 'rgba(100,140,180,0.4)' }}>Fuente: CDOM.cl</span>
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
