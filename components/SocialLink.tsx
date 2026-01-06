import Image from "next/image"

export const SocialLink = ({ url, text = "Social Link", iconSrc = "/ferris.png" }: { url: string, text: string, iconSrc: string }) => {
  return <a className="flex flex-row gap-3 border-b border-b-white hover:border-b-black 
    pb-1" href={url} target="_blank">
    <img
      src={iconSrc}
      alt={text + " icon"}
      className="h-5 w-auto"
    />
    <p>{text}</p>
  </a>
}