export function ExpressService() {
  return (
    <section id="express" aria-labelledby="express-service-title" className="scroll-mt-40 pb-16 md:pb-24 xl:scroll-mt-24">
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
            <h2 id="express-service-title" className="text-3xl font-semibold text-brand-900 md:text-4xl">
              Express Alterations in Galway
            </h2>
            <p className="mt-4 text-4xl font-semibold text-brand-900">+10%</p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Need your garment sooner? Ask about express clothing alterations at our
              Corbett Court atelier, with a 10% surcharge. Availability and collection
              times are confirmed after assessment.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#contact" className="primary-action">
                Ask about express service
              </a>
              <a href="/express-alterations-galway/" className="inline-flex min-h-11 items-center font-semibold text-brand-900 underline underline-offset-4">
                Explore express alterations
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
