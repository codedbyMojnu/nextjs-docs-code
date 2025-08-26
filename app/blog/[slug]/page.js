async function getPost(id) {
    const res = await fetch(`https://dummyjson.com/posts/${id}`);
    return res.json();
}

export default async function Post({ params }) {
    const { slug } = await params;

    const post = await getPost(slug);
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
            <p className="text-gray-700 mb-4">Views: {post.views} Likes: {post.reactions.likes} Dislikes: {post.reactions.dislikes}</p>
            <p className="mb-4">{post.body}</p>
        </div>

    );
}