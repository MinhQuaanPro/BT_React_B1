import React, { Component } from 'react';
import ProductItem from './ProductItem';

class ProductList extends Component {
  render() {
    const { productsData, setStateModal, addToCart } = this.props;

    return (
      <div className="row g-4 mb-5">
        {productsData.map((product) => (
          <ProductItem 
            key={product.id}
            item={product} 
            setStateModal={setStateModal}
            addToCart={addToCart}
          />
        ))}
      </div>
    );
  }
}

export default ProductList;