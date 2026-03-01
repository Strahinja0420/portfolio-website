export const AboutSection = () => {
  return (
    <section id="about" className="relative z-10 max-w-5xl mx-auto px-8 py-32 ">
      <div className="flex flex-col md:flex-row gap-16 items-start">
        <div className="w-full md:w-1/3 my-auto flex flex-col items-center text-center">
          <div className="w-50 h-1 bg-ruby rounded-full mb-8"></div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white text3d leading-tight flex flex-col items-center">
            About <span className="text-ember">Me</span>
          </h2>
          <div className="w-50 h-1 bg-ruby rounded-full mb-8"></div>
        </div>

        <div className="w-full md:w-2/3 space-y-8 text-slate-300 text-lg leading-relaxed">
          <div className="relative">
            <p>
              My coding journey started all the way back in{" "}
              <span className="text-ember font-bold">2019</span> when I started
              high school. I fell in love with programming and consistently
              stood out in my programming and database classes.
            </p>
          </div>

          <p>
            After high school, I felt like I needed to find myself and what I
            actually wanted to do. For the next two to two and a half years, I
            didn't touch programming or anything related. That time gave me{" "}
            <span className="text-white font-medium">clarity</span>. Later, I
            decided to go and finish my education in{" "}
            <span className="text-ruby font-bold">Slovenia</span>. There, I
            re-introduced myself to my long-lost love. It was difficult, but I
            caught up with everything I had forgotten during the break.
          </p>

          <p>
            Last year (<span className="text-ember font-bold">2025</span>), I
            did an internship at one of my professor's companies called{" "}
            <span className="text-white font-bold italic">SkillUp</span>. There,
            I independently designed and built a full-stack auction platform.
            You can see more about it{" "}
            <a
              href="#projects-section"
              className="text-ruby font-bold underline hover:text-ember transition-colors"
            >
              HERE
            </a>
            . A year later, for one of my classes, I rebuilt the same project
            from scratch to challenge myself and apply everything I had learned
            since the original version.
          </p>

          <p className="text-2xl font-bold text-white italic pt-8 border-t border-white/5 relative">
            <span className="bg-linear-to-r from-ember to-ruby bg-clip-text text-transparent">
              I’m hungry to learn, ready to work hard, and committed to becoming
              a highly capable full-stack developer.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};
