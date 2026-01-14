import { AuthContext } from "@/context/AuthContext";
import { useContext } from "react";

export const useAuth = () => {
  const context = useContext(AuthContext);
  // useContext itu untuk membuat context tersebut didalam reactnya
  // AuthContext itu kita bikin konteks untuk authentication agar semua anakan dari parentnya ini itu bisa menggunakan semua yang udah kita set didalam auth konteks
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  // AuthProvider itu adalah otaknya atau pembungkus agar kita bisa menggunakan si AuthContext ini
  return context;
};
