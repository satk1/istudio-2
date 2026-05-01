import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Send, Instagram, Youtube } from "lucide-react";
import { CONTACT, WHATSAPP_URL, SOCIAL } from "@/lib/constants";
import { toast } from "@/hooks/use-toast";
import { sendContactEmail } from "@/lib/web3forms";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(160),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  service: z.string().min(1, "Pick a service"),
  message: z.string().trim().min(10, "Tell us a bit more").max(800),
});

type FormValues = z.infer<typeof schema>;

const services = [
  "Wedding & Event Photography",
  "Social Media & YouTube Marketing",
  "Professional Video Editing",
  "Custom Thumbnail Design",
  "Birthday Celebrations",
  "Business & Corporate",
];

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const [shake, setShake] = useState(false);

  const onValid = async (data: FormValues) => {
    try {
      // Send email via EmailJS
      const result = await sendContactEmail(data);
      
      if (result.success) {
        toast({ 
          title: "Message sent successfully! ✅", 
          description: "We'll get back to you within 24 hours." 
        });
        reset();
        
        // Optional: Also open WhatsApp as a backup
        const text = `Hi The Illu Studio! I'd like to book a session.%0A%0AName: ${data.name}%0AEmail: ${data.email}%0APhone: ${data.phone}%0AService: ${data.service}%0AMessage: ${data.message}`;
        setTimeout(() => {
          const openWhatsApp = window.confirm("Would you also like to send this via WhatsApp?");
          if (openWhatsApp) {
            window.open(`https://wa.me/${CONTACT.whatsappNumber}?text=${text}`, "_blank");
          }
        }, 1000);
      } else {
        throw new Error("Failed to send email");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast({ 
        title: "Oops! Something went wrong", 
        description: "Please try sending via WhatsApp instead.",
        variant: "destructive"
      });
      
      // Fallback to WhatsApp
      const text = `Hi The Illu Studio! I'd like to book a session.%0A%0AName: ${data.name}%0AEmail: ${data.email}%0APhone: ${data.phone}%0AService: ${data.service}%0AMessage: ${data.message}`;
      window.open(`https://wa.me/${CONTACT.whatsappNumber}?text=${text}`, "_blank");
    }
  };

  const onInvalid = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-near-black py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at top, hsl(var(--gold) / 0.25), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-mono-display text-xs uppercase tracking-[0.4em] text-gold">Let's Talk</p>
          <h2 className="mt-4 font-serif-display text-4xl leading-tight text-ivory md:text-6xl lg:text-7xl">
            Let's Create Something <br />
            <span className="italic text-gradient-gold">Unforgettable Together.</span>
          </h2>
          <p className="mt-6 text-silver md:text-lg">
            Whether it's your biggest day or your next big campaign — we're here to illuminate every frame.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* contact details */}
          <div className="space-y-4 lg:col-span-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl glass p-6 transition-all hover:translate-y-[-2px]"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-white">
                  <MessageCircle className="h-5 w-5" fill="currentColor" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-silver">WhatsApp</div>
                  <div className="text-lg font-semibold text-ivory">{CONTACT.whatsappDisplay}</div>
                </div>
              </div>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-white">
                Chat on WhatsApp
              </div>
            </a>

            <a
              href={`mailto:${CONTACT.email}`}
              className="group block rounded-2xl glass p-6 transition-all hover:translate-y-[-2px]"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(var(--gold)/0.15)] text-gold">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-silver">Email</div>
                  <div className="text-lg font-semibold text-ivory">{CONTACT.email}</div>
                </div>
              </div>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[hsl(var(--gold)/0.5)] px-4 py-2 text-sm font-semibold text-gold">
                Send an Email
              </div>
            </a>

            <a
              href={CONTACT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl glass p-6 transition-all hover:translate-y-[-2px]"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(var(--gold)/0.15)] text-gold">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-silver">Location</div>
                  <div className="text-lg font-semibold text-ivory">{CONTACT.location}</div>
                </div>
              </div>
            </a>

            <div className="flex items-center gap-3 pt-2">
              {[
                { href: SOCIAL.instagram, Icon: Instagram, label: "Instagram" },
                { href: SOCIAL.youtube, Icon: Youtube, label: "YouTube" },
                { href: WHATSAPP_URL, Icon: MessageCircle, label: "WhatsApp" },
                { href: `mailto:${CONTACT.email}`, Icon: Mail, label: "Email" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[hsl(var(--gold)/0.3)] text-gold transition-all hover:bg-[hsl(var(--gold)/0.1)] hover:shadow-[0_0_20px_hsl(var(--gold)/0.4)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* form */}
          <motion.form
            onSubmit={handleSubmit(onValid, onInvalid)}
            className={`relative shimmer-border rounded-3xl p-1 lg:col-span-3 ${shake ? "animate-[shake_0.4s_ease-in-out]" : ""}`}
          >
            <div className="rounded-[22px] glass p-6 md:p-10">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Field label="Name" error={errors.name?.message}>
                  <input
                    {...register("name")}
                    placeholder="Your full name"
                    className="input-base"
                  />
                </Field>
                <Field label="Email" error={errors.email?.message}>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="you@example.com"
                    className="input-base"
                  />
                </Field>
                <Field label="Phone" error={errors.phone?.message}>
                  <input
                    {...register("phone")}
                    placeholder="+91 ..."
                    className="input-base"
                  />
                </Field>
                <Field label="Service" error={errors.service?.message}>
                  <select {...register("service")} className="input-base">
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <div className="mt-5">
                <Field label="Message" error={errors.message?.message}>
                  <textarea
                    {...register("message")}
                    rows={5}
                    placeholder="Tell us about your project, dates, location..."
                    className="input-base resize-none"
                  />
                </Field>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="group mt-6 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-4 text-sm font-semibold text-near-black shimmer transition-transform hover:scale-[1.01] disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.form>
        </div>
      </div>

      <style>{`
        .input-base {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid hsl(var(--gold) / 0.2);
          color: hsl(var(--ivory));
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          font-size: 0.95rem;
          transition: all 0.2s;
          outline: none;
        }
        .input-base:focus {
          border-color: hsl(var(--gold));
          box-shadow: 0 0 0 3px hsl(var(--gold) / 0.15);
        }
        .input-base::placeholder { color: hsl(var(--silver) / 0.6); }
        .input-base option { background: hsl(var(--near-black)); color: hsl(var(--ivory)); }
      `}</style>
    </section>
  );
};

const Field = ({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) => (
  <label className="block">
    <span className="mb-1.5 block font-mono-display text-xs uppercase tracking-widest text-silver">
      {label}
    </span>
    {children}
    {error && (
      <span className="mt-1 block text-xs text-[hsl(var(--destructive))]">{error}</span>
    )}
  </label>
);

export default Contact;