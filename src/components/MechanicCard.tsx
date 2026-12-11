import Link from "next/link";

interface MechanicCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
}

export default function MechanicCard({
  title,
  description,
  icon,
  href,
}: MechanicCardProps) {
  return (
    <Link href={href} className="group block">
      <div className="flex flex-col gap-3 h-full bg-white rounded-2xl border border-slate-200 shadow-sm p-6 transition-transform duration-200 ease-in-out group-hover:scale-[1.02] group-hover:shadow-md">
        <div className="text-4xl">{icon}</div>
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
      </div>
    </Link>
  );
}
