import React from "react";

const PetsCare = () => {
  return (
    <div className="">
      <div className="m-10">
        {" "}
        <h1 className="md:text-5xl text-2xl text-green-500 font-bold text-center">
          Winter Care Tips for pets
        </h1>
        <div className=" grid grid-cols-1 md:grid-cols-3 mt-10 gap-3">
          <div className="p-5 shadow-2xl">
            <img src="/dog food.jpg" alt="" srcset="" />
            <h3 className=" text-2xl font-bold">FEED WELL</h3>
            <p>
              Give your pet plenty of food and water, because keeping warm
              outdoors takes energy.
            </p>
          </div>
          <div className="p-5 shadow-2xl">
            <img src="/dog feed.jfif" alt="" srcset="" />
            <h3 className="text-2xl font-bold">CHECK PAWS</h3>
            <p>
              Wipe with a damp towel to remove salt, and check for ice
              accumulation and damage.
            </p>
          </div>
          <div className="p-5 shadow-2xl">
            <img src="/dog home (1).jfif" alt="" srcset="" />
            <h3 className="text-2xl font-bold">PROVIDE ADEQUATE SHELTER</h3>
            <p>
              If your pet must be outside much of the day, they need a dry,
              draft-free shelter.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PetsCare;
