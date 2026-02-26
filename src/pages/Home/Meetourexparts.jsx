import React from "react";

const Meetourexparts = () => {
  return (
    <div>
      <div className="m-10">
        {" "}
        <h1 className="md:text-5xl text-2xl text-green-500 font-bold text-center">
          Meet Our Expert vets
        </h1>
        <div className=" grid grid-cols-1 md:grid-cols-3 mt-10 gap-3">
          <div className="p-5 shadow-2xl">
            <img src="/H2-Image-2.webp" alt="" srcset="" />
            <h3 className=" text-2xl font-bold">Sophie Votan</h3>
            <p className=" font-semibold text-green-500">Veterinarian </p>
          </div>
          <div className="p-5 shadow-2xl">
            <img src="/meet2.jpg" alt="" srcset="" />
            <h3 className="text-2xl font-bold">Dosle Parma</h3>
            <p className=" font-semibold text-green-500">Veterinarian</p>
          </div>
          <div className="p-5 shadow-2xl">
            <img src="/meet3.webp" alt="" srcset="" />
            <h3 className="text-2xl font-bold">Vinda Uganda</h3>
            <p className=" font-semibold text-green-500">Veterinarian</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Meetourexparts;
