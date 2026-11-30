// Homepage composition for the primary travel discovery experience.
import { Hero } from '../components/sections/Hero.jsx';
import { ClassicItinerariesTeaser } from '../components/sections/ClassicItinerariesTeaser.jsx';
import { Destinations } from '../components/sections/Destinations.jsx';
import { WhyTravelWithViet } from '../components/sections/WhyTravelWithViet.jsx';
import { MeetViet } from '../components/sections/MeetViet.jsx';

export function HomePage() {
  return (
    <div className="home-page">
      <Hero />
      {/* The philosophy section follows the hero before destinations and experiences are introduced. */}
      <WhyTravelWithViet />
      <Destinations />
      <ClassicItinerariesTeaser />
      <MeetViet />
    </div>
  );
}
