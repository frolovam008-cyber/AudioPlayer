export default function createIcon(id: string, width = 24, height = 24, className = ''): SVGSVGElement {
  const svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svgEl.setAttribute('width', width.toString())
  svgEl.setAttribute('height', height.toString())
  svgEl.setAttribute('aria-hidden', 'true')
  svgEl.setAttribute('class', `icon ${className}`.trim())

  const useEl = document.createElementNS('http://www.w3.org/2000/svg', 'use')
  useEl.setAttribute('href', `#${id}`)

  svgEl.appendChild(useEl)
  return svgEl
}

