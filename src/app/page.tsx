"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import TextAbout from '@/components/sections/about/TextAbout';
import { Globe, Star, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmall"
        background="fluid"
        cardStyle="solid"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Our Story",
          id: "about",
        },
        {
          name: "Collection",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Lush Layer"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Redefining Minimalist Luxury"
      description="Lush Layer combines timeless design with unmatched craftsmanship to elevate your everyday essentials."
      buttons={[
        {
          text: "Shop Collection",
          href: "#products",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-bathrobe-drinking-coffee-by-pool_1303-21593.jpg",
          imageAlt: "luxury lifestyle photography",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/gold-aesthetic-wallpaper-with-flower_23-2149872261.jpg",
          imageAlt: "luxury textile texture",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-warm-sweater-sitting-ground_1303-17655.jpg",
          imageAlt: "high fashion photography",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fragment-blank-stationery-set-id-template-light-wooden-background-design-presentations-portfolios_1253-1413.jpg",
          imageAlt: "lifestyle accessories photography",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-shot-female-leaning-white-wall-building-with-black-floor_181624-20509.jpg",
          imageAlt: "high fashion portrait",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-with-modern-vases-soft-aesthetics_52683-95197.jpg",
          imageAlt: "modern architecture minimalist",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Our Commitment to Quality"
      buttons={[
        {
          text: "Learn More",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Sustainable Sourcing",
          description: "Ethics at our core.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-papers-with-leaves-shadow_23-2148838817.jpg",
          imageAlt: "eco friendly packaging",
        },
        {
          title: "Artisanal Craft",
          description: "Hand-finished quality.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-preparing-matcha-tea-front-view_23-2150163570.jpg",
          imageAlt: "handcrafted luxury product",
        },
        {
          title: "Global Shipping",
          description: "Delivered to your door.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delivery-trucks-with-copy-space_23-2148790101.jpg",
          imageAlt: "premium logistics luxury",
        },
      ]}
      title="Why Choose Us"
      description="Excellence in every detail."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Premium Tee",
          price: "$95",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-stylish-woman-posing-fashionable-outfit_23-2149021795.jpg",
          imageAlt: "luxury apparel studio shot",
        },
        {
          id: "2",
          name: "Signature Scarf",
          price: "$120",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-father-s-day-composition-father-s-day-top-view_185193-109523.jpg",
          imageAlt: "premium lifestyle accessory",
        },
        {
          id: "3",
          name: "Wool Wrap",
          price: "$250",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-waving-fabric-air_23-2151036764.jpg",
          imageAlt: "luxury textile product",
        },
        {
          id: "4",
          name: "Linen Shirt",
          price: "$180",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-model-posing-with-chair-hat_23-2149392873.jpg",
          imageAlt: "fashion product photography",
        },
        {
          id: "5",
          name: "Silk Robe",
          price: "$320",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-gardening-tools_23-2147997129.jpg",
          imageAlt: "artisan luxury product",
        },
        {
          id: "6",
          name: "Tote Bag",
          price: "$150",
          imageSrc: "http://img.b2bpic.net/free-photo/suitmaker-tailor-cutting-fabric_482257-78193.jpg",
          imageAlt: "minimalist accessory studio",
        },
      ]}
      title="Our Collection"
      description="Curated pieces for a refined lifestyle."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "10k+",
          title: "Happy Clients",
          description: "Trusted by thousands",
          icon: Users,
        },
        {
          id: "m2",
          value: "20",
          title: "Countries",
          description: "Global presence",
          icon: Globe,
        },
        {
          id: "m3",
          value: "5*",
          title: "Rating",
          description: "Top tier satisfaction",
          icon: Star,
        },
      ]}
      title="Our Impact"
      description="Numbers reflecting our dedication."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Alice Johnson",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-model-posing-black-white_23-2149411416.jpg",
          imageAlt: "happy customer portrait",
        },
        {
          id: "t2",
          name: "Bob Smith",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-beautiful-brunette-girl-black-hat_176420-8532.jpg",
          imageAlt: "satisfied customer look",
        },
        {
          id: "t3",
          name: "Charlie Davis",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-posing-with-flowers_52683-87229.jpg",
          imageAlt: "minimalist portrait photography",
        },
        {
          id: "t4",
          name: "Diana Prince",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-posing-black-white-medium-shot_23-2149411423.jpg",
          imageAlt: "lifestyle customer portrait",
        },
        {
          id: "t5",
          name: "Edward Norton",
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-shopper-street_23-2147652063.jpg",
          imageAlt: "lifestyle fashion customer",
        },
      ]}
      cardTitle="Client Voices"
      cardAnimation="slide-up"
      cardTag="Testimonials"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What materials do you use?",
          content: "We use only organic and sustainably sourced materials.",
        },
        {
          id: "q2",
          title: "Do you ship worldwide?",
          content: "Yes, we ship globally.",
        },
        {
          id: "q3",
          title: "What is your return policy?",
          content: "Returns are accepted within 30 days.",
        },
      ]}
      sideTitle="Questions & Answers"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Newsletter"
      title="Join our journey"
      description="Receive news, updates, and exclusive access."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Lush Layer"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
