import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
}: FeatureCardProps) {
    return (
        <div className="rounded-lg border border-white/10 bg-white/5 p-6 text-center">
            <Icon className="mx-auto mb-4 h-8 w-8 text-white" />
            <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
            <p className="text-sm text-white/80">{description}</p>
        </div>
    )
}