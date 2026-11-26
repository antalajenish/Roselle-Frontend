import PageHero from '@/components/ui/PageHero';
import Decor from '@/components/ui/Decor';
import PlatformStory from '@/components/shared/PlatformStory';
import BuiltForGrowth from '@/components/sections/how-we-work/BuiltForGrowth';
import CtaBanner from '@/components/shared/CtaBanner';
import FaqSection from '@/components/shared/FaqSection';
import EnquiryForm from '@/components/shared/EnquiryForm';
import ContactJoin from '@/components/shared/ContactJoin';
import ProcessPreview from '@/components/sections/home/ProcessPreview'
export const metadata = {
  title: 'How We Work',
  description: 'A thoughtful, research-driven creative process that turns your brand’s ambitions into content that connects.',
};

const FRAME = [1512, 700];

function HeroDecor() {
  return (
    <div className="absolute inset-x-0 top-0 hidden aspect-[1512/700] lg:block">
      <div data-ph-decor className="absolute inset-0">
        <Decor name="bulb-lg" x={200} y={150} frame={FRAME} float="16" rotate="-8" mouse="26" parallax="0.2" />
      </div>
      <div data-ph-decor className="absolute inset-0">
        <Decor name="ig-3" x={150} y={360} frame={FRAME} float="12" rotate="10" mouse="18" parallax="0.35" />
      </div>
      <div data-ph-decor className="absolute inset-0">
        <Decor name="yt-lg" x={1200} y={180} frame={FRAME} float="14" rotate="8" mouse="30" parallax="0.25" />
      </div>
      <div data-ph-decor className="absolute inset-0">
        <Decor name="heart-2" x={1240} y={350} frame={FRAME} w={100} float="18" rotate="-10" mouse="22" parallax="0.3" />
      </div>
      <div data-ph-decor className="absolute inset-0">
        <Decor name="fb-2" x={330} y={400} frame={FRAME} float="10" rotate="14" mouse="12" />
      </div>
    </div>
  );
}

export default function HowWeWorkPage() {
  return (
    <div className="overflow-hidden">
      <PageHero
        id="hww-hero"
        eyebrow="How we work"
        lines={['From imagination', 'to impact.']}
        copy="A thoughtful, research-driven creative process that turns your brand’s ambitions into content that connects."
        cta="Start a project"
        ctaTarget="enquiry"
        decor={<HeroDecor />}
        className="!overflow-visible pb-12 lg:pb-28"
      />
      <PlatformStory />
      <BuiltForGrowth />
      <ProcessPreview />
      <CtaBanner />
      <FaqSection />
      <EnquiryForm />
      <ContactJoin />
    </div>
  );
}
