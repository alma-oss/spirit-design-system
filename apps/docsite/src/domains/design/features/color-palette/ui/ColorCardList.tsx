import { Divider } from '@alma-oss/spirit-web-react';
import { Children, Fragment, type ReactNode } from 'react';
import './ColorCard.scss';

interface ColorCardListProps {
  children: ReactNode;
}

// Color cards under each other, with a divider between them.
const ColorCardList = ({ children }: ColorCardListProps) => (
  <div className="ColorCardList">
    {Children.toArray(children).map((card, index) => (
      // eslint-disable-next-line react/no-array-index-key -- the cards of a page are static
      <Fragment key={index}>
        {index > 0 && <Divider marginBottom="space-0" />}
        {card}
      </Fragment>
    ))}
  </div>
);

export default ColorCardList;
