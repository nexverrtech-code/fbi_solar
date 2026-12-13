import { BatteryCharging, Home, Leaf, Wrench } from 'lucide-react';
import { CategoryPage } from './CategoryPage';
import { solarProcess } from '../data/faqs';
import { images } from '../data/images';

export default function SolarSolutions() {
  return (
    <CategoryPage
      c={{
        category: 'solar',
        eyebrow: 'Solar Energy',
        title: 'Solar panel installation in Erode',
        intro:
          'Rooftop solar for homes and businesses, solar power plants and solar water heaters. Each system is planned around your site and the way you use power.',
        image: images.powerPlant,
        listTitle: 'Choose the solar system that fits',
        listIntro: 'Open any option to see how it works, where it is used and what to expect.',
        benefitsEyebrow: 'Why solar',
        benefitsTitle: 'Sunlight you already have, put to use.',
        benefitsIntro: 'Erode gets steady sunshine for much of the year. Solar is a practical way to use it.',
        benefits: [
          { icon: BatteryCharging, title: 'Generate your own power', text: 'Use electricity produced on your own roof or land during the day.' },
          { icon: Home, title: 'Uses idle space', text: 'Terraces, sheet roofs and open land can produce energy instead of sitting unused.' },
          { icon: Wrench, title: 'Simple upkeep', text: 'Panels have no moving parts. Cleaning and periodic checks are the main tasks.' },
          { icon: Leaf, title: 'Cleaner energy', text: 'Solar generation burns no fuel on site.' },
        ],
        note: 'Actual generation and savings depend on system size, roof direction, shading, weather and your electricity usage. We talk these through openly before you decide.',
        processTitle: 'From enquiry to a working system',
        processIntro: 'Five clear steps, so you always know what happens next.',
        process: solarProcess,
        ctaTitle: 'Planning to go solar?',
        ctaText: 'Share your location and a recent electricity bill. We will get in touch to plan a site visit and a suitable system.',
      }}
    />
  );
}
