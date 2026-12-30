import Link from 'next/link'
import { LinkButton, Section } from './ui'

export type FaqItem = { q: string; a: string }

export function CardGrid({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="rounded-2xl border border-stripe-border bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
        </div>
      ))}
    </div>
  )
}

export function CompareTable({
  competitor,
  rows,
  note,
}: {
  competitor: string
  rows: [string, string, string][]
  note: string
}) {
  return (
    <>
      <div className="overflow-x-auto rounded-2xl border border-stripe-border bg-white shadow-sm">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-stripe-border">
              <th scope="col" className="p-4 font-semibold text-ink">
                <span className="sr-only">Criterion</span>
              </th>
              <th scope="col" className="p-4 font-semibold text-ink">HireOnto</th>
              <th scope="col" className="p-4 font-semibold text-ink">{competitor}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, hireonto, other]) => (
              <tr key={label} className="border-b border-stripe-border/60 align-top last:border-0">
                <th scope="row" className="p-4 font-semibold text-ink">{label}</th>
                <td className="p-4 leading-relaxed text-muted">{hireonto}</td>
                <td className="p-4 leading-relaxed text-muted">{other}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">{note}</p>
    </>
  )
}

export function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <Section eyebrow="FAQ" title="Common questions">
      <dl className="space-y-6">
        {items.map((item) => (
          <div key={item.q} className="rounded-2xl border border-stripe-border bg-white p-6 shadow-sm">
            <dt className="text-lg font-semibold text-ink">{item.q}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted">{item.a}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-10 flex flex-wrap gap-3">
        <LinkButton href="/try-free">Try free for 3 days</LinkButton>
        <LinkButton href="/pricing" variant="outline">Compare plans</LinkButton>
      </div>
    </Section>
  )
}

export function RelatedLinks({ links }: { links: { href: string; label: string; desc: string }[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="rounded-2xl border border-stripe-border bg-white p-6 shadow-sm transition hover:border-ink/25"
        >
          <span className="text-lg font-semibold text-ink">{link.label}</span>
          <span className="mt-2 block text-sm leading-relaxed text-muted">{link.desc}</span>
        </Link>
      ))}
    </div>
  )
}
