
import React from 'react';
import GlassesItem from './GlassesItem';

const GlassesList = ({ glassesList, selectedGlasses, onSelectGlasses }) => {
    return (
        <div className="glasses-list">
            <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>
                CHỌN KÍNH ĐỂ THỬ
            </h2>
            <div 
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '15px',
                    padding: '20px'
                }}
            >
                {glassesList.map((glasses) => (
                    <GlassesItem
                        key={glasses.id}
                        glasses={glasses}
                        onSelect={onSelectGlasses}
                        isSelected={selectedGlasses?.id === glasses.id}
                    />
                ))}
            </div>
        </div>
    );
};

export default GlassesList;