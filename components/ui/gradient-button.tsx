import { cn } from "@/lib/utils/cn";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};

export default function GradientButton({
  children,
  className,
  ...props
}: Props) {
  return (
    <button
      {...props}
      className={cn(
        "rounded-full bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-400 px-6 py-3 font-semibold text-white shadow-lg transition duration-200 hover:scale-[1.02] active:scale-[0.98]",
        className,
      )}
    >
      {children}
    </button>
  );
}
