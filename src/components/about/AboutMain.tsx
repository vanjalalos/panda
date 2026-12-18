import React from "react";
import Breadcrumb from "../common/breadcrumb/Breadcrumb";
import MissionSection from "./MissionSection";
import TestimonialSection from "../home/TestimonialSection";
import AboutWhyWeSection from "./AboutWhyWeSection";
import AboutTeamSection from "./AboutTeamSection";

const AboutMain = () => {
  return (
    <>
      <Breadcrumb title="O nama" subTitle="O nama" />
      <MissionSection />
      <TestimonialSection testimonial_space="testimonial-area pt-85 pb-85" />
      <AboutWhyWeSection />
      <AboutTeamSection />
    </>
  );
};

export default AboutMain;
