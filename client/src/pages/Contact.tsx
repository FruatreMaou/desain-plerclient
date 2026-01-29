import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageCircle, Phone, MapPin } from "lucide-react";
import { useState } from "react";

/**
 * Contact Page - Modern Minimalist Design
 * Design Philosophy: Clean form with contact information
 * Colors: Emerald primary, slate secondary, cyan accents
 * Typography: Geist for headlines, Inter for body
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Chat langsung dengan tim kami",
      value: "085817597752",
      link: "https://wa.me/6285817597752",
      linkText: "Buka WhatsApp",
    },
    {
      icon: Mail,
      title: "Email",
      description: "Kirim email ke tim support",
      value: "fruatremaou@gmail.com",
      link: "mailto:fruatremaou@gmail.com",
      linkText: "Kirim Email",
    },
    {
      icon: Phone,
      title: "Telepon",
      description: "Hubungi kami untuk bantuan cepat",
      value: "+62 858 1759 7752",
      link: "tel:+6285817597752",
      linkText: "Telepon Sekarang",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Hubungi Kami
          </h1>
          <p className="text-xl text-muted-foreground">
            Ada pertanyaan? Tim kami siap membantu Anda 24/7.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <div key={index} className="glass-card p-8 rounded-xl text-center transition-smooth hover:shadow-lg">
                  <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {method.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {method.description}
                  </p>
                  <p className="font-mono text-sm text-primary mb-4">
                    {method.value}
                  </p>
                  <a href={method.link} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-primary hover:bg-emerald-600 text-primary-foreground">
                      {method.linkText}
                    </Button>
                  </a>
                </div>
              );
            })}
          </div>

          {/* Divider */}
          <div className="h-px bg-border my-12" />

          {/* Contact Form */}
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">
                Kirim Pesan
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Nama Lengkap
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Masukkan nama Anda"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Subjek
                  </label>
                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Apa yang ingin Anda tanyakan?"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Pesan
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tulis pesan Anda di sini..."
                    required
                    rows={6}
                    className="w-full"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-emerald-600 text-primary-foreground py-6 text-base font-semibold transition-smooth"
                >
                  {submitted ? "Pesan Terkirim! ✓" : "Kirim Pesan"}
                </Button>

                {submitted && (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-sm text-emerald-800">
                      Terima kasih! Kami akan segera merespons pesan Anda.
                    </p>
                  </div>
                )}
              </form>
            </div>

            {/* Info */}
            <div className="space-y-8">
              <div className="glass-card p-8 rounded-xl">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Jam Operasional
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Senin - Jumat</span>
                    <span className="font-medium text-foreground">09:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sabtu</span>
                    <span className="font-medium text-foreground">10:00 - 16:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Minggu</span>
                    <span className="font-medium text-foreground">Tutup</span>
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 rounded-xl">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Lokasi Kantor
                </h3>
                <div className="flex gap-3 text-sm text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p>Indonesia</p>
                    <p className="text-xs mt-1">Kami melayani seluruh Indonesia dengan support 24/7</p>
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Respons Cepat
                </h3>
                <p className="text-sm text-muted-foreground">
                  Tim kami berkomitmen untuk merespons setiap pertanyaan dalam waktu kurang dari 1 jam pada jam kerja.
                </p>
              </div>
            </div>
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
                q: "Berapa lama proses onboarding?",
                a: "Proses onboarding biasanya hanya memerlukan 5-10 menit. Anda bisa langsung mulai menggunakan API setelah mendaftar.",
              },
              {
                q: "Apakah ada dokumentasi API yang lengkap?",
                a: "Ya, kami menyediakan dokumentasi API yang lengkap dengan contoh kode dalam berbagai bahasa pemrograman.",
              },
              {
                q: "Bagaimana dengan keamanan data?",
                a: "Kami menggunakan enkripsi end-to-end dan mematuhi standar keamanan internasional untuk melindungi data Anda.",
              },
              {
                q: "Apakah ada SLA (Service Level Agreement)?",
                a: "Ya, paket Professional dan Enterprise dilengkapi dengan SLA 99.9% uptime.",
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
    </div>
  );
}
