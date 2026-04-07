'use client'

import { useSearchParams, useRouter } from 'next/navigation'

export const useCatalogFilter = () => {
    const searchParams = useSearchParams()
    const router = useRouter()
    const category = searchParams.get('category') || ''
    const subcategory = searchParams.get('subcategory') || ''
    const brand = searchParams.get('brand') || ''

    const updateParams = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString())

        if (value) {
        params.set(key, value)
        } else {
        params.delete(key)
        }

        router.push(`?${params.toString()}`)
    }

    const setCategory = (value: string) => {
        const params = new URLSearchParams()

        if (value) {
            params.set('category', value)
        }

        router.push(`?${params.toString()}`)
    }

    const setSubcategory = (value: string) => {
        const params = new URLSearchParams(searchParams.toString())

        if (value) {
            params.set('subcategory', value)
        } else {
            params.delete('subcategory')
        }

        params.delete('brand')

        router.push(`?${params.toString()}`)
    }

    const setBrand = (value: string) => {
        updateParams('brand', value)
    }

    return {
        category, setCategory,
        subcategory, setSubcategory,
        brand, setBrand,
    }
}