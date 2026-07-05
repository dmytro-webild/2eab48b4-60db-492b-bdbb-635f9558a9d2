import AboutText from '@/components/sections/about/AboutText';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeaturesRevealCards from '@/components/sections/features/FeaturesRevealCards';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import TestimonialTrustCard from '@/components/sections/testimonial/TestimonialTrustCard';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroSplit
      tag="PREMIUM CONCIERGE & TRANSPORT"
      title="Luxury TRANSPORTATION & CONCIERGE SERVICES, FLAWLESSLY EXECUTED"
      description="Premium ground transportation, airport transfers, corporate events, and security services across Lagos, Benin City, and Abuja. Trusted by executives and institutions."
      primaryButton={{
        text: "Book Your Service Today",
        href: "https://wa.me/2349015438198",
      }}
      secondaryButton={{
        text: "Our Services",
        href: "#services",
      }}
      imageSrc="https://storage.googleapis.com/webild/users/user_3Fxzgg7Jy3GsVoCHwqXLBATP6u3/uploaded-1783215828203-aj56kiyp.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutText
      title="PROVIDING DISCRETION, PUNCTUALITY, AND WHITE-GLOVE SERVICE TO THE MOST DISCERNING CLIENTS."
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesRevealCards
      tag="OUR SERVICES"
      title="COMPREHENSIVE LUXURY SOLUTIONS"
      description="Tailored transportation and concierge services for every specific requirement."
      items={[
        {
          title: "Interstate Travel",
          description: "Seamless, secure, and comfortable travel across major Nigerian states.",
          imageSrc: "https://storage.googleapis.com/webild/users/user_3Fxzgg7Jy3GsVoCHwqXLBATP6u3/uploaded-1783215919299-zx5e7zq9.jpg",
        },
        {
          title: "Corporate Events",
          description: "Flawless logistics support for high-stakes corporate functions and events.",
          imageSrc: "https://storage.googleapis.com/webild/users/user_3Fxzgg7Jy3GsVoCHwqXLBATP6u3/uploaded-1783215930750-dcjmhttn.jpg",
        },
        {
          title: "Security & Protection",
          description: "Vetted and professional security-conscious transportation for peace of mind.",
          imageSrc: "https://storage.googleapis.com/webild/users/user_3Fxzgg7Jy3GsVoCHwqXLBATP6u3/uploaded-1783213869716-q94buggy.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="why-choose-us" data-section="why-choose-us">
    <SectionErrorBoundary name="why-choose-us">
          <MetricsFeatureCards
      tag="THE APEX DIFFERENCE"
      title="Why Executives & HNWIs Trust Us"
      description="Excellence in every interaction, from the moment you book until your arrival."
      metrics={[
        {
          value: "100%",
          title: "Client Satisfaction",
          features: [
            "Vetted drivers",
            "Luxury fleet",
            "Strict protocols",
          ],
        },
        {
          value: "24/7",
          title: "Operational Support",
          features: [
            "On-demand booking",
            "Live tracking",
            "Immediate assistance",
          ],
        },
        {
          value: "Elite",
          title: "Service Standards",
          features: [
            "Discreet handling",
            "Punctual arrivals",
            "Premium comfort",
          ],
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialTrustCard
      quote="The most seamless luxury transportation I've used in Nigeria. Truly white-glove."
      rating={5}
      author="Chief Executive, Lagos Tech Hub"
      avatars={[
        {
          name: "Client 1",
          imageSrc: "http://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1666.jpg",
        },
        {
          name: "Client 2",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smart-brunette-glasses-street-with-interesting-architecture-background_613910-14022.jpg",
        },
        {
          name: "Client 3",
          imageSrc: "http://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1665.jpg",
        },
        {
          name: "Client 4",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-isolated-dark-background_613910-17869.jpg",
        },
        {
          name: "Client 5",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-business-woman-portrait_23-2149280775.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSplitMedia
      tag="FAQ"
      title="Common Inquiries"
      description="How we ensure your travel experience is smooth and luxurious."
      items={[
        {
          question: "What cities do you operate in?",
          answer: "We operate in Lagos, Benin City, and Abuja.",
        },
        {
          question: "Are your drivers vetted?",
          answer: "Yes, all our drivers are thoroughly vetted and trained for luxury service.",
        },
        {
          question: "Can I book for corporate events?",
          answer: "Absolutely, we specialize in high-level corporate event transport logistics.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/businessman-wearing-headphones-while-surfing-net-touchpad-cafe_637285-8885.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="BOOK YOUR RIDE"
      text="Experience the apex of luxury. Book your professional transport now."
      primaryButton={{
        text: "+234 901 543 8198",
        href: "",
      }}
      secondaryButton={{
        text: "Email Us",
        href: "mailto:agaapexluxuryrental@gmail.com",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
