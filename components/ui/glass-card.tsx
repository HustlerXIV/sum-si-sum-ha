import { cn } from "@/lib/utils/cn";

export default function GlassCard({
  children,
  className,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
}>) {
  return (
    <div className={cn("glass rounded-[28px] p-6", className)}>{children}</div>
  );
}
