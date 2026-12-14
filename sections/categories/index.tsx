import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue, ImageValue, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Icon, Initial, Intro, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Tile = { id: number; name: string; slug: string; cover: string | null }

function tiles(store: Store, items: { category: CategoryValue | null; image: ImageValue | null }[]): Tile[] {
  const all = store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])])
  const covers = new Map(all.map((category) => [category.id, category.category_cover]))
  const chosen = items.flatMap(({ category, image }) => {
    if (!category) return []
    const cover = image?.url ?? covers.get(category.id)
    return [{ ...category, cover: cover ? https(cover) : null }]
  })
  // Sem escolha no editor, as categorias principais da loja: a seção já sai pronta.
  return chosen.length ? chosen : store.categories.map(({ id, name, slug, category_cover }) => ({ id, name, slug, cover: category_cover ? https(category_cover) : null }))
}

export default function Categories({ settings, store, model }: Props) {
  const categories = tiles(store, settings.items)
  if (!categories.length) return null
  const style = (model.settings.category_style as string) || 'circles'
  const columns = Number(settings.columns) || 4

  return (
    <Block settings={settings} name="categories">
      <div className="wrap">
        <Intro settings={settings} />
        <ul className="category-grid" data-style={style} data-mobile={settings.mobile} style={{ '--cols': Math.min(columns, categories.length) } as CSSProperties}>
          {categories.map((category, index) => (
            <li key={category.id}>
              <Link href={`/categoria/${category.slug}`}>
                <span className="category-media">
                  {category.cover ? <Image src={category.cover} alt="" fill sizes={style === 'pills' ? '64px' : `(min-width: 900px) ${Math.round(100 / columns)}vw, 45vw`} /> : <Initial name={category.name} tone={index} />}
                </span>
                <span className="category-name">
                  {category.name}
                  <Icon name="arrow-right" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
