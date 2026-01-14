import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <nav className="w-full border-b bg-white fixed z-30">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Left */}
        <div className="flex items-center gap-8">
          <h1 className="text-xl font-bold tracking-tight">POST CUY</h1>
          <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
            <Button
              asChild
              variant="ghost"
              className="cursor-pointer hover:text-black"
            >
              <Link to="/">Home</Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="cursor-pointer hover:text-black"
            >
              <Link to="/about">About</Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="cursor-pointer hover:text-black"
            >
              <Link to="/posts">Post</Link>
            </Button>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm">
            Login
          </Button>
          <Avatar className="h-9 w-9">
            <AvatarImage src="https://i.pravatar.cc/100" />
            <AvatarFallback>AR</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </nav>
  );
}
