import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContactForm } from "@/hooks/useQueries";
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronRight,
  FileCheck,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  Phone,
  Shield,
  Star,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ── Smooth Scroll Helper ──────────────────────────────────────────────────────
function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 72;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Services", id: "services" },
    { label: "Education", id: "education" },
    { label: "Why Us", id: "why-us" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-brand-navy shadow-navy py-3" : "bg-brand-navy/95 py-4"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded"
          aria-label="Go to top"
        >
          <img
            src="/assets/generated/logo-transparent.dim_300x100.png"
            alt="Scale Hike Consulting"
            className="h-10 w-auto object-contain"
          />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((link, i) => (
            <button
              type="button"
              key={link.id}
              data-ocid="nav.link"
              onClick={() => scrollTo(link.id)}
              className="px-4 py-2 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              {link.label}
              {i < links.length - 1 && <span className="sr-only">, </span>}
            </button>
          ))}
          <Button
            onClick={() => scrollTo("contact")}
            className="ml-3 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-5 py-2 rounded-md shadow-none border-0"
          >
            Get in Touch
          </Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="md:hidden text-white p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-brand-navy-dark border-t border-white/10 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
              {links.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  data-ocid="nav.link"
                  onClick={() => {
                    scrollTo(link.id);
                    setMenuOpen(false);
                  }}
                  className="text-left px-4 py-3 text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-colors text-sm font-medium"
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => {
                  scrollTo("contact");
                  setMenuOpen(false);
                }}
                className="mt-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold"
              >
                Get in Touch
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ── Hero Section ──────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      className="relative min-h-[600px] flex items-center justify-start overflow-hidden"
      style={{
        backgroundImage:
          "url('/assets/generated/hero-banner.dim_1200x500.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Navy gradient overlay */}
      <div className="absolute inset-0 gradient-hero" />

      {/* Geometric accent lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-12 right-8 w-64 h-64 rounded-full opacity-10"
          style={{
            background: "oklch(var(--brand-orange))",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-80 h-40 opacity-5"
          style={{ background: "white", filter: "blur(40px)" }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <span
              className="px-3 py-1 text-xs font-semibold tracking-widest uppercase rounded-full text-white border border-white/30"
              style={{ background: "oklch(var(--brand-orange) / 0.9)" }}
            >
              Jharkhand's Trusted Consulting Partner
            </span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4 text-shadow-hero">
            Scale Hike{" "}
            <span style={{ color: "oklch(var(--brand-orange-light))" }}>
              Consulting
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="text-xl md:text-2xl text-white/90 font-light mb-2 text-shadow-hero"
          >
            Empowering Growth. Enabling Success.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-white/70 text-base md:text-lg mb-10 max-w-xl"
          >
            Specialized consulting services in Education, Recruitment, Digital
            Marketing, and Business Compliance — serving Dhanbad, Bokaro, Ranchi
            and beyond.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <Button
              data-ocid="hero.primary_button"
              onClick={() => scrollTo("contact")}
              size="lg"
              className="bg-brand-orange hover:bg-brand-orange-dark text-white font-bold px-8 py-3 text-base rounded-md shadow-navy transition-all duration-200 hover:scale-105"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              onClick={() => scrollTo("services")}
              size="lg"
              variant="outline"
              className="border-white/50 text-white hover:bg-white/15 hover:border-white font-semibold px-8 py-3 text-base rounded-md bg-transparent"
            >
              Explore Services
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 28C840 36 960 42 1080 40C1200 38 1320 28 1380 22L1440 16V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z"
            fill="oklch(0.98 0.005 240)"
          />
        </svg>
      </div>
    </section>
  );
}

// ── Services Section ──────────────────────────────────────────────────────────
const services = [
  {
    icon: Users,
    title: "Job Recruitment & Hiring Solutions",
    badge: null,
    items: [
      "School & College Staff Hiring",
      "Teacher Recruitment (CBSE / ICSE / State Boards)",
      "Corporate & Institutional Staffing",
      "End-to-End Recruitment Management",
    ],
    color: "from-blue-50 to-indigo-50",
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-700",
  },
  {
    icon: GraduationCap,
    title: "Education Sector Expertise",
    badge: "Special Focus",
    items: [
      "School Handling & Management Support",
      "Complete School Integrated Program (NEET / JEE / Foundation)",
      "Academic Planning & Operational Setup",
      "Admission & Growth Strategy Consulting",
    ],
    color: "from-orange-50 to-amber-50",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-700",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing Services",
    badge: null,
    items: [
      "Education Marketing & Lead Generation",
      "Social Media Management",
      "Performance Ad Campaigns",
      "Branding & Online Presence Development",
    ],
    color: "from-teal-50 to-cyan-50",
    iconBg: "bg-teal-100",
    iconColor: "text-teal-700",
  },
  {
    icon: FileCheck,
    title: "Licensing Services (Jharkhand)",
    badge: null,
    items: [
      "FSSAI Registration & License",
      "Factory License",
      "Trade & Business Registration",
      "Documentation & Compliance Support",
    ],
    color: "from-purple-50 to-violet-50",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-700",
  },
];

function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block px-4 py-1 text-xs font-bold tracking-widest uppercase rounded-full mb-4"
            style={{
              background: "oklch(var(--brand-orange) / 0.12)",
              color: "oklch(var(--brand-orange-dark))",
            }}
          >
            What We Offer
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: "oklch(var(--brand-navy-dark))" }}
          >
            Our Core Services
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-base">
            Comprehensive solutions tailored for the education sector and
            growing businesses across Jharkhand.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.article
                key={svc.title}
                data-ocid={`services.card.${idx + 1}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative bg-gradient-to-br ${svc.color} rounded-xl p-6 border border-white shadow-card card-hover`}
              >
                {svc.badge && (
                  <span
                    className="absolute top-4 right-4 text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{
                      background: "oklch(var(--brand-orange))",
                      color: "white",
                    }}
                  >
                    {svc.badge}
                  </span>
                )}
                <div
                  className={`${svc.iconBg} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}
                >
                  <Icon className={`w-6 h-6 ${svc.iconColor}`} />
                </div>
                <h3
                  className="font-bold text-base mb-3 leading-snug"
                  style={{ color: "oklch(var(--brand-navy-dark))" }}
                >
                  {svc.title}
                </h3>
                <ul className="space-y-2">
                  {svc.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <ChevronRight
                        className="w-3.5 h-3.5 mt-0.5 shrink-0 text-brand-orange"
                        style={{ color: "oklch(var(--brand-orange))" }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Education Section ─────────────────────────────────────────────────────────
const educationFeatures = [
  {
    icon: BookOpen,
    title: "NEET / JEE / Foundation Programs",
    desc: "Full-cycle integrated programs for competitive exam preparation—from curriculum design to faculty deployment and student performance tracking.",
  },
  {
    icon: Building2,
    title: "School Handling & Management",
    desc: "End-to-end school operational support including staff management, academic calendar planning, and regulatory compliance.",
  },
  {
    icon: Target,
    title: "Admission & Growth Strategy",
    desc: "Data-driven admission campaigns and growth consulting to help schools increase enrolment and build a strong community presence.",
  },
  {
    icon: Award,
    title: "Academic Planning & Setup",
    desc: "Structured academic programs aligned with CBSE, ICSE, and State Board norms with focus on learning outcomes.",
  },
];

function EducationSection() {
  return (
    <section
      id="education"
      className="py-20 relative overflow-hidden"
      style={{ background: "oklch(var(--brand-navy-dark))" }}
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{
          background: "oklch(var(--brand-orange))",
          filter: "blur(80px)",
          transform: "translate(30%, -30%)",
        }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span
              className="inline-block px-4 py-1 text-xs font-bold tracking-widest uppercase rounded-full mb-5"
              style={{
                background: "oklch(var(--brand-orange) / 0.2)",
                color: "oklch(var(--brand-orange-light))",
              }}
            >
              Special Focus Area
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
              Education Sector{" "}
              <span style={{ color: "oklch(var(--brand-orange-light))" }}>
                Expertise
              </span>
            </h2>
            <p className="text-white/75 text-lg mb-6 leading-relaxed">
              Scale Hike Consulting is deeply rooted in the education sector. We
              understand the unique challenges schools and institutions face —
              from competitive exam preparation to administrative efficiency.
            </p>
            <p className="text-white/65 text-base leading-relaxed mb-8">
              Whether you're setting up a new school, launching NEET/JEE
              coaching programs, or looking for experienced teachers — our team
              provides end-to-end guidance backed by years of sector experience.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "NEET Coaching",
                "JEE Foundation",
                "CBSE Schools",
                "ICSE Curriculum",
                "School Setup",
                "Teacher Hiring",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-semibold rounded-full text-white/90 border border-white/20"
                  style={{ background: "oklch(1 0 0 / 0.08)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {educationFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="rounded-xl p-5 border border-white/10"
                  style={{ background: "oklch(1 0 0 / 0.07)" }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                    style={{ background: "oklch(var(--brand-orange) / 0.2)" }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: "oklch(var(--brand-orange-light))" }}
                    />
                  </div>
                  <h4 className="text-white font-semibold text-sm mb-2 leading-snug">
                    {feat.title}
                  </h4>
                  <p className="text-white/60 text-xs leading-relaxed">
                    {feat.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Why Choose Us ─────────────────────────────────────────────────────────────
const whyUsItems = [
  {
    icon: GraduationCap,
    title: "Specialized in the Education Sector",
    desc: "Deep domain expertise with years of experience serving schools, colleges, and ed-tech institutions across Jharkhand.",
  },
  {
    icon: Shield,
    title: "Professional & Transparent Process",
    desc: "Clear timelines, honest communication, and zero hidden fees. We work as true partners in your growth journey.",
  },
  {
    icon: TrendingUp,
    title: "Result-Oriented Strategy",
    desc: "Every engagement is measured against clear outcomes. We focus on tangible results — growth in admissions, staffing success rates, and more.",
  },
  {
    icon: MapPin,
    title: "Jharkhand-Based Trusted Consulting Firm",
    desc: "Local presence in Dhanbad, Bokaro, and Ranchi. We understand the regional market and build lasting community trust.",
  },
];

function WhyUsSection() {
  return (
    <section id="why-us" className="py-20 bg-brand-cream">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block px-4 py-1 text-xs font-bold tracking-widest uppercase rounded-full mb-4"
            style={{
              background: "oklch(var(--brand-navy) / 0.1)",
              color: "oklch(var(--brand-navy))",
            }}
          >
            Our Advantage
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: "oklch(var(--brand-navy-dark))" }}
          >
            Why Choose Us?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            We combine sector expertise with local market knowledge to deliver
            outcomes that matter to you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyUsItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                data-ocid={`whyus.item.${idx + 1}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-card card-hover border border-border text-center"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: "oklch(var(--brand-navy) / 0.08)" }}
                >
                  <Icon
                    className="w-7 h-7"
                    style={{ color: "oklch(var(--brand-orange))" }}
                  />
                </div>
                <div
                  className="w-8 h-0.5 mx-auto mb-3 rounded-full"
                  style={{ background: "oklch(var(--brand-orange))" }}
                />
                <h3
                  className="font-bold text-base mb-2 leading-snug"
                  style={{ color: "oklch(var(--brand-navy-dark))" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: "500+", label: "Placements Made" },
            { value: "50+", label: "Schools Served" },
            { value: "3", label: "Office Locations" },
            { value: "10+", label: "Years Experience" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl border border-brand-navy/10 bg-white shadow-xs"
            >
              <p
                className="text-3xl font-extrabold mb-1"
                style={{ color: "oklch(var(--brand-orange))" }}
              >
                {stat.value}
              </p>
              <p
                className="text-sm font-semibold"
                style={{ color: "oklch(var(--brand-navy))" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ── Deal In Section ───────────────────────────────────────────────────────────
const dealTags = [
  "Education",
  "Jobs",
  "Legal Services",
  "Business Compliance",
  "Digital Growth",
];

function DealInSection() {
  return (
    <section
      className="py-14"
      style={{ background: "oklch(var(--brand-navy))" }}
    >
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p
            className="text-xs font-bold tracking-widest uppercase mb-5"
            style={{ color: "oklch(var(--brand-orange-light))" }}
          >
            We Mostly Deal In
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {dealTags.map((tag, idx) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                className="px-5 py-2 rounded-full text-sm font-semibold text-white border border-white/20 hover:border-brand-orange transition-colors cursor-default"
                style={{ background: "oklch(1 0 0 / 0.08)" }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Contact Section ───────────────────────────────────────────────────────────
interface ContactFormState {
  name: string;
  phone: string;
  email: string;
  serviceInterest: string;
  message: string;
}

function ContactSection() {
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    phone: "",
    email: "",
    serviceInterest: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const { mutateAsync, isPending } = useSubmitContactForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(false);
    try {
      await mutateAsync({
        name: form.name,
        phone: form.phone,
        email: form.email,
        message: form.message,
        serviceInterest: form.serviceInterest,
      });
      setSubmitted(true);
      toast.success("Message sent! We'll contact you shortly.");
    } catch {
      setSubmitError(true);
      toast.error("Failed to send message. Please try again.");
    }
  };

  const handleReset = () => {
    setForm({
      name: "",
      phone: "",
      email: "",
      serviceInterest: "",
      message: "",
    });
    setSubmitted(false);
    setSubmitError(false);
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block px-4 py-1 text-xs font-bold tracking-widest uppercase rounded-full mb-4"
            style={{
              background: "oklch(var(--brand-orange) / 0.12)",
              color: "oklch(var(--brand-orange-dark))",
            }}
          >
            Get In Touch
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: "oklch(var(--brand-navy-dark))" }}
          >
            Contact Us
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Reach out to discuss your requirements and how we can help your
            organization grow.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <div className="bg-white rounded-2xl shadow-card border border-border p-8">
              <h3
                className="text-xl font-bold mb-6"
                style={{ color: "oklch(var(--brand-navy-dark))" }}
              >
                Send Us a Message
              </h3>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    data-ocid="contact.success_state"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10"
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                      style={{ background: "oklch(0.87 0.12 145 / 0.2)" }}
                    >
                      <CheckCircle2
                        className="w-8 h-8"
                        style={{ color: "oklch(0.65 0.15 145)" }}
                      />
                    </div>
                    <h4
                      className="text-lg font-bold mb-2"
                      style={{ color: "oklch(var(--brand-navy-dark))" }}
                    >
                      Message Received!
                    </h4>
                    <p className="text-muted-foreground text-sm mb-6">
                      Thank you for reaching out. Our team will get back to you
                      within 24 hours.
                    </p>
                    <Button
                      onClick={handleReset}
                      variant="outline"
                      className="border-brand-navy text-brand-navy hover:bg-brand-navy/5"
                      style={{
                        borderColor: "oklch(var(--brand-navy))",
                        color: "oklch(var(--brand-navy))",
                      }}
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Error State */}
                    <AnimatePresence>
                      {submitError && (
                        <motion.div
                          data-ocid="contact.error_state"
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2 p-3 rounded-lg text-sm"
                          style={{
                            background: "oklch(0.95 0.05 27)",
                            color: "oklch(0.45 0.2 27)",
                          }}
                        >
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>
                            Unable to send message. Please try again or call us
                            directly.
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Name */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="name"
                        className="text-sm font-semibold"
                        style={{ color: "oklch(var(--brand-navy))" }}
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        data-ocid="contact_name.input"
                        type="text"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        required
                        className="border-border focus:ring-2 focus:ring-brand-navy/30"
                      />
                    </div>

                    {/* Phone + Email row */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="phone"
                          className="text-sm font-semibold"
                          style={{ color: "oklch(var(--brand-navy))" }}
                        >
                          Phone *
                        </Label>
                        <Input
                          id="phone"
                          data-ocid="contact_phone.input"
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                          required
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="email"
                          className="text-sm font-semibold"
                          style={{ color: "oklch(var(--brand-navy))" }}
                        >
                          Email
                        </Label>
                        <Input
                          id="email"
                          data-ocid="contact_email.input"
                          type="email"
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    {/* Service Interest */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="service"
                        className="text-sm font-semibold"
                        style={{ color: "oklch(var(--brand-navy))" }}
                      >
                        Service Interest *
                      </Label>
                      <Select
                        value={form.serviceInterest}
                        onValueChange={(val) =>
                          setForm({ ...form, serviceInterest: val })
                        }
                        required
                      >
                        <SelectTrigger
                          id="service"
                          data-ocid="contact_service.select"
                        >
                          <SelectValue placeholder="Select a service..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Job Recruitment">
                            Job Recruitment
                          </SelectItem>
                          <SelectItem value="Education Sector">
                            Education Sector
                          </SelectItem>
                          <SelectItem value="Digital Marketing">
                            Digital Marketing
                          </SelectItem>
                          <SelectItem value="Licensing Services">
                            Licensing Services
                          </SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="message"
                        className="text-sm font-semibold"
                        style={{ color: "oklch(var(--brand-navy))" }}
                      >
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        data-ocid="contact_message.textarea"
                        placeholder="Tell us about your requirement..."
                        rows={4}
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        required
                        className="resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      data-ocid="contact.submit_button"
                      disabled={isPending}
                      className="w-full font-bold py-3 text-base rounded-lg"
                      style={{
                        background: "oklch(var(--brand-orange))",
                        color: "white",
                      }}
                    >
                      {isPending ? (
                        <span className="flex items-center gap-2">
                          <svg
                            aria-hidden="true"
                            className="animate-spin h-4 w-4 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2 justify-center">
                          Send Message
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Office Details */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Head Office */}
            <div
              className="rounded-2xl p-6 border border-white/10"
              style={{ background: "oklch(var(--brand-navy-dark))" }}
            >
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "oklch(var(--brand-orange) / 0.2)" }}
                >
                  <Building2
                    className="w-5 h-5"
                    style={{ color: "oklch(var(--brand-orange-light))" }}
                  />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Head Office</h4>
                  <p className="text-white/60 text-xs mt-1 leading-relaxed">
                    Pandit Niwas, Chaita Road, Near Mission School,
                    <br />
                    Gomoh, Dist. Dhanbad, Jharkhand – 828401
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <MapPin
                  className="w-3.5 h-3.5 shrink-0"
                  style={{ color: "oklch(var(--brand-orange-light))" }}
                />
                <span>Branch Offices: Bokaro &amp; Ranchi</span>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-2xl p-6 shadow-card border border-border space-y-4">
              <h4
                className="font-bold text-sm mb-2"
                style={{ color: "oklch(var(--brand-navy-dark))" }}
              >
                Contact Information
              </h4>
              {[
                {
                  Icon: Phone,
                  label: "+91 9431799430",
                  sub: "+91 8438588917",
                  href: "tel:+919431799430",
                },
                {
                  Icon: Mail,
                  label: "scalehikeconsulting@gmail.com",
                  href: "mailto:scalehikeconsulting@gmail.com",
                },
                {
                  Icon: Globe,
                  label: "www.scalehikeconsulting.com",
                  href: "https://www.scalehikeconsulting.com",
                },
              ].map(({ Icon, label, sub, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: "oklch(var(--brand-navy) / 0.08)" }}
                  >
                    <Icon
                      className="w-4 h-4 group-hover:scale-110 transition-transform"
                      style={{ color: "oklch(var(--brand-navy))" }}
                    />
                  </div>
                  <div>
                    <p
                      className="text-sm font-medium group-hover:underline"
                      style={{ color: "oklch(var(--brand-navy))" }}
                    >
                      {label}
                    </p>
                    {sub && (
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {sub}
                      </p>
                    )}
                  </div>
                </a>
              ))}
            </div>

            {/* Why contact us callout */}
            <div
              className="rounded-2xl p-5 border border-brand-orange/30"
              style={{ background: "oklch(var(--brand-orange) / 0.07)" }}
            >
              <div className="flex items-start gap-3">
                <Star
                  className="w-5 h-5 shrink-0 mt-0.5"
                  style={{ color: "oklch(var(--brand-orange))" }}
                />
                <div>
                  <p
                    className="text-sm font-semibold mb-1"
                    style={{ color: "oklch(var(--brand-navy-dark))" }}
                  >
                    Free Initial Consultation
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    We offer a complimentary first consultation to understand
                    your needs and propose the right solution.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  const quickLinks = [
    { label: "Services", id: "services" },
    { label: "Education", id: "education" },
    { label: "Why Us", id: "why-us" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <footer
      className="pt-14 pb-6"
      style={{ background: "oklch(var(--brand-navy-dark))" }}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img
              src="/assets/generated/logo-transparent.dim_300x100.png"
              alt="Scale Hike Consulting"
              className="h-10 w-auto mb-4 object-contain"
            />
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Empowering Growth. Enabling Success.
              <br />
              Jharkhand's trusted consulting partner for education, recruitment,
              and business compliance.
            </p>
            <div className="flex gap-2 flex-wrap">
              {["Dhanbad", "Bokaro", "Ranchi"].map((city) => (
                <span
                  key={city}
                  className="text-xs px-2 py-0.5 rounded-full text-white/70 border border-white/15"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">
              Quick Links
            </h5>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-white/60 hover:text-white text-sm transition-colors flex items-center gap-1.5 focus:outline-none"
                  >
                    <ChevronRight className="w-3 h-3" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">
              Services
            </h5>
            <ul className="space-y-2">
              {[
                "Job Recruitment",
                "Education Sector",
                "Digital Marketing",
                "Licensing Services",
              ].map((svc) => (
                <li key={svc}>
                  <button
                    type="button"
                    onClick={() => scrollTo("services")}
                    className="text-white/60 hover:text-white text-sm transition-colors flex items-center gap-1.5 focus:outline-none"
                  >
                    <ChevronRight className="w-3 h-3" />
                    {svc}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">
              Contact
            </h5>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-white/60 text-sm">
                <MapPin
                  className="w-4 h-4 mt-0.5 shrink-0"
                  style={{ color: "oklch(var(--brand-orange-light))" }}
                />
                <span>
                  Gomoh, Dist. Dhanbad,
                  <br />
                  Jharkhand – 828401
                </span>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Phone
                  className="w-4 h-4 shrink-0"
                  style={{ color: "oklch(var(--brand-orange-light))" }}
                />
                <a
                  href="tel:+919431799430"
                  className="hover:text-white transition-colors"
                >
                  +91 9431799430
                </a>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Mail
                  className="w-4 h-4 shrink-0"
                  style={{ color: "oklch(var(--brand-orange-light))" }}
                />
                <a
                  href="mailto:scalehikeconsulting@gmail.com"
                  className="hover:text-white transition-colors truncate"
                >
                  scalehikeconsulting@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-xs">
          <p>&copy; {year} Scale Hike Consulting. All rights reserved.</p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 underline transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── App Root ──────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" richColors />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <EducationSection />
        <WhyUsSection />
        <DealInSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
