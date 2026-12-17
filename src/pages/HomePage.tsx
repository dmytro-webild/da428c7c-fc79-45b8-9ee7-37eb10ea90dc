import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="arcs"
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="VELIXA"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="00 / Intro"
          title="Your Business Deserves a Website That Works Hard."
          description="High-performance websites built to boost credibility, attract clients, and grow your business."
          primaryButton={{
            text: "Get Started",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View Our Work",
            href: "#gallery"
          }}
          scrollLabel="Scroll to discover"
          introDelay={1.7}
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag="Core Services"
          items={[
            {
              title: "Custom Web Design",
              description: "Bespoke, high-converting website designs tailored for your business."
            },
            {
              title: "Mobile Layouts",
              description: "Pixel-perfect mobile optimization ensuring your website performs on every screen."
            },
            {
              title: "Managed Hosting",
              description: "Ultra-fast server infrastructure included in your monthly management subscription."
            },
            {
              title: "Security Updates",
              description: "Continuous maintenance, daily security patches, and automated backups for safety."
            },
            {
              title: "Technical Support",
              description: "Dedicated support team ready to assist with updates whenever you need them.",
              button: {
                text: "See Pricing",
                href: "#pricing"
              }
            }
          ]}
          description="Everything you need to build credibility and grow your small business online."
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="Concept Demos"
          title="Professional Concept Demos"
          items={[
            {
              title: "Elite",
              category: "Auto Detailing",
              description: "High-conversion luxury website concept tailored for professional auto detailing and ceramic coating specialists.",
              imageSrc: "https://img.b2bpic.net/free-photo/cybersecurity-concept-collage-design_23-2151877164.jpg",
              imageAlt: "cybersecurity shield concept"
            },
            {
              title: "Rapid",
              category: "Mobile Service",
              description: "Fast-loading mobile-first layout optimized for swift customer inquiries and localized search visibility.",
              imageSrc: "https://img.b2bpic.net/free-photo/cybersecurity-data-protection-concept_23-2151998493.jpg",
              imageAlt: "cybersecurity shield and lock concept"
            },
            {
              title: "Vector",
              category: "Local Business",
              description: "Clean responsive website framework designed for local business credibility and online inquiry capture.",
              imageSrc: "https://img.b2bpic.net/free-photo/medic-woman-patient-discuss-about-new-treatment-plan-green-screen_482257-122768.jpg",
              imageAlt: "Medic and woman patient discuss about a new treatment plan next to green screen"
            },
            {
              title: "Nexus",
              category: "Tech Agency",
              description: "Dark aesthetic web framework highlighting high-performance hosting, security updates, and ongoing technical management.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-using-laptop-night-top-view-web-banner-with-copy-space_169016-53607.jpg",
              imageAlt: "Man using laptop at night top view web banner with copy space"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="Transparent Pricing"
          title="Simple Plans for Results"
          description="Clear upfront investment and low monthly management built to help your business grow online."
          note="All website projects require a one-time payment of $850 and a mandatory recurring management subscription of $90/month starting from the second month."
          items={[
            {
              title: "Website Build",
              description: "Custom design and development for your small business.",
              price: "$850",
              period: "USD / One-Time",
              specs: [
                {
                  label: "Deliverable",
                  value: "Custom responsive website"
                },
                {
                  label: "Features",
                  value: "Basic SEO & lead form"
                },
                {
                  label: "Payment",
                  value: "One-time initial fee"
                },
                {
                  label: "Support",
                  value: "Initial setup included"
                }
              ],
              button: {
                text: "Get Started",
                href: "#contact"
              }
            },
            {
              title: "Management",
              description: "Mandatory monthly subscription for hosting, security updates, and technical support.",
              price: "$90",
              period: "USD / Month",
              specs: [
                {
                  label: "Deliverable",
                  value: "Cloud hosting & security"
                },
                {
                  label: "Features",
                  value: "Maintenance & updates"
                },
                {
                  label: "Payment",
                  value: "Mandatory from month two"
                },
                {
                  label: "Support",
                  value: "Ongoing tech support"
                }
              ],
              button: {
                text: "Get Started",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="04 / Our process"
          title="We Make Success Predictable"
          description="Your vision, transformed into a high-performance digital asset."
          items={[
            {
              title: "Discovery",
              description: "Tell us about your business goals and target audience needs."
            },
            {
              title: "Confirmation",
              description: "We finalize site requirements, layout structure, and design direction."
            },
            {
              title: "Development",
              description: "We design and build your responsive, fast-loading professional site."
            },
            {
              title: "Launch and support",
              description: "Deploy your site online with ongoing monthly maintenance and hosting."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="Client Perspectives"
          title="Crafted for Small Business Growth"
          items={[
            {
              quote: "Our high-performance website design showcases our detailing packages with pristine clarity, giving prospective clients immediate confidence in our craftsmanship.",
              name: "Jordan Price",
              role: "Auto Detailing Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-presenting-invisible-hologram-projecting-from-tablet-advanced-technology_53876-125294.jpg",
              imageAlt: "man in suit holding tablet"
            },
            {
              quote: "The modern layout and seamless mobile responsiveness make it simple for local drivers to check our service menu and submit quick inquiries.",
              name: "Abigail Foster",
              role: "Car Wash Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smart-businesswoman-browsing-tablet_23-2148452702.jpg",
              imageAlt: "woman using a tablet"
            },
            {
              quote: "Having reliable monthly website management and secure hosting lets us focus entirely on vehicle servicing while maintaining a sharp web presence.",
              name: "Ryan Shaw",
              role: "Automotive Shop Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-weraing-suit-using-smartphone_23-2149370558.jpg",
              imageAlt: "woman in suit using smartphone"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="07 / FAQ"
          title="Everything You Need to Know"
          items={[
            {
              title: "What does the management fee cover?",
              description: "The $90/month management fee covers secure hosting, regular security updates, technical support, and basic maintenance to keep your site performing optimally."
            },
            {
              title: "Is the $850 development fee one-time?",
              description: "Yes, it is a one-time setup and development fee covering the initial build and design phase."
            },
            {
              title: "Do you provide SEO services?",
              description: "We provide basic on-site SEO to help your business get found, with focus on site structure and performance."
            },
            {
              title: "How fast is the turnaround time?",
              description: "Most custom business websites are completed and launched within two to three weeks after requirement confirmation."
            },
            {
              title: "What is required to get started?",
              description: "Simply reach out through our contact form with details about your business. We will confirm your goals and start designing."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Tell Us About Your Business"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              placeholder: "Alex Morgan",
              required: true
            },
            {
              name: "businessName",
              label: "Business Name",
              type: "text",
              placeholder: "Apex Auto Detailing",
              required: true
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "alex@example.com",
              required: true
            },
            {
              name: "phone",
              label: "Phone Number",
              type: "tel",
              placeholder: "16244138"
            },
            {
              name: "industry",
              label: "Industry",
              type: "text",
              placeholder: "Auto detailing or local service"
            },
            {
              name: "message",
              label: "Project Details",
              type: "textarea",
              placeholder: "Tell us about your goals and existing website",
              required: true
            }
          ]}
          servicesLabel="Primary Need"
          services={[
            "Web Design",
            "Development",
            "Hosting",
            "Maintenance",
            "Full Package"
          ]}
          button={{
            text: "Submit Inquiry"
          }}
          successText="Inquiry sent successfully!"
          sendingText="Sending inquiry..."
          errorText="Submission failed. Try again."
        />
      </div>
    </>
  );
}
