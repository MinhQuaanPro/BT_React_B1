import React, { useState } from 'react';
import OverviewHeader from '../components/OverviewHeader';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Homepage = () => {
  const [currentView, setCurrentView] = useState('desktop');

  const features = [
    { icon: 'bi-file-earmark-richtext', title: 'Fresh new layout', desc: "With Bootstrap 5, we've created a fresh new layout for this template!" },
    { icon: 'bi-cloud-download', title: 'Free to download', desc: "As always, Start Bootstrap has a powerful collection of free templates." },
    { icon: 'bi-window', title: 'Jumbotron hero header', desc: "The heroic part of this template is the jumbotron hero header!" },
    { icon: 'bi-bootstrap', title: 'Feature boxes', desc: "We've created some custom feature boxes using Bootstrap icons!" },
    { icon: 'bi-code-slash', title: 'Simple clean code', desc: "We keep our dependencies up to date and squash bugs as they come!" },
    { icon: 'bi-patch-check', title: 'A name you trust', desc: "Start Bootstrap has been the leader in free Bootstrap templates since 2013!" }
  ];

  // Cấu hình độ rộng cho từng chế độ
  const getViewConfig = () => {
    switch(currentView) {
      case 'mobile':
        return { width: '375px', containerClass: 'container', shadow: true };
      case 'tablet':
        return { width: '768px', containerClass: 'container-md', shadow: true };
      case 'desktop':
      default:
        return { width: '100%', containerClass: 'container-lg', shadow: false };
    }
  };

  const config = getViewConfig();
  const isSimulating = currentView !== 'desktop';

  return (
    <>
      {/* Thanh công cụ chọn thiết bị */}
      <OverviewHeader currentView={currentView} setView={setCurrentView} />

      {/* Vùng nền xám khi giả lập mobile/tablet */}
      <div style={{
        backgroundColor: isSimulating ? '#f1f3f5' : '#ffffff',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        padding: isSimulating ? '20px 10px' : '0',
        transition: 'all 0.3s ease'
      }}>
        
        {/* Khung "Thiết bị" chứa nội dung */}
        <div 
          className="device-wrapper"
          style={{
            width: config.width,
            maxWidth: '100%',
            backgroundColor: '#ffffff',
            boxShadow: config.shadow ? '0 4px 20px rgba(0,0,0,0.08)' : 'none',
            minHeight: '100vh',
            borderRadius: isSimulating ? '8px' : '0',
            overflow: 'hidden',
            border: isSimulating ? '1px solid #dee2e6' : 'none',
            transition: 'width 0.3s ease, box-shadow 0.3s ease'
          }}
        >
          
          {/* Header - Truyền currentView vào */}
          <Header viewMode={currentView} />
          
          {/* Jumbotron Section */}
          <section className="py-5">
            <div className={config.containerClass}>
              <div className="text-center py-5">
                <h1 className="display-5 fw-bold mb-3">A warm welcome!</h1>
                <p className="lead text-muted mb-4 mx-auto" style={{ maxWidth: '650px' }}>
                  Bootstrap utility classes are used to create this jumbotron since the old component has been removed from the framework. Why create custom CSS when you can use utilities?
                </p>
                <a href="#" className="btn btn-primary btn-lg px-4 py-2">Call to action</a>
              </div>
            </div>
          </section>

          {/* Features Section - 6 ô */}
<section className="py-5 bg-light">
  <div className={config.containerClass}>
    
    {/* 👇 SỬA: row-cols-3 cho mobile, giữ nguyên cho tablet/desktop */}
    <div className="row row-cols-3 row-cols-md-3 row-cols-lg-3 g-2 g-md-3 justify-content-center">
      
      {features.map((item, index) => (
        <div className="col" key={index}>
          <div className="card h-100 shadow-sm border-0 text-center p-2">
            
            {/* Icon nhỏ hơn cho mobile */}
            <div 
              className="bg-primary bg-gradient text-white rounded-3 d-flex align-items-center justify-content-center mb-2 mx-auto" 
              style={{ width: '40px', height: '40px' }}
            >
              <i className={`bi ${item.icon} fs-6`}></i>
            </div>
            
            {/* Title nhỏ, không wrap */}
            <h3 className="h6 fw-bold mb-1" style={{ fontSize: '0.75rem', lineHeight: '1.2' }}>
              {item.title}
            </h3>
            
            {/* Desc rất nhỏ, ẩn trên mobile nếu cần */}
            <p className="text-muted mb-0 d-none d-md-block" style={{ fontSize: '0.65rem' }}>
              {item.desc}
            </p>
            
          </div>
        </div>
      ))}
      
    </div>
  </div>
</section>

          {/* Footer */}
          <Footer />
          
        </div>
      </div>
    </>
  );
};

export default Homepage;