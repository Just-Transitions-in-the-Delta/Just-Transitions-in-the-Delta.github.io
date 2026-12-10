import AppRouter from './AppRouter'
import DocumentTitle from './DocumentTitle'
import SkipLink from './SkipLink'
import { ScrollToTop } from '@/ui'

export default function PublicSiteShell() {
  return (
    <>
      <SkipLink />
      <DocumentTitle />
      <ScrollToTop />
      <AppRouter />
    </>
  )
}
