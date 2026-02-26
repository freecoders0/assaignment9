import React from "react";
import HeroSlider from "./HeroSlider";
import PopularServices from "./PopularServices";
import PetsCare from "./petsCare";
import Meetourexparts from "./Meetourexparts";

const Home = () => {
  return (
    <div>
      <HeroSlider></HeroSlider>
      <Meetourexparts></Meetourexparts>
      <PopularServices></PopularServices>
      <PetsCare></PetsCare>
    </div>
  );
};

export default Home;
