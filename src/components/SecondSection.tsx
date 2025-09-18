export default function SecondSection() {
  return (
    <section className="h-screen w-full top-0 relative">
      {/* <img
        src="\images\Revolutionizing_Space_Tech_Desktop_ec67ad03c2.jpg"
        alt="Mars Planet"
        className="object-cover w-full h-full hidden lg:block"
      />
      <img
        src="\images\Revolutionizing_Space_Tech_Desktop_ec67ad03c2.jpg"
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
        <source src="https://cdn.pixabay.com/video/2015/08/10/236-135863777.mp4?download" />
      </video>
      <video
        autoPlay
        muted
        loop
        playsInline
        className="object-cover w-full h-[70%]  lg:hidden "
      >
        <source src="https://cdn.pixabay.com/video/2015/08/10/236-135863777.mp4?download" />
      </video>

      <div className="absolute inset-0 lg:bg-black/20"></div>

      <div className="hidden  absolute inset-0 lg:flex flex-col  mt-34 items-end px-14   text-white">
        <div>
          <h1 className="text-3xl md:text-5xl font-semibold max-w-xl">
            REVOLUTIONIZING SPACE TECHNOLOGY
          </h1>
          <p className="mt-4 max-w-3xl text-xs md:text-lg">
            SpaceX’s Starship spacecraft and Super Heavy rocket is a fully
            reusable transportation system designed to carry both crew and cargo
            to Earth orbit, the Moon, Mars, and beyond.
          </p>
          <button className="mt-6 rounded-sm border border-white/45 px-6 py-3 text-sm font-light hover:bg-white hover:cursor-pointer hover:text-black transition">
            LEARN MORE →
          </button>
        </div>
      </div>

      <div className="lg:hidden absolute bottom-[30%] left-0 w-full h-16 m-0 bg-gradient-to-b from-transparent to-black"></div>

      <div className="lg:hidden h-[30%]    flex flex-col justify-center items-start px-7   text-white bg-black">
        <h1 className="text-2xl  font-semibold max-w-5xl">
          REVOLUTIONIZING SPACE TECHNOLOGY
        </h1>
        <p className="mt-2 max-w-3xl text-sm ">
          SpaceX’s Starship spacecraft and Super Heavy rocket is a fully
          reusable transportation system designed to carry both crew and cargo
          to Earth orbit, the Moon, Mars, and beyond.
        </p>
        <button className="mt-3 rounded-sm border border-white/45 px-5 py-4 text-xs font-light hover:bg-white hover:cursor-pointer hover:text-black transition">
          LEARN MORE →
        </button>
      </div>
    </section>
  );
}
