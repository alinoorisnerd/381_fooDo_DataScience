const COLUMNS = ['Restaurant ID', 'Name', 'Borough', 'ZIP code', 'Cuisine', 'Inspection date']

const AboutData = () => {
  return (
    <section className="mt-12 grid gap-4 md:grid-cols-2">
      <div className="rounded-xl bg-chomp-panel p-5">
        <h2 className="text-lg font-semibold">Where the data comes from</h2>
        <p className="mt-2 text-sm text-chomp-muted">
          NYC Open Data, DOHMH New York City Restaurant Inspection Results, fetched in
          Python from the city's open data API. Restaurants inspected 2023 to 2025, and one
          ZIP code counts as one neighborhood.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {COLUMNS.map((column) => (
            <li key={column} className="rounded-full bg-chomp-slate-light px-3 py-1 text-xs">
              {column}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl bg-chomp-panel p-5">
        <h2 className="text-lg font-semibold">Why not inspection grades?</h2>
        <p className="mt-2 text-sm text-chomp-muted">
          Grades measure kitchen hygiene, not how strong the competition is, so FooDo does
          not use them to judge opportunity. It looks at which cuisines are missing compared
          with similar neighborhoods.
        </p>
      </div>
    </section>
  )
}

export default AboutData
