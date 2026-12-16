import React from 'react'
import { Footer as WriFooter } from '../../components'

export const AppFooter = () => (
  <WriFooter maxWidth={1440} filled fixed>
    <a href='/privacy-policy'>Privacy policy</a>
    <a href='/terms-of-service'>Terms of service</a>
  </WriFooter>
)
