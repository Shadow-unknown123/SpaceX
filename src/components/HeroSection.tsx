export default function HeroSection() {
  return (
    <section className="h-screen w-full top-0 absolute">
      {/* <img
        src="\images\Mars_Web_8fafe15a48.jpg"
        alt="Mars Planet"
        className="object-cover w-full h-full hidden lg:block"
      />
      <img
        src="\images\Mars_Web_8fafe15a48.jpg"
        alt="Mars Planet"
        className="object-cover w-full h-[70%]  lg:hidden "
      /> */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="object-cover w-full h-full hidden lg:block"
      >
        <source src="https://cdn.pixabay.com/video/2023/04/25/160399-821086398.mp4?download" />
      </video>
      <video
        autoPlay
        muted
        loop
        playsInline
        className="object-cover w-full h-[70%]  lg:hidden "
      >
        <source src="https://cdn.pixabay.com/video/2023/04/25/160399-821086398.mp4?download" />
      </video>

      <div className="absolute inset-0 lg:bg-black/10"></div>
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent"></div>

      <div className="hidden  absolute inset-0 lg:flex flex-col justify-center items-start lg:px-40  xl:px-56 text-white">
        <h1 className="text-3xl md:text-5xl font-semibold max-w-xl">
          MAKING LIFE MULTIPLANETARY
        </h1>
        <p className="mt-4 max-w-3xl text-xs md:text-lg">
          SpaceX was founded under the belief that a future where humanity is
          out exploring the stars is fundamentally more exciting than one where
          we are not.
        </p>
        <button className="mt-6 rounded-sm border border-white/45 px-6 py-3 text-sm font-light hover:bg-white hover:cursor-pointer hover:text-black transition">
          EXPLORE →
        </button>
      </div>

      <div className="lg:hidden absolute bottom-[30%] left-0 w-full h-16 m-0 bg-gradient-to-b from-transparent to-black"></div>

      <div className="lg:hidden h-[30%]   flex flex-col justify-center items-start px-7   text-white bg-black">
        <h1 className="text-2xl  font-semibold max-w-xl">
          MAKING LIFE MULTIPLANETARY
        </h1>
        <p className="mt-2 max-w-3xl text-sm ">
          SpaceX was founded under the belief that a future where humanity is
          out exploring the stars is fundamentally more exciting than one where
          we are not.
        </p>
        <button className="mt-3 rounded-sm border border-white/45 px-5 py-4 text-xs font-light hover:bg-white hover:cursor-pointer hover:text-black transition">
          EXPLORE →
        </button>
      </div>
    </section>
  );
}
