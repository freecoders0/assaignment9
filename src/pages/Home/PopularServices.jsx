import React, { useEffect, useState } from "react";

const PopularServices = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("/data/services.json")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.log(err));
  }, []);

  console.log(services);
  return (
    <div className="mt-20 mx-10">
      <h3 className="text-4xl font-bold text-center">Popular Pets Section</h3>
      <div className="grid md:grid-cols-3 grid-cols-1  gap-10 mt-10 ">
        {services.slice(0, 6).map((service) => (
          <div className="card bg-base-100 w-96 shadow-2xl">
            <figure>
              <img
                className="w-full h-[300px] object-cover "
                src={service?.image}
                alt="Shoes"
              />
            </figure>
            <div className="card-body p-4">
              <h2 className="card-title">{service?.serviceName} </h2>
              <div className="mt-2 flex justify-between ">
                <p className="text-2xl font-semibold text-green-600">
                  Price: <span>{service?.price} </span>$
                </p>
                <p className="text-xl text-red-600">
                  Rating: {service?.rating}{" "}
                </p>
              </div>
              <div className="card-actions justify-center">
                <button className="btn btn-primary">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularServices;
