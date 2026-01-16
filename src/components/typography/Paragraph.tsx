import type TagsType from "@/types/TagsType";

export const P = ({ children, className }: TagsType) => (
  <p
    className={`leading-7 text-base text-muted-foreground [&:not(:first-child)]:mt-6 ${className}`}
  >
    {children}
  </p>
);
