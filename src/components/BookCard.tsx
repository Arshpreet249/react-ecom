import { Link } from "react-router-dom";

import React from 'react'

interface BookCardProps {
  id: string;
  title: string;
  image: string;
  price: number;
}

const BookCard: React.FC<BookCardProps> = ({id, title, image, price}) => {
  return (
    <div className="border border-gray-300 p-4 rounded">
        <Link to={`/products/${id}`}>
            <img src={image} alt={title} className="w-full h-48 object-cover mb-2" />
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-gray-600">${price}</p>
        </Link>

    </div>
  )
}

export default BookCard