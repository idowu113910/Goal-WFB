import React from "react";
import { Link } from "react-router-dom";
import girl from "../assets/bro.png";

const CoverPage = () => {
  return (
    <div
      className="grid grid-cols-1 laptop-min:grid-cols-[1fr_1.4fr] desktop:grid-cols-[1fr_2fr]
      gap-10 tablet-min:gap-12 laptop-min:gap-[100px] desktop:gap-[146px]
      px-4 tablet-min:px-10 laptop-min:px-16 desktop:px-[100px]
      py-8 tablet-min:py-12 laptop-min:py-16 desktop:py-[58px]
      items-center"
    >
      <img
        src={girl}
        alt="Illustration"
        className="w-full max-w-[420px] mx-auto laptop-min:max-w-none laptop-min:mx-0 h-auto order-2 laptop-min:order-1"
      />

      <div className="text-start flex flex-col gap-4 tablet-min:gap-5 laptop-min:gap-[25px] items-start order-1 laptop-min:order-2">
        <h1 className="font-montserrat font-semibold text-[28px] tablet-min:text-[32px] laptop-min:text-[34px] desktop:text-[36px] leading-[1.2] desktop:leading-[43.88px] text-black m-0">
          Improve Productivity By Managing{" "}
          <span className="text-[#0585cd]">Your Goals</span>
        </h1>

        <p className="font-montserrat font-normal text-[15px] tablet-min:text-[17px] laptop-min:text-[18px] desktop:text-[20px] leading-[1.5] desktop:leading-[24.38px] tracking-[2%] text-black/80 m-0">
          Lorem ipsum dolor sit amet consectetur. Ut nisl nisl cursus massa sed.
          Turpis ac aliquet lacinia justo turpis amet at arcu. Diam vulputate
          suspendisse aliquam enim sagittis cursiodio ultrices. Condimentum
          lacus nunc rhoncus massa. Tortorstiu ultricies neque aliquam sit non.
          Diam vehicula dignissimepei pellentesque eros vitae. Viverra in vitae
          nunc lorem eget lciou imperdiet tortor. Ac mauris vel non amet eget
          egestas inoriou pellentesque commodo amet. Facilisi sed ut nisi
          pellentesque diam egestas et turpis donor amet.
        </p>

        <Link
          to="/allgoals"
          className="no-underline w-full tablet-min:w-auto text-center p-[14px] tablet-min:p-[16px] rounded-[10px] bg-[#0585cd] font-montserrat font-semibold text-[16px] tablet-min:text-[18px] laptop-min:text-[20px] text-white cursor-pointer hover:bg-[#046ba8] transition-colors"
        >
          Manage Goals
        </Link>
      </div>
    </div>
  );
};

export default CoverPage;
