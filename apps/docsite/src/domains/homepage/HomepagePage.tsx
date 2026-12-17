import { heroes } from '@local/domains/home/content';
import Hero from '@local/domains/home/Hero';
import { design, designQuote, develop, developQuote } from './content';
import Cta from './Cta';
import BuildingBlocks from './features/building-blocks/BuildingBlocks';
import Products from './Products';
import Quote from './Quote';
import { Blog, Details, Faq, Footer } from './Sections';
import Tiles from './Tiles';
import './Homepage.scss';
import '@local/domains/home/HomePage.scss';

const [hero] = heroes;

// The homepage. The texts live in `content.ts`, the gray areas are placeholders for images.
const HomepagePage = () => (
  <div className="Homepage" id="top">
    {/* The new hero with the changing words. */}
    <div className="Home Home--plain">
      <Hero {...hero} />
    </div>
    <Products />
    <Tiles {...design} />
    <Quote {...designQuote} />
    <Tiles {...develop} />
    <Quote {...developQuote} />
    <BuildingBlocks />
    <Details />
    <Blog />
    <Faq />
    <Cta />
    <Footer />
  </div>
);

export default HomepagePage;
