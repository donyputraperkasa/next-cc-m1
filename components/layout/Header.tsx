'use client'

export default function Header() {
    return (
        <header className="bg-white shadow-sm border-b">
            <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                <h1 className="text-lg font-semibold text-gray-800">
                Product Catalog
                </h1>

                <div className="text-sm text-gray-500">
                    Code Challange - Milestone 1
                </div>
            </div>
        </header>
    )
}