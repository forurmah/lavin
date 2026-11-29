// Motion's animation engine (fades, rises, in-view detection). Loaded separately by <LazyMotion>
// in Layout, after the first paint, so it doesn't slow down the first view.
import { domAnimation } from 'motion/react'

export default domAnimation
