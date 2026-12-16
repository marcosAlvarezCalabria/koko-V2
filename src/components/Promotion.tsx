export function Promotion() {
  return (
    <section
      aria-label="3 for 2 on alterations"
      className="border-b border-brand-100 bg-brand-50 text-brand-900"
    >
      <div className="container-page flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div>
          <p className="text-xl font-semibold">3 for 2 on alterations</p>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-brand-700">
            Get three alterations and pay for two. The lowest-priced alteration is free.
          </p>
        </div>
        <a
          href="#contact"
          className="primary-action shrink-0 self-start sm:self-center"
        >
          Ask about the offer
        </a>
      </div>
    </section>
  );
}
