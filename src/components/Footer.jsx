import { Link } from "react-router-dom";
import Icon from "./Icon";

const email = "shinescientific@gmail.com";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="frame grid gap-8 py-10 sm:grid-cols-[2fr_1fr] sm:py-14 lg:grid-cols-[1.2fr_1fr_auto] lg:gap-16">
        <section className="sm:col-span-2 lg:col-span-1">
          <h2 className="text-lg font-semibold">Shine Scientific International Pvt. Ltd.</h2>
          <address className="mt-4 flex items-start gap-3 text-sm leading-6 text-slate-200 not-italic">
            <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-sky-300" />
            <div>
              <span className="block font-medium text-white">Address</span>
              3583/2, Gali Hakim Wali, Netaji Subhash Marg,<br />
              Darya Ganj, New Delhi 110002, India
            </div>
          </address>
        </section>
        <section>
          <h2 className="text-lg font-semibold">Contact us</h2>
          <dl className="mt-4 grid gap-4 text-sm leading-6">
            <div>
              <dt className="flex items-center gap-3 font-medium">
                <Icon name="mail" className="size-5 text-sky-300" /> Email
              </dt>
              <dd className="pl-8 wrap-anywhere">
                <a className="underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`} target="_blank" rel="noopener noreferrer">
                  {email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-3 font-medium">
                <Icon name="chat" className="size-5 text-sky-300" /> WhatsApp
              </dt>
              <dd className="flex flex-wrap gap-x-4 pl-8 text-slate-200">
                <span>+91 9540408104</span><span>+91 9711462853</span>
              </dd>
            </div>
          </dl>
        </section>
        <nav aria-label="Footer" className="flex flex-col items-start gap-2 text-sm">
          <h2 className="mb-2 text-lg font-semibold">Quick links</h2>
          <Link className="hover:underline" to="/">Home</Link>
          <Link className="hover:underline" to="/product">Products</Link>
          <Link className="hover:underline" to="/contact">Contact us</Link>
        </nav>
      </div>
    </footer>
  );
}
