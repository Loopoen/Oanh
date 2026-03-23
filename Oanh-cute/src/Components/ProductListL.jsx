import React from 'react'
import ProductItem from './ProductItem'

const ProductList = ({products, onDelete}) => {

  console.log("product",products)
  

    if(products.length === 0 ){
      return <p>Khong co du lieu</p>
    }
  return (
    <div>

      {
        products.map(item=>(
            <ProductItem key={item._id} product={item} onDelete={onDelete}/>
        ))
      }
    </div>
  )
}

export default ProductList