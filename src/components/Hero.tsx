interface HeroProps {
  onContactClick: () => void;
}

export const Hero = ({ onContactClick }: HeroProps) => {
  return (
    <div className="relative z-10 max-w-7xl mx-auto px-8 py-32 text-center">
      <div className="max-w-3xl mx-auto flex flex-col items-center">

        <h2 className="text-ember font-mono mb-4 tracking-widest text-sm uppercase">
          Hello World, i am
        </h2>
        <h1 className="text-6xl text3d md:text-8xl font-bold tracking-tight mb-8">
          Strahinja Maric... <br />
          <span className="bg-linear-to-r bottom-30-gradient text3d from-ember via-ruby to-garnet bg-clip-text ">
            The Student
          </span>
        </h1>

        <p className="text-lg text-slate-400 mb-10 leading-relaxed max-w-xl">
          Currently studying
          <span className=" text-garnet"> @ </span>
          <a href="https://vss.scv.si/">
            <span className="inline-block text-ruby hover:scale-150 hover:-translate-y-4 transition-transform cursor-pointer">
              SCV
            </span>
          </a>{" "}
          in{" "}
          <a href="https://velenje.com/">
            <span className=" text-ember inline-block hover:scale-150 hover:-translate-y-4 transition-transform cursor-pointer">
              Velenje
            </span>
          </a>{" "}
          , looking to become the best fullstack developer there ever was :)
        </p>

        <div className="flex gap-4">

          <a
            href="#projects-section"
            className="group relative overflow-hidden px-8 py-4 border border-ruby text-white font-bold rounded-full transition-all scale-110 hover:scale-90 active:scale-95 shadow-lg shadow-ruby/20 inline-block"
          >
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-ruby h-full z-0 group-hover:h-0.5 group-hover:inset-x-8 transition-all duration-300 ease-in-out pointer-events-none"></div>
            <span className="relative z-10">View Projects</span>
          </a>

          <button
            onClick={onContactClick}
            className="group relative overflow-hidden px-8 py-4 border border-slate-700 hover:border-garnet font-bold rounded-full transition-all scale-90 hover:scale-110 active:scale-95 hover:bg-obsidian/50 cursor-pointer"
          >
            <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 bg-ember/50 h-0.5 z-0 group-hover:h-full group-hover:inset-x-0 transition-all duration-300 ease-in-out pointer-events-none"></div>
            <span className="relative z-10">Contact Me</span>
          </button>

        </div>

      </div>
    </div>
  );
};
