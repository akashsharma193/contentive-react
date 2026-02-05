import Hero1 from "@/assets/Hero_1.jpg";
import Hero2 from "@/assets/Hero_2.jpg";

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-r from-secondary/15 via-secondary/5 to-secondary/15"
    >
      <div className="container mx-auto px-4 pt-40 pb-10 sm:pt-44 md:pt-0 xl:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
          {/* TEXT */}
          <div className="text-center lg:text-left">
            <h1
              className="
                text-3xl
                sm:text-4xl
                md:text-5xl
                lg:text-4xl
                xl:text-5xl
                font-extrabold
                text-foreground/90
                leading-tight
                uppercase
              "
            >
              Contentive Tech Solutions
            </h1>

            <p
              className="
                mt-4
                text-sm
                sm:text-base
                md:text-xl
                lg:text-sm
                xl:text-lg
                font-semibold
                text-primary
                max-w-xl
                mx-auto
                lg:mx-0
              "
            >
              Technology partners for modern, scalable, and secure digital
              products.
            </p>

            <p
              className="
                mt-4
                text-base
                sm:text-base
                md:text-xl
                lg:text-sm
                xl:text-lg
                text-muted-foreground
                max-w-xl
                mx-auto
                lg:mx-0
              "
            >
              We help businesses design, build, and scale high-performance
              software systems using modern technologies, automation, and clean
              architecture.
            </p>

            <div
              className="
                mt-8
                sm:mt-10
                flex
                flex-col
                sm:flex-row
                gap-4
                justify-center
                lg:justify-start
              "
            >
              <button
                onClick={() => scrollToSection("products")}
                className="px-8 py-3 text-sm sm:text-base
                md:text-base
                lg:text-xs
                xl:text-sm font-bold uppercase rounded border border-primary text-primary hover:bg-secondary hover:border-secondary hover:text-secondary-foreground transition-colors"
              >
                View Products
              </button>

              <button
                onClick={() => scrollToSection("services")}
                className="px-8 py-3 text-sm sm:text-base
                md:text-base
                lg:text-xs
                xl:text-sm font-bold uppercase rounded bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Our Services
              </button>
            </div>

            <p
              className="
                mt-6
                text-xs
                sm:text-base
                md:text-xl
                lg:text-sm
                xl:text-base
                text-muted-foreground
                text-center
                lg:text-left
              "
            >
              Trusted by startups and growing businesses across industries.
            </p>
          </div>

          {/* IMAGES */}
          <div
            className="
              relative
              w-full
              max-w-xl
              mx-auto
              hidden
              lg:block
            "
          >
            <img
              src={Hero1}
              alt="Team discussion"
              loading="lazy"
              className="
                xl:w-full
                lg:w-[80]
                lg:h-[17rem]
                xl:h-[20rem]
                rounded-lg
                object-cover
              "
            />

            <img
              src={Hero2}
              alt="Team collaboration"
              loading="lazy"
              className="
                absolute
                xl:-bottom-[7rem]
                lg:-bottom-[5rem]
                xl:-right-[6rem]
                lg:-right-0
                xl:w-[75%]
                lg:w-[80%]
                lg:h-[17rem]
                xl:h-[18rem]
                rounded-lg
                object-cover
                border-[0.3rem]
                border-border/20
                bg-background
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
