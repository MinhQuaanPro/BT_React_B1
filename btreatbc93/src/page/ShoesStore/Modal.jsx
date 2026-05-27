import React, { Component } from 'react';

class Modal extends Component {
  render() {
    const { content, onClose, addToCart } = this.props;

    if (!content) return null;

    return (
      <div 
        className="modal fade show d-block" 
        style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}
        onClick={onClose}
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">Chi tiết sản phẩm</h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>
            <div className="modal-body">
              <div className="row g-4">
                <div className="col-md-6">
                  <img 
                    src={content.image} 
                    alt={content.name} 
                    className="img-fluid rounded"
                    style={{ maxHeight: '300px', objectFit: 'contain' }}
                    onError={(e) => {
                      const text = encodeURIComponent(content.name.split(' ')[0]);
                      e.target.src = `https://placehold.co/400x300/3b82f6/ffffff?text=${text}`;
                    }}
                  />
                </div>
                <div className="col-md-6">
                  <h3 className="fw-bold">{content.name}</h3>
                  <p className="text-danger fs-3 fw-bold">${content.price}</p>
                  <p className="text-muted mb-3">
                    <i className="bi bi-box-seam me-1"></i>
                    Số lượng còn: <strong>{content.quantity}</strong>
                  </p>
                  <p className="mb-4">{content.description}</p>
                  <div className="d-grid gap-2">
                    <button 
                      className="btn btn-success btn-lg"
                      onClick={() => {
                        addToCart(content);
                        onClose();
                      }}
                      disabled={content.quantity === 0}
                    >
                      <i className="bi bi-cart-check me-2"></i>
                      {content.quantity > 0 ? 'Thêm vào giỏ hàng' : 'Hết hàng'}
                    </button>
                    <button className="btn btn-outline-secondary" onClick={onClose}>
                      Đóng
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Modal;