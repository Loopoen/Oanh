import { useCallback, useEffect, useMemo, useState } from "react"

import ProductList from "../Components/Product-List"
import AddProduct from "../Components/Add-Product"
import SearchBar from "../Components/Search-Bar"



function App() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState("")
  const [category, setCategory]= useState("all")
  
  useEffect(()=>{
    const loadData = async()=>{
      try{
          const local = localStorage.getItem("products")
          if(local){
            setProducts(JSON.parse(local))
               
          }else{
            const res = await fetch("/products.json")
            const data = await res.json()
            setProducts(data)

            console.log("data",data)
            localStorage.setItem("products", JSON.stringify(data))
            
          }
      }
      catch(err){
          console.log(err)
      }
     
    }
    loadData()
  }, [])

  useEffect(()=>{
    localStorage.setItem("products", JSON.stringify(products))
  },[products])


  const handleAdd = useCallback((product)=>{
    setProducts(val=>[product, ...val])

  
   
  }, [])

  const handleDelete = useCallback((id)=>{
    setProducts(val=>val.filter(p=> p.id !== id))
  }, [])

  const handleSearch = useCallback((value)=>{
    setSearch(value)
  }, [])
   const handleFilter = useCallback((value)=>{
    setCategory(value)
  }, [])

  const filterProduct = useMemo(()=>{
    return products.filter(p=>
      p.title.toLowerCase().includes(search.toLowerCase()) && (category ==="all" || p.category === category)
    )
  }, [products, search, category])

  console.log("data",products)

  return (
    <>
      <SearchBar search={search} onSearch={handleSearch} onFilter={handleFilter}/>
      <AddProduct onAdd={handleAdd}/>
      <ProductList products={filterProduct} onDelete={handleDelete}/>

    </>
  )
}

export default App
