import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

/**
 * Pricing Page - Modern Minimalist Design
 * Design Philosophy: Clean card-based layout with clear differentiation
 * Colors: Emerald primary, slate secondary, cyan accents
 * Typography: Geist for headlines, Inter for body
 */

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      description: "Perfect untuk memulai integrasi WhatsApp",
      price: "99.000",
      period: "per bulan",
      features: [
        "Hingga 1.000 pesan/hari",
        "1 nomor WhatsApp",
        "API dasar",
        "Email support",
        "Dashboard monitoring",
        "Webhook integration",
      ],
      cta: "Mulai Gratis",
      highlighted: false,
    },
    {
      name: "Professional",
      description: "Untuk bisnis yang berkembang",
      price: "299.000",
      period: "per bulan",
      features: [
        "Hingga 10.000 pesan/hari",
        "Hingga 5 nomor WhatsApp",
        "API lengkap",
        "Priority support",
        "Advanced analytics",
        "Webhook integration",
        "Custom templates",
        "Automation rules",
      ],
      cta: "Mulai Sekarang",
      highlighted: true,
    },
    {
      name: "Enterprise",
      description: "Solusi custom untuk kebutuhan besar",
      price: "Custom",
      period: "hubungi sales",
      features: [
        "Unlimited pesan/hari",
        "Unlimited nomor WhatsApp",
        "API enterprise",
        "24/7 dedicated support",
        "Custom integration",
        "SLA guarantee",
        "Advanced security",
        "White-label option",
      ],
      cta: "Hubungi Sales",
      highlighted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Harga yang Terjangkau
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Pilih paket yang sesuai dengan kebutuhan bisnis Anda. Tidak ada biaya tersembunyi.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className="text-sm font-medium text-foreground">Bulanan</span>
            <div className="relative inline-flex items-center bg-muted rounded-full p-1">
              <button className="px-4 py-2 rounded-full text-sm font-medium text-primary-foreground bg-primary transition-smooth">
                Bulanan
              </button>
              <button className="px-4 py-2 rounded-full text-sm font-medium text-muted-foreground transition-smooth">
                Tahunan
              </button>
            </div>
            <span className="text-sm font-medium text-foreground">
              Tahunan <span className="text-primary ml-1">Hemat 20%</span>
            </span>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl transition-smooth transform hover:scale-105 ${
                  plan.highlighted
                    ? "md:scale-105 glass-card shadow-2xl border-2 border-primary"
                    : "glass-card shadow-lg border border-border hover:shadow-xl"
                }`}
              >
                {/* Badge untuk plan terpopuler */}
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                      Paling Populer
                    </span>
                  </div>
                )}

                <div className="p-8">
                  {/* Plan Name */}
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-8">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-foreground">
                        {plan.price}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {plan.period}
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button
                    className={`w-full mb-8 transition-smooth ${
                      plan.highlighted
                        ? "bg-primary hover:bg-emerald-600 text-primary-foreground"
                        : "bg-secondary text-foreground hover:bg-muted"
                    }`}
                  >
                    {plan.cta}
                  </Button>

                  {/* Divider */}
                  <div className="h-px bg-border mb-8" />

                  {/* Features List */}
                  <ul className="space-y-4">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground text-center mb-12">
            Pertanyaan Umum
          </h2>

          <div className="space-y-6">
            {[
              {
                q: "Apakah ada biaya setup?",
                a: "Tidak, semua paket kami tidak memiliki biaya setup. Anda bisa langsung mulai menggunakan setelah mendaftar.",
              },
              {
                q: "Bisakah saya upgrade atau downgrade kapan saja?",
                a: "Ya, Anda dapat mengubah paket Anda kapan saja. Perubahan akan berlaku di periode billing berikutnya.",
              },
              {
                q: "Apa yang terjadi jika saya melebihi limit pesan?",
                a: "Kami akan memberitahu Anda sebelum mencapai limit. Anda dapat upgrade ke paket yang lebih tinggi atau membeli paket tambahan.",
              },
              {
                q: "Apakah ada trial gratis?",
                a: "Ya, paket Starter memiliki periode trial 14 hari tanpa perlu kartu kredit.",
              },
            ].map((faq, index) => (
              <div key={index} className="glass-card p-6 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Siap untuk memulai?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Bergabunglah dengan ratusan bisnis yang telah mempercayai WA Gateway.
          </p>
          <Button className="bg-primary hover:bg-emerald-600 text-primary-foreground px-8 py-6 text-lg">
            Mulai Gratis Sekarang
          </Button>
        </div>
      </section>
    </div>
  );
}
