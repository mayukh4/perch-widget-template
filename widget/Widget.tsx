import { Label, Readout, Tile } from '@perch/ui'
import type { WidgetProps } from '../types.ts'

/**
 * The template widget. Three things worth copying even after you delete
 * the rest:
 *
 *   1. A Tile is the root. Always. It is the physical object on the screen.
 *   2. Tokens and primitives, never literal colours or sizes — the palette
 *      inverts at dusk, and a hard-coded colour becomes a torch at 11pm.
 *   3. Size comes as props. Render 2x1 and 6x3 differently when it helps.
 */

interface Config {
  name?: string
  shout?: boolean
}

export default function Hello({ config, size, stale, device }: WidgetProps<null, Config>) {
  const who = (config.name || 'world').trim()
  const line = config.shout ? `HELLO, ${who.toUpperCase()}` : `Hello, ${who}`

  const today = new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: device.timezone,
  }).format(new Date())

  return (
    <Tile label="Hello" stale={stale}>
      <Readout value={line} size={size.h >= 2 ? 'm' : 's'} />
      {size.h >= 2 && (
        <div style={{ marginTop: 'var(--s-1)' }}>
          <Label fit="condense">{today}</Label>
        </div>
      )}
    </Tile>
  )
}
