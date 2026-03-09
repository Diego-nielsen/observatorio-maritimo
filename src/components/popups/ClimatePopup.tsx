import React from 'react';
import {
    CloudRain, AlertTriangle, CheckCircle,
    Wind, Waves, Droplets, ArrowUpRight, RefreshCw,
} from 'lucide-react';
import type { ClimateZone } from '../../types';

interface Props { zone: ClimateZone }

const alertColors: Record<string, string> = {
    none: '#34d399',
    marejada: '#f59e0b',
    viento: '#60a5fa',
    lluvia: '#818cf8',
};


export const ClimatePopup: React.FC<Props> = ({ zone }) => {
    const color = alertColors[zone.alert];
    const isAlert = zone.alert !== 'none';
    const isLive = zone.source === 'live';

    // Format timestamp — show only HH:MM
    let timeLabel = '';
    try {
        const d = new Date(zone.timestamp);
        timeLabel = d.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
    } catch { /* ignore */ }

    return (
        <div className="w-72 rounded-xl overflow-hidden" style={{
            background: 'rgba(6, 12, 22, 0.97)',
            border: `1px solid ${color}55`,
            boxShadow: `0 16px 40px rgba(0,0,0,0.7), 0 0 20px ${color}22`,
            backdropFilter: 'blur(16px)',
        }}>
            {/* ── Header ── */}
            <div className="px-4 py-3 flex items-start gap-3" style={{
                background: `linear-gradient(135deg, ${color}18 0%, ${color}08 100%)`,
                borderBottom: `1px solid ${color}22`,
            }}>
                <div className="rounded-lg p-2 shrink-0" style={{
                    background: `${color}18`, border: `1px solid ${color}30`,
                }}>
                    {isAlert
                        ? <AlertTriangle size={16} color={color} />
                        : <CheckCircle size={16} color={color} />}
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white">{zone.name}</p>
                    <p className="text-xs mt-0.5 font-medium" style={{ color }}>{zone.alertLabel}</p>
                </div>
                {/* Live / fallback badge */}
                <div className="shrink-0 flex items-center gap-1 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{
                        background: isLive ? '#34d399' : '#f59e0b',
                        boxShadow: isLive ? '0 0 6px #34d399' : '0 0 6px #f59e0b',
                    }} />
                    <span className="text-xs" style={{ color: isLive ? '#34d399' : '#f59e0b' }}>
                        {isLive ? 'En vivo' : 'Demo'}
                    </span>
                </div>
            </div>

            {/* ── Temperatura – destacada ── */}
            <div className="px-4 pt-3 pb-2">
                <div className="flex items-end gap-3">
                    <span className="text-3xl font-bold text-white leading-none">
                        {zone.ambientTemp}°
                    </span>
                    <div className="flex flex-col text-xs pb-0.5" style={{ color: 'rgba(150,190,230,0.6)' }}>
                        <span>↑ {zone.tempMax}° máx</span>
                        <span>↓ {zone.tempMin}° mín</span>
                    </div>
                </div>
            </div>

            {/* ── Datos atmosféricos ── */}
            <div className="px-4 pb-2 grid grid-cols-2 gap-y-2 gap-x-3">
                <DataItem
                    icon={<Wind size={12} color="#60a5fa" />}
                    label="Viento"
                    value={`${zone.windSpeed} km/h`}
                    sub={`${zone.windDirectionLabel} (${zone.windDirection}°)`}
                />
                <DataItem
                    icon={<CloudRain size={12} color="#818cf8" />}
                    label="Precip. actual"
                    value={`${zone.precipitation} mm/h`}
                    sub={`${zone.precipitationDay} mm hoy`}
                />
                {zone.humidity !== undefined && (
                    <DataItem
                        icon={<Droplets size={12} color="#38bdf8" />}
                        label="Humedad"
                        value={`${zone.humidity}%`}
                    />
                )}
            </div>

            {/* ── Datos marinos (solo costeras) ── */}
            {zone.waveHeight !== undefined && (
                <>
                    <div className="mx-4 my-1" style={{ height: '1px', background: 'rgba(0,123,230,0.15)' }} />
                    <div className="px-4 pb-2">
                        <p className="text-xs font-semibold mb-1.5" style={{ color: 'rgba(0,200,255,0.5)' }}>
                            Estado del Mar
                        </p>
                        <div className="grid grid-cols-2 gap-y-2 gap-x-3">
                            <DataItem
                                icon={<Waves size={12} color="#00c8ff" />}
                                label="Ola sig."
                                value={`${zone.waveHeight.toFixed(2)} m`}
                                sub={zone.wavePeriod ? `T ${zone.wavePeriod.toFixed(1)} s` : undefined}
                            />
                            {zone.swellHeight !== undefined && (
                                <DataItem
                                    icon={<ArrowUpRight size={12} color="#a78bfa" />}
                                    label="Swell"
                                    value={`${zone.swellHeight.toFixed(2)} m`}
                                    sub={zone.waveDirection ? `Dir ${zone.waveDirection}°` : undefined}
                                />
                            )}
                        </div>
                    </div>
                </>
            )}

            {/* ── Footer ── */}
            <div className="px-4 py-2" style={{ borderTop: '1px solid rgba(0,123,230,0.12)' }}>
                <div className="flex items-center gap-1.5">
                    <RefreshCw size={10} color="rgba(100,140,180,0.4)" />
                    <p className="text-xs" style={{ color: 'rgba(100,140,180,0.4)' }}>
                        Open-Meteo · actualizado {timeLabel}
                    </p>
                </div>
            </div>
        </div>
    );
};

// ─── Mini data item ───────────────────────────────────────────────────────────
const DataItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    value: string;
    sub?: string;
}> = ({ icon, label, value, sub }) => (
    <div className="flex flex-col gap-0.5">
        <div className="flex items-center gap-1">
            {icon}
            <span className="text-xs" style={{ color: 'rgba(130,165,205,0.6)' }}>{label}</span>
        </div>
        <span className="text-xs font-semibold text-white pl-4">{value}</span>
        {sub && <span className="text-xs pl-4" style={{ color: 'rgba(120,155,195,0.5)' }}>{sub}</span>}
    </div>
);
