export type VNodeType = 'Box' | 'Text' | 'Link' | 'Image' | 'Fragment' | ((props: Record<string, unknown>) => VNode)

export interface VElement {
  type: VNodeType
  props: Record<string, unknown>
  children: VNode[]
}

export type VNode = VElement | string | number | boolean | null | undefined | VNode[]

export const Fragment = 'Fragment' as const

function flatten(items: unknown[], out: VNode[] = []): VNode[] {
  for (const item of items) {
    if (item === null || item === undefined || typeof item === 'boolean') continue
    if (Array.isArray(item)) flatten(item, out)
    else out.push(item as VNode)
  }
  return out
}

export function h(type: VNodeType, props: Record<string, unknown> | null, ...children: unknown[]): VElement {
  const flat = flatten(children)
  if (typeof type === 'function') {
    const res = type({ ...(props ?? {}), children: flat })
    if (res && typeof res === 'object' && !Array.isArray(res) && 'type' in res) return res
    return { type: Fragment, props: {}, children: flatten([res]) }
  }
  return { type, props: props ?? {}, children: flat }
}

export const EL = {
  Box: 'Box' as const,
  Text: 'Text' as const,
  Link: 'Link' as const,
  Image: 'Image' as const,
  Fragment,
}
