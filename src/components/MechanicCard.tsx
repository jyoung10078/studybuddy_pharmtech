import Link from "next/link";

type Props = { slug: string; title: string; description: string };

function Illustration({ slug }: { slug: string }) {
  return (
    <svg viewBox="-120 -80 240 160" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden>
      {Array.from({ length: 32 }, (_, i) => {
        switch (slug) {
          case "math":
            return <ellipse key={i} rx="70" ry="26" transform={`rotate(${i * 5.625})`} />;
          case "sig":
            return <ellipse key={i} rx="25" ry="42" transform={`translate(${3.5*i-54} ${23*Math.sin(i/5)}) rotate(-24)`} />;
          case "federal-law":
            return <rect key={i} x="-47" y="-33" width="94" height="66" rx="5" transform={`translate(0 ${i*1.6-25}) scale(1 .7) rotate(${i*2-30})`} />;
          default:
            return <ellipse key={i} cx="32" rx="39" ry="22" transform={`rotate(${i*11.25})`} />;
        }
      })}
    </svg>
  );
}

export default function MechanicCard({ slug, title, description }: Props) {
  return (
    <Link href={`/study/${slug}`} className="mode">
      <div className={`art ${slug}`}><Illustration slug={slug} /></div>
      <h3>{title}<span aria-hidden>↗</span></h3>
      <p>{description}</p>
    </Link>
  );
}
