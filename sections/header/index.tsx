import { CartButton } from '@yampi/store-components/cart'
import { https, type Banner } from '@yampi/store-components/lib/home'
import type { Category } from '@yampi/store-components/lib/types'
import { SearchBox } from '@yampi/store-components/search'
import type { Store } from '@yampi/storefront-core/model'
import { Icon, Postcard, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir sacola, {count} item', open_other: 'Abrir sacola, {count} itens' }

function MenuCard({ href, name, image, tone }: { href: string; name: string; image: string | null; tone: number }) {
  return (
    <Link href={href} className="mega-card">
      <span className="mega-card-media">{image ? <Image src={image} alt="" fill sizes="240px" /> : <Postcard tone={tone} />}</span>
      <span className="mega-card-name">
        {name}
        <Icon name="arrow-right" />
      </span>
    </Link>
  )
}

function Mega({ category, cards, store, images, index }: { category: Category; cards: Banner[]; store: Store; images: boolean; index: number }) {
  const children = category.children?.data ?? []
  if (!children.length) return null
  const cover = category.category_cover ? https(category.category_cover) : null

  return (
    <div className="mega">
      <div className="mega-inner wrap">
        <div className="mega-links">
          <p className="mega-title">{category.name}</p>
          <ul data-long={children.length > 7 || undefined}>
            {children.map((child) => (
              <li key={child.id}>
                <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
              </li>
            ))}
          </ul>
          <Link href={`/categoria/${category.slug}`} className="more">
            Ver tudo em {category.name}
            <Icon name="arrow-right" />
          </Link>
        </div>
        {images && (
          <div className="mega-cards">
            {cards.length ? (
              cards.map((card) => <MenuCard key={card.id} href={route(card.link || `/categoria/${category.slug}`, store)} name={card.name || category.name} image={card.image_url} tone={index} />)
            ) : (
              <MenuCard href={`/categoria/${category.slug}`} name={`Tudo em ${category.name}`} image={cover} tone={index} />
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function Search({ settings, store, searchUrl, panel }: { settings: Settings; store: Store; searchUrl: string; panel?: string }) {
  return (
    <SearchBox
      endpoint={searchUrl}
      storeId={store.id}
      complete={settings.search_complete !== false}
      popular={settings.search_popular !== false}
      terms={settings.search_terms?.split('\n')}
      panel={panel}
      labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
    />
  )
}

export default function Header({ settings, store, model }: Props) {
  const global = model.settings
  const style = (global.header_style as string) || 'search'
  const promotions = settings.promotions !== false ? store.promotions : []
  const images = global.menu_images !== false
  const cards = (settings.menu_cards ?? []) as Banner[]
  const logo = (
    <Link href="/" className="logo">
      {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="260px" loading="eager" /> : store.name}
    </Link>
  )

  return (
    <header
      className="site-header"
      data-style={style}
      data-sticky={global.header_sticky !== false || undefined}
      data-transparent={global.header_transparent || undefined}
      data-mobile-menu={global.mobile_menu}
      data-divider={settings.divider || undefined}
    >
      <div className="header-bar wrap">
        <button className="icon-button menu-toggle" popoverTarget="menu" aria-label="Abrir menu">
          <Icon name="menu" />
        </button>
        {logo}
        {style === 'search' && (
          <div className="header-search">
            <Search settings={settings} store={store} searchUrl={model.searchUrl} />
          </div>
        )}
        <div className="header-actions">
          {style !== 'search' && (
            <button className="icon-button" popoverTarget="busca" aria-label="Buscar">
              <Icon name="search" />
            </button>
          )}
          <CartButton labels={CART_LABELS} />
        </div>
      </div>

      {style !== 'compact' && (store.categories.length > 0 || promotions.length > 0) && (
        <nav className="nav" aria-label="Principal">
          <ul className="wrap">
            {store.categories.map((category, index) => (
              <li key={category.id} data-mega={category.children?.data.length ? '' : undefined}>
                <Link href={`/categoria/${category.slug}`}>
                  {category.name}
                  {category.children?.data.length ? <Icon name="chevron-down" className="icon nav-caret" /> : null}
                </Link>
                <Mega category={category} cards={cards} store={store} images={images} index={index} />
              </li>
            ))}
            {promotions.map((promotion) => (
              <li key={promotion.slug}>
                <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
                  <Icon name="flame" />
                  {promotion.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {style !== 'search' && (
        <div id="busca" popover="auto" className="search-panel">
          <div className="wrap">
            <Search settings={settings} store={store} searchUrl={model.searchUrl} panel="busca" />
            <button className="icon-button" popoverTarget="busca" popoverTargetAction="hide" aria-label="Fechar busca">
              <Icon name="close" />
            </button>
          </div>
        </div>
      )}

      <nav id="menu" popover="auto" className="menu" aria-label="Menu">
        <div className="menu-head">
          {logo}
          <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
            <Icon name="close" />
          </button>
        </div>
        {promotions.length > 0 && (
          <ul className="menu-sales">
            {promotions.map((promotion) => (
              <li key={promotion.slug}>
                <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
                  <Icon name="flame" />
                  {promotion.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
        <ul className="menu-list">
          {store.categories.map((category) =>
            category.children?.data.length ? (
              <li key={category.id}>
                <details>
                  <summary>
                    {category.name}
                    <Icon name="chevron-down" />
                  </summary>
                  <ul>
                    <li>
                      <Link href={`/categoria/${category.slug}`}>Ver tudo</Link>
                    </li>
                    {category.children.data.map((child) => (
                      <li key={child.id}>
                        <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ) : (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
              </li>
            ),
          )}
        </ul>
        {settings.pages !== false && store.pages.length > 0 && (
          <ul className="menu-pages">
            {store.pages.map((page) => (
              <li key={page.slug}>
                <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}
