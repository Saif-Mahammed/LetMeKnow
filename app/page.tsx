import Searchbar from "@/components/Searchbar";
import PriceStory from "@/components/PriceStory";
import { getAllProducts } from "@/lib/actions";
import ProductCard from "@/components/ProductCard";
export const dynamic = "force-dynamic";
export default async function Home() {
  const products = await getAllProducts();
  return (
    <>
      <section className="lm-hero">
        <div className="lm-hero-copy">
          <p className="lm-kicker">
            <span />
            For the things on your wishlist.
          </p>
          <h1>
            Watch the price.
            <br />
            Find your
            <br />
            moment.
          </h1>
          <p className="lm-intro">
            Found something you love? Add its Amazon link, follow the price
            history, and keep a closer eye on your next good find.
          </p>
          <Searchbar />
          <p className="lm-search-note">
            Amazon product links · Price history · Email tracking
          </p>
        </div>
        <PriceStory />
      </section>
      <section id="how-it-works" className="lm-how">
        <div>
          <p className="lm-kicker">Less guessing. More perspective.</p>
          <h2>
            A better way
            <br />
            to watch a price.
          </h2>
        </div>
        <div className="lm-steps">
          <article>
            <span>01</span>
            <h3>Bring the link.</h3>
            <p>
              Copy an Amazon product link and add it above. Start with the
              product you actually want.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>See the history.</h3>
            <p>
              Explore the prices recorded for that product, including its
              lowest, highest, and average price.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Keep an eye on it.</h3>
            <p>
              Open the product to subscribe to price-tracking emails and revisit
              its history as it changes.
            </p>
          </article>
        </div>
      </section>
      <section id="tracked-products" className="lm-products">
        <div className="lm-section-heading">
          <h2>Recently tracked.</h2>
          <span>A collection of products worth a second look.</span>
        </div>
        {products?.length ? (
          <div className="lm-product-grid">
            {products.map((product) => (
              <ProductCard key={String(product._id)} product={product} />
            ))}
          </div>
        ) : (
          <div className="lm-empty">
            <span aria-hidden="true">↘</span>
            <h3>Your next find starts with a link.</h3>
            <p>
              Tracked products will appear here. Add a product above to get
              started.
            </p>
            <a href="#main">Track a product ↑</a>
          </div>
        )}
      </section>
    </>
  );
}
