import { fileURLToPath } from 'node:url'
import { describe, it, expect } from 'vitest'
import { setup, $fetch } from '@nuxt/test-utils/e2e'

/**
 * SheetLayer がサーバーとブラウザで同じ HTML を出すことを検証する。
 *
 * Vue の SSR 用コンパイラは <TransitionGroup> の中の <slot /> が空のとき <!----> を出す。
 * ブラウザ側の TransitionGroup はコメントを捨てるので、全ページで hydration mismatch になる。
 */
describe('SheetLayer の SSR', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/sheet-layer', import.meta.url)),
  })

  it('シートが開いていないとき、余分なコメントを出さない', async () => {
    const html = await $fetch<string>('/')
    const inner = html.match(/<div class="sheetLayer-inner">.*?<\/div>/s)?.[0]
    expect(inner).toBe('<div class="sheetLayer-inner"><!--[--><!--]--></div>')
  })
})
