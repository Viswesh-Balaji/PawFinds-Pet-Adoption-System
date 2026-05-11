import React from "react";
import HomeLandingContainer from "./HomeLandingContainer";
import CardBelowHome from "./CardBelowHome";
import AdminMission from "./AdminMission";
import PlanningToAdoptAPet from "./PlanningToAdoptAPet";

const Home = (props) => {
  return (
    <>
      <HomeLandingContainer description={props.description} />
      <CardBelowHome />
      <AdminMission />
      <PlanningToAdoptAPet />
    </>
  );
};

export default Home;
