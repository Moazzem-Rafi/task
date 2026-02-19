import React from "react";
import Images from "./Images";
import shoe from "/src/assets/shoeNew.png";
import { FaStar } from "react-icons/fa6";
import { IoMdStarOutline } from "react-icons/io";

const Card = ({product}) => {
  return (
    <div>
      <div className="w-[400px] h-[600px] bg-amber-100 pt-10 pr-10 pl-10">
        <div className="border-2 border-[#987868] p-[50px] rounded-2xl">
          <Images className={"w-[800px] h-[150px]"} imgSrc={product} />
        </div>
        <h1 className="text-2xl font-semibold w-[200px] text-[#564137] pt-6">
          Lorem Ipsum Dolor Sit{" "}
        </h1>
        <p className=" font-normal pt-3 w-[300px] text-[#987868]">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non, minima?
        </p>
        <div className="pt-10 flex items-center gap-x-15 ">
          <h4 className="text-[#564137] text-5xl font-bold ">$20</h4>
          <div className="">
            <div className="flex items-center gap-x-2 border-b-3 pb-2 px-3">
              <FaStar className="text-2xl " />
              <FaStar className="text-2xl" />
              <FaStar className="text-2xl" />
              <IoMdStarOutline className="text-3xl" />
            </div>
            <p className="pl-6 text-[#564137] ">Discount 50%</p>
          </div>
        </div>
      </div>
      <button className="bg-red-400 w-[400px] text-xl py-3 text-white font-medium">
        Add To Cart
      </button>
    </div>
  );
};

export default Card;
