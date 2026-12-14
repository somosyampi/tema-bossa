import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue, ImageValue, Store } from '@useyampi/storefront-core/model'
import { Icon, Initial, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Story = { key: string; href: string; name: string; image: string | null; sale?: boolean }

function stories(store: Store, items: Settings[]): Story[] {
  const all = store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])])
  const covers = new Map(all.map((category) => [category.id, category.category_cover]))
  const chosen = items.flatMap(({ category, image, label }: { category: CategoryValue | null; image: ImageValue | null; label?: string }) => {
    if (!category) return []
    const cover = image?.url ?? covers.get(category.id)
    return [{ key: `c${category.id}`, href: `/categoria/${category.slug}`, name: label || category.name, image: cover ? https(cover) : null }]
  })
  if (chosen.length) return chosen
  return store.categories.flatMap((category) => [
    { key: `c${category.id}`, href: `/categoria/${category.slug}`, name: category.name, image: category.category_cover ? https(category.category_cover) : null },
    ...(category.children?.data ?? []).map((child) => ({
      key: `c${child.id}`,
      href: `/categoria/${category.slug}/${child.slug}`,
      name: child.name,
      image: child.category_cover ? https(child.category_cover) : null,
    })),
  ])
}

export default function Stories({ id, settings, store, model }: Props) {
  const inHeader = model.groups?.header?.some((section) => section.id === id)
  if (settings.only_home && inHeader && model.page !== 'home') return null
  const sales: Story[] = settings.promotions !== false ? store.promotions.map((promotion) => ({ key: `p${promotion.id}`, href: `/promocao/${promotion.slug}`, name: promotion.name, image: null, sale: true })) : []
  const list = [...sales, ...stories(store, settings.items)]
  if (!list.length) return null

  return (
    <nav className="stories" data-scheme={settings.scheme || 'bg'} data-size={settings.size} aria-label={settings.title || 'Categorias'}>
      <ul className="stories-list">
        {list.map((story, index) => (
          <li key={story.key}>
            <Link href={story.href} className="story" data-sale={story.sale || undefined}>
              <span className="story-ring">
                <span className="story-media">
                  {story.image ? (
                    <Image src={story.image} alt="" fill sizes="96px" />
                  ) : story.sale ? (
                    <Icon name="flame" />
                  ) : (
                    <Initial name={story.name} tone={index} />
                  )}
                </span>
              </span>
              <span className="story-name">{story.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
