interface Tip {
  title: string
  text: string
  colour: string
}

const TIPS: Tip[] = [
  {
    title: 'Start with the biggest gaps',
    text: 'A "Strong lead" of +5 points or more means places like this one have much more of your food.',
    colour: 'bg-chomp-orange',
  },
  {
    title: 'Prefer low competition',
    text: 'Few restaurants of that cuisine already in the ZIP code make it a stronger lead.',
    colour: 'bg-chomp-gold',
  },
  {
    title: 'Check demand before investing',
    text: 'Rent, foot traffic and local tastes still matter. A gap is a lead, not a promise.',
    colour: 'bg-chomp-teal',
  },
  {
    title: 'Shortlist, then visit',
    text: 'Save a few plans, compare the top picks, and walk the streets before you sign a lease.',
    colour: 'bg-chomp-plum',
  },
]

const ActOnGaps = () => {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold">How to act on the gaps</h2>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {TIPS.map((tip, index) => (
          <li key={tip.title} className="flex gap-4 rounded-xl bg-chomp-panel p-5">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold ${tip.colour}`}
            >
              {index + 1}
            </span>
            <div>
              <h3 className="font-semibold">{tip.title}</h3>
              <p className="mt-1 text-sm text-chomp-muted">{tip.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ActOnGaps
