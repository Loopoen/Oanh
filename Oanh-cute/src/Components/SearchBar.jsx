import React, { useEffect, useRef, useState } from 'react'

const SearchBar = ({search, onSearch, onFilter}) => {

    const inputRef = useRef()

useEffect(()=>{
    inputRef.current.focus()
}, [])
  return (
    <div>

        <input placeholder='Search ...'
            value={search}
            onChange={(e)=>onSearch(e.target.value)}
            ref={inputRef}
        />

            <select onChange={(e)=>{onFilter(e.target.value)}}>
            <option value={"all"}>All</option>
            <option value={"men's clothing"}>Men's Clothing</option>
            <option value={"jewelery"}>Jewelery</option>
            <option value={"electronics"}>Electronics</option>
        </select>

    </div>
  )
}

export default SearchBar