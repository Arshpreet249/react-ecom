import React, { useEffect, useState } from "react"
import { useFilter } from "./FilterContext";

interface Product {
    category: string;
}

interface FetchResponse {
    products: Product[]
}

const Sidebar = () => {

    const {
        serchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
        setKeywords
    } = useFilter();
    const [categories, setCategories] = useState<string[]>([]);
    const [keywords] = useState<string[]>([
        "apple",
        "watch",
        "fashion",
        "trend",
        "shoes",
        "shirt"

    ])

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('https://dummyjson.com/products')
                const data: FetchResponse = await response.json()

                const uniqueCatergories = Array.from(new Set(data.products.map(product => product.category)))
                console.log(uniqueCatergories)
                setCategories(uniqueCatergories)

            } catch (error) {
                console.error("error fetching products", error)
            }
        }
        fetchCategories();
    }, [])

    const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setMinPrice(value ? parseFloat(value) : undefined);
    }

    const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setMaxPrice(value ? parseFloat(value) : undefined);
    }

    const handleRadioChangeCategories = (category: string) => {
        setSelectedCategory(category);
    }

    const handleKeywordClick = (keyword: string) => {
        setKeywords(keyword);
    }

    const hanleResetFilters = () => {
        setSearchQuery("");
        setSelectedCategory("");
        setMinPrice(undefined);
        setMaxPrice(undefined);
        setKeywords("");
    }
    return (
        <div className="w-64 px-5 py-2 h-screen">
            <h1 className="text-2xl font-bold mb-5 mt-4">Ecom Store</h1>
            <section>
                <input type="text" className="border border-gray-300 rounded px-3 mb-2 sm:mb-0" placeholder="Search Product"
                    value={serchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)} />

                <div className="flex justify-center items-center">
                    <input type="text" className=" border border-gray-300 mt-2 mr-2 px-2 rounded w-full " placeholder="Min"
                        value={minPrice ?? ''}
                        onChange={handleMinPriceChange} />
                    <input type="text" className=" border border-gray-300 mt-2 mr-2 px-2 rounded w-full" placeholder="Max"
                        value={maxPrice ?? ''}
                        onChange={handleMaxPriceChange} />

                </div>

                {/*categories section*/}
                <div className="mb-5 mt-4">
                    <h2 className="text-xl font-semibold mb-3">Categories</h2>
                </div>
                <section>
                    {categories.map((category, index) => (
                        <label key={index} className="block mb-2">
                            <input type="radio" name="category" value={category} className="mr-2 w-4 h-4"
                            onChange={()=> handleRadioChangeCategories(category)} 
                            checked={selectedCategory === category} />
                            {category.toUpperCase()}
                            
                        </label>
                    ))}
                </section>

                {/* keywords section */}

                <div className="mb-5 mt-4">
                    <h2 className="text-xl font-semibold mb-3">Keywords</h2>
                    <div>
                        {keywords.map((keyword, index) => (
                            <button key={index} 
                            onClick={()=> handleKeywordClick(keyword)}
                            className="block mb-2 px-4 w-full text-left rounded hover:bg-gray-200">
                                {keyword.toUpperCase()}

                            </button>
                        ))}
                    </div>
                </div>

                <button onClick={hanleResetFilters}
                className="w-full mb-16 py-2 bg-black text-white rounded mt-2">Reset Filters</button>

            </section>
        </div>
    )
}

export default Sidebar