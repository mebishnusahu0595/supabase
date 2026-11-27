import { Link } from '@tanstack/react-router'
import type { ComponentProps, PropsWithChildren } from 'react'

import { createSupportFormUrl, type SupportFormUrlKeys } from './SupportForm.utils'
import { takeBreadcrumbSnapshot } from '@/lib/breadcrumbs'
import { splitInternalUrl } from '@/lib/internal-url'

export const SupportLink = ({
  children,
  queryParams,
  ...props
}: PropsWithChildren<
  { queryParams?: Partial<SupportFormUrlKeys> } & Omit<
    ComponentProps<typeof Link>,
    'to' | 'params' | 'search' | 'hash'
  >
>) => {
  const target = splitInternalUrl(createSupportFormUrl(queryParams ?? {}))

  return (
    <Link
      {...props}
      {...target}
      onClick={(event) => {
        takeBreadcrumbSnapshot()
        props.onClick?.(event)
      }}
    >
      {children}
    </Link>
  )
}
