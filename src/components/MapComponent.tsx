import React, { useEffect, useState } from 'react';
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    CircleMarker,
    Polygon,
    useMap,
} from 'react-leaflet';
import L from 'leaflet';
import { useLayerStore } from '../store/layerStore';
import {
    fetchOceanographyData,
    fetchClimateData,
    fetchConcessionsData,
    fetchSalmonData,
} from '../api/mapData';
import type { BuoyStation, ClimateZone, Concession, SalmonCenter } from '../types';
import { OceanographyPopup } from './popups/OceanographyPopup';
import { ClimatePopup } from './popups/ClimatePopup';
import { ConcessionPopup } from './popups/ConcessionPopup';
import { SalmonPopup } from './popups/SalmonPopup';

// ─── Custom marker factory ────────────────────────────────────────────────────

function buoyIcon(status: BuoyStation['status']) {
    const colors = { operational: '#00c8ff', warning: '#f59e0b', offline: '#f87171' };
    const c = colors[status];
    return L.divIcon({
        className: '',
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        html: `
      <div style="
        width:28px; height:28px; border-radius:50%;
        background:${c}22; border:2px solid ${c};
        display:flex; align-items:center; justify-content:center;
        box-shadow: 0 0 12px ${c}88, 0 0 4px ${c};
        animation: markerPulse 2.5s ease-in-out infinite;
      ">
        <div style="width:10px;height:10px;border-radius:50%;background:${c};"></div>
      </div>`,
    });
}

function salmonIcon(sanitary: SalmonCenter['sanitaryStatus'], biomass: number) {
    const colors: Record<string, string> = {
        'Sin alertas': '#34d399',
        'Alerta ISA': '#f59e0b',
        'Alerta BKD': '#fb923c',
        'Cuarentena': '#f87171',
    };
    const c = colors[sanitary] ?? '#94a3b8';
    const r = Math.min(Math.max(10, Math.sqrt(biomass / 30)), 26);
    const d = r * 2;
    return L.divIcon({
        className: '',
        iconSize: [d, d],
        iconAnchor: [r, r],
        html: `
      <div style="
        width:${d}px; height:${d}px; border-radius:50%;
        background:${c}28; border:2px solid ${c}cc;
        display:flex; align-items:center; justify-content:center;
        box-shadow: 0 0 10px ${c}66;
      ">
        <div style="width:${r * 0.5}px;height:${r * 0.5}px;border-radius:50%;background:${c};"></div>
      </div>`,
    });
}

// ─── Concession polygon colours ───────────────────────────────────────────────

const concessionStyle: Record<string, { color: string; fillColor: string }> = {
    aprobada: { color: '#a78bfa', fillColor: '#a78bfa' },
    en_tramite: { color: '#f59e0b', fillColor: '#f59e0b' },
    caducada: { color: '#f87171', fillColor: '#f87171' },
};

// ─── Fit bounds helper ────────────────────────────────────────────────────────

const FitBounds: React.FC = () => {
    const map = useMap();
    useEffect(() => {
        // South-central Chile overview: from Puerto Montt to Tierra del Fuego
        map.fitBounds([[-41.2, -75.5], [-55.5, -66.5]]);
    }, [map]);
    return null;
};

// ─── Loading overlay ──────────────────────────────────────────────────────────

const LoadingChip: React.FC<{ visible: boolean }> = ({ visible }) => (
    visible ? (
        <div
            className="absolute top-4 right-4 z-[1001] flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{
                background: 'rgba(6,12,22,0.9)',
                border: '1px solid rgba(0,200,255,0.25)',
                backdropFilter: 'blur(12px)',
            }}
        >
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse-slow" />
            <span className="text-xs text-cyan-300 font-medium">Cargando datos…</span>
        </div>
    ) : null
);

// ─── Main map component ───────────────────────────────────────────────────────

export const MapComponent: React.FC = () => {
    const activeLayers = useLayerStore((s) => s.activeLayers);

    const [buoys, setBuoys] = useState<BuoyStation[]>([]);
    const [climate, setClimate] = useState<ClimateZone[]>([]);
    const [concessions, setCons] = useState<Concession[]>([]);
    const [salmon, setSalmon] = useState<SalmonCenter[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        Promise.all([
            fetchOceanographyData(),
            fetchClimateData(),
            fetchConcessionsData(),
            fetchSalmonData(),
        ]).then(([b, cl, co, sa]) => {
            setBuoys(b);
            setClimate(cl);
            setCons(co);
            setSalmon(sa);
            setLoading(false);
        });
    }, []);

    return (
        <div className="relative w-full h-full">
            <LoadingChip visible={loading} />
            <MapContainer
                center={[-46.0, -72.5]}
                zoom={6}
                style={{ width: '100%', height: '100%' }}
                zoomControl
                attributionControl
            >
                {/* Dark basemap — Stadia Dark Matter */}
                <TileLayer
                    url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://stadiamaps.com/">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    maxZoom={18}
                />

                <FitBounds />

                {/* ── Layer 1: Oceanography / Buoys ──────────────── */}
                {activeLayers.has('oceanography') && buoys.map((b) => (
                    <Marker key={b.id} position={[b.lat, b.lng]} icon={buoyIcon(b.status)}>
                        <Popup minWidth={288} maxWidth={320}>
                            <OceanographyPopup station={b} />
                        </Popup>
                    </Marker>
                ))}

                {/* ── Layer 2: Climate zones ───────────────────────── */}
                {activeLayers.has('climate') && climate.map((z) => {
                    const alertColors: Record<string, string> = {
                        none: '#34d399',
                        marejada: '#f59e0b',
                        viento: '#60a5fa',
                        lluvia: '#818cf8',
                    };
                    const c = alertColors[z.alert] ?? '#94a3b8';
                    return (
                        <CircleMarker
                            key={z.id}
                            center={[z.lat, z.lng]}
                            radius={z.alert === 'none' ? 18 : 26}
                            pathOptions={{
                                color: c,
                                fillColor: c,
                                fillOpacity: z.alert === 'none' ? 0.12 : 0.22,
                                weight: z.alert === 'none' ? 1 : 2,
                                dashArray: z.alert !== 'none' ? '4,4' : undefined,
                            }}
                        >
                            <Popup minWidth={256} maxWidth={280}>
                                <ClimatePopup zone={z} />
                            </Popup>
                        </CircleMarker>
                    );
                })}

                {/* ── Layer 3: Maritime Concessions ─────────────────── */}
                {activeLayers.has('concessions') && concessions.map((c) => {
                    const style = concessionStyle[c.status];
                    return (
                        <Polygon
                            key={c.id}
                            positions={c.coordinates.map(([lat, lng]) => [lat, lng] as [number, number])}
                            pathOptions={{
                                color: style.color,
                                fillColor: style.fillColor,
                                fillOpacity: 0.18,
                                weight: 2,
                            }}
                        >
                            <Popup minWidth={288} maxWidth={320}>
                                <ConcessionPopup concession={c} />
                            </Popup>
                        </Polygon>
                    );
                })}

                {/* ── Layer 4: Salmon Production ────────────────────── */}
                {activeLayers.has('salmon') && salmon.map((s) => (
                    <Marker key={s.id} position={[s.lat, s.lng]} icon={salmonIcon(s.sanitaryStatus, s.biomass)}>
                        <Popup minWidth={288} maxWidth={320}>
                            <SalmonPopup center={s} />
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};
