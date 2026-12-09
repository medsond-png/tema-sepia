import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Sépia: fundo creme e texto marrom-escuro da página de referência, sempre no claro.
const { theme, problems } = makeColors({
  label: 'Sépia',
  roles: {
    accent: '#8a5a2b', // marrom-tinta
    danger: '#a8382a', // vermelho tijolo
    success: '#5e7a34', // verde oliva
    warning: '#b07a1e', // âmbar
    pro: '#7a4f6d', // ameixa desbotada
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f4ecd8',
        'surface-1': '#f6efdd',
        'surface-2': '#f8f2e2',
        'text-primary': '#3b3128',
        // Tons do mesmo marrom, escuros o bastante para o app aceitar a paleta.
        'text-secondary': '#4e4236',
        'text-muted': '#665848',
      },
    },
  },
  // Sempre claro: fundo creme e texto marrom, mesmo com o app no modo escuro.
  only: 'light',
})

const LOOK: ThemeSetArgs = { colors: theme, overrideColorScheme: 'light' }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      const set = await $.theme.set(LOOK)

      if (!set.isDrawn) {
        $.ui.status(set.reason)
      }
    } catch (error) {
      $.ui.toast(`Sépia: erro ao aplicar o tema: ${String(error)}`)
    }

    return next(e)
  })
}
