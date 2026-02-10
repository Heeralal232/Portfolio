import { usePortfolio } from "../context/AllData";
import InfoCard from "./InfoCard";

const ContactModal = () => {
  const { contact, handleSubmit, formRef, loading } = usePortfolio();

  return (
    <section
      id="contact"
      className="
        relative py-28 px-6 overflow-hidden
        bg-transparent
        text-[color:var(--text-primary)]
      "
    >
      {/* Ambient glow (theme-aware) */}
      <div
        className="
          absolute -top-40 -left-40
          w-[520px] h-[520px]
          rounded-full blur-[140px]
          bg-[color:var(--glow-primary)]
          opacity-10
          transition-colors duration-500
        "
      />
      <div
        className="
          absolute -bottom-40 -right-40
          w-[520px] h-[520px]
          rounded-full blur-[140px]
          bg-[color:var(--glow-secondary)]
          opacity-10
          transition-colors duration-500
        "
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-16">
          Contact{" "}
          <span className="text-[color:var(--accent)]">Information</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-14">
          {/* LEFT — Info */}
          <div className="flex flex-col justify-center gap-6">
            <p className="max-w-md mb-4 text-[color:var(--text-secondary)]">
              Feel free to reach out for collaborations, freelance work, or just a
              friendly hello 👋
            </p>

            <div className="space-y-4">
              <InfoCard
                title="Email"
                value={contact.email}
                icon="✉️"
                color="primary"
              />
              <InfoCard
                title="Phone"
                value={contact.phone}
                icon="📞"
                color="secondary"
              />
              <InfoCard
                title="Location"
                value="Haryana, India"
                icon="📍"
                color="primary"
              />
            </div>
          </div>

          {/* RIGHT — Form */}
          <div className="glass-card rounded-3xl p-10">
            <h3 className="text-2xl font-semibold mb-8">
              Send Me a Message
            </h3>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <input
                  name="from_name"
                  placeholder="Your name"
                  required
                  className="contact-input"
                />
                <input
                  name="from_email"
                  type="email"
                  placeholder="your.email@example.com"
                  required
                  className="contact-input"
                />
              </div>

              <input
                name="subject"
                placeholder="Subject"
                className="contact-input"
              />

              <textarea
                name="message"
                rows="6"
                placeholder="Write your message..."
                required
                className="contact-input resize-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="
                  w-full flex items-center justify-center gap-3
                  px-10 py-4 rounded-xl font-semibold
                  bg-gradient-to-r
                  from-[color:var(--accent)]
                  via-[color:var(--glow-primary)]
                  to-[color:var(--accent-secondary)]
                  text-black
                  transition-all duration-300
                  hover:scale-[1.03]
                  hover:shadow-xl
                  hover:shadow-[color:var(--glow-primary)]/30
                  active:scale-95
                  disabled:opacity-60
                  disabled:cursor-not-allowed
                "
              >
                {loading && (
                  <span className="
                    w-5 h-5
                    border-2 border-black/30
                    border-t-black
                    rounded-full animate-spin
                  " />
                )}
                {loading ? "Sending message..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactModal;
