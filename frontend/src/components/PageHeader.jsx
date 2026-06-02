function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 md:text-base">{description}</p>
      </div>
      {action}
    </div>
  );
}

export default PageHeader;
