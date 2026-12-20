const rawBase = import.meta.env.BASE_URL || '/'
export const BASE_URL = rawBase.endsWith('/') ? rawBase : `${rawBase}/`
export const withBase = (path: string) => {
  if (!path) return path
  // 外部链接、协议地址、data/blob URL 以及锚点保持原样
  if (/^(?:[a-zA-Z][a-zA-Z0-9+.-]*:)?\/\//.test(path) || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(path) || path.startsWith('#')) {
    return path
  }
  // 已经带有部署前缀的路径不要重复拼接
  if (BASE_URL !== '/' && path.startsWith(BASE_URL)) return path
  return `${BASE_URL}${path.replace(/^\//, '')}`
}
