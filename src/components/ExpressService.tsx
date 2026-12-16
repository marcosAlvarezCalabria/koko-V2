export function ExpressService() {
  return (
    <section aria-labelledby="express-service-title" className="pb-16 md:pb-24">
      <div className="container-page">
        <div className="grid items-center gap-8 rounded-3xl bg-brand-50 p-6 md:grid-cols-2 md:gap-12 md:p-12">
          <img
            src="/images/services/express-service.webp"
            alt="Express Service sign at Koko Atelier showing a 10% surcharge"
            width={1200}
            height={1600}
            loading="lazy"
            decoding="async"
            className="mx-auto w-full max-w-xs rounded-2xl"
          />
          <div className="max-w-lg">
            <p className="text-sm font-medium uppercase tracking-wider text-brand-600">
              Need it sooner?
            </p>
            <h2 id="express-service-title" className="mt-2 text-3xl font-semibold text-brand-900 md:text-4xl">
              Express Service
            </h2>
            <p className="mt-4 text-4xl font-semibold text-brand-900">+10%</p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Fast turnaround for selected urgent alterations, with a 10% surcharge.
              Ask us about availability for your garment.
            </p>
            <a href="#contact" className="primary-action mt-6">
              Ask about express service
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
