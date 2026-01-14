import { useParams } from "react-router-dom";

export const PostDetail = () => {
  const { postId } = useParams();
  return (
    <div>
      <h1 className="mt-10 text-2xl">Post Detail</h1>
      <p>Ini adalah data ke {postId} dengan judul Post</p>
    </div>
  );
};
