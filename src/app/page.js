import Hero from '@/components/sections/home/Hero';
import PartnersPreview from '@/components/sections/home/PartnersPreview';
import ProcessPreview from '@/components/sections/home/ProcessPreview';
import Testimonials from '@/components/sections/home/Testimonials';
import Charity from '@/components/sections/home/Charity';
import PlatformStory from '@/components/shared/PlatformStory';
import ContactJoin from '@/components/shared/ContactJoin';

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <PartnersPreview />
      <PlatformStory />
      <ProcessPreview />
      <Testimonials />
      <Charity />
      <ContactJoin />
    </div>
  );
}
