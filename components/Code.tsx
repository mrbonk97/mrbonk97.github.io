import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export function Code({ children, className }: Props) {
  return (
    <code
      className={cn(
        "px-2 rounded box-decoration-clone font-semibold bg-secondary text-custom-100",
        className,
      )}
    >
      {children}
    </code>
  );
}
