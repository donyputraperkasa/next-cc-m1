'use client'

import ProductCard from './ProductCard'
import { ProductListProps } from '@/types'

export default function ProductList({ products }: ProductListProps) {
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
        <section className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                />
            ))}
        </section>
    )
}