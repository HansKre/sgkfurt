import { boardMember } from './documents/boardMember'
import { boat } from './documents/boat'
import { download } from './documents/download'
import { event } from './documents/event'
import { gallery } from './documents/gallery'
import { memberDocument } from './documents/memberDocument'
import { news } from './documents/news'
import { page } from './documents/page'
import { regatta } from './documents/regatta'
import { feeRow } from './objects/feeRow'
import { imageWithAlt } from './objects/imageWithAlt'
import { pageSection } from './objects/pageSection'
import { regattaResult } from './objects/regattaResult'
import { richText } from './objects/richText'
import { seo } from './objects/seo'
import { socialLink } from './objects/socialLink'
import { siteSettings } from './singletons/siteSettings'

export const schemaTypes = [
  // objects
  imageWithAlt,
  richText,
  feeRow,
  regattaResult,
  socialLink,
  seo,
  pageSection,
  // documents
  news,
  event,
  regatta,
  gallery,
  boardMember,
  boat,
  download,
  memberDocument,
  page,
  // singletons
  siteSettings,
]

export const SINGLETON_TYPES = new Set(['siteSettings'])
