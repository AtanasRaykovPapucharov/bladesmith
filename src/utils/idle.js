/** Resolves once the page has finished loading and the browser is idle. For work that must not compete with the first screen. */
export const whenIdle = () => new Promise((resolve) => {
  const idle = () => window.requestIdleCallback ? window.requestIdleCallback(resolve, { timeout: 2000 }) : setTimeout(resolve, 300)
  if (document.readyState === 'complete') idle()
  else window.addEventListener('load', idle, { once: true })
})
