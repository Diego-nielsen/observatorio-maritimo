import { create } from 'zustand';
import type { LayerId } from '../types';

interface LayerState {
    activeLayers: Set<LayerId>;
    toggleLayer: (id: LayerId) => void;
    isLayerActive: (id: LayerId) => boolean;
}

export const useLayerStore = create<LayerState>((set, get) => ({
    activeLayers: new Set<LayerId>(['oceanography', 'salmon']),

    toggleLayer: (id: LayerId) =>
        set((state) => {
            const next = new Set(state.activeLayers);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return { activeLayers: next };
        }),

    isLayerActive: (id: LayerId) => get().activeLayers.has(id),
}));
