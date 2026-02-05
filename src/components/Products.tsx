import { useState, useRef, useEffect } from "react";
import { Shield, Globe, Download, Play, Pause, Check } from "lucide-react";

const FEATURES = [
  "Offline quiz execution",
  "Fast & lightweight performance",
  "Instant result generation",
  "Multiple question formats",
  "Secure local storage",
  "Progress & attempt tracking",
];

const Products = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    isPlaying ? videoRef.current.pause() : videoRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
    setShowControls(true);
  };

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setTimeout(() => setShowControls(false), 1200);
    } else {
      setShowControls(true);
    }
    return () => clearTimeout(timer);
  }, [isPlaying]);

  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 xl:py-20">
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white uppercase">
            Our <span className="text-secondary">Products</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Purpose-built digital products designed to solve real-world problems
            with reliability, performance, and scalability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 mb-8 uppercase px-4 py-2 text-sm font-semibold rounded bg-secondary/10 text-secondary">
              <Shield size={22} />
              Offline Quiz Platform
            </div>

            <h3 className="text-2xl sm:text-3xl xl:text-4xl font-bold text-white mb-8">
              CrackIT-X
            </h3>

            <div className="text-base sm:text-base text-slate-300 text-justify mb-4">
              CrackIT-X is a robust offline quiz application designed to conduct
              secure, distraction-free examinations without relying on internet
              connectivity. It enables institutions, educators, and
              organizations to run assessments smoothly in environments where
              network access is limited, unstable, or completely unavailable.
            </div>
            <div className="text-base sm:text-base text-slate-300 text-justify mb-4">
              Built with performance and reliability at its core, CrackIT-X
              ensures consistent exam execution, accurate result generation, and
              uninterrupted user experience. By storing data securely on the
              local device, it eliminates common risks such as network failures,
              latency issues, and mid-exam disruptions.
            </div>
            <div className="text-base sm:text-base text-slate-300 text-justify mb-8">
              The platform supports multiple question formats, real-time
              progress tracking, and instant result evaluation, making it
              suitable for academic exams, practice tests, and internal
              assessments. CrackIT-X empowers users to focus entirely on the
              examination process while maintaining integrity, stability, and
              operational efficiency across all scenarios.
            </div>

            <div className="text-base sm:text-base text-secondary text-justify mb-4">
              FEATURES
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mb-8">
              {FEATURES.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-2 text-sm sm:text-base text-slate-200"
                >
                  <span className="flex p-1 items-center justify-center rounded bg-secondary/10 text-secondary">
                    <Check size={20} />
                  </span>
                  {feature}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() =>
                  window.open(
                    "https://play.google.com/store/apps/details?id=com.contentive.crackitx&hl=en_IN",
                    "_blank",
                  )
                }
                className="uppercase inline-flex items-center justify-center gap-2 px-6 py-3 text-sm rounded bg-primary text-primary-foreground font-semibold hover:bg-primary/50 transition"
              >
                <Download className="w-5 h-5" />
                Download App
              </button>

              <button
                onClick={() =>
                  window.open(
                    "https://lightskyblue-hummingbird-752521.hostingersite.com/",
                    "_blank",
                  )
                }
                className="uppercase inline-flex items-center justify-center gap-2 px-6 py-3 text-sm rounded border border-slate-700 text-slate-200 font-semibold hover:bg-secondary hover:text-black transition"
              >
                <Globe className="w-5 h-5" />
                Visit Website
              </button>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-6 rounded-2xl bg-primary/10 blur-3xl opacity-60" />

            <div className="relative w-full max-w-xl">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-black/40 ring-1 ring-white/10">
                <video
                  ref={videoRef}
                  className="absolute inset-0 w-full h-full object-contain"
                  onEnded={handleVideoEnd}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                >
                  <source src="/crackit-demo.mp4" type="video/mp4" />
                  <source src="/crackit-demo.webm" type="video/webm" />
                </video>

                {showControls && (
                  <button
                    onClick={togglePlay}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/50 transition"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      {isPlaying ? (
                        <Pause className="h-7 w-7" />
                      ) : (
                        <Play className="h-7 w-7 ml-1" />
                      )}
                    </span>
                  </button>
                )}
              </div>

              <p className="mt-4 text-center text-sm text-slate-400">
                Product demo showcasing the offline quiz workflow
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
