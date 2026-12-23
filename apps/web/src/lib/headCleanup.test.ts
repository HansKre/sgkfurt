import { describe, expect, it } from 'vitest'
import { headCleanupScript, removeInjectedHeadNodes } from './headCleanup'

const injectedHead = `<meta charset="utf-8">\n<!-- This site is hosted on Netlify. --><meta name="viewport" content="x"><title>T</title>`

describe('removeInjectedHeadNodes', () => {
  it('removes comments and blank text nodes but keeps tags', () => {
    const head = document.createElement('head')
    head.innerHTML = injectedHead
    removeInjectedHeadNodes(head)
    expect(head.innerHTML).toBe(
      '<meta charset="utf-8"><meta name="viewport" content="x"><title>T</title>',
    )
  })

  it('works as a self-contained inline script', () => {
    document.head.innerHTML = injectedHead
    // eslint-disable-next-line @typescript-eslint/no-implied-eval
    Reflect.apply(new Function(headCleanupScript), undefined, [])
    expect(Array.from(document.head.childNodes).map((node) => node.nodeName)).toEqual([
      'META',
      'META',
      'TITLE',
    ])
  })
})
