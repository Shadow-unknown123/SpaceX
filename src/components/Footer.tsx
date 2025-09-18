export default function Footer() {
  return (
    <>
      <footer className="bg-black text-white h-36 lg:h-18 py-3 relative ">
        <div className="flex flex-col lg:flex-row justify-around items-center mt-5 lg:mt-0">
          <button className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center order-3 lg:order-0">
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.91326 5.26514L10.4871 1.2002H9.64019L6.53705 4.72973L4.05857 1.2002H1.19995L4.94789 6.53748L1.19995 10.8002H2.04688L5.32388 7.07289L7.94133 10.8002H10.8L6.91305 5.26514H6.91326ZM5.75327 6.5845L5.37353 6.05303L2.35204 1.82404H3.65287L6.09125 5.23697L6.47099 5.76844L9.64059 10.2047H8.33976L5.75327 6.5847V6.5845Z"
                fill="#F0F0FA"
              ></path>
            </svg>
          </button>
          <div className="flex gap-3 lg:gap-8 text-xs order-0">
            <a href="#">CAREERS</a>
            <a href="#">UPDATES</a>
            <a href="#">PRIVACY POLICY</a>
            <a href="#">SUPPLIERS</a>
          </div>
          <div>
            <p className="text-xs order-2 py-3 lg:py-0">@2025 SPACEX</p>
          </div>
        </div>
      </footer>
    </>
  );
}
