import { Payments } from '@useyampi/store-components/payments'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import type { CSSProperties } from 'react'
import { Icon, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const NETWORKS: Record<string, string> = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', youtube: 'YouTube', pinterest: 'Pinterest', twitter: 'X' }

const cnpj = (digits: string) => digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')

export default function Footer({ settings, store, model }: Props) {
  const { company } = store
  const style = (model.settings.footer_style as string) || 'columns'
  const profiles = Object.entries(NETWORKS).flatMap(([network, label]) => {
    const url = settings[network] ? company.social[`${network}_url`] : null
    return url ? [{ network, label, url }] : []
  })
  const whatsapp = settings.whatsapp && company.whatsapp?.number ? company.whatsapp : null
  const phone = settings.phone && company.phone?.number ? company.phone : null
  const email = settings.email ? company.email : null
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`, company.address?.full_address].filter(Boolean)

  return (
    <footer className="site-footer" data-style={style} data-edge={model.settings.footer_edge || 'wave'}>
      <div className="footer-grid wrap">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            {store.logo_url && settings.logo ? <Image src={store.logo_url} alt={store.name} fill sizes="200px" /> : store.name}
          </Link>
          {settings.description && store.description && <p>{store.description}</p>}
          {profiles.length > 0 && (
            <ul className="social" aria-label="Redes sociais">
              {profiles.map((profile) => (
                <li key={profile.network}>
                  <a href={profile.url} target="_blank" rel="noopener" aria-label={profile.label} className="icon-button">
                    <Icon name={profile.network} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {settings.categories !== false && store.categories.length > 0 && (
          <nav aria-label="Categorias no rodapé" className="footer-col">
            <h2>{settings.categories_title || 'Categorias'}</h2>
            <ul>
              {store.categories.map((category) => (
                <li key={category.id}>
                  <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
                </li>
              ))}
              {store.promotions.map((promotion) => (
                <li key={promotion.slug}>
                  <Link href={`/promocao/${promotion.slug}`} className="footer-sale">
                    {promotion.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {store.pages.length > 0 && (
          <nav aria-label="Atendimento" className="footer-col">
            <h2>{settings.pages_title || 'Atendimento'}</h2>
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {(whatsapp || phone || email) && (
          <div className="footer-col footer-contact">
            <h2>{settings.contact_title || 'Fale com a gente'}</h2>
            <ul>
              {whatsapp && (
                <li>
                  <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow" className="footer-whatsapp">
                    <Icon name="chat" />
                    WhatsApp {whatsapp.formated_number}
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>
                    <Icon name="phone" />
                    {phone.formated_number}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>

      {style === 'brand' && (
        <p className="footer-wordmark" aria-hidden="true" style={{ '--chars': Math.max(store.name.length, 4) } as CSSProperties}>
          {store.name}
        </p>
      )}

      <div className="footer-bottom wrap">
        {settings.payments !== false && store.payments.length > 0 && <Payments payments={store.payments} />}
        <p className="footer-legal">
          © {new Date().getFullYear()} {store.name}
          {legal.map((item) => (
            <span key={item}> · {item}</span>
          ))}
        </p>
      </div>
    </footer>
  )
}
