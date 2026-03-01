import { useState } from "react";
import { Footer } from "./components/Footer";
import { ContactModal } from "./components/ContactModal";
import { Hero } from "./components/Hero";
import { SocialDivider } from "./components/SocialDivider";
import { ProjectsSection } from "./components/ProjectsSection";
import { AboutSection } from "./components/AboutSection";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <div className="min-h-screen  bg-background text-white selection:bg-ruby/30 font-main-text">
          <Hero onContactClick={() => setIsModalOpen(true)} />

          <SocialDivider />

          <AboutSection />

          <ProjectsSection />

          <Footer onContactClick={() => setIsModalOpen(true)} />
        </div>

        <ContactModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </QueryClientProvider>
    </>
  );
}

export default App;
