import type { LayerConfig } from '../types';
import {
    Waves,
    CloudRain,
    Anchor,
    Fish,
} from 'lucide-react';

export const LAYER_CONFIGS: LayerConfig[] = [
    {
        id: 'oceanography',
        label: 'Oceanografía',
        description: 'Boyas y estaciones CDOM',
        color: '#00c8ff',
        accentColor: 'rgba(0, 200, 255, 0.18)',
    },
    {
        id: 'climate',
        label: 'Clima Regional',
        description: 'Zonas ARClim / alertas',
        color: '#f59e0b',
        accentColor: 'rgba(245, 158, 11, 0.18)',
    },
    {
        id: 'concessions',
        label: 'Concesiones Marítimas',
        description: 'Polígonos DIRECTEMAR',
        color: '#a78bfa',
        accentColor: 'rgba(167, 139, 250, 0.18)',
    },
    {
        id: 'salmon',
        label: 'Producción Salmonera',
        description: 'Centros SERNAPESCA',
        color: '#34d399',
        accentColor: 'rgba(52, 211, 153, 0.18)',
    },
];

export const LAYER_ICONS = {
    oceanography: Waves,
    climate: CloudRain,
    concessions: Anchor,
    salmon: Fish,
};
