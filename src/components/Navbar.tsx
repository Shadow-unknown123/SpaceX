"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  function toggle() {
    setIsOpen(!isOpen);
    console.log("pressed! :)");
  }

  return (
    <div>
      <nav className="  relative text-gray-300 h-17 bg-black flex  items-center  z-10">
        <div className="flex items-center gap-10 ms-5 2xl:ms-14 ">
          <div>
            <svg
              _ngcontent-mru-c29=""
              xmlns="http://www.w3.org/2000/svg"
              width="147"
              height="19"
              viewBox="0 0 147 19"
              fill="none"
            >
              <g _ngcontent-mru-c29="">
                <path
                  _ngcontent-mru-c29=""
                  d="M33.4556 7.10059C35.9425 7.10059 37.5024 8.14389 37.5024 9.99707V11.2383C37.5024 13.2081 36.1594 14.0693 33.6704 14.0693H24.7524V18.4062H21.3345V7.10059H33.4556ZM146.805 0.544922V0.561523C141.398 1.00137 120.15 3.63015 105.414 18.4062H99.9458L100.557 17.7988C103.641 14.8268 117.282 2.23051 146.803 0.542969L146.805 0.544922ZM56.2397 18.4043H52.1655L50.3599 15.9287H39.8169L41.6274 14H48.9526L45.4292 9.17285L47.5093 6.62012L56.2397 18.4043ZM72.1841 7.09863C74.0086 7.09865 75.3021 7.72865 75.6343 9.07031H62.8081V16.2803H75.6343C75.2694 17.7734 74.4885 18.4042 72.2827 18.4043H62.5786C60.9037 18.4043 59.3268 17.7248 59.3267 15.9209V9.58203C59.3267 7.778 60.9037 7.09868 62.5786 7.09863H72.1841ZM90.7222 12.834H83.8247V16.2803H95.6489V18.4043H80.3481V10.8975H90.7222V12.834ZM120.998 18.4043H115.584L110.775 14.9082H110.777C111.663 14.2168 112.602 13.5232 113.51 12.9014L120.998 18.4043ZM12.9351 7.09863C14.8252 7.09865 15.9037 8.0272 16.2358 9.07031H3.59424V11.5049H13.3979V11.5029C15.3722 11.6154 16.5677 12.4597 16.5679 14.0488V15.8535C16.5677 17.6083 15.5242 18.4014 13.4331 18.4014H3.43018C1.52352 18.4014 0.428522 17.6897 0.112793 16.2783H13.4849V13.6934H3.54541C1.70432 13.7036 0.459473 12.8582 0.459473 11.3691V9.58203C0.459473 7.87612 1.66924 7.09863 3.77686 7.09863H12.9351ZM24.7524 12H33.0435C34.3863 12 34.5356 11.5512 34.5356 10.7412V10.2979C34.5356 9.50218 34.3371 9.07228 32.8774 9.07227H24.7729L24.7524 12ZM109.604 9.87891C108.627 10.4554 107.562 11.1202 106.646 11.7334L100.298 7.09863H105.705L109.604 9.87891ZM109.607 9.88086L109.604 9.87891L109.607 9.87793V9.88086ZM95.811 9.07031H80.3481V7.09863H95.811V9.07031Z"
                  fill="#F0F0FA"
                ></path>
              </g>
            </svg>
          </div>
          <div className="hidden text-[14px] font-semibold 2xl:flex gap-8 mt-1 ">
            <div>
              <a href="#">VEHICLES</a>
            </div>
            <div>
              <a href="#">LAUNCHES</a>
            </div>
            <div>
              <a href="#">HUMAN SPACEFLIGHT</a>
            </div>
            <div>
              <a href="#">RIDESHARE</a>
            </div>
            <div>
              <a href="#">STARLINK</a>
            </div>
            <div>
              <a href="#">STARSHIELD</a>
            </div>
            <div>
              <a href="#">COMPANY</a>
            </div>
            <div>
              <a href="#">SHOP</a>
            </div>
          </div>
        </div>
        <div className="flex-1"></div>
        <div className="hidden text-[11px] 2xl:flex justify-between w-64 b border  border-white/45 px-3 py-2 me-24 rounded-s-sm">
          <div>UPCOMING LAUNCHES</div>
          <div>T-03:12:43</div>
        </div>
        <div
          className="2xl:hidden me-6 text-3xl font-light text-white/70"
          onClick={() => toggle()}
        >
          <svg
            _ngcontent-icb-c31=""
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              _ngcontent-icb-c31=""
              d="M24 19L0 19L1.74849e-07 18L24 18V19Z"
              fill="#D9D9D9"
            ></path>
            <path
              _ngcontent-icb-c31=""
              d="M24 12L0 12L1.74849e-07 11L24 11V12Z"
              fill="#D9D9D9"
            ></path>
            <path
              _ngcontent-icb-c31=""
              d="M24 5L0 5L1.74849e-07 4L24 4V5Z"
              fill="#D9D9D9"
            ></path>
          </svg>
        </div>
      </nav>
      {isOpen && (
        <div className="h-screen w-screen bg-black absolute z-10  ps-5 ">
          <ul className="text-lg font-semibold text-white/80 flex flex-col gap-y-6 mt-3">
            <li>VEHICLES</li>
            <li>LAUNCHES</li>
            <li>HUMAN SPACEFLIGHT</li>
            <li>RIDESHARE</li>
            <li>STARLING</li>
            <li>STARSHIELD</li>
            <li>COMPANY</li>
            <li>SHOP</li>
          </ul>
          <div className="mt-10">
            <h1 className="text-lg font-semibold text-white/80">
              UPCOMING LAUNCHES
            </h1>
            <hr className="bg-white/80 mt-2 mb-3" />
            <div className="text-white/90 flex justify-between">
              <div className="flex">
                <img
                  src="\images\SCL_40_600x600_85f8fc5f4a_bf0f7e6c4a.jpg"
                  alt="Starlink Mission 1"
                  className="h-16 w-16 rounded-lg"
                />
                <div className="flex flex-col justify-center ps-3">
                  <h1 className="text-sm">Starlink Mission</h1>
                  <p className="text-xs">T-17:20:08</p>
                </div>
              </div>
              <div className="me-7 flex justify-center items-center">
                <svg
                  _ngcontent-icb-c39=""
                  width="15"
                  height="13"
                  viewBox="0 0 13 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    _ngcontent-icb-c39=""
                    d="M11.9893 5.58371L12.2471 5.89914L11.9893 6.21555L8.10059 10.9782L7.3252 10.3454L10.5479 6.39914L1.39941 6.39914L1.39941 5.39914L10.5479 5.39914L7.3252 1.45383L8.10059 0.821014L11.9893 5.58371Z"
                    fill="#F0F0FA"
                    fillOpacity="0.8"
                  ></path>
                </svg>
              </div>
            </div>
            <hr className="bg-white/80 mt-3 mb-3" />
            <div className="text-white/90 flex justify-between">
              <div className="flex">
                <img
                  src="\images\SLC_4_E_600x600_24dd9e969c.jpg"
                  alt="Starlink Mission 1"
                  className="h-16 w-16 rounded-lg"
                />
                <div className="flex flex-col justify-center ps-3">
                  <h1 className="text-sm">Starlink Mission</h1>
                  <p className="text-xs">September 17, 2025 20:41</p>
                </div>
              </div>
              <div className="me-7 flex justify-center items-center">
                <svg
                  _ngcontent-icb-c39=""
                  width="15"
                  height="13"
                  viewBox="0 0 13 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    _ngcontent-icb-c39=""
                    d="M11.9893 5.58371L12.2471 5.89914L11.9893 6.21555L8.10059 10.9782L7.3252 10.3454L10.5479 6.39914L1.39941 6.39914L1.39941 5.39914L10.5479 5.39914L7.3252 1.45383L8.10059 0.821014L11.9893 5.58371Z"
                    fill="#F0F0FA"
                    fillOpacity="0.8"
                  ></path>
                </svg>
              </div>
            </div>
            <hr className="bg-white/80 mt-3 mb-3" />
          </div>
        </div>
      )}
    </div>
  );
}
