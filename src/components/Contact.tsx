import { useState } from "react";
import { Send, MessageCircle, Clock, ShieldCheck } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    company: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.mobile || !formData.message) {
      alert("Please fill all required fields");
      return;
    }

    const text = `Hello Contentive Tech Solutions,

    Name: ${formData.name}
    Mobile: ${formData.mobile}
    Company: ${formData.company || "N/A"}

    Message:
    ${formData.message}`;

    window.open(
      `https://wa.me/919321050143?text=${encodeURIComponent(text)}`,
      "_blank",
    );

    setFormData({ name: "", mobile: "", company: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 sm:py-24 xl:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-white">
            Contact <span className="text-primary">Us</span>
          </h2>

          <p className="mt-6 text-base sm:text-lg text-slate-400">
            Have an idea, project, or challenge? Let’s discuss how we can build
            a reliable and scalable digital solution together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-10">
            <div>
              <h3 className="text-xl xl:text-2xl font-semibold text-white mb-4 uppercase">
                How we usually work
              </h3>

              <p className="text-slate-400 leading-relaxed">
                We believe in clear communication and realistic execution. Every
                conversation starts with understanding your goals before
                proposing a solution.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  icon: MessageCircle,
                  title: "Quick Response",
                  desc: "We usually reply on WhatsApp within 24 hours.",
                },
                {
                  icon: Clock,
                  title: "Clear Timelines",
                  desc: "Transparent milestones and delivery planning.",
                },
                {
                  icon: ShieldCheck,
                  title: "No Sales Pressure",
                  desc: "Free discussion, no forced commitments.",
                },
                {
                  icon: ShieldCheck,
                  title: "Direct Tech Team",
                  desc: "Talk directly with people who build your product.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-700 bg-slate-900/60 p-5"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="flex p-5 items-center justify-center rounded-md bg-secondary/10 text-secondary">
                      <Icon size={20} />
                    </span>
                    <h4 className="font-semibold text-white uppercase">
                      {title}
                    </h4>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-700 bg-slate-900/70 p-6 sm:p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-2 uppercase">
              Send us a message
            </h3>

            <p className="text-sm text-slate-400 mb-6">
              Fill in the details below. We’ll open WhatsApp with your message
              ready to send.
            </p>

            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  name="name"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded bg-slate-800 border border-slate-700 p-4 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-primary"
                />

                <input
                  name="mobile"
                  placeholder="Mobile Number *"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="w-full rounded bg-slate-800 border border-slate-700 p-4 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-primary"
                />
              </div>

              <input
                name="company"
                placeholder="Company Name (Optional)"
                value={formData.company}
                onChange={handleChange}
                className="w-full rounded bg-slate-800 border border-slate-700 p-4 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-primary"
              />

              <textarea
                name="message"
                placeholder="Describe your project or requirement *"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full rounded bg-slate-800 border border-slate-700 p-4 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-primary"
              />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded bg-primary p-4 font-semibold text-primary-foreground hover:bg-primary/90 transition"
              >
                Send via WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
