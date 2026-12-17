import { design, develop } from './content';
import Cta from './Cta';
import BuildingBlocks from './features/building-blocks/BuildingBlocks';
import Hero from './Hero';
import Products from './Products';
import { Blog, Details, Faq, Footer } from './Sections';
import Tiles from './Tiles';
import './Homepage.scss';

// The homepage. The texts live in `content.ts`, the gray areas are placeholders for images.
const HomepagePage = () => (
  <div className="Homepage" id="top">
    <Hero />
    <Products />
    <Tiles {...design} />
    <Tiles {...develop} />
    <BuildingBlocks />
    <Details />
    <Blog />
    <Faq />
    <Cta />
    <Footer />
  </div>
);

export default HomepagePage;
