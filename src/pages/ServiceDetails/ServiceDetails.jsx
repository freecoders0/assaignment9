import React, { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router";

const ServiceDetails = () => {
  const { id } = useParams();

  const [services, setServices] = useState([]);
  const [ServiceDetails, setServiceDetails] = useState(null);

  useEffect(() => {
    fetch("/data/services.json")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.log(err));
  }, []);
  useEffect(() => {
    const findresult = services.find((service) => service.serviceId == id);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setServiceDetails(findresult);
  }, [id, services, setServiceDetails]);

  return (
    <div className="flex justify-center items-center p-[50px]">
      <div>
        {" "}
        <img
          className="flex  items-center w-1/2  "
          src={ServiceDetails?.image}
          alt=""
          srcset=""
        />
      </div>
      <div className="  w-1/2 ">
        <h2 className="text-3xl"> {ServiceDetails?.serviceName} </h2>
        <p className="text-l mt-10"> {ServiceDetails?.description} </p>
      </div>
    </div>
  );
};

export default ServiceDetails;
