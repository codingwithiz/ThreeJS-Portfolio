import { useOutletContext } from 'react-router-dom';

import { PressRoom, Studio, Workshop } from './Rooms.jsx';
import './scene.css';

const INSIDE = { work: Workshop, blog: PressRoom, about: Studio };

/* The top of a page: its heading, beside the inside of the shop it lives in. The text is mirrored in scripts/prerender.mjs. */
const ShopHead = ({ shop, title, children }) => {
  const { openChat } = useOutletContext();
  const Room = INSIDE[shop];
  return (
    <header className="shop-h">
      <div>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
      <Room onAsk={openChat} />
    </header>
  );
};

export default ShopHead;
