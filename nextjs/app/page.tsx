import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Rooms from '@/components/sections/Rooms';
import Team from '@/components/sections/Team';
import Pregnancy from '@/components/sections/Pregnancy';
import Rhythm from '@/components/sections/Rhythm';
import After from '@/components/sections/After';
import House from '@/components/sections/House';
import Classes from '@/components/sections/Classes';
import Stories from '@/components/sections/Stories';
import Faq from '@/components/sections/Faq';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Rooms />
        <Team />
        <Pregnancy />
        <Rhythm />
        <After />
        <House />
        <Classes />
        <Stories />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
