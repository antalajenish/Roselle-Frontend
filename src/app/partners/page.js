import PageHero from '@/components/ui/PageHero';
import Decor from '@/components/ui/Decor';
import MeetPartners from '@/components/sections/partners/MeetPartners';
import BrandsCreators from '@/components/sections/partners/BrandsCreators';
import BetterTogether from '@/components/sections/partners/BetterTogether';
import Opportunities from '@/components/sections/partners/Opportunities';
import Journey from '@/components/sections/partners/Journey';
import FaqSection from '@/components/shared/FaqSection';
import EnquiryForm from '@/components/shared/EnquiryForm';
import ContactJoin from '@/components/shared/ContactJoin';

export const metadata = {
  title: 'Partners',
  description: 'Partner with Rosélle. Brands, creators and communities building work that grows on every platform.',
};

const FRAME = [1512, 700];

function HeroDecor() {
  return (
    <div className="absolute inset-x-0 top-0 hidden aspect-[1512/700] lg:block">
      <div data-ph-decor className="absolute inset-0">
        <Decor name="heart-1" x={170} y={140} frame={FRAME} float="18" rotate="-10" mouse="26" parallax="0.25" />
      </div>
      <div data-ph-decor className="absolute inset-0">
        <Decor name="ig-3" x={1260} y={150} frame={FRAME} float="14" rotate="12" mouse="22" parallax="0.3" />
      </div>
      <div data-ph-decor className="absolute inset-0">
        <Decor name="puzzle" x={1180} y={380} frame={FRAME} w={120} float="16" rotate="10" mouse="30" parallax="0.3" />
      </div>
      <div data-ph-decor className="absolute inset-0">
        <Decor name="yt-2" x={260} y={400} frame={FRAME} float="12" rotate="-12" mouse="18" parallax="0.25" />
      </div>
      <div data-ph-decor className="absolute inset-0">
        <Decor name="bulb-sm" x={260} y={330} frame={FRAME} float="10" rotate="14" mouse="14" />
      </div>
      <div data-ph-decor className="absolute inset-0">
        <Decor name="fb-2" x={1100} y={90} frame={FRAME} float="10" rotate="-14" mouse="12" />
      </div>
    </div>
  );
}

export default function PartnersPage() {
  return (
    <div className="overflow-hidden">
      <PageHero
        id="partners-hero"
        eyebrow="Partners"
        lines={['Better brands,', 'built together.']}
        copy="We team up with platforms, brands and creators who share our love for bold ideas. Let’s build something your audience will remember."
        cta="Become a partner"
        ctaTarget="enquiry"
        decor={<HeroDecor />}
        className="!overflow-visible pb-12 lg:pb-28"
      />
      <MeetPartners />
      <BrandsCreators />
      <BetterTogether />
      <Opportunities />
      <Journey />
      <FaqSection />
      <EnquiryForm />
      <ContactJoin />
    </div>
  );
}
