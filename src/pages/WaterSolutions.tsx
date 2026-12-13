import { Building, Factory, Home, Wrench } from 'lucide-react';
import { CategoryPage } from './CategoryPage';
import { waterProcess } from '../data/faqs';
import { images } from '../data/images';

export default function WaterSolutions() {
  return (
    <CategoryPage
      c={{
        category: 'water',
        eyebrow: 'Water Treatment',
        title: 'Water treatment solutions in Erode',
        intro:
          'RO purifiers for homes, commercial RO systems, and equipment for sewage and effluent treatment plants, with installation and maintenance support.',
        image: images.heroWater,
        listTitle: 'Water treatment products and equipment',
        listIntro: 'From a kitchen purifier to plant equipment for industries, see what each option involves.',
        benefitsEyebrow: 'Applications',
        benefitsTitle: 'Where our water solutions are used.',
        benefitsIntro: 'The right system depends on your water source, how much you need each day and the type of building.',
        benefits: [
          { icon: Home, title: 'Homes', text: 'Domestic RO purifiers for drinking and cooking water, with regular servicing.' },
          { icon: Building, title: 'Businesses and institutions', text: 'Commercial RO systems for offices, schools, hotels and hospitals.' },
          { icon: Factory, title: 'Industries', text: 'STP and ETP equipment for on-site wastewater and effluent treatment.' },
          { icon: Wrench, title: 'Ongoing maintenance', text: 'Filter changes, repairs and periodic service visits to keep systems working.' },
        ],
        note: 'Treated water quality depends on the source water and on regular maintenance. We suggest getting your water tested, and we recommend equipment based on the results and your usage.',
        processTitle: 'Installation and service',
        processIntro: 'From understanding your requirement to looking after the system.',
        process: waterProcess,
        ctaTitle: 'Need help choosing a water system?',
        ctaText: 'Tell us about your water source and daily requirement. We will suggest suitable options and share a clear quotation.',
      }}
    />
  );
}
