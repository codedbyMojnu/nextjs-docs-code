import Link from "next/link";

export const metadata = {
    title: "Blog - Mojnu Miah",
    description: "Welcome to my blog!",
};

async function getPosts() {
    const res = await fetch("https://dummyjson.com/posts");
    return res.json();

}

export default async function BlogPage() {
    const { posts } = await getPosts();
    return (
        <div>

            <ul className="list-disc pl-5">
                {posts?.map(({ title, id }) => <li key={id} className="mb-2">
                    <Link href={`/blog/${id}`} className="text-blue-500 hover:underline">
                        {title}
                    </Link>
                </li>)

                }

            </ul>
        </div>
    );
}