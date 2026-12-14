import { whatsappUrl } from '@useyampi/store-components/topbar'
import { Icon, route, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function TopBar({ settings, store }: Props) {
  const whatsapp = settings.whatsapp ? store.company.whatsapp : null
  const phone = settings.phone ? store.company.phone : null
  if (!whatsapp?.number && !phone?.number && !settings.tracking) return null

  return (
    <aside className="topbar" aria-label="Contato da loja">
      <div className="wrap">
        {whatsapp?.number && (
          <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
            <Icon name="chat" />
            WhatsApp {whatsapp.formated_number}
          </a>
        )}
        {phone?.number && (
          <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>
            <Icon name="phone" />
            {phone.formated_number}
          </a>
        )}
        {settings.tracking && (
          <Link href={route(settings.tracking, store)} rel="nofollow" className="topbar-track">
            <Icon name="package" />
            Rastrear pedido
          </Link>
        )}
      </div>
    </aside>
  )
}
