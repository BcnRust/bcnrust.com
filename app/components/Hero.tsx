const photos = ["/meetup_4.png", "/meetup_2.png", "/meetup_3.png", "/meetup.png"];

export default function Hero() {
  const [featured, ...rest] = photos;

  return (
    <section className="relative flex px-20 pt-34 pb-28 h-fit w-full gap-5 ">
      <div className="h-full w-full flex flex-col gap-5">
        {/* Photo gallery: 1 big feature + 3 strip */}
        <img
          src={featured}
          alt=""
          className="w-full h-112.5 object-cover rounded-xl"
        />

        {/* Headline + info column */}
        <div className="w-full h-fit flex flex-col justify-start items-center text-center gap-10 -mt-14">
          <h1
            className="font-bricolage font-semibold text-nowrap text-center tracking-tighter leading-[0.82] bg-[#B5192D] px-8 py-2 rounded-md
              text-white rotate-1"
            style={{ fontSize: "clamp(3rem, 7vw, 7rem)" }}
          >
            rust barcelona
          </h1>
          <p
            className="font-bricolage text-center w-1/2 text-wrap text-2xl"
          >the barcelona rust community. open to all levels of rust knowledge. we accept talks anytime. join discord and send your proposal.
          </p>
          <a
            href="https://discord.gg/vXVXKDyzXY"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bricolage tracking-[0.28em] text-white transition-colors bg-[#424eec]
              px-3 py-1 rounded-md text-lg flex flex-row justify-center items-center gap-3"
          >
            <img
              src={"/icons/discord.webp"}
              className="h-7 w-auto"
            />
            discord
          </a>

        </div>
      </div>
    </section>
  );
}
