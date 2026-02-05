import {
  Globe,
  Smartphone,
  Share2,
  Mail,
  Palette,
  Monitor,
  Check,
} from "lucide-react";

const SERVICES = [
  {
    title: "Website Development",
    description:
      "High-performance, responsive websites built with modern technologies to ensure scalability, speed, and business growth.",
    icon: Globe,
    features: [
      "Responsive Design",
      "E-commerce Solutions",
      "ERP / CRM / HRMS Systems",
      "SEO Optimization",
    ],
  },
  {
    title: "App Development",
    description:
      "Robust mobile applications designed for seamless performance across Android and iOS platforms.",
    icon: Smartphone,
    features: [
      "Android & iOS Apps",
      "Cross-platform Development",
      "React Native",
      "Flutter Solutions",
    ],
  },
  {
    title: "Social Media Marketing",
    description:
      "Result-driven social media strategies that enhance brand presence and audience engagement.",
    icon: Share2,
    features: [
      "Content Strategy",
      "Campaign Management",
      "Analytics & Reporting",
      "Brand Growth",
    ],
  },
  {
    title: "Bulk SMS & Email",
    description:
      "Reliable communication solutions to deliver targeted messages and promotional campaigns at scale.",
    icon: Mail,
    features: [
      "Bulk Messaging",
      "Automated Campaigns",
      "Delivery Reports",
      "Custom Templates",
    ],
  },
  {
    title: "Logo & Branding",
    description:
      "Creative brand identities designed to make a strong, memorable impact across digital platforms.",
    icon: Palette,
    features: [
      "Logo Design",
      "Brand Identity",
      "Visual Guidelines",
      "Marketing Assets",
    ],
  },
  {
    title: "UI / UX Design",
    description:
      "User-focused design solutions that deliver intuitive, engaging, and conversion-driven experiences.",
    icon: Monitor,
    features: [
      "User Research",
      "Wireframing",
      "Prototyping",
      "Usability Testing",
    ],
  },
];

const Services = () => {
  return (
    <section className="bg-muted/30 py-20 sm:py-24 xl:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold uppercase">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-muted-foreground">
            End-to-end digital solutions designed to help businesses build,
            scale, and succeed in a competitive digital landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group rounded-lg border bg-background p-6 hover:bg-secondary/5 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>

                  <h3 className="text-xl font-bold mb-3 uppercase text-primary">
                    {service.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-muted-foreground mb-5 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-foreground"
                    >
                      <span className="flex p-1 items-center justify-center rounded bg-secondary/10 text-secondary">
                        <Check size={20} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
