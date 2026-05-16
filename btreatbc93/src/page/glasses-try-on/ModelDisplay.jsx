import React from 'react';

const ModelDisplay = ({ selectedGlasses }) => {
    return (
        <div 
            style={{
                position: 'relative',
                width: '100%',
                maxWidth: '500px',
                margin: '0 auto',
                backgroundColor: '#f5f5f5',
                borderRadius: '10px',
                overflow: 'hidden',
                minHeight: '500px'
            }}
        >
            {/* 1. Ảnh nền (optional) */}
            <img 
                src="/glassesImage/background.jpg" 
                alt="Background"
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    zIndex: 0
                }}
            />
            
            {/* 2. Ảnh người mẫu */}
            <img 
                src="/glassesImage/model.jpg" 
                alt="Model"
                style={{
                    position: 'relative',
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    zIndex: 1
                }}
            />
            
            {/* 3. Kính được chọn - overlay lên mặt người mẫu (CHỈ 1 BLOCK NÀY) */}
            {selectedGlasses && (
                    <img 
                        src={`/glassesImage/${selectedGlasses.url}`}
                        alt={selectedGlasses.name}
                        style={{
                            position: 'absolute',
                            top: '34%',         
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '55%',         
                            maxWidth: '300px',    
                            height: 'auto',
                            zIndex: 10,
                            pointerEvents: 'none',
                            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))',
                            transition: 'all 0.3s ease'
                        }}
                    />
                )}
                            
            {/* 4. Thông tin kính */}
            {selectedGlasses && (
                <div 
                    style={{
                        position: 'absolute',
                        bottom: '0',
                        left: '0',
                        right: '0',
                        backgroundColor: 'rgba(0, 0, 0, 0.85)',
                        color: 'white',
                        padding: '20px',
                        textAlign: 'center',
                        zIndex: 20
                    }}
                >
                    <h3 style={{ margin: '0 0 10px', fontSize: '24px' }}>
                        {selectedGlasses.name}
                    </h3>
                    <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.5' }}>
                        {selectedGlasses.desc}
                    </p>
                    <p style={{ color: '#ffd700', fontWeight: 'bold', fontSize: '24px', margin: '15px 0 0' }}>
                        ${selectedGlasses.price}
                    </p>
                </div>
            )}
            
            {/* 5. Hướng dẫn khi chưa chọn kính */}
            {!selectedGlasses && (
                <div 
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        padding: '25px 30px',
                        borderRadius: '12px',
                        textAlign: 'center',
                        zIndex: 15,
                        boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                        maxWidth: '80%'
                    }}
                >
                    <h3 style={{ margin: '0 0 12px', color: '#333', fontSize: '20px' }}>
                        👓 Thử Kính Online
                    </h3>
                    <p style={{ margin: 0, color: '#666', fontSize: '15px' }}>
                        Chọn một chiếc kính bên dưới để thử trên người mẫu!
                    </p>
                </div>
            )}
        </div>
    );
};

export default ModelDisplay;