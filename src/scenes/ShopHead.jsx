import Street from './Street.jsx';

/* The top of a page: its heading, beside the shop it lives in. The text is mirrored in scripts/prerender.mjs. */
const ShopHead = ({ shop, title, children }) => (
  <header className="shop-h">
    <div>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
    <Street shop={shop} />
  </header>
);

export default ShopHead;
