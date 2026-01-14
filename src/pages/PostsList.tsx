import { Link } from "react-router-dom";

type typeDataPost = {
  id: number;
  title: string;
  body: string;
  category?: string;
  tags?: string[];
};

const dataPosts: typeDataPost[] = [
  {
    id: 1,
    title: "Post 1",
    body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum iste explicabo nobis pariatur officiis quaerat quisquam eligendi in perferendis nisi exercitationem beatae voluptates, quasi maiores consectetur nostrum at dolorem nesciunt!",
    category: "Technology",
  },
  {
    id: 2,
    title: "Post 2",
    body: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, laudantium.",
    category: "Technology",
  },
  {
    id: 3,
    title: "Post 3",
    body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate aut praesentium, autem repudiandae atque ab?",
    category: "Technology",
  },
];

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function PostsList() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {dataPosts.map((post) => (
        <Card
          key={post.id}
          className="group cursor-pointer transition hover:-translate-y-1 hover:shadow-lg"
        >
          <CardHeader className="p-0">
            <img
              src={`https://picsum.photos/400/250?random=${post.id}`}
              alt="Post thumbnail"
              className="h-40 w-full rounded-t-lg object-cover"
            />
          </CardHeader>

          <CardContent className="space-y-3 p-4">
            <Badge variant="secondary" className="w-fit">
              {post.category}
            </Badge>

            <h3 className="text-lg font-semibold group-hover:underline">
              <Link to={post.id.toString()}>{post.title}</Link>
            </h3>

            <p className="text-sm text-gray-600 line-clamp-3">{post.body}</p>

            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Jan 12, 2026</span>
              <span>5 min read</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
