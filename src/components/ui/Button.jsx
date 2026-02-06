import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
    "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent disabled:opacity-50 disabled:pointer-events-none ring-offset-background",
    {
        variants: {
            variant: {
                default: "bg-brand-blue text-white hover:bg-brand-blue/90",
                destructive: "bg-red-500 text-white hover:bg-red-600",
                outline:
                    "border border-brand-blue text-brand-blue hover:bg-brand-blue/10",
                secondary: "bg-brand-silver text-brand-blue hover:bg-brand-silver/80",
                ghost: "hover:bg-brand-silver/50 text-brand-blue",
                link: "underline-offset-4 hover:underline text-brand-blue",
            },
            size: {
                default: "h-10 py-2 px-4",
                sm: "h-9 px-3 rounded-md",
                lg: "h-12 px-8 rounded-md text-base",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

const Button = ({ className, variant, size, ...props }) => {
    return (
        <button
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
    );
};

export { Button, buttonVariants };
