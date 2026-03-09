import React from 'react';
import { MapComponent } from './components/MapComponent';
import { Sidebar } from './components/Sidebar';

const App: React.FC = () => {
    return (
        <div className="relative w-full h-full overflow-hidden" style={{ background: '#020810' }}>
            {/* Full-screen map */}
            <MapComponent />

            {/* Floating sidebar overlay */}
            <Sidebar />

            {/* Top header bar */}
            <header
                className="absolute top-0 left-0 right-0 z-[999] flex items-center justify-between px-6 py-2 pointer-events-none"
                style={{ background: 'linear-gradient(180deg, rgba(2,8,16,0.85) 0%, rgba(2,8,16,0) 100%)' }}
            >
                {/* Left spacer matching sidebar width */}
                <div style={{ width: '292px' }} />

                {/* Center title */}
                <div className="text-center">
                    <h2 className="text-sm font-semibold tracking-wide" style={{ color: 'rgba(180,210,240,0.7)' }}>
                        Observatorio Marítimo y Acuícola — Sur de Chile
                    </h2>
                </div>

                {/* Right: coords or extras */}
                <div className="text-xs text-right" style={{ color: 'rgba(100,140,180,0.5)', minWidth: '180px' }}>
                    Patagonia · Canales y Fiordos
                </div>
            </header>
        </div>
    );
};

export default App;
