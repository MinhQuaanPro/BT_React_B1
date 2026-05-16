import React from 'react';

const GlassesItem = ({ glasses, onSelect, isSelected }) => {
    return (
        <div 
            className={`glasses-item ${isSelected ? 'active' : ''}`}
            onClick={() => onSelect(glasses)}
            style={{
                cursor: 'pointer',
                padding: '12px',
                border: isSelected ? '3px solid #007bff' : '2px solid #e0e0e0',
                borderRadius: '12px',
                textAlign: 'center',
                backgroundColor: isSelected ? '#e7f3ff' : 'white',
                marginBottom: '10px',
                transition: 'all 0.3s',
            }}
        >
           
            <img 
                src={`/glassesImage/${glasses.url}`}  
                alt={glasses.name}
                style={{
                    width: '100%',
                    maxWidth: '150px',
                    height: '80px',
                    objectFit: 'contain',
                    marginBottom: '10px'
                }}
            />
            <h4 style={{ margin: '10px 0 5px', fontSize: '14px', fontWeight: 'bold' }}>
                {glasses.name}
            </h4>
            <p style={{ color: '#007bff', fontWeight: 'bold', margin: '5px 0', fontSize: '16px' }}>
                ${glasses.price}
            </p>
        </div>
    );
};

export default GlassesItem;