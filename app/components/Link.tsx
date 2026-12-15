import { Link as RouterLink } from 'react-router'

type LinkProps = Omit<React.ComponentPropsWithoutRef<'a'>, 'href'> & {
  href: string
  prefetch?: 'none' | 'intent' | 'render' | 'viewport'
}

function isExternal(href: string) {
  return /^(https?:|mailto:|tel:|\/\/)/.test(href)
}

/** One link for the whole site: router navigation for internal paths, a plain anchor for everything else. */
export default function Link({ href, prefetch = 'intent', ...props }: LinkProps) {
  if (isExternal(href) || href.startsWith('#')) {
    return <a href={href} {...props} />
  }
  return <RouterLink to={href} prefetch={prefetch} viewTransition {...props} />
}
