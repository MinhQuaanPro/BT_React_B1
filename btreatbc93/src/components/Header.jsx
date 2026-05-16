import React, { useState } from 'react';

const Header = ({ viewMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const isDesktop = viewMode === 'desktop';

  return (
    <>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container d-flex justify-content-between align-items-center px-4">
          
          {/* Logo */}
          <a className="navbar-brand fw-bold text-white" href="#!" style={{ fontSize: '1.1rem' }}>
            Start Bootstrap
          </a>

          {/* Desktop: Menu ngang | Mobile/Tablet: Nút 3 gạch */}
          {isDesktop ? (
            <div className="d-flex align-items-center gap-3">
              <a className="nav-link text-white active px-2" href="#">Home</a>
              <a className="nav-link text-white-50 px-2" href="#!">About</a>
              <a className="nav-link text-white-50 px-2" href="#!">Contact</a>
            </div>
          ) : (
            <button 
              className="btn btn-link text-white p-0 border-0"
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              style={{ 
                fontSize: '28px', 
                lineHeight: '1',
                minWidth: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              aria-label="Toggle navigation"
            >
              <i className="bi bi-list"></i>
            </button>
          )}

        </div>
      </nav>

      {/* Menu dropdown cho Mobile/Tablet */}
      {!isDesktop && isOpen && (
        <div className="bg-dark border-top border-secondary">
          <div className="container px-4 py-3">
            <ul className="navbar-nav flex-column">
              <li className="nav-item mb-2">
                <a className="nav-link text-white fw-bold" href="#">Home</a>
              </li>
              <li className="nav-item mb-2">
                <a className="nav-link text-white-50" href="#!">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white-50" href="#!">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Đường kẻ cam dưới navbar */}
      <div style={{ height: '3px', backgroundColor: '#dc3545', width: '100%' }}></div>
    </>
  );
};

export default Header;