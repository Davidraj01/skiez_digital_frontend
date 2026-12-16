import React, { useEffect } from "react";
import CardContainer from "../components/CardContainer";
import StackHome from "../components/StackHome";
import HomeSection from "@/components/HomeSection";
import GCHeroWave from "@/components/GCHeroWave";
import Showcase from "@/components/Showcase";
import MakeInIndiaStats from "@/components/MakeInIndiaStats";
import StudioMotionReel from "@/components/StudioMotionReel";

const Home = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;
    // Title
    document.title = "Skiez Digital Marketing for Web Development & Growth";

    // Meta description
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      "content",
      "Skiez Digital is a Chennai agency driving brand growth with smart marketing, social media, web dev and ads. We focus on delivering measurable business results."
    );

    // ✅ Canonical
    let canonical = document.querySelector("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = "https://www.skiezdigital.com/";
  }, []);

  return (
    <>
      {/* Hero Section */}
      <GCHeroWave />

      {/* Interactive Motion Reel & Growth Overview */}
      <StudioMotionReel />

      <CardContainer />
      <StackHome />
      <HomeSection />
      <MakeInIndiaStats />
      <Showcase />
    </>
  );
};

export default Home;
