export interface DesignOverviewItem {
  title: string;
  description: string;
  /** The item is not a link until its page exists. */
  href?: string;
  /** The name of the picture in `public/design-overview`, drawn like the pictures of the components. */
  picture: string;
}

export interface DesignOverviewSection {
  id: string;
  title: string;
  description: string;
  /** Large tiles, two in a row, with the text below them. */
  tiles?: DesignOverviewItem[];
  /** Cards with a small square picture next to the text. */
  cards?: DesignOverviewItem[];
}

export interface DesignOverview {
  title: string;
  description: string;
  /** The tiles at the top of the page, above the sections. */
  resources: DesignOverviewItem[];
  sections: DesignOverviewSection[];
}
