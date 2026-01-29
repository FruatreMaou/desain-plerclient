import { Button } from "@/components/ui/button";
import {
  MessageSquare,
  Zap,
  Shield,
  BarChart3,
  Code,
  Smartphone,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { Link } from "wouter";

/**
 * Home Page - Modern Minimalist Design with Emerald Green
 * Design Philosophy: Clean, professional, approachable
 * Colors: Emerald primary (#10B981), Slate secondary, Cyan accents
 * Typography: Geist for headlines, Inter for body
 * Layout: Asymmetric with generous whitespace
 */

export default function Home() {
  const features = [
    {
      icon: MessageSquare,
      title: "Integrasi WhatsApp Mudah",
      description:
        "Hubungkan bot Anda dengan WhatsApp dalam hitungan menit tanpa kompleksitas teknis.",
    },
    {
      icon: Zap,
      title: "Performa Tinggi",
      description:
        "Proses ribuan pesan per detik dengan latency minimal dan uptime 99.9%.",
    },
    {
      icon: Shield,
      title: "Keamanan Terjamin",
      description:
        "Enkripsi end-to-end dan compliance dengan standar keamanan internasional.",
    },
    {
      icon: BarChart3,
      title: "Analytics Mendalam",
      description:
        "Dashboard real-time untuk monitoring performa dan engagement metrics.",
    },
    {
      icon: Code,
      title: "API Powerful",
      description:
        "API RESTful yang lengkap dengan dokumentasi dan SDK untuk berbagai bahasa.",
    },
    {
      icon: Smartphone,
      title: "Multi-Platform",
      description:
        "Support untuk berbagai platform dan device dengan sinkronisasi real-time.",
    },
  ];

  const stats = [
    { label: "Pesan Terproses", value: "1B+" },
    { label: "Pengguna Aktif", value: "10K+" },
    { label: "Uptime", value: "99.9%" },
    { label: "Negara", value: "50+" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-emerald-600 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">WA Gateway</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <Link href="/">
                <a className="text-sm font-medium text-foreground hover:text-primary transition-smooth">
                  Home
                </a>
              </Link>
              <Link href="/pricing">
                <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth">
                  Pricing
                </a>
              </Link>
              <Link href="/contact">
                <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth">
                  Contact
                </a>
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="outline" className="hidden sm:inline-flex">
                Login
              </Button>
              <Button className="bg-primary hover:bg-emerald-600 text-primary-foreground">
                Daftar Gratis
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 opacity-40 -z-10"
          style={{
            backgroundImage: "url('/images/hero-bg-gradient.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-block">
                  <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                    ✨ Solusi WhatsApp Gateway Terdepan
                  </span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                  Integrasikan WhatsApp dengan Bot Anda
                </h1>
                <p className="text-xl text-muted-foreground">
                  Platform WhatsApp Gateway yang powerful dan mudah digunakan. Kelola
                  ribuan percakapan otomatis dengan satu dashboard.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-primary hover:bg-emerald-600 text-primary-foreground px-8 py-6 text-base font-semibold">
                  Mulai Gratis <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  className="px-8 py-6 text-base font-semibold border-primary text-primary hover:bg-primary/5"
                >
                  Lihat Demo
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-6 pt-4">
                {["Aman & Terpercaya", "Support 24/7", "Uptime 99.9%"].map(
                  (badge, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-primary" />
                      <span className="text-sm font-medium text-foreground">
                        {badge}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Right - Image */}
            <div className="relative h-96 md:h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent rounded-3xl" />
              <div
                className="w-full h-full rounded-3xl overflow-hidden shadow-2xl"
                style={{
                  backgroundImage: "url('/images/feature-pattern.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Fitur-Fitur Unggulan
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Semua yang Anda butuhkan untuk mengelola komunikasi WhatsApp secara
              otomatis dan efisien.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="glass-card p-8 rounded-xl transition-smooth hover:shadow-lg hover:scale-105 group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16">
            Cara Kerjanya
          </h2>

          <div className="space-y-8">
            {[
              {
                step: "1",
                title: "Daftar Akun",
                description: "Buat akun gratis dan verifikasi nomor WhatsApp Anda",
              },
              {
                step: "2",
                title: "Setup Bot",
                description:
                  "Konfigurasi bot Anda melalui dashboard yang user-friendly",
              },
              {
                step: "3",
                title: "Integrasi API",
                description:
                  "Hubungkan dengan sistem Anda menggunakan API yang powerful",
              },
              {
                step: "4",
                title: "Monitor & Optimize",
                description:
                  "Pantau performa dan optimize strategi komunikasi Anda",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                    {item.step}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Paket Harga Terjangkau
            </h2>
            <p className="text-lg text-muted-foreground">
              Pilih paket yang sesuai dengan kebutuhan bisnis Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {[
              {
                name: "Starter",
                price: "99.000",
                features: ["1.000 pesan/hari", "1 nomor WhatsApp", "API dasar"],
              },
              {
                name: "Professional",
                price: "299.000",
                features: [
                  "10.000 pesan/hari",
                  "5 nomor WhatsApp",
                  "API lengkap",
                ],
                highlighted: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                features: [
                  "Unlimited pesan",
                  "Unlimited nomor",
                  "Support 24/7",
                ],
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`glass-card p-8 rounded-xl transition-smooth ${
                  plan.highlighted
                    ? "md:scale-105 border-2 border-primary shadow-2xl"
                    : "border border-border"
                }`}
              >
                {plan.highlighted && (
                  <div className="text-center mb-4">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                      Paling Populer
                    </span>
                  </div>
                )}
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <div className="text-3xl font-bold text-foreground mb-6">
                  {plan.price}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${
                    plan.highlighted
                      ? "bg-primary hover:bg-emerald-600 text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-muted"
                  }`}
                >
                  Pilih Paket
                </Button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/pricing">
              <a className="text-primary font-semibold hover:text-emerald-600 transition-smooth inline-flex items-center gap-2">
                Lihat semua paket <ArrowRight className="w-4 h-4" />
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Siap untuk memulai?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Bergabunglah dengan ribuan bisnis yang telah meningkatkan customer
            engagement mereka dengan WA Gateway.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-primary hover:bg-emerald-600 text-primary-foreground px-8 py-6 text-base font-semibold">
              Mulai Gratis Sekarang
            </Button>
            <Link href="/contact">
              <a>
                <Button
                  variant="outline"
                  className="px-8 py-6 text-base font-semibold border-primary text-primary hover:bg-primary/5"
                >
                  Hubungi Sales
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 border-t border-border py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-emerald-600 rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-foreground">WA Gateway</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Platform WhatsApp Gateway terpercaya untuk bisnis Indonesia.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Produk</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-smooth">
                    Fitur
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-smooth">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-smooth">
                    API Docs
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-smooth">
                    Tentang
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-smooth">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-smooth">
                    Karir
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-smooth">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-smooth">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-smooth">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="h-px bg-border mb-8" />

          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2024 WA Gateway. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-foreground transition-smooth">
                Twitter
              </a>
              <a href="#" className="hover:text-foreground transition-smooth">
                LinkedIn
              </a>
              <a href="#" className="hover:text-foreground transition-smooth">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
