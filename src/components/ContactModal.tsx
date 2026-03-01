import { X, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  name: string;
  email: string;
  message: string;
}

const contactSubmit = async (data: FormData) => {
  const apiKey = "466bb3ee-3434-4049-b22b-7e1d6642acfb";
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: apiKey,
      ...data,
    }),
  });

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  const result = await response.json();
  if (!result.success) {
    throw new Error(result.message || "Submission failed");
  }
  return result;
};

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const mutation = useMutation({
    mutationFn: contactSubmit,
    onSuccess: () => {
      alert("Success! Your message has been sent.");
      reset();
      onClose();
    },
    onError: (error: Error) => {
      console.error("Error submitting form:", error);
      alert(error.message || "Something went wrong. Please try again.");
    },
  });

  if (!isOpen) return null;

  const onSubmit = (data: FormData) => {
    mutation.mutate(data);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-obsidian border border-white/10 rounded-2xl p-8 shadow-2xl animate-in fade-in zoom-in duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="text-3xl font-bold mb-2 bg-linear-to-r from-ember to-ruby bg-clip-text text-transparent">
          Let's Talk.
        </h2>
        <p className="text-slate-400 mb-8">
          Have something in mind? Send me a message and I'll get back to you as
          soon as possible.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-xs font-mono uppercase tracking-widest text-slate-500 mb-2">
              Name
            </label>
            <input
              {...register("name", { required: "Name is required" })}
              type="text"
              placeholder="Your name"
              className={`w-full bg-white/5 border rounded-lg px-4 py-3 text-white focus:outline-none transition-colors ${
                errors.name
                  ? "border-ruby"
                  : "border-white/10 focus:border-ruby"
              }`}
            />
            {errors.name && (
              <p className="text-ruby text-xs mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-widest text-slate-500 mb-2">
              Email
            </label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
              type="email"
              placeholder="your@email.com"
              className={`w-full bg-white/5 border rounded-lg px-4 py-3 text-white focus:outline-none transition-colors ${
                errors.email
                  ? "border-ruby"
                  : "border-white/10 focus:border-ruby"
              }`}
            />
            {errors.email && (
              <p className="text-ruby text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-widest text-slate-500 mb-2">
              Message
            </label>
            <textarea
              {...register("message", { required: "Message is required" })}
              rows={4}
              placeholder="What are we building?"
              className={`w-full bg-white/5 border rounded-lg px-4 py-3 text-white focus:outline-none transition-colors resize-none ${
                errors.message
                  ? "border-ruby"
                  : "border-white/10 focus:border-ruby"
              }`}
            />
            {errors.message && (
              <p className="text-ruby text-xs mt-1">{errors.message.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full py-4 bg-ruby hover:bg-ember disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-ruby/20 flex items-center justify-center gap-2"
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                SENDING...
              </>
            ) : (
              "SEND MESSAGE"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
