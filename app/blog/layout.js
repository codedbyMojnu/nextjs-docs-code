import Link from "next/link";

export default function BlogLayout({ children }) {


    return (
        <div className="max-w-4xl mx-auto px-6 py-10">
            {/* Header */}
            <div className="mb-8 text-center">
                <h1 className="text-4xl font-extrabold mb-3 text-gray-800">Blog</h1>
                <p className="text-gray-600 text-lg">
                    Welcome to my blog! Here you'll find my latest thoughts and updates.
                </p>
            </div>

            {/* Tags */}
            <div className="mb-10">

                <div className="flex flex-wrap gap-3">

                    <Link
                        href="/blog"
                        className="px-4 py-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition"
                    >
                        Home
                    </Link>

                    <Link
                        href="/blog/tag/history"
                        className="px-4 py-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition"
                    >
                        History
                    </Link>
                    <Link
                        href="/blog/tag/technology"
                        className="px-4 py-2 rounded-full bg-green-500 text-white hover:bg-green-600 transition"
                    >
                        Technology
                    </Link>
                    <Link
                        href="/blog/tag/lifestyle"
                        className="px-4 py-2 rounded-full bg-purple-500 text-white hover:bg-purple-600 transition"
                    >
                        Lifestyle
                    </Link>
                </div>
            </div>

            {/* Content */}
            <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100">
                {children}
            </div>
        </div>
    );
}
