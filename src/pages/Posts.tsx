import { Outlet } from "react-router-dom";
export const Posts = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* <h1 className="text-4xl font-bold mb-4">Posts Page</h1> */}
      <Outlet />
    </div>
  );
};
