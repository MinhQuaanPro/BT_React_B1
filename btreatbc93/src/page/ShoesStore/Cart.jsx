import React, { Component } from 'react';

class Cart extends Component {
  render() {
    const { cartItems, onRemove, onIncrease, onDecrease } = this.props;

    if (cartItems.length === 0) {
      return (
        <div className="container mt-4">
          <div className="alert alert-info text-center">
            <i className="bi bi-cart-x me-2"></i>
            Giỏ hàng của bạn đang trống. Hãy thêm sản phẩm nhé!
          </div>
        </div>
      );
    }

    const totalPrice = cartItems.reduce((sum, item) => 
      sum + item.price * item.cartQuantity, 0
    );

    return (
      <div className="container mt-4 bg-white p-4 rounded shadow-sm" id="cart-section">
        <h3 className="mb-4 fw-bold">
          <i className="bi bi-cart3 me-2"></i>
          Giỏ hàng ({cartItems.length} sản phẩm)
        </h3>
        
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Sản phẩm</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Thành tiền</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        style={{ width: '60px', height: '60px', objectFit: 'contain' }}
                        className="rounded"
                        onError={(e) => {
                          e.target.src = 'https://placehold.co/60x60/e2e8f0/64748b?text=No';
                        }}
                      />
                      <span className="fw-medium">{item.name}</span>
                    </div>
                  </td>
                  <td className="text-danger fw-bold">${item.price}</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <button 
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => onDecrease(item.id)}
                      >
                        -
                      </button>
                      <span className="fw-bold">{item.cartQuantity}</span>
                      <button 
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => onIncrease(item.id)}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="text-danger fw-bold">
                    ${(item.price * item.cartQuantity).toFixed(2)}
                  </td>
                  <td>
                    <button 
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onRemove(item.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
          <button 
            className="btn btn-outline-secondary"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <i className="bi bi-arrow-up me-1"></i>Tiếp tục mua hàng
          </button>
          <div className="d-flex align-items-center gap-3">
            <h4 className="mb-0">Tổng cộng:</h4>
            <h3 className="text-danger mb-0 fw-bold">${totalPrice.toFixed(2)}</h3>
            <button className="btn btn-success btn-lg">
              <i className="bi bi-credit-card me-2"></i>Thanh toán
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default Cart;