'use client'

import { ProductCardProps } from '@/types'

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className="border rounded-xl p-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-200 bg-white cursor-pointer">
            {/* image */}
            {product.image && (
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-cover rounded-lg mb-3"
                />
            )}

            {/* name */}
            <h3 className="font-semibold text-gray-800 mb-1 line-clamp-2">
                {product.name}
            </h3>

            {/* price */}
            <p className="text-indigo-600 font-bold text-lg">
                Rp {product.price.toLocaleString()}
            </p>
        </div>
    )
}