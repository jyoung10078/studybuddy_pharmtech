import MechanicCard from "@/components/MechanicCard";

const mechanics = [
  {
    title: "Pharmacology Flashcards",
    description:
      "Practice Brand/Generic names, drug classes, and indications",
    icon: "💊",
    href: "/study/pharmacology",
  },
  {
    title: "Pharmacy Math",
    description:
      "Solve randomized dose calculations with step-by-step solutions",
    icon: "🧮",
    href: "/study/math",
  },
  {
    title: "Sig Decoder",
    description:
      "Translate prescription abbreviations and spot dangerous errors",
    icon: "℞",
    href: "/study/sig",
  },
  {
    title: "Federal Law Drills",
    description:
      "Compare controlled substance schedules, DEA forms, and refill rules",
    icon: "⚖️",
    href: "/study/federal-law",
  },
  {
    title: "Case Vignettes",
    description:
      "Answer role-boundary scenarios with detailed answer explanations",
    icon: "📋",
    href: "/study/case-vignette",
  },
];

export default function DashboardPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <header className="mb-10">
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
          PTCB Study Buddy
        </h1>
        <p className="mt-2 text-lg text-slate-500">
          Choose a study mechanic to begin your practice session.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mechanics.map((m) => (
          <MechanicCard
            key={m.href}
            title={m.title}
            description={m.description}
            icon={m.icon}
            href={m.href}
          />
        ))}
      </div>
    </main>
  );
}
