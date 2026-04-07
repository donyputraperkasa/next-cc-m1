'use client'

import { FilterSubCategoryProps } from '@/types'

export default function FilterSubCategory({
    subCategories,
    value,
    onChange,
    disabled,
}: FilterSubCategoryProps) {
    return (
        <div className="flex flex-col gap-1 min-w-[180px] w-full">
            <label className="text-xs font-semibold text-gray-600">Sub Category</label>
            <select
                name="subcategory"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
                className="border-2 rounded-lg px-4 py-3 text-m bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition disabled:bg-gray-100 disabled:opacity-60 h-10"
            >
                <option value="">Select Sub Category</option>
                {subCategories.map((s) => (
                    <option key={s.id} value={s.id}>
                        {s.name}
                    </option>
                ))}
            </select>
        </div>
    )
}
