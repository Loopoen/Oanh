import React, { useState } from 'react'

const AddProduct = ({onAdd}) => {

    const [title, setTitle] = useState('')
    const [price, setPrice] = useState('')
    const [category, setCategory] = useState('')

    const handleSubmit = (e)=>{
        e.preventDefault()

        if(!title || !price){
            return
        }

        const newProduct ={
            id:Date.now(),
            title,
            price:Number(price),
            category,
            image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"
        }
        onAdd(newProduct)
        setTitle("")
        setPrice("")
    }
  return (
    <form onSubmit={handleSubmit}>

        <input placeholder='Name' value={title} onChange={(e)=>setTitle(e.target.value)}/>
         <input placeholder='Price' value={price} onChange={(e)=>setPrice(e.target.value)}/>
        
        <select onChange={(e)=>{setCategory(e.target.value)}}>
            <option value={"electronics"}>Electronics</option>
            <option value={"men's clothing"}>Men's Clothing</option>
            <option value={"jewelery"}>Jewelery</option>
        </select>

        <button type='submit' >Add</button>
    </form>

  )
}

export default AddProduct