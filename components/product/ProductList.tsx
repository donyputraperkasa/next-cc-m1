'use client'

import ProductCard from './ProductCard'
import { Product, ProductListProps } from '@/types'
import { useState } from 'react'
import ProductModal from './ProductModal'

export default function ProductList({ products }: ProductListProps) {
    const [selected, setSelected] = useState<Product | null>(null)

    if (!products.length) {
        return (
        <section className="mt-10 text-center">
            <p className="text-gray-400 text-sm">
                No products found
            </p>
        </section>
        )
    }

    return (
        <div>
            <section className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onClick={() => setSelected(product)}
                    />
                ))}
            </section>

            <ProductModal
                product={selected}
                open={!!selected}
                onClose={() => setSelected(null)}
            />
        </div>
    )
}