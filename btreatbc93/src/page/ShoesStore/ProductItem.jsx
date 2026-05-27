import React, { Component } from 'react';

class ProductItem extends Component {
  render() {
    const { item, setStateModal, addToCart } = this.props;

    return (
      <div className="col-lg-4 col-md-6 col-sm-6">
        <div className="card h-100 shadow-sm border-0">
          <div className="position-relative">
            <img 
              src={item.image} 
              className="card-img-top" 
              alt={item.name}
              style={{ height: '200px', objectFit: 'contain', padding: '10px', backgroundColor: '#fff' }}
              onError={(e) => {
                const text = encodeURIComponent(item.name.split(' ')[0]);
                e.target.src = `https://placehold.co/400x300/3b82f6/ffffff?text=${text}`;
              }}
            />
            {item.quantity < 20 && item.quantity > 0 && (
              <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-2">
                Còn {item.quantity}
              </span>
            )}
            {item.quantity === 0 && (
              <span className="badge bg-secondary position-absolute top-0 end-0 m-2">
                Hết hàng
              </span>
            )}
          </div>
          <div className="card-body text-center">
            <h5 className="card-title text-truncate">{item.name}</h5>
            <p className="card-text text-danger fw-bold">${item.price}</p>
            <div className="d-grid gap-2">
              <button 
                className="btn btn-outline-primary btn-sm"
                onClick={() => setStateModal(item)}
                disabled={item.quantity === 0}
              >
                <i className="bi bi-eye me-1"></i>Xem chi tiết
              </button>
              <button 
                className="btn btn-primary btn-sm"
                onClick={() => addToCart(item)}
                disabled={item.quantity === 0}
              >
                <i className="bi bi-cart-plus me-1"></i>Thêm vào giỏ
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default ProductItem;