export interface TokenSource {
  path: string
  text: string
}

export interface TokenIrNode {
  id: string
  value: string
  deps: string[]
  sources: string[]
}

export interface TokenIrEdge {
  from: string
  to: string
}

export interface TokenIrError {
  code: 'EMPTY_INPUT' | 'UNRESOLVED_REFERENCE'
  message: string
  token?: string
  ref?: string
  source?: string
}

export interface TokenIr {
  nodes: TokenIrNode[]
  edges: TokenIrEdge[]
  errors: TokenIrError[]
}
