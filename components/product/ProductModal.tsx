'use client'

import { ProductModalProps } from '@/types'
import { X, ShoppingBag } from 'lucide-react'

export default function ProductModal({ product, open, onClose }: ProductModalProps) {
    if (!open || !product) return null

    return (
        <div
        className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
        onClick={onClose}
            >
            <div
                className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-xl relative"
                onClick={(e) => e.stopPropagation()}
            >

                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-400 hover:text-gray-700"
                >
                    <X size={20} />
                </button>

                <div className="flex items-center justify-center mb-4">
                    <div className="bg-indigo-100 p-3 rounded-full">
                        <ShoppingBag className="text-indigo-600" size={24} />
                    </div>
                </div>

                <h2 className="text-xl font-semibold text-center mb-2">
                    {product.name}
                </h2>

                <p className="text-purple-600 font-bold text-2xl text-center mb-4">
                    Rp {product.price.toLocaleString()}
                </p>

                <p className="text-gray-500 text-sm text-center">
                    Can you buy this product?
                </p>
            </div>
        </div>
    )
}