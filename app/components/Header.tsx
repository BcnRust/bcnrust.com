import Image from "next/image";

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-20 px-8 md:px-14 py-7 flex items-center justify-between">
      <a href="/" className="flex items-center gap-4">
        <div
          className="w-fit h-fit p-1 rounded-full flex items-center justify-center"
          style={{ background: "#C93B22" }}
        >
          <Image
            src="/bcnrust.png"
            alt="BcnRust"
            width={36}
            height={36}
            priority
            style={{ filter: "brightness(0) invert(1)", width: 32, height: "auto" }}
          />
        </div>
        <span className="font-bricolage font-black text-ink text-2xl tracking-tight">
          bcnrust
        </span>
      </a>
    </header>
  );
}
