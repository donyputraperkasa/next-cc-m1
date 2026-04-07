"use client";

import data from '@/data/data.json'
import Header from '@/components/layout/Header';
import { CatalogData } from '@/types'
import FilterCategory from '@/components/filters/FilterCategory'
import FilterSubCategory from '@/components/filters/FilterSubCategory'
import FilterBrand from '@/components/filters/FilterBrand'
import ProductList from '@/components/product/ProductList'
import Breadcrumb from '@/components/breadcrumb/Breadcrumb'
import { useCatalogFilter } from '@/hooks/useCatalogFilter'
import { getFilteredData, getBreadcrumbNames } from '@/lib/filter'
import Footer from '@/components/layout/Footer';

export default function Home() {
  const catalog = data as CatalogData
  const {
    category,
    subcategory,
    brand,
    setCategory,
    setSubcategory,
    setBrand,
  } = useCatalogFilter()

  const {
    filteredSubCategories,
    filteredBrands,
    filteredProducts,
  } = getFilteredData(catalog, category, subcategory, brand)

  const {
    categoryName,
    subCategoryName,
    brandName,
  } = getBreadcrumbNames(catalog, category, subcategory, brand)

  return (
    <>
      <Header />
      <main className="max-w-5xl mx-auto px-6 py-6 space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb
          categoryName={categoryName}
          subCategoryName={subCategoryName}
          brandName={brandName}
        />

        <h2 className="text-lg font-semibold text-gray-800">
          Browse Products
        </h2>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 bg-white p-5 rounded-xl shadow-sm border">
          <FilterCategory
            categories={catalog.categories}
            value={category}
            onChange={setCategory}
          />

          <FilterSubCategory
            subCategories={filteredSubCategories}
            value={subcategory}
            onChange={setSubcategory}
            disabled={!category}
          />

          <FilterBrand
            brands={filteredBrands}
            value={brand}
            onChange={setBrand}
            disabled={!subcategory}
          />
        </div>

        {/* Product List */}
        <div className="pt-2">
          <ProductList products={filteredProducts} />
        </div>
      </main>
      <Footer />
    </>
  )
}