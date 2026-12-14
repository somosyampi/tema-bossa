import type { Banner } from '@useyampi/store-components/lib/home'
import { Block, exampleBanner, Icon, Intro, Postcard, route, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function SocialGrid({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [1, 2, 3, 4, 5, 6].map((id) => exampleBanner(-id))
  if (!banners.length) return null
  const profile = store.company.social?.instagram_url

  return (
    <Block settings={settings} name="social-photos">
      <div className="wrap">
        <Intro settings={settings} center={settings.align === 'center'} />
        <ul className="social-grid" data-rows={settings.rows}>
          {banners.map((banner, index) => {
            const tile = (
              <>
                {banner.id < 0 ? <Postcard tone={index} /> : <Image src={banner.mobile_image_url || banner.image_url} alt={banner.name} fill sizes="(min-width: 900px) 17vw, 50vw" />}
                <span className="social-hover" aria-hidden="true">
                  <Icon name="heart" />
                </span>
              </>
            )
            return (
              <li key={banner.id}>
                {banner.link ? (
                  <Link href={route(banner.link, store)} className="social-tile">
                    {tile}
                  </Link>
                ) : (
                  <span className="social-tile">{tile}</span>
                )}
              </li>
            )
          })}
        </ul>
        {profile && settings.profile_label && (
          <div className="social-cta">
            <a className="button button-secondary" href={profile} target="_blank" rel="noopener">
              <Icon name="instagram" />
              {settings.profile_label}
            </a>
          </div>
        )}
      </div>
    </Block>
  )
}
