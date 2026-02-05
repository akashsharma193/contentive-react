import { useEffect, useState } from "react";
import {
  Lock,
  Eye,
  Database,
  Users,
  Globe,
  Shield,
  CheckCircle,
  Check,
  AlertTriangle,
  ArrowLeft,
} from "lucide-react";

const SECTIONS = [
  { id: "overview", label: "Overview", icon: Eye },
  { id: "information", label: "Data We Collect", icon: Database },
  { id: "usage", label: "How We Use Data", icon: Users },
  { id: "sharing", label: "Data Sharing", icon: Globe },
  { id: "security", label: "Security", icon: Shield },
  { id: "rights", label: "Your Rights", icon: CheckCircle },
];

const PrivacyPolicy = () => {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const handler = () => {
      SECTIONS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140 && rect.bottom >= 140) {
          setActive(id);
        }
      });
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => window.history.back()}
          className="mb-10 inline-flex items-center gap-2 text-base font-medium text-white hover:text-primary transition"
        >
          <ArrowLeft className="h-5 w-5" />
          Back
        </button>
        <div className="max-w-3xl mb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-md bg-secondary/15">
              <Lock className="h-6 w-6 text-secondary" />
            </span>
            <span className="text-sm uppercase tracking-wide text-white">
              Legal & Trust
            </span>
          </div>

          <div className="text-4xl sm:text-4xl font-bold text-slate-100 uppercase">
            Privacy Policy
          </div>

          <p className="mt-5 text-lg text-white leading-relaxed">
            At <span className="font-semibold text-slate-100">CrackIT-X</span>,
            we respect your privacy. This policy explains what data we collect,
            how it is used, and how we keep it secure while you use our offline
            quiz platform.
          </p>

          <div className="mt-6 flex items-start gap-3 rounded border border-slate-700 bg-slate-800/60 p-4">
            <div>
              <AlertTriangle className="h-5 w-5 text-secondary" />
            </div>
            <div className="text-sm text-white">
              CrackIT-X works primarily <strong>offline</strong>. Most data
              remains stored securely on your device.
            </div>
          </div>

          <p className="mt-4 text-sm text-white">
            Last updated:{" "}
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16">
          <aside className="hidden lg:block sticky top-28 h-fit">
            <nav className="space-y-2">
              {SECTIONS.map(({ id, label, icon: Icon }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`flex items-center gap-3 rounded p-4 text-sm transition ${
                    active === id
                      ? "bg-primary/15 text-secondary font-semibold"
                      : "text-white hover:bg-slate-800"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      active === id ? "text-secondary" : "text-white"
                    }`}
                  />
                  {label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="space-y-12">
            {/* OVERVIEW */}
            <section id="overview">
              <h2 className="flex items-center gap-3 text-xl font-semibold mb-4 uppercase text-secondary">
                <span className="flex p-3 items-center justify-center rounded-md bg-secondary/10">
                  <Eye className="h-6 w-6 text-secondary" />
                </span>
                Overview
              </h2>
              <p className="text-white leading-relaxed text-justify">
                CrackIT-X is purpose-built for secure, distraction-free
                examinations in real-world environments. By operating primarily
                in offline mode, the application significantly reduces
                dependency on internet connectivity, ensuring consistent
                performance even in low-network or no-network conditions. This
                approach minimizes unnecessary data collection, keeps sensitive
                exam data stored locally on the user’s device, and gives users
                greater control over their personal information. Our focus is on
                reliability, privacy, and accuracy—so institutions and students
                can conduct assessments with confidence and peace of mind.
              </p>
            </section>

            <section id="information">
              <h2 className="flex items-center gap-3 text-xl font-semibold text-secondary mb-6 uppercase">
                <span className="flex p-3 items-center justify-center rounded-md bg-secondary/10">
                  <Database className="h-6 w-6 text-secondary" />
                </span>
                Information We Collect
              </h2>

              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  {
                    title: "Personal Details",
                    desc: "Basic information such as your name or email address, provided only when you voluntarily choose to share it. This information is used solely for identification or support-related purposes.",
                  },
                  {
                    title: "Quiz Activity",
                    desc: "Details related to your quiz usage, including answers selected, scores achieved, number of attempts, time spent, and overall progress. This data helps ensure accurate evaluation and performance tracking.",
                  },
                  {
                    title: "Device Information",
                    desc: "Technical details such as application version, operating system type, and crash or error logs. This information is collected only to improve app stability, performance, and reliability.",
                  },
                  {
                    title: "Offline Storage",
                    desc: "The majority of data is securely stored locally on your device and is not transmitted over the internet. This offline-first approach enhances privacy and reduces exposure to external networks.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-700 bg-slate-800/60 p-4"
                  >
                    <h4 className="font-semibold text-slate-100 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-white text-justify">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="usage">
              <h2 className="flex items-center gap-3 text-xl font-semibold text-secondary mb-6 uppercase">
                <span className="flex p-3 items-center justify-center rounded-md bg-secondary/10">
                  <Users className="h-6 w-6 text-secondary" />
                </span>
                How We Use Your Information
              </h2>

              <ul className="grid sm:grid-cols-2 gap-4">
                {[
                  "Enable quiz functionality",
                  "Track exam progress and results",
                  "Improve app performance",
                  "Detect bugs and crashes",
                  "Enhance user experience",
                  "Provide user support",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="flex p-1 items-center justify-center rounded bg-secondary/10 text-secondary">
                      <Check size={20} />
                    </span>
                    <span className="text-white">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="sharing">
              <h2 className="flex items-center gap-3 text-xl font-semibold text-secondary uppercase mb-4">
                <span className="flex p-3 items-center justify-center rounded-md bg-secondary/10">
                  <Globe className="h-6 w-6 text-secondary" />
                </span>
                Information Sharing
              </h2>

              <div className="rounded-xl border border-red-400/30 bg-red-500/10 p-6">
                <p className="font-semibold text-slate-100 mb-2">
                  We do not sell or trade your data.
                </p>
                <p className="text-sm text-white">
                  Data is shared only when required by law or with trusted
                  partners strictly for app functionality and support.
                </p>
              </div>
            </section>

            <section id="security">
              <h2 className="flex items-center gap-3 text-xl font-semibold text-secondary uppercase mb-6">
                <span className="flex p-3 items-center justify-center rounded-md bg-secondary/10">
                  <Shield className="h-6 w-6 text-secondary" />
                </span>
                Data Security
              </h2>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-6">
                  <h4 className="font-semibold text-slate-100 mb-3">
                    Security Measures
                  </h4>
                  <div className="space-y-2 text-sm text-white leading-relaxed text-justify">
                    Encrypted local storage to protect quiz data on your device.
                    Strict access controls to prevent unauthorized usage.
                    Regular security updates to address vulnerabilities. Minimal
                    data exposure by avoiding unnecessary data collection
                  </div>
                </div>

                <div className="rounded-xl border border-red-400/30 bg-red-500/10 p-6">
                  <h4 className="font-semibold text-slate-100 mb-3">
                    Offline Advantage
                  </h4>
                  <p className="text-sm text-white leading-relaxed text-justify">
                    Since CrackIT-X operates fully offline, sensitive
                    examination data remains securely stored on your device.
                    This eliminates continuous internet transmission,
                    significantly reducing the risk of data leaks, breaches, or
                    external interference during exams.
                  </p>
                </div>
              </div>
            </section>

            <section id="rights">
              <h2 className="flex items-center gap-3 text-xl font-semibold text-secondary uppercase mb-4">
                <span className="flex p-3 items-center justify-center rounded-md bg-secondary/10">
                  <CheckCircle className="h-6 w-6 text-secondary" />
                </span>
                Your Rights
              </h2>

              <p className="text-white mb-4 leading-relaxed">
                You have full control over your personal information. CrackIT-X
                is designed to respect user privacy and ensures transparency in
                how data is handled, stored, and managed at all times.
              </p>

              <ul className="space-y-2 text-white leading-relaxed">
                <li className="flex gap-3">
                  <span className="flex p-1 items-center justify-center rounded bg-secondary/10 text-secondary">
                    <Check size={20} />
                  </span>
                  <span className="text-white">
                    Access and review your stored data at any time
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex p-1 items-center justify-center rounded bg-secondary/10 text-secondary">
                    <Check size={20} />
                  </span>
                  <span className="text-white">
                    Request corrections to inaccurate or outdated information
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex p-1 items-center justify-center rounded bg-secondary/10 text-secondary">
                    <Check size={20} />
                  </span>
                  <span className="text-white">
                    Request deletion of your data where applicable
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex p-1 items-center justify-center rounded bg-secondary/10 text-secondary">
                    <Check size={20} />
                  </span>
                  <span className="text-white">
                    Withdraw consent for data usage without affecting core
                    functionality
                  </span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
