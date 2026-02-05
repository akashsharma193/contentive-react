import { Target, Eye, Users, Award } from "lucide-react";

const CORE_VALUES = [
  "Digital Innovation",
  "Technical Excellence",
  "Data Security & Privacy",
  "Agile & Transparent Delivery",
  "Strong Client Partnership",
  "Scalable & Future-Ready Solutions",
  "Quality-Driven Product Development",
];

const About = () => {
  return (
    <section className="bg-background py-20 sm:py-24 xl:py-28">
      <div className="container mx-auto px-4 sm:px-6">
        {/* HEADER */}
        <div className="mb-16">
          <h2 className="text-3xl text-center sm:text-4xl lg:text-5xl font-bold uppercase">
            About <span className="text-secondary">Us</span>
          </h2>

          <p className="mt-8 text-base sm:text-lg text-muted-foreground leading-relaxed text-justify">
            <span className="text-primary font-bold">
              Contentive Tech Solutions
            </span>{" "}
            is a forward-thinking digital solutions company dedicated to helping
            businesses build, scale, and optimize their digital presence. We
            specialize in delivering reliable, scalable, and performance-driven
            technology solutions that align with real business objectives. From
            modern websites and mobile applications to digital marketing,
            automation, and online growth strategies, we work closely with our
            clients to transform ideas into impactful digital products. Whether
            you are a startup or an established enterprise, we provide solutions
            tailored to your unique needs.
          </p>
        </div>

        {/* MISSION & VISION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-18 mb-[4rem] text-justify">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="p-3 rounded-lg bg-primary/20 text-primary">
                <Target className="w-6 h-6" />
              </span>
              <h3 className="text-xl font-semibold uppercase text-primary">
                Our Mission
              </h3>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              Our mission is to empower businesses through technology that
              simplifies operations, accelerates growth, and delivers measurable
              value. We focus on building solutions that are visually appealing,
              technically sound, secure, and scalable. By combining industry
              best practices with modern tools and agile development
              methodologies, we ensure every project meets high standards of
              quality, performance, and reliability.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="p-3 rounded-lg bg-primary/20 text-primary">
                <Eye className="w-6 h-6" />
              </span>
              <h3 className="text-xl font-semibold uppercase text-primary">
                Our Vision
              </h3>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              Our vision is to become a trusted long-term technology partner for
              businesses worldwide, recognized for innovative digital solutions
              and exceptional client experiences. We continuously evolve with
              technology trends while maintaining a strong focus on security,
              usability, and real business impact.
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-primary uppercase mb-6">
          Our Statistics
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {[
            {
              icon: Users,
              value: "10+",
              label: "Trusted Clients",
            },
            {
              icon: Award,
              value: "30+",
              label: "Projects Delivered",
            },
            {
              icon: Target,
              value: "05+",
              label: "Industries Served",
            },
            {
              icon: Eye,
              value: "90%",
              label: "Client Satisfaction",
            },
          ].map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="rounded-xl border bg-card text-center hover:bg-secondary/10"
            >
              <div className="py-6 px-4">
                <Icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h4 className="text-3xl font-bold">{value}</h4>
                <p className="text-muted-foreground mt-2 text-sm sm:text-base">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CORE VALUES */}
        <h3 className="text-2xl font-bold text-primary uppercase mb-[1rem]">
          Our Core Values
        </h3>

        <p className="text-muted-foreground leading-relaxed mb-6 text-justify">
          Our core values are the foundation of everything we do at Contentive
          Tech Solutions. They influence how we think, how we build, and how we
          partner with our clients. Every solution we deliver is guided by these
          principles to ensure quality, trust, and long-term success. From
          ideation to execution, our values help us maintain transparency,
          consistency, and a strong focus on outcomes. They shape our internal
          culture and ensure that our clients receive reliable, scalable, and
          future-ready digital solutions.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {CORE_VALUES.map((value) => (
            <span
              key={value}
              className="px-5 py-2 rounded text-sm sm:text-base border bg-muted/40 text-foreground hover:bg-secondary/10 transition-colors"
            >
              {value}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
