export default function ThirdSection() {
  return (
    <section className="h-screen w-full relative ">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="object-cover w-full h-full hidden lg:block"
      >
        <source src="https://cdn.pixabay.com/video/2024/10/16/236653.mp4?download" />
      </video>
      <video
        autoPlay
        muted
        loop
        playsInline
        className="object-cover w-full h-[70%]  lg:hidden "
      >
        <source src="https://cdn.pixabay.com/video/2024/10/16/236653.mp4?download" />
      </video>

      <div className="absolute inset-0 lg:bg-black/20"></div>

      <div className="hidden  absolute inset-0 lg:flex flex-col justify-center items-start lg:px-40  xl:px-56 text-white">
        <h1 className="text-3xl md:text-5xl font-semibold max-w-xl">
          DELIVERING HIGH-SPEED INTERNET FROM SPACE
        </h1>
        <p className="mt-4 max-w-3xl text-xs md:text-lg">
          Starlink is the world’s most advanced satellite constellation in
          low-Earth orbit, delivering reliable broadband internet capable of
          supporting streaming, online gaming, video calls, and more.
        </p>
        <button className="mt-6 rounded-sm border border-white/45 px-6 py-3 text-sm font-light hover:bg-white hover:cursor-pointer hover:text-black transition">
          ORDER NOW →
        </button>
      </div>

      <div className="lg:hidden absolute bottom-[30%] left-0 w-full h-16 m-0 bg-gradient-to-b from-transparent to-black"></div>

      <div className="lg:hidden h-[30%]   flex flex-col justify-center items-start px-7   text-white bg-black">
        <h1 className="text-2xl  font-semibold max-w-xl">
          DELIVERING HIGH-SPEED INTERNET FROM SPACE
        </h1>
        <p className="mt-2 max-w-3xl text-sm ">
          Starlink is the world’s most advanced satellite constellation in
          low-Earth orbit, delivering reliable broadband internet capable of
          supporting streaming, online gaming, video calls, and more.
        </p>
        <button className="mt-3 rounded-sm border border-white/45 px-5 py-4 text-xs font-light hover:bg-white hover:cursor-pointer hover:text-black transition">
          ORDER NOW →
        </button>
      </div>
      <div className="hidden lg:block absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-black pointer-events-none"></div>
    </section>
  );
}
