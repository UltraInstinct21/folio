// self-check for src/page-turn.js — pure logic, no DOM needed
import { PAGE_TURN_ZONE, pageTurnDirection } from '../src/page-turn.js'

let n = 0
const ok = (cond, msg) => {
  if (!cond) { console.error('FAIL: ' + msg); process.exit(1) }
  n++
}

ok(PAGE_TURN_ZONE === 0.1, 'default page turn zone is 10%')

const containerRect = { left: 0, width: 1000 }

// Page 1 of a 5-page chapter in foliate-paginator (container left=35, width=930)
const page1Frame = { left: 35, width: 4650 }
ok(pageTurnDirection({ clientX: 50, frameRect: page1Frame, frameOffsetWidth: 4650, containerRect }) === 'prev',
  'page 1: 8.5% from left turns prev')
ok(pageTurnDirection({ clientX: 65, frameRect: page1Frame, frameOffsetWidth: 4650, containerRect }) === null,
  'page 1: exact 10% boundary does not turn')
ok(pageTurnDirection({ clientX: 115, frameRect: page1Frame, frameOffsetWidth: 4650, containerRect }) === null,
  'page 1: 15% from left does not turn')
ok(pageTurnDirection({ clientX: 465, frameRect: page1Frame, frameOffsetWidth: 4650, containerRect }) === null,
  'page 1: center does not turn')
ok(pageTurnDirection({ clientX: 815, frameRect: page1Frame, frameOffsetWidth: 4650, containerRect }) === null,
  'page 1: 85% from left does not turn')
ok(pageTurnDirection({ clientX: 865, frameRect: page1Frame, frameOffsetWidth: 4650, containerRect }) === null,
  'page 1: exact 90% boundary does not turn')
ok(pageTurnDirection({ clientX: 870, frameRect: page1Frame, frameOffsetWidth: 4650, containerRect }) === 'next',
  'page 1: 90.5% from left turns next')

// Page 3 of a 5-page chapter (scrolled horizontally by 2 * 930px):
// frameRect.left = 35 - 1860 = -1825, clientX is offset by +1860
const page3Frame = { left: -1825, width: 4650 }
ok(pageTurnDirection({ clientX: 1875, frameRect: page3Frame, frameOffsetWidth: 4650, containerRect }) === 'prev',
  'page 3: 5% viewport X turns prev')
ok(pageTurnDirection({ clientX: 2025, frameRect: page3Frame, frameOffsetWidth: 4650, containerRect }) === null,
  'page 3: 20% viewport X does not turn (regression: used to turn next)')
ok(pageTurnDirection({ clientX: 2325, frameRect: page3Frame, frameOffsetWidth: 4650, containerRect }) === null,
  'page 3: 50% viewport X does not turn (regression: used to turn next)')
ok(pageTurnDirection({ clientX: 2675, frameRect: page3Frame, frameOffsetWidth: 4650, containerRect }) === null,
  'page 3: 85% viewport X does not turn')
ok(pageTurnDirection({ clientX: 2775, frameRect: page3Frame, frameOffsetWidth: 4650, containerRect }) === 'next',
  'page 3: 95% viewport X turns next')

// Scaled fixed-layout two-page spread (scale = 0.5, left page at [100, 500])
const fxlLeft = { left: 100, width: 400 }
ok(pageTurnDirection({ clientX: 760, frameRect: fxlLeft, frameOffsetWidth: 800, containerRect }) === null,
  'fixed-layout: clicking center spine of left page (48% viewport) does not turn')
const fxlWideLeft = { left: 20, width: 480 }
ok(pageTurnDirection({ clientX: 120, frameRect: fxlWideLeft, frameOffsetWidth: 960, containerRect }) === 'prev',
  'fixed-layout: clicking at 8% viewport inside scaled frame turns prev')

// Non-zero container offset
const offsetContainer = { left: 200, width: 1000 }
const offsetFrame = { left: 200, width: 1000 }
ok(pageTurnDirection({ clientX: 50, frameRect: offsetFrame, frameOffsetWidth: 1000, containerRect: offsetContainer }) === 'prev',
  'offset container: 5% turns prev')
ok(pageTurnDirection({ clientX: 500, frameRect: offsetFrame, frameOffsetWidth: 1000, containerRect: offsetContainer }) === null,
  'offset container: 50% does not turn')
ok(pageTurnDirection({ clientX: 950, frameRect: offsetFrame, frameOffsetWidth: 1000, containerRect: offsetContainer }) === 'next',
  'offset container: 95% turns next')

// Fallback when frameElement is unavailable
ok(pageTurnDirection({ clientX: 90, fallbackWidth: 1000 }) === 'prev', 'fallback: < 10% turns prev')
ok(pageTurnDirection({ clientX: 150, fallbackWidth: 1000 }) === null, 'fallback: 15% does not turn')
ok(pageTurnDirection({ clientX: 850, fallbackWidth: 1000 }) === null, 'fallback: 85% does not turn')
ok(pageTurnDirection({ clientX: 910, fallbackWidth: 1000 }) === 'next', 'fallback: > 90% turns next')
ok(pageTurnDirection({ clientX: 50, fallbackWidth: 0 }) === null, 'fallback: zero width returns null')

console.log(`PAGE-TURN SELF-CHECK PASSED (${n} checks)`)
