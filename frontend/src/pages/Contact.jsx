import { Mail, MapPin } from "lucide-react";
import { EnquiryForm } from "@/components/ContactDialog";
import usePageTitle from "@/lib/usePageTitle";
import { CONTACT, PLACEHOLDERS } from "@/constants/contact";

import { LinkedinIcon, TwitterIcon, GithubIcon, InstagramIcon, YoutubeIcon, FacebookIcon } from "@/components/SocialIcons";

const buildChannels = () => [
  { icon: Mail, label: "Email", value: CONTACT.email || PLACEHOLDERS.email, href: CONTACT.email ? `mailto:${CONTACT.email}` : null, testid: "contact-email", placeholder: !CONTACT.email },
  ...CONTACT.addresses.map((address) => ({
    icon: MapPin,
    label: address.label,
    flagImage: address.flagImage,
    flagAlt: address.flagAlt,
    value: address.value,
    href: address.mapUrl || null,
    testid: `contact-location-${address.id}`,
    placeholder: false,
  })),
];

const buildSocials = () =>
  [
    { icon: LinkedinIcon, label: "LinkedIn", href: CONTACT.social.linkedin, testid: "contact-linkedin" },
    { icon: TwitterIcon, label: "X (Twitter)", href: CONTACT.social.x, testid: "contact-twitter" },
    { icon: GithubIcon, label: "GitHub", href: CONTACT.social.github, testid: "contact-github" },
    { icon: InstagramIcon, label: "Instagram", href: CONTACT.social.instagram, testid: "contact-instagram" },
    { icon: YoutubeIcon, label: "YouTube", href: CONTACT.social.youtube, testid: "contact-youtube" },
    { icon: FacebookIcon, label: "Facebook", href: CONTACT.social.facebook, testid: "contact-facebook" },
  ].filter((item) => item.href || item.label === "LinkedIn" || item.label === "Instagram");

export default function Contact() {
  usePageTitle("Contact", "Contact OJAS for industrial automation, AI, edge computing, robotics and semiconductor Lab as a Service enquiries.");
  const contactChannels = buildChannels();
  const socialLinks = buildSocials();
  return (
    <div className="contact-page" data-testid="contact-page">
      {/* INTRO */}
      <section className="contact-intro" data-testid="contact-intro">
  <div className="contact-intro-content">
    <div className="eyebrow">Contact OJAS</div>

    <h1>
      Let&rsquo;s build <span>what comes next.</span>
    </h1>

    <p>
      Companies, partners and innovators solving hard, real-world technology
      challenges. We want to hear from you. Tell us what you&rsquo;re trying
      to move, sense or make autonomous, and we&rsquo;ll bring the right people
      to the conversation.
    </p>
  </div>

  <div className="contact-intro-visual" aria-hidden="true">
    <div className="taxonomy-group-hero-visual">
      <div className="taxonomy-hero-grid" />

      <div className="taxonomy-hero-orbit taxonomy-hero-orbit-one" />
      <div className="taxonomy-hero-orbit taxonomy-hero-orbit-two" />

      <div className="taxonomy-hero-core">
        <span>OJAS</span>
        <small>INTELLIGENCE IN MOTION</small>
      </div>

      <div className="taxonomy-hero-node taxonomy-hero-node-one" />
      <div className="taxonomy-hero-node taxonomy-hero-node-two" />
      <div className="taxonomy-hero-node taxonomy-hero-node-three" />

      <div className="taxonomy-hero-status">
        <span />
        REAL-WORLD SYSTEMS
      </div>
    </div>
  </div>
</section>
      {/* CONTACT LAYOUT */}
      <section className="contact-layout" data-testid="contact-layout">
        {/* Left — info */}
        <aside className="contact-info" data-testid="contact-info">
          <div className="eyebrow">Reach us</div>
          <h2>
            One conversation is often <span>enough to start.</span>
          </h2>
          <p>
            Send us a note, or reach the team directly through any of the
            channels below. We usually respond within one business day.
          </p>

          <ul className="contact-channels">
            {contactChannels.map(({ icon: Icon, label, flagImage, flagAlt, value, href, testid, placeholder }) => (
              <li key={label} data-testid={testid}>
                <span className="contact-channel-icon">
                  <Icon size={17} />
                </span>
                <div className="contact-channel-body">
                  <span className="contact-channel-label">
                    {flagImage && <img className="contact-address-flag" src={flagImage} alt={flagAlt} />}
                    {label}
                  </span>
                  {href && !placeholder ? (
                    <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{value}</a>
                  ) : (
                    <span className={`contact-channel-value${placeholder ? " contact-placeholder" : ""}`}>{value}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="contact-socials" data-testid="contact-socials">
            <span className="contact-socials-label">Follow OJAS</span>
            <div className="contact-socials-list">
              {socialLinks.map(({ icon: Icon, label, href, testid }) => (
                href ? (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} data-testid={testid}>
                    <Icon />
                  </a>
                ) : (
                  <span key={label} className="social-icon-pending" aria-label={label} aria-disabled="true" title={`${label} — link pending`} data-testid={testid}>
                    <Icon />
                  </span>
                )
              ))}
            </div>
          </div>
        </aside>

        {/* Right — form */}
        <EnquiryForm testIdPrefix="contact" />
      </section>

      {/* MAP */}
      <section className="contact-map" data-testid="contact-map" aria-label="Company location">
        {CONTACT.mapEmbedUrl ? (
          <iframe
            title="OJAS location on Google Maps"
            src={CONTACT.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="contact-map-placeholder">
            <MapPin size={26} />
            <strong>OJAS India Location</strong>
            {CONTACT.mapUrl ? (
              <a className="contact-map-link" href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer" data-testid="contact-map-link">
                View on Google Maps
              </a>
            ) : (
              <span className="contact-placeholder">[Map location – to be provided]</span>
            )}
          </div>
        )}
      </section>

      {/* FINAL CTA */}
      {/* <section className="contact-final-cta" data-testid="contact-final-cta">
        <div className="contact-final-inner">
          <div>
            <div className="eyebrow">Still thinking?</div>
            <h2>
              Have a challenge <span>worth solving?</span>
            </h2>
            <p>
              Skip the form — reach a human on the OJAS team and start with a
              simple conversation.
            </p>
          </div>
          <TalkToOjasButton
            className="button-primary"
            testId="contact-final-cta-button"
          >
            Talk to OJAS <ArrowRight size={17} />
          </TalkToOjasButton>
        </div>
      </section> */}
    </div>
  );
}