import React from "react";
import one from "../../assets/images/herosection/1.png";
import two from "../../assets/images/herosection/2.png";
import banner from "../../assets/images/herosection/Banner.png";

const HeroSection = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 grid-rows-[300px_300px] gap-6 mt-10 layout">
      {/* LEFT BIG BANNER */}
      <div
        className="col-span-2 row-span-2 rounded-2xl bg-cover bg-center p-10 flex flex-col justify-center text-white relative overflow-hidden"
        style={{ backgroundImage: `url(${one})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-green-900/60"></div>

        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Fresh & Healthy <br /> Organic Food
          </h1>

          <div className="flex items-center gap-2 mt-4">
            <span className="block w-1 h-14 bg-black"></span>
            <div className="">
              <p className="text-sm flex gap-2 items-center">
                Sale up to
                <span className="bg-orange-500 text-white px-3.5 py-1.5 rounded-xs text-sm font-semibold flex items-center justify-center">
                  30% OFF
                </span>
              </p>

              <p className="mt-2 text-sm opacity-90">
                Free shipping on all your order.
              </p>
            </div>
          </div>

          <button className="mt-6 w-fit bg-white text-green-700 font-semibold px-6 py-3 px-10 rounded-full  hover:bg-green-100 transition">
            Shop Now →
          </button>
        </div>
      </div>

      {/* TOP RIGHT BANNER */}
      <div
        className="rounded-2xl bg-cover bg-position-[40%_50%] p-6 flex flex-col justify-center relative overflow-hidden border"
        style={{ backgroundImage: `url(${two})` }}
      >
        <div className="absolute inset-0 "></div>

        <div className="relative z-10">
          <p className="text-sm uppercase text-gray-900 font-medium">
            Summer Sale
          </p>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">75% OFF</h2>
          <p className="text-sm text-gray-600 mt-1">Only Fruit & Vegetable</p>

          <button className="mt-4 text-green-700 font-semibold flex items-center gap-2 hover:underline">
            Shop Now →
          </button>
        </div>
      </div>

      {/* BOTTOM RIGHT BANNER */}
      <div
        className="rounded-2xl bg-cover bg-center p-6 flex flex-col justify-center items-center text-center relative overflow-hidden"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="absolute inset-0 bg-green-900/70"></div>

        <div className="relative z-10 text-white">
          <p className="text-sm uppercase opacity-80">Best Deal</p>
          <h2 className="text-3xl font-bold mt-2">
            Special Products <br /> Deal of the Month
          </h2>

          <button className="mt-4 mx-auto  text-primary font-semibold flex items-center gap-2 hover:underline">
            Shop Now →
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
