import React, { useState } from 'react';
import { dataGlasses } from './dataGlasses';
import GlassesList from './GlassesList';
import ModelDisplay from './ModelDisplay';

const GlassesTryOn = () => {
    const [selectedGlasses, setSelectedGlasses] = useState(null);

    const handleSelectGlasses = (glasses) => {
        setSelectedGlasses(glasses);
    };

    return (
        <div 
            style={{
                // Full màn hình
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                width: '100vw',
                height: '100vh',
                backgroundImage: 'url(/glassesImage/79725e71c8ed633a2fc0e2d4d33debe6.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                backgroundRepeat: 'no-repeat',
                overflow: 'auto',
                padding: '20px'
            }}
        >
            {/* Overlay làm sáng nền */}
            <div 
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(255, 255, 255, 0.65)',
                    zIndex: 0,
                    pointerEvents: 'none'
                }}
            ></div>
            
            {/* Nội dung chính */}
            <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
                <h1 
                    style={{
                        textAlign: 'center',
                        color: '#333',
                        marginBottom: '30px',
                        fontSize: '2.5rem',
                        textShadow: '0 2px 4px rgba(255,255,255,0.9)'
                    }}
                >
                    👓 TRY GLASSES APP ONLINE
                </h1>
                
                <div 
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '30px',
                        alignItems: 'start'
                    }}
                >
                    <div>
                        <ModelDisplay selectedGlasses={selectedGlasses} />
                    </div>
                    
                    <div>
                        <GlassesList 
                            glassesList={dataGlasses}
                            selectedGlasses={selectedGlasses}
                            onSelectGlasses={handleSelectGlasses}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GlassesTryOn;