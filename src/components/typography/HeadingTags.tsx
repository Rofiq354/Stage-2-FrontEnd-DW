import type TagsType from "@/types/TagsType";

export const H1 = ({ children, className = "" }: TagsType) => (
  <h1
    className={`scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance ${className}`}
  >
    {children}
  </h1>
);

export const H2 = ({ children, className = "" }: TagsType) => (
  <h2
    className={`scroll-m-20 pb-2 text-3xl font-semibold tracking-tight first:mt-0 ${className}`}
  >
    {children}
  </h2>
);

export const H3 = ({ children, className = "" }: TagsType) => (
  <h3
    className={`scroll-m-20 text-2xl font-semibold tracking-tight ${className}`}
  >
    {children}
  </h3>
);

export const H4 = ({ children, className = "" }: TagsType) => (
  <h4
    className={`scroll-m-20 text-xl font-semibold tracking-tight ${className}`}
  >
    {children}
  </h4>
);
