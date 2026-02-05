import { Mail, Phone, MapPin } from "lucide-react";
import { FaSquareFacebook, FaInstagram, FaLinkedin } from "react-icons/fa6";

const CONTACT_INFO = [
  {
    icon: Mail,
    title: "Email",
    value: "contentive8@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "8657677901 / 9321050143",
  },
  {
    icon: MapPin,
    title: "Office",
    value:
      "Sai Darshan Building, B/106, SV Rd, RNP Park, Bhayandar East, Maharashtra 401105",
  },
];

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-[2.2fr_1.2fr_2fr] gap-12">
          <div>
            <h3 className="text-2xl font-bold uppercase text-white">
              Contentive Tech Solutions
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              We build reliable, scalable, and future-ready digital solutions.
              From software development to digital growth, we help businesses
              move forward with confidence.
            </p>

            <div className="flex gap-4 mt-6">
              {[
                {
                  icon: FaInstagram,
                  link: "https://www.instagram.com/contentive_tech_solutions",
                },
                {
                  icon: FaLinkedin,
                  link: "https://www.linkedin.com/in/contentive-tech-solutions/",
                },
                {
                  icon: FaSquareFacebook,
                  link: "https://www.facebook.com/profile.php?id=61580012274379",
                },
              ].map(({ icon: Icon, link }) => (
                <a
                  key={link}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded bg-slate-800 hover:bg-secondary transition"
                >
                  <Icon className="h-4 w-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase text-white mb-5">
              Quick Links
            </h4>

            <ul className="space-y-3 text-sm">
              {[
                { label: "Home", id: "home" },
                { label: "About Us", id: "about" },
                { label: "Products", id: "products" },
                { label: "Services", id: "services" },
                { label: "Contact", id: "contact" },
              ].map(({ label, id }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-slate-400 hover:text-secondary transition"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase text-white mb-5">
              Contact us
            </h4>

            <div className="space-y-5">
              {CONTACT_INFO.map(({ icon: Icon, title, value }) => {
                const link =
                  title === "Email"
                    ? `mailto:${value}`
                    : title === "Phone"
                      ? `tel:${value.split(" / ")[0]}`
                      : null;

                return (
                  <div key={title} className="flex items-start gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-slate-800">
                      <Icon className="h-4 w-4 text-white" />
                    </div>

                    <div>
                      <h4 className="font-semibold text-white text-sm">
                        {title}
                      </h4>

                      <a
                        href={link}
                        target={title === "Office" ? "_blank" : undefined}
                        rel={
                          title === "Office" ? "noopener noreferrer" : undefined
                        }
                        className="block text-sm text-slate-400 leading-relaxed break-words hover:text-secondary transition"
                      >
                        {value}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="my-12 h-px bg-slate-800" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>
            © {new Date().getFullYear()} Contentive Tech Solutions. All rights
            reserved.
          </p>

          <p className="italic text-slate-400">
            “Transforming businesses through technology.”
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
