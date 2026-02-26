import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { toast, ToastContainer } from "react-toastify";

const Services = () => {
  const [services, setServices] = useState([]);
  const [showform, setshowform] = useState(true);

  useEffect(() => {
    fetch("/data/services.json")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.log(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setshowform(false);
    toast.success("Form Submitted");
  };

  return (
    <div>
      <h3 className="text-4xl font-bold text-center">Pets Service Section</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10 ">
        {services.map((service) => (
          <motion.div
            initial={false}
            animate={{
              scale: 1,
              transition: { duration: 2 },
            }}
            className="card bg-base-100 w-96 shadow-2xl"
          >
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
                <Link
                  to={`/details/${service?.serviceId} `}
                  className="btn btn-primary"
                >
                  View Details
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-[50px] mb-[50px] p-[20px]  bg-green-200 ">
        <h2 className="font-bold text-4xl text-center text-green-400">
          Book NOw
        </h2>
        {showform && (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-center items-center"
          >
            <input
              type="text"
              className="w-1/2 shadow-2xs"
              name=""
              placeholder="Full Name"
              id=""
            />
            <input
              type="email"
              className="w-1/2 shadow-2xs mt-2 mb-2"
              name="Email"
              id=""
              placeholder="Input Email"
            />
            <input
              type="number"
              className="w-1/2 shadow-2xs"
              name="Phone Number"
              id=""
              placeholder="Phone Number"
            />
            <button className="bg-red-500 mt-3 rounded-4xl p-3 text-white ">
              Book now
            </button>
          </form>
        )}{" "}
        {!showform && (
          <p className="text-green-500">Form Sumbited Successfull</p>
        )}
      </div>
      )<ToastContainer></ToastContainer>
    </div>
  );
};

export default Services;
