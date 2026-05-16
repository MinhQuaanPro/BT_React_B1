import React from 'react'

const OverviewHeader = ({ currentView, setView }) => {
  
  // Style cho nút device
  const getBtnStyle = (isActive) => ({
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    backgroundColor: isActive ? '#e9ecef' : 'transparent',
    border: isActive ? '2px solid #0d6efd' : '2px solid transparent',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  })

  return (
    <>
      <div className="bg-white border-bottom py-2 sticky-top" style={{ zIndex: 1050 }}>
        <div className="container-fluid px-4 px-lg-5">
          <div className="d-flex justify-content-between align-items-center">
            
            {/* Bên trái: Overview Page */}
            <div className="d-flex align-items-center">
              <a href="#" className="text-secondary text-decoration-none d-flex align-items-center small">
                <i className="bi bi-arrow-left me-2"></i>
                Overview Page
              </a>
            </div>

            {/* Ở giữa: 3 nút Device */}
            <div className="d-flex align-items-center gap-2">
              {/* Desktop */}
              <button 
                className="btn btn-device p-0"
                style={getBtnStyle(currentView === 'desktop')}
                onClick={() => setView('desktop')}
                title="Desktop view"
              >
                <i className={`bi bi-laptop fs-5 ${currentView === 'desktop' ? 'text-primary' : 'text-secondary'}`}></i>
              </button>

              {/* Tablet */}
              <button 
                className="btn btn-device p-0"
                style={getBtnStyle(currentView === 'tablet')}
                onClick={() => setView('tablet')}
                title="Tablet view"
              >
                <i className={`bi bi-tablet fs-5 ${currentView === 'tablet' ? 'text-primary' : 'text-secondary'}`}></i>
              </button>

              {/* Mobile */}
              <button 
                className="btn btn-device p-0"
                style={getBtnStyle(currentView === 'mobile')}
                onClick={() => setView('mobile')}
                title="Mobile view"
              >
                <i className={`bi bi-phone fs-5 ${currentView === 'mobile' ? 'text-primary' : 'text-secondary'}`}></i>
              </button>
            </div>

            {/* Bên phải: GitHub & Download */}
            <div className="d-flex align-items-center gap-3">
              <a href="#" className="text-secondary text-decoration-none">
                <i className="bi bi-github fs-5"></i>
              </a>
              <a href="#" className="btn btn-danger btn-sm d-flex align-items-center gap-2 px-3">
                <i className="bi bi-download"></i> 
                <span className="d-none d-sm-inline">Free Download</span>
              </a>
              <button className="btn btn-link text-secondary p-0">
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

          </div>
        </div>
      </div>
      
      {/* Đường kẻ cam dưới OverviewHeader */}
      <div style={{ height: '3px', backgroundColor: '#dc3545', width: '100%' }}></div>
    </>
  )
}

export default OverviewHeader