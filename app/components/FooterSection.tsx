import Image from "next/image";

const socials = [
  { label: "discord", href: "https://discord.gg/vXVXKDyzXY", icon: "/icons/discord.webp" },
  { label: "youtube", href: "https://www.youtube.com/@bcnrust", icon: "/icons/youtube.webp" },
  { label: "meetup", href: "https://www.meetup.com/bcnrust/", icon: "/icons/meetup.webp" },
  { label: "twitter", href: "https://twitter.com/bcnrust", icon: "/icons/twitter.webp" },
  { label: "github", href: "https://github.com/BcnRust/", icon: "/icons/github.webp" },
];

export default function FooterSection() {
  return (
    <footer className="px-8 md:px-14 pb-14">
      <div className="max-w-7xl mx-auto">
        <div className="grid place-items-center">
          <h2
            className="font-bricolage font-semibold tracking-tighter leading-[0.85] text-ink flex"
            style={{ fontSize: "clamp(3rem, 7.5vw, 7rem)" }}
          >
            Be part of<br />
            <span className="flex items-center h-fit w-fit pl-10 pr-2">
              <div
                className="w-fit h-fit p-1 rounded-full flex gap-4 items-baseline justify-center "
                style={{ background: "#C93B22" }}
              >
                <Image
                  src="/bcnrust.png"
                  alt="BcnRust"
                  width={70}
                  height={70}
                  priority
                  style={{ filter: "brightness(0) invert(1)" }}
                />
              </div>
            </span>
            bcnrust
          </h2>
        </div >

        {/* Bottom bar */}
        < div className="mt-24 pt-10 border-t border-ink/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8" >
          <a className="flex items-center gap-4">
          </a>

          <div className="flex items-center gap-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={s.label}
              >
                <img
                  src={s.icon}
                  alt={s.label}
                  className="h-5 w-auto"
                />
              </a>
            ))}
          </div>
        </div >

      </div >
    </footer >
  );
}
