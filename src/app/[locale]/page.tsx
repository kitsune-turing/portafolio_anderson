import dynamic from 'next/dynamic';
import HeroSection from '@/components/sections/HeroSection';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HorizontalScroll from '@/components/shared/HorizontalScroll';
import PixelSection from '@/components/shared/PixelSection';

const FogBackground = dynamic(() => import('@/components/shared/FogBackground'), { ssr: false });
const AboutSection = dynamic(() => import('@/components/sections/AboutSection'));
const ResearchSection = dynamic(() => import('@/components/sections/ResearchSection'));
const ContactSection = dynamic(() => import('@/components/sections/ContactSection'));

export default function HomePage() {
  return (
    <>
      <FogBackground />
      <Header />
      <HorizontalScroll>
        <PixelSection index={0}><HeroSection /></PixelSection>
        <PixelSection index={1}><AboutSection /></PixelSection>
        <PixelSection index={2}><ResearchSection /></PixelSection>
        <PixelSection index={3}><ContactSection /></PixelSection>
      </HorizontalScroll>
      <Footer />
    </>
  );
}
