import { SocialLink } from "@/components/SocialLink";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center ">
      <main className="flex w-full flex-col items-center justify-start gap-10">
        <div className="flex flex-col h-fit w-full  items-center justify-center gap-5">
          <Image
            src="/bcnrust.png"
            alt="bcnrust logo"
            width={100}
            height={100}
            priority
          />
          <h1 className="font-extrabold font-syne text-4xl">BCNRUST</h1>
          <p className="font-mono w-full px-5 text-center text-lg md:w-5/12 md:px-3">
            the barcelona rust community. open to all levels of rust knowledge. we accept talks anytime. join discord and send your proposal.</p>
        </div>
        <div className="h-fit w-full flex flex-col justify-center items-center font-mono gap-5 md:flex-row ">
          <SocialLink text="discord" iconSrc="/icons/discord.webp" url="https://discord.gg/vXVXKDyzXY" />
          <SocialLink text="youtube" iconSrc="/icons/youtube.webp" url="https://www.youtube.com/@bcnrust" />
          <SocialLink text="meetup" iconSrc="/icons/meetup.webp" url="https://www.meetup.com/bcnrust/" />
          <SocialLink text="twitter" iconSrc="/icons/twitter.webp" url="https://twitter.com/bcnrust" />
          <SocialLink text="github" iconSrc="/icons/github.webp" url="https://github.com/BcnRust/" />
        </div>
      </main >
    </div >
  );
}
