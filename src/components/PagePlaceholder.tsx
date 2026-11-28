type PagePlaceholderProps = {
  title: string
}

/** Temporary empty page until the real design is built. */
export function PagePlaceholder({ title }: PagePlaceholderProps) {
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-16 md:px-10 md:py-24">
      <h1 className="text-4xl font-semibold leading-[1.3]">{title}</h1>
    </section>
  )
}
