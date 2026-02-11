import { focusManager, QueryClient } from '@tanstack/react-query'

const queryClient = new QueryClient({
  defaultOptions: { queries: { gcTime: Infinity } },
})

focusManager.setEventListener(handleFocus => {
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener(
      'visibilitychange',
      () => handleFocus(document.visibilityState === 'visible'),
      false,
    )
  }

  return () => {
    window.removeEventListener('visibilitychange', () =>
      handleFocus(document.visibilityState === 'visible'),
    )
  }
})

export default queryClient
