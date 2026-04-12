import SectionHeader from "./SectionHeader";

type Sponsor = {
  name: string;
  logo: string;
  href: string;
  scale: number;
};

const sponsors: Sponsor[] = [
  { name: "Proton", logo: "/sponsors/proton.png", href: "https://proton.me", scale: 1.1 },
  { name: "Tienda Cables", logo: "/sponsors/tiendacables.png", href: "https://www.tiendacables.com", scale: 4 },
  { name: "CREATORS", logo: "/sponsors/creators.png", href: "https://creators.industries", scale: 1.2 },
  { name: "Become a sponsor", logo: "/sponsors/become.png", href: "https://discord.gg/vXVXKDyzXY", scale: 1.1 },
];


export default function SponsorsSection() {
  return (
    <section id="sponsors" className="flex flex-col px-28 md:px-14 pb-24 md:pb-32">
      {/* Logo wall */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y md:divide-x border-l border-l-ink/10 divide-ink/10">
        {sponsors.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center h-56 md:h-64 px-10 transition-colors duration-200 hover:bg-white/40"
          >
            <img
              src={s.logo}
              alt={s.name}
              style={{ height: `${s.scale * 50}px` }}
              className="select-none object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-200"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
