import React from 'react'

const ProductItem = ({product, onDelete}) => {
  return (
    <div>
        <img src={product.image} />
        <h4>{product.title}</h4>
        <p>{product.price}</p>
        <p>{product.category}</p>

        <button onClick={()=>onDelete(product.id)}>Delete</button>
    </div>
  )
}

export default ProductItem