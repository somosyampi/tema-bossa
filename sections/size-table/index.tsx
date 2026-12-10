import { Block, cells, Intro, Rich, SizeTable, type Props } from '../../src/shared'

export default function SizeTableSection({ settings }: Props) {
  if (!cells(settings.columns).some(Boolean) || !settings.rows.length) return null

  return (
    <Block settings={settings} name="size-chart">
      <div className="sizes wrap" data-layout={settings.layout}>
        <div className="sizes-text">
          <Intro settings={{ eyebrow: settings.eyebrow, title: settings.title }} />
          <Rich value={settings.text} />
        </div>
        <SizeTable columns={settings.columns} rows={settings.rows} note={settings.note} />
      </div>
    </Block>
  )
}
