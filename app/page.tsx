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
    category, setCategory,
    subcategory, setSubcategory,
    brand, setBrand,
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
    <section className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      <main className="flex-1 max-w-5xl mx-auto px-6 py-6 space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb
          categoryName={categoryName}
          subCategoryName={subCategoryName}
          brandName={brandName}
        />

        <h2 className="text-xl font-semibold text-gray-800 tracking-tight">
          Challange Your Products
        </h2>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 bg-white/90 backdrop-blur p-6 rounded-2xl shadow-md border border-gray-200">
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
    </section>
  )
}