import React from 'react';
import { useLayerStore } from '../store/layerStore';
import { LAYER_CONFIGS, LAYER_ICONS } from '../config/layers';
import type { LayerId } from '../types';

interface Props {
    id: LayerId;
}

export const LayerToggle: React.FC<Props> = ({ id }) => {
    const { isLayerActive, toggleLayer } = useLayerStore();
    const active = isLayerActive(id);
    const config = LAYER_CONFIGS.find((l) => l.id === id)!;
    const Icon = LAYER_ICONS[id];

    return (
        <button
            onClick={() => toggleLayer(id)}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 group text-left"
            style={{
                background: active ? config.accentColor : 'rgba(255,255,255,0.03)',
                border: `1px solid ${active ? config.color + '55' : 'rgba(255,255,255,0.07)'}`,
            }}
            aria-pressed={active}
            id={`layer-toggle-${id}`}
        >
            {/* Icon */}
            <div
                className="rounded-lg p-2 transition-all duration-300 shrink-0"
                style={{
                    background: active ? `${config.color}22` : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${active ? config.color + '40' : 'rgba(255,255,255,0.08)'}`,
                }}
            >
                <Icon
                    size={15}
                    style={{ color: active ? config.color : 'rgba(150,180,220,0.5)', transition: 'color 0.3s' }}
                />
            </div>

            {/* Labels */}
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium transition-colors duration-300 truncate" style={{ color: active ? '#e2eaf5' : 'rgba(150, 180, 220, 0.65)' }}>
                    {config.label}
                </p>
                <p className="text-xs truncate mt-0.5" style={{ color: 'rgba(100,140,180,0.5)' }}>
                    {config.description}
                </p>
            </div>

            {/* Toggle pill */}
            <div
                className="shrink-0 w-9 h-5 rounded-full relative transition-all duration-300"
                style={{ background: active ? config.color : 'rgba(255,255,255,0.1)' }}
            >
                <div
                    className="absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300 shadow-sm"
                    style={{
                        background: active ? '#fff' : 'rgba(180,200,230,0.5)',
                        left: active ? 'calc(100% - 1.125rem)' : '0.125rem',
                    }}
                />
            </div>
        </button>
    );
};
