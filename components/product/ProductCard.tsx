'use client'

import { ProductCardProps } from '@/types'
import { ShoppingBag } from 'lucide-react'

export default function ProductCard({ product, onClick }: ProductCardProps) {
    return (
        <div onClick={onClick} className="border rounded-xl p-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-200 bg-white cursor-pointer">
            {/* image */}
            {product.image && (
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-cover rounded-lg mb-3"
                />
            )}

            {/* icon */}
            <div className="mb-2 inline-flex items-center justify-center bg-purple-100 p-2 rounded-lg">
                <ShoppingBag className="text-purple-600" size={18} />
            </div>
            {/* name */}
            <h3 className="font-semibold text-gray-800 mb-1 line-clamp-2">
                {product.name}
            </h3>

            {/* price */}
            <p className="text-purple-600 font-bold text-lg">
                Rp {product.price.toLocaleString()}
            </p>
        </div>
    )
}