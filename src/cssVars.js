/** Sets CSS custom properties from a ref callback. A value that changes at run time (a position) reaches the stylesheet this way,
 *  because the design-system check forbids `style=` in markup. */
export const cssVars = (vars) => (el) => {
  if (!el) return
  for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, String(v))
}
