"use client";

import { useEffect, useState } from "react";

import Loader from "@/components/shared/Loader";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Competencies from "@/components/sections/Competencies";
import Projects from "@/components/sections/Projects";
import Workflow from "@/components/sections/Workflow";
import Statistics from "@/components/sections/Statistics";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function HomePageClient() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 1600);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  return (
    <>
      <Loader visible={isLoading} />

      <main
        className={`transition-opacity duration-700 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
      >
        <Header />
        <Hero />
        <Experience />
        <Competencies />
        <Projects />
        <Workflow />
        <Statistics />
        <About />
        <Contact />
        <Footer />
      </main>
    </>
  );
}