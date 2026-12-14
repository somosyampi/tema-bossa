import type { CollectionValue } from '@useyampi/storefront-core/model'
import { Fragment } from 'react'
import { ExampleProducts, Products } from '../../src/card'
import { Block, Hint, Intro, More, type Props, type Settings } from '../../src/shared'

export default function TabbedShelf({ id, settings, model, preview }: Props) {
  const tabs = (settings.tabs as Settings[]).flatMap((tab) => {
    const collection = tab.collection as CollectionValue | null
    return collection?.products.length ? [{ label: (tab.label as string) || collection.name, collection }] : []
  })
  const columns = Number(settings.columns) || 4
  const mobile = Number(settings.columns_mobile) || 2

  if (!tabs.length)
    return (
      preview && (
        <Block settings={settings} name="tabbed">
          <div className="wrap">
            <Intro settings={settings} />
            <ExampleProducts columns={columns} count={columns} card={model.settings.card_style} />
            <Hint>Escolha uma coleção para cada aba: novidades, mais vendidos, ofertas...</Hint>
          </div>
        </Block>
      )
    )

  return (
    <Block settings={settings} name="tabbed">
      <div className="wrap">
        <Intro settings={settings} />
        <div className="tabs-shelf" data-count={tabs.length}>
          {tabs.map((tab, index) => (
            <Fragment key={index}>
              <input type="radio" name={`abas-${id}`} id={`aba-${id}-${index}`} defaultChecked={index === 0} />
              <label htmlFor={`aba-${id}-${index}`}>{tab.label}</label>
            </Fragment>
          ))}
          {tabs.map((tab, index) => (
            <div key={index} className="tab-panel">
              <h3 className="sr-only">{tab.label}</h3>
              <Products products={tab.collection.products} model={model} layout={settings.layout} columns={columns} mobile={mobile} label={tab.label} />
              {settings.link_label && <More href={`/colecao/${tab.collection.slug}`} label={settings.link_label} />}
            </div>
          ))}
        </div>
      </div>
    </Block>
  )
}
