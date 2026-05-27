import React, { Component } from 'react';

class CartHeader extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showCart: false  // State để đóng/mở giỏ hàng
    };
  }

  toggleCart = () => {
    this.setState({ showCart: !this.state.showCart });
  }

  render() {
    const { cartItems, onRemove, onIncrease, onDecrease } = this.props;
    const { showCart } = this.state;
    
    const totalItems = cartItems.reduce((sum, item) => sum + item.cartQuantity, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.cartQuantity, 0);

    return (
      <div className="container mb-4">
        <div className="card shadow-sm border-0">
          
          {/* Header đỏ - Luôn hiển thị */}
          <div 
            className="card-header py-3"
            style={{ 
              background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
              color: 'white'
            }}
          >
            <div className="row align-items-center">
              <div className="col-md-8">
                <h5 className="mb-0">
                  <i className="bi bi-cart3 me-2"></i>
                  Giỏ hàng
                  {totalItems > 0 && (
                    <span className="badge bg-light text-danger ms-2 fs-6">
                      {totalItems} sản phẩm
                    </span>
                  )}
                  {totalItems > 0 && (
                    <span className="text-white-50 ms-3">
                      Tổng: <strong>${totalPrice.toFixed(2)}</strong>
                    </span>
                  )}
                </h5>
              </div>
              <div className="col-md-4 text-md-end mt-2 mt-md-0">
                {totalItems > 0 ? (
                  <button 
                    className="btn btn-light btn-sm"
                    onClick={this.toggleCart}
                  >
                    {showCart ? (
                      <>Ẩn giỏ hàng <i className="bi bi-arrow-up ms-1"></i></>
                    ) : (
                      <>Xem chi tiết <i className="bi bi-arrow-down ms-1"></i></>
                    )}
                  </button>
                ) : (
                  <span className="text-white-50">Chưa có sản phẩm</span>
                )}
              </div>
            </div>
          </div>

          {/* Body - Bảng chi tiết giỏ hàng (chỉ hiện khi showCart = true) */}
          {showCart && cartItems.length > 0 && (
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="py-3">Sản phẩm</th>
                      <th className="py-3">Giá</th>
                      <th className="py-3">Số lượng</th>
                      <th className="py-3">Thành tiền</th>
                      <th className="py-3">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => (
                      <tr key={item.id}>
                        <td className="py-3">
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

              {/* Footer - Tổng tiền và nút thanh toán */}
              <div className="card-footer bg-white py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <button 
                    className="btn btn-outline-secondary"
                    onClick={() => window.scrollTo({ top: document.getElementById('product-list')?.offsetTop || 0, behavior: 'smooth' })}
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
            </div>
          )}

          {/* Thông báo khi giỏ trống */}
          {cartItems.length === 0 && (
            <div className="card-body text-center py-5">
              <i className="bi bi-cart-x display-1 text-muted"></i>
              <p className="text-muted mt-3 mb-0">Giỏ hàng của bạn đang trống</p>
              <small className="text-muted">Hãy thêm sản phẩm vào giỏ nhé!</small>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default CartHeader;