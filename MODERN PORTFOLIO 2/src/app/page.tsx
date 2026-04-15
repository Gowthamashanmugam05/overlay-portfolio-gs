"use client";

import { useRef } from "react";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Certificates from "@/components/Certificates";
import FeedbackSection from "@/components/FeedbackSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import About from "@/components/About";
import Platforms from "@/components/Platforms";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  const scrollyRef = useRef<HTMLDivElement>(null);

  return (
    <main className="bg-black min-h-screen">
      <ChatBot />
      {/* Scrollytelling Section */}
      <section id="home" ref={scrollyRef} className="relative h-[800vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ScrollyCanvas frameCount={61} containerRef={scrollyRef} />
          <Overlay containerRef={scrollyRef} />
        </div>
      </section>

      {/* About Section */}
      <About />

      {/* Platforms Section */}
      <Platforms />

      {/* Education Section */}
      <Education />

      {/* Skills Section */}
      <Skills />

      {/* Experience Section */}
      <Experience />

      {/* Projects Section */}
      <Projects />

      {/* Certificates Section */}
      <Certificates />

      {/* Feedback Section */}
      <FeedbackSection />

      {/* Contact Section */}
      <Contact />

      {/* Super Footer */}
      <Footer />
    </main>
  );
}
