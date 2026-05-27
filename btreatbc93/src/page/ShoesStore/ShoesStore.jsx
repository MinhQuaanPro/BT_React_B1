import React, { Component } from 'react';
import ProductList from './ProductList';
import Modal from './Modal';
import CartHeader from './CartHeader';  // Component này sẽ chứa cả bảng chi tiết
import data from './data.json';

class ShoesStore extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: data,
      productDetail: null,
      cart: []
    };
  }

  setStateModal = (product) => {
    this.setState({ productDetail: product });
  }

  closeModal = () => {
    this.setState({ productDetail: null });
  }

  addToCart = (product) => {
    const existingItem = this.state.cart.find(item => item.id === product.id);
    
    if (existingItem) {
      const updatedCart = this.state.cart.map(item =>
        item.id === product.id 
          ? { ...item, cartQuantity: item.cartQuantity + 1 }
          : item
      );
      this.setState({ cart: updatedCart });
    } else {
      this.setState({ 
        cart: [...this.state.cart, { ...product, cartQuantity: 1 }]
      });
    }
    alert(`Đã thêm "${product.name}" vào giỏ hàng!`);
  }

  removeFromCart = (productId) => {
    const newCart = this.state.cart.filter(item => item.id !== productId);
    this.setState({ cart: newCart });
  }

  increaseQuantity = (productId) => {
    const updatedCart = this.state.cart.map(item =>
      item.id === productId 
        ? { ...item, cartQuantity: item.cartQuantity + 1 }
        : item
    );
    this.setState({ cart: updatedCart });
  }

  decreaseQuantity = (productId) => {
    const updatedCart = this.state.cart.map(item =>
      item.id === productId && item.cartQuantity > 1
        ? { ...item, cartQuantity: item.cartQuantity - 1 }
        : item
    );
    this.setState({ cart: updatedCart });
  }

  render() {
    return (
      <div className="container-fluid py-4" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
        
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="display-5 fw-bold text-primary">
            <i className="bi bi-shop me-2"></i>
            Shoes Store
          </h1>
          <p className="text-muted">Khám phá bộ sưu tập giày thể thao mới nhất</p>
        </div>

        {/* 🔴 CartHeader - Bao gồm cả bảng chi tiết giỏ hàng */}
        <CartHeader 
          cartItems={this.state.cart}
          onRemove={this.removeFromCart}
          onIncrease={this.increaseQuantity}
          onDecrease={this.decreaseQuantity}
        />

        {/* Danh sách sản phẩm */}
        <ProductList 
          productsData={this.state.products} 
          setStateModal={this.setStateModal}
          addToCart={this.addToCart}
        />

        {/* Modal chi tiết */}
        <Modal 
          content={this.state.productDetail}
          onClose={this.closeModal}
          addToCart={this.addToCart}
        />
      </div>
    );
  }
}

export default ShoesStore;