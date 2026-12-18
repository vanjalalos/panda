import React from "react";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import CtaSection from "./CtaSection";
import ServiceSection from "./ServiceSection";
import MapSection from "./MapSection";
import TestimonialSection from "./TestimonialSection";

const HomeMain = () => {
  return (
    <>
      <HeroSection />
      <ServiceSection />
      <CtaSection />
      <AboutSection />

      <TestimonialSection testimonial_space="" />

      <MapSection />
    </>
  );
};

export default HomeMain;
