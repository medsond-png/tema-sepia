# Tema Sépia para o Claude

Um tema de leitura em tom sépia para o app desktop do Claude, inspirado na página de um livro impresso: fundo creme (`#f4ecd8`) e texto marrom-escuro (`#3b3128`). O tema fica sempre no modo claro, mesmo quando o app está no modo escuro.

## Instalar

No prompt de uma sessão do Claude Code:

```
/plugin install sepia --marketplace medsond-png/tema-sepia
```

Ou, num terminal:

```
claude plugin install sepia --marketplace medsond-png/tema-sepia
```

Responda `y` para adicionar o catálogo e escolha onde instalar. O tema é aplicado na próxima sessão.

## Ajustar as cores

As cores ficam em `hooks/register.ts`. `surface-0` é o fundo e `text-primary` é o texto.
