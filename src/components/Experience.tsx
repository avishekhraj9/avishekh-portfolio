export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="px-5">
      <div className="mx-auto max-w-4xl">
        <h2 id="experience-heading" className="mb-10 text-center text-4xl md:text-5xl">
          Experience
        </h2>
        <article className="panel rounded-3xl border border-cyan-400/20 bg-cyan-400/[0.04] p-8 sm:p-10 md:p-12">
          <p className="mb-2 text-sm font-medium text-cyan-300">
            April 2026 – Present · Full-time · Hyderabad, India
          </p>
          <h3 className="text-2xl font-bold text-white md:text-3xl">
            .NET Developer at Wipro
          </h3>
          <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-slate-300">
            <li>Develop enterprise applications and REST APIs using C#, ASP.NET and ASP.NET Web API.</li>
            <li>Use Microsoft Azure services to modernize existing applications and build cloud-based features.</li>
            <li>Test API requests in Postman, validate response data and reproduce errors for debugging.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
