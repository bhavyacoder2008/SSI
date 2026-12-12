import { Link } from "react-router-dom";
import { categories } from "../catalogue";
import Icon from "../components/Icon";

export default function Product() {
  return (
    <div className="frame space-y-10 py-10 lg:space-y-16 lg:py-16">
      <div>
        <h1 className="page-title">Products</h1>
        <p className="mt-3 text-muted">Images are illustrative. Contact us for exact specifications and availability.</p>
      </div>

      {categories.map(({ id, title, products }) => (
        <section key={id} aria-labelledby={id}>
          <h2 id={id} tabIndex={-1}
            className="section-title mb-6 flex scroll-mt-6 items-center gap-5 outline-none after:h-px after:grow after:bg-line">
            {title}
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map(({ name, image }) => (
              <li key={name} className="rounded-lg border border-line bg-white">
                <img src={image} loading="lazy" alt="" className="aspect-square w-full object-contain p-4" />
                <h3 className="min-h-22 border-t border-line p-4 text-lg leading-7 font-semibold">
                  {name}
                </h3>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="flex flex-col items-start justify-between gap-5 rounded-lg bg-sky-50 p-6 md:flex-row md:items-center md:p-8">
        <h2 className="section-title">Looking for other equipment?</h2>
        <Link to="/contact" className="button shrink-0">
          Send an inquiry <Icon name="arrow" />
        </Link>
      </section>
    </div>
  );
}
