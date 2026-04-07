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

    const filteredProducts = catalog.products.filter(
        (p) => p.brandId === brand
    )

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
