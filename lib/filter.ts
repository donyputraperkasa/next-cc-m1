import { CatalogData } from '@/types'

export const getFilteredData = (
    catalog: CatalogData,
    category: string,
    subcategory: string,
    brand: string
) => {
    const filteredSubCategories = catalog.subCategories.filter(
        (s) => s.categoryId === category
    )

    const filteredBrands = catalog.brands.filter(
        (b) => b.subCategoryId === subcategory
    )

    let filteredProducts = catalog.products

    // filter by category
    if (category) {
        const subIds = catalog.subCategories
            .filter((s) => s.categoryId === category)
            .map((s) => s.id)

        const brandIds = catalog.brands
            .filter((b) => subIds.includes(b.subCategoryId))
            .map((b) => b.id)

        filteredProducts = filteredProducts.filter((p) =>
            brandIds.includes(p.brandId)
        )
    }

    // filter by subcategory
    if (subcategory) {
        const brandIds = catalog.brands
            .filter((b) => b.subCategoryId === subcategory)
            .map((b) => b.id)

        filteredProducts = filteredProducts.filter((p) =>
            brandIds.includes(p.brandId)
        )
    }

    // filter by brand
    if (brand) {
        filteredProducts = filteredProducts.filter(
            (p) => p.brandId === brand
        )
    }

    return {
        filteredSubCategories,
        filteredBrands,
        filteredProducts,
    }
}

export const getBreadcrumbNames = (
    catalog: CatalogData,
    category: string,
    subcategory: string,
    brand: string
) => {
    const categoryName = catalog.categories.find((c) => c.id === category)?.name || ''
    const subCategoryName = catalog.subCategories.find((s) => s.id === subcategory)?.name || ''
    const brandName = catalog.brands.find((b) => b.id === brand)?.name || ''
    
    return { categoryName, subCategoryName, brandName }
}
