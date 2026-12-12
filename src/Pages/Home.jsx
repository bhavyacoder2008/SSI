import { Link } from "react-router-dom";
import lab from "../assets/catalogue/cbr-lab.jpg";
import { categories } from "../catalogue";
import Icon from "../components/Icon";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#eff6fc]">
        <div className="frame relative z-10 flex items-center pt-10 md:min-h-[clamp(460px,41vw,600px)] md:py-12">
          <div className="md:w-[54%]">
            <p className="eyebrow max-sm:text-[10px]">Shine Scientific International</p>
            <h1 className="mt-5 text-[clamp(32px,9.3vw,48px)] leading-[1.1] font-bold tracking-[-0.035em] md:text-[clamp(38px,4.5vw,62px)]">
              Construction<br />
              materials testing<br />
              <span className="text-brand">equipment</span>
            </h1>
            <p className="mt-5 max-w-[29rem] text-base leading-relaxed text-muted lg:text-lg">
              We supply and export equipment for testing soil, concrete and aggregates in the lab and on site.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
              <Link to="/product" className="button max-sm:gap-1.5 max-sm:px-3 max-sm:text-sm">
                View products <Icon name="arrow" className="size-[18px]" />
              </Link>
              <Link to="/contact" className="button border-brand bg-transparent text-brand hover:bg-brand hover:text-white max-sm:px-3 max-sm:text-sm">
                Send an inquiry
              </Link>
            </div>
          </div>
        </div>
        <img className="lab-photo" src={lab} width="1536" height="1024" fetchPriority="high"
          alt="Illustration of a CBR testing machine with a dial gauge, loading frame and steel moulds" />
      </section>

      <section className="frame py-10 lg:py-16">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="section-title">Equipment by category</h2>
          <Link className="flex items-center gap-2 text-sm font-semibold text-brand underline-offset-4 hover:underline sm:text-base" to="/product">
            View all products <Icon name="arrow" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {categories.map(({ id, title, cover }) => (
            <Link key={id} to={`/product#${id}`}
              className="group flex min-h-36 items-center justify-between gap-2 rounded-lg border border-line bg-mist px-5 py-4 transition-colors hover:border-brand md:flex-col-reverse md:items-start lg:min-h-48 lg:flex-row lg:items-center lg:pl-7">
              <div className="flex flex-col gap-5 md:w-full md:flex-row md:justify-between lg:flex-col">
                <h3 className="text-lg leading-snug font-semibold tracking-tight lg:text-xl">{title}</h3>
                <Icon name="arrow" className="size-6 shrink-0 text-brand motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
              </div>
              <img src={cover} alt="" className="h-28 w-[43%] shrink-0 self-center object-contain mix-blend-multiply md:w-full lg:h-40 lg:w-[45%]" />
            </Link>
          ))}
        </div>
      </section>

      <section className="frame">
        <div className="grid gap-6 border-t border-line py-10 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:py-16">
          <div>
            <p className="eyebrow">About us</p>
            <h2 className="section-title mt-4">Shine Scientific International Pvt. Ltd.</h2>
          </div>
          <div className="max-w-[65ch] space-y-4 text-muted">
            <p>
              Based in New Delhi, we supply scientific instruments and industrial equipment to laboratories and engineering teams in India and abroad.
            </p>
            <p>
              Our range includes CBR machines for soil testing, slump cones for fresh concrete and impact testers for aggregates. We also supply moulds, weights and accessories for these tests.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
