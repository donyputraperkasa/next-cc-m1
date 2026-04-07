'use client'

import { FilterCategoryProps } from '@/types'

export default function FilterCategory({
    categories,
    value,
    onChange,
}: FilterCategoryProps) {
    return (
        <div className="flex flex-col gap-1 min-w-[180px] w-full">
            <label className="text-xs font-semibold text-gray-600">Category</label>
            <select
                name="category"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="border-2 rounded-lg px-4 py-3 text-m bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition disabled:bg-gray-100 disabled:opacity-60 h-10"
            >
                <option value="">Select Category</option>
                {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                        {c.name}
                    </option>
                ))}
            </select>
        </div>
    )
}