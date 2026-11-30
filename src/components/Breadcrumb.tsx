import { Fragment } from 'react'
import { Link } from 'react-router'

type Crumb = { label: string; to?: string }

type BreadcrumbProps = {
  items: Crumb[]
}

/** "خانه / عطر و ادکلن / …". The last item is the current page. */
export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="مسیر صفحه" className="text-sm text-text-3">
      <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <Fragment key={item.label}>
              <li>
                {item.to && !last ? (
                  <Link to={item.to} className="inline-flex min-h-11 min-w-11 items-center transition-colors duration-300 hover:text-cognac">
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current={last ? 'page' : undefined}>
                    <bdi>{item.label}</bdi>
                  </span>
                )}
              </li>
              {!last && <li aria-hidden="true">/</li>}
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
