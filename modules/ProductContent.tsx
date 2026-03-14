"use client"
import { CategoryType, ProductType } from "@/types"
import { useState } from "react"

const ProductContent = ({category, product}:{category:CategoryType[], product:ProductType[]}) => {
    const [search, setSearch] = useState<string>("")
    const [categoryId, setCategoryId] = useState<string>("")
  return (
    <div className="p-5">
            <div className="flex gap-5 cursor-pointer mb-5 items-center justify-center">
                <input onChange={e => setSearch(e.target.value)} className="w-100 p-2 border border-black rounded-2xl outline-none" type="text" placeholder="Searching..." />
                <select onChange={e => setCategoryId(e.target.value)} className="w-100 p-2.5 border border-black rounded-2xl outline-none">
                    <option value="0">All</option>
                    {category.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
            </div>
            <div className="flex cursor-pointer items-center justify-center gap-5 flex-wrap">
                {product.map(item => (
                    <div key={item.id} className="p-5 hover:scale-[1.1] rounded-2xl border border-black w-75">
                        <span>#{item.id}</span>
                        <h2>{item.name} - {item.price}</h2>
                    </div>
                ))}
            </div>
        </div>
  )
}

export default ProductContent