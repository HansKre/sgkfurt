import { CheckmarkIcon } from '@sanity/icons/Checkmark'
import { CopyIcon } from '@sanity/icons/Copy'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { SlugInputProps } from 'sanity'
import styled from 'styled-components'
import { MEMBER_DOCUMENT_SLUG_RE } from '../lib/validation'

const SITE_URL = (process.env.SANITY_STUDIO_SITE_URL ?? 'https://www.sgkfurt.de').replace(/\/$/, '')

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.75rem 0.875rem;
  border-radius: 4px;
  border: 1px solid var(--card-border-color, #d0d5dd);
  background: var(--card-code-bg-color, var(--card-bg-color, #f4f6f8));
  color: var(--card-fg-color, inherit);
  font-size: 0.8125rem;
  line-height: 1.45;
`

const Label = styled.span`
  font-weight: 600;
`

const UrlRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
`

const UrlCode = styled.code`
  flex: 1 1 14rem;
  min-width: 0;
  padding: 0.4rem 0.6rem;
  border-radius: 3px;
  border: 1px solid var(--card-border-color, #d0d5dd);
  background: var(--card-bg-color, #ffffff);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.8125rem;
  word-break: break-all;
  user-select: all;
`

const CopyButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.75rem;
  border-radius: 3px;
  border: 1px solid var(--card-border-color, #b8c0cc);
  background: var(--card-bg-color, #ffffff);
  color: var(--card-fg-color, inherit);
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    filter: brightness(0.96);
  }
`

const Hint = styled.p`
  margin: 0;
  color: var(--card-muted-fg-color, #5c6670);
  font-size: 0.75rem;
`

export function StableDocumentLinkInput(props: SlugInputProps) {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const slug = props.value?.current ?? ''
  const isValidSlug = MEMBER_DOCUMENT_SLUG_RE.test(slug)
  const stableUrl = isValidSlug ? `${SITE_URL}/dokumente/${slug}` : null

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = useCallback(async () => {
    if (!stableUrl) return
    setCopyError(false)
    try {
      await navigator.clipboard.writeText(stableUrl)
      setCopied(true)
      if (timerRef.current !== null) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      setCopyError(true)
    }
  }, [stableUrl])

  return (
    <Wrapper>
      {props.renderDefault(props)}
      {stableUrl ? (
        <Card>
          <Label>Stabiler Download-Link (zum Verschicken)</Label>
          <UrlRow>
            <UrlCode>{stableUrl}</UrlCode>
            <CopyButton
              type="button"
              onClick={() => {
                void handleCopy()
              }}
            >
              {copied ? <CheckmarkIcon aria-hidden /> : <CopyIcon aria-hidden />}
              {copied ? 'Kopiert!' : 'Link kopieren'}
            </CopyButton>
          </UrlRow>
          {copyError ? (
            <Hint>Kopieren nicht möglich – bitte den Link oben markieren und kopieren.</Hint>
          ) : null}
          <Hint>
            Dieser Link bleibt immer gleich – auch wenn du unten eine neue Datei hochlädst und
            veröffentlichst. Das Dokument erscheint nirgendwo auf der öffentlichen Website.
          </Hint>
        </Card>
      ) : (
        <Hint>
          Bitte zuerst oben einen Dokumentnamen eingeben und auf „Generate“ klicken, um den stabilen
          Link zu erzeugen.
        </Hint>
      )}
    </Wrapper>
  )
}
