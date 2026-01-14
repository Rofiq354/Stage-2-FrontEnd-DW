import { Link, useParams } from "react-router-dom";

export const PostDetail = () => {
  const { postId } = useParams();
  return (
    <div className="mt-8 border rounded bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">Post Detail</h1>
      <p className="text-orange-500">
        Showing details for post ID :{" "}
        <span className="font-mono text-black">{postId}</span>
      </p>
      <Link to="/posts">← Kembali ke Produk</Link>
    </div>
  );
};
