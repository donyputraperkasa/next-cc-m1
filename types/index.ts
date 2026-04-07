// ===========category part===========
export interface Category {
  id: string
  name: string
}

export interface FilterCategoryProps {
  categories: Category[]
  value: string
  onChange: (val: string) => void
}

// ===========subcategory part===========
export interface SubCategory {
  id: string
  name: string
  categoryId: string
}
export interface FilterSubCategoryProps {
  subCategories: SubCategory[]
  value: string
  onChange: (val: string) => void
  disabled?: boolean
}

// ===========filter brand part===========
export interface Brand {
  id: string
  name: string
  subCategoryId: string
}
export interface FilterBrandProps {
  brands: Brand[]
  value: string
  onChange: (val: string) => void
  disabled?: boolean
}

// ===========product part===========
export interface Product {
  id: string
  name: string
  brandId: string
  price: number
  image?: string
}

export interface ProductCardProps {
  product: Product
}

export interface ProductListProps {
  products: Product[]
}

// ===========catalog part===========
export interface CatalogData {
  categories: Category[]
  subCategories: SubCategory[]
  brands: Brand[]
  products: Product[]
}

// ===========breadcrumb part===========
export interface BreadcrumbProps {
    categoryName?: string
    subCategoryName?: string
    brandName?: string
}