import { useCallback, useEffect, useMemo, useState } from "react"
import ProductList from "./Components/ProductListL"
import AddProduct from "./Components/AddProduct"
import SearchBar from "./Components/SearchBar"

function App() {

 
  const [products, setProducts] = useState(() => {
    try {
      const local = localStorage.getItem("products")
      return local ? JSON.parse(local) : []
    } catch (err) {
      console.log(err)
      return []
    }
  })



  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        setError(null)
        

        const local = localStorage.getItem("products")

        if (local) {
          setProducts(JSON.parse(local))
        } else {
          
          const res = await fetch("/products.json")

          if (!res.ok) throw new Error("Fetch failed")

          const data = await res.json()
          setProducts(data)

          localStorage.setItem("products", JSON.stringify(data))
        }
      } catch (err) {
        setError("Không tải được dữ liệu ")
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])




 
  useEffect(() => {
    
       localStorage.setItem("products", JSON.stringify(products))
    console.log("Saved to localStorage:", products)
  
  }, [products])


  const handleAdd = useCallback((product) => {
    const newProduct = {
      ...product,
      id: Date.now() 
    }
    setProducts(prev => [newProduct, ...prev])
  }, [])


  const handleDelete = useCallback((id) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }, [])

  const handleSearch = useCallback((value) => {
    setSearch(value)
  }, [])

  const handleFilter = useCallback((value) => {
    setCategory(value)
  }, [])

  
  const filterProduct = useMemo(() => {
    return products.filter(p =>
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "all" || p.category === category)
    )


  }, [products, search, category])



  if (loading) return <p>Loading...</p>


  if (error) return <p>Không tải được dữ liệu</p>




  return (
    <>

      <SearchBar
        search={search}
        onSearch={handleSearch}
        onFilter={handleFilter}
      />

      <AddProduct onAdd={handleAdd} />

      <ProductList
        products={filterProduct}
        onDelete={handleDelete}
      />
    </>
  )
}

export default App