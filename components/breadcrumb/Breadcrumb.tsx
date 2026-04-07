'use client'

import { BreadcrumbProps } from '@/types'

export default function Breadcrumb({
    categoryName,
    subCategoryName,
    brandName,
}: BreadcrumbProps) {
    const items = ['Home']

    if (categoryName) items.push(categoryName)
    if (subCategoryName) items.push(subCategoryName)
    if (brandName) items.push(brandName)

    return (
        <nav
            className="product-breadcrumb text-sm text-gray-600 mb-4"
            aria-label="breadcrumb"
        >
            {items.map((item, index) => (
                <span key={index}>
                    {item}
                    {index < items.length - 1 && ' / '}
                </span>
            ))}
        </nav>
    )
}