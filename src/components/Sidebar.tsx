import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Compass, Activity, Waves } from 'lucide-react';
import { LayerToggle } from './LayerToggle';
import { useLayerStore } from '../store/layerStore';
import { LAYER_CONFIGS, LAYER_ICONS } from '../config/layers';
import type { LayerId } from '../types';

const LAYER_IDS: LayerId[] = ['oceanography', 'climate', 'concessions', 'salmon'];

export const Sidebar: React.FC = () => {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside
            className="absolute top-0 left-0 bottom-0 z-[1000] flex flex-col transition-all duration-300 ease-in-out"
            style={{ width: collapsed ? '68px' : '292px' }}
        >
            <div
                className="flex flex-col h-full m-3 rounded-2xl overflow-hidden"
                style={{
                    background: 'rgba(6, 12, 22, 0.88)',
                    border: '1px solid rgba(0, 123, 230, 0.2)',
                    boxShadow: '0 8px 40px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.04)',
                    backdropFilter: 'blur(20px)',
                }}
            >
                {/* ── Header ───────────────────────────────────────── */}
                <div
                    className="flex items-center gap-3 px-4 py-4 shrink-0"
                    style={{ borderBottom: '1px solid rgba(0,123,230,0.15)' }}
                >
                    <div
                        className="rounded-xl p-2.5 shrink-0"
                        style={{
                            background: 'linear-gradient(135deg, rgba(0,123,230,0.3) 0%, rgba(0,200,255,0.2) 100%)',
                            border: '1px solid rgba(0,200,255,0.3)',
                            boxShadow: '0 0 16px rgba(0,200,255,0.2)',
                        }}
                    >
                        <Waves size={18} color="#00c8ff" />
                    </div>

                    {!collapsed && (
                        <div className="flex-1 min-w-0 animate-fade-in">
                            <h1 className="text-sm font-bold text-white leading-tight truncate">Observatorio</h1>
                            <p className="text-xs mt-0.5 truncate" style={{ color: 'rgba(100,180,240,0.7)' }}>
                                Marítimo y Acuícola
                            </p>
                        </div>
                    )}

                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-colors duration-200 hover:bg-white/10"
                        style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                        id="sidebar-collapse-btn"
                        aria-label={collapsed ? 'Expandir panel' : 'Colapsar panel'}
                    >
                        {collapsed
                            ? <ChevronRight size={14} color="rgba(150,200,240,0.7)" />
                            : <ChevronLeft size={14} color="rgba(150,200,240,0.7)" />
                        }
                    </button>
                </div>

                {/* ── Full view ────────────────────────────────────── */}
                {!collapsed && (
                    <>
                        <div className="px-4 pt-4 pb-2 shrink-0">
                            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(0,200,255,0.5)' }}>
                                Capas de Datos
                            </p>
                        </div>

                        <div className="px-3 flex flex-col gap-2 overflow-y-auto animate-slide-in">
                            {LAYER_IDS.map((id) => (
                                <LayerToggle key={id} id={id} />
                            ))}
                        </div>

                        <div className="mx-4 my-4 shrink-0" style={{ height: '1px', background: 'rgba(0,123,230,0.12)' }} />

                        <div className="px-4 pb-4 shrink-0">
                            <div
                                className="rounded-xl p-3"
                                style={{ background: 'rgba(0,200,255,0.04)', border: '1px solid rgba(0,200,255,0.1)' }}
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <Activity size={12} color="rgba(0,200,255,0.6)" />
                                    <p className="text-xs font-semibold" style={{ color: 'rgba(0,200,255,0.7)' }}>Estado del Sistema</p>
                                </div>
                                <div className="space-y-1.5">
                                    <StatusRow label="Oceanografía (CDOM)" status="mock" />
                                    <StatusRow label="Clima (Open-Meteo)" status="online" />
                                    <StatusRow label="Concesiones DIRECTEMAR" status="online" />
                                    <StatusRow label="SERNAPESCA" status="online" />
                                </div>
                            </div>
                        </div>

                        <div
                            className="px-4 py-3 mt-auto shrink-0"
                            style={{ borderTop: '1px solid rgba(0,123,230,0.12)' }}
                        >
                            <div className="flex items-center gap-2">
                                <Compass size={11} color="rgba(100,140,180,0.4)" />
                                <p className="text-xs truncate" style={{ color: 'rgba(100,140,180,0.4)' }}>Sur de Chile · WGS84</p>
                            </div>
                            <p className="text-xs mt-0.5" style={{ color: 'rgba(100,140,180,0.3)' }}>
                                {new Date().toLocaleDateString('es-CL', { dateStyle: 'long' })}
                            </p>
                        </div>
                    </>
                )}

                {/* ── Collapsed icon column ─────────────────────────── */}
                {collapsed && (
                    <div className="flex flex-col items-center gap-3 py-4 animate-fade-in">
                        {LAYER_IDS.map((id) => (
                            <CollapsedIcon key={id} layerId={id} />
                        ))}
                    </div>
                )}
            </div>
        </aside>
    );
};

/* ── Collapsed mini-button ───────────────────────────────────────────────── */
const CollapsedIcon: React.FC<{ layerId: LayerId }> = ({ layerId }) => {
    const active = useLayerStore((s) => s.activeLayers.has(layerId));
    const toggleLayer = useLayerStore((s) => s.toggleLayer);
    const config = LAYER_CONFIGS.find((l) => l.id === layerId)!;
    const Icon = LAYER_ICONS[layerId];

    return (
        <button
            onClick={() => toggleLayer(layerId)}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200"
            style={{
                background: active ? config.accentColor : 'rgba(255,255,255,0.04)',
                border: `1px solid ${active ? config.color + '55' : 'rgba(255,255,255,0.08)'}`,
            }}
            title={config.label}
            id={`layer-toggle-collapsed-${layerId}`}
        >
            <Icon size={16} style={{ color: active ? config.color : 'rgba(150,180,220,0.4)' }} />
        </button>
    );
};

/* ── Status row ──────────────────────────────────────────────────────────── */
const StatusRow: React.FC<{ label: string; status: 'online' | 'mock' | 'offline' }> = ({ label, status }) => {
    const colors = { online: '#34d399', mock: '#f59e0b', offline: '#f87171' };
    const labels = { online: 'En línea', mock: 'Datos demo', offline: 'Offline' };
    return (
        <div className="flex items-center justify-between gap-2">
            <span className="text-xs truncate" style={{ color: 'rgba(120,160,200,0.6)' }}>{label}</span>
            <div className="flex items-center gap-1 shrink-0">
                <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: colors[status], boxShadow: `0 0 4px ${colors[status]}` }}
                />
                <span className="text-xs font-medium" style={{ color: colors[status] }}>{labels[status]}</span>
            </div>
        </div>
    );
};
