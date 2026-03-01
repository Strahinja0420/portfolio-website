import { Github, Linkedin, Facebook, Instagram } from "lucide-react";

export const SocialDivider = () => {
  return (
    <div className="relative flex items-center justify-center px-8 opacity-50 py-10">
      <div className="grow h-px bg-linear-to-r from-transparent to-ruby/80 max-w-xs" />

      <div className="mx-4 flex items-center gap-10">
        <a
          href="https://github.com/strahinja0420"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-400 hover:text-white transition-all hover:scale-125"
        >
          <Github size={25} />
        </a>
        <a
          href="https://www.linkedin.com/in/strahinja-maric-640bba150/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-400 hover:text-white transition-all hover:scale-125"
        >
          <Linkedin size={25} />
        </a>
        <a
          href="https://www.facebook.com/strahinja.69"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-400 hover:text-white transition-all hover:scale-125"
        >
          <Facebook size={25} />
        </a>
        <a
          href="https://www.instagram.com/r_lfstyle"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-400 hover:text-white transition-all hover:scale-125"
        >
          <Instagram size={25} />
        </a>
      </div>
      
      <div className="grow h-px bg-linear-to-l from-transparent to-ruby/80 max-w-xs" />
    </div>
  );
};
