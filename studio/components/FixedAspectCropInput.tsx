import { useCallback, useId, useRef, useState } from 'react'
import { type ObjectInputProps, set, useClient } from 'sanity'
import styled from 'styled-components'
import {
  type CropBox,
  type CropLike,
  type HotspotLike,
  MAX_ZOOM,
  MIN_ZOOM,
  buildOriginalImageUrl,
  createBoxFromCenter,
  initCropBox,
  moveCropBox,
  parseImageAssetRef,
  toSanityCropAndHotspot,
  zoomCropBox,
} from '../lib/fixedAspectCrop'

type Options = {
  aspectRatio: number
  label: string
}

type InteractionState = {
  assetRef: string
  box: CropBox
}

type DragState = {
  pointerId: number
  startX: number
  startY: number
  stageWidth: number
  stageHeight: number
  startBox: CropBox
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 0.75rem 0.875rem;
  border-radius: 4px;
  border: 1px solid var(--card-border-color, #d0d5dd);
  background: var(--card-code-bg-color, var(--card-bg-color, #f4f6f8));
  color: var(--card-fg-color, inherit);
  font-size: 0.8125rem;
  line-height: 1.45;
`

const HeaderRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`

const Label = styled.span`
  font-weight: 600;
`

const ResetButton = styled.button`
  padding: 0.25rem 0.6rem;
  border-radius: 3px;
  border: 1px solid var(--card-border-color, #b8c0cc);
  background: var(--card-bg-color, #ffffff);
  color: var(--card-fg-color, inherit);
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    filter: brightness(0.96);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

const StageCenter = styled.div`
  display: flex;
  justify-content: center;
  padding: 0.5rem;
  border-radius: 3px;
  border: 1px solid var(--card-border-color, #d0d5dd);
  background: var(--card-bg-color, #1a1f24);
`

const Stage = styled.div`
  position: relative;
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  line-height: 0;
  user-select: none;
  border-radius: 2px;
`

const StageImage = styled.img`
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 22rem;
  pointer-events: none;
  user-select: none;
`

const CropFrame = styled.div<{ $dragging: boolean; $disabled: boolean }>`
  position: absolute;
  box-sizing: border-box;
  border: 2px solid #ffffff;
  box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.58);
  touch-action: none;
  cursor: ${({ $disabled, $dragging }) =>
    $disabled ? 'default' : $dragging ? 'grabbing' : 'grab'};

  &::before,
  &::after {
    content: '';
    position: absolute;
    pointer-events: none;
  }

  &::before {
    inset: 33.333% 0;
    border-top: 1px solid rgba(255, 255, 255, 0.4);
    border-bottom: 1px solid rgba(255, 255, 255, 0.4);
  }

  &::after {
    inset: 0 33.333%;
    border-left: 1px solid rgba(255, 255, 255, 0.4);
    border-right: 1px solid rgba(255, 255, 255, 0.4);
  }
`

const ZoomRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
`

const ZoomLabel = styled.label`
  min-width: 5.75rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--card-fg-color, inherit);
`

const ZoomSlider = styled.input`
  flex: 1 1 10rem;
  min-width: 0;
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
  }
`

const Hint = styled.p`
  margin: 0;
  color: var(--card-muted-fg-color, #5c6670);
  font-size: 0.75rem;
`

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const readAssetRef = (value: unknown): string | undefined => {
  if (!isRecord(value) || !isRecord(value.asset)) return undefined
  return typeof value.asset._ref === 'string' ? value.asset._ref : undefined
}

const readNumber = (obj: Record<string, unknown>, key: string): number | undefined => {
  const val = obj[key]
  return typeof val === 'number' && Number.isFinite(val) ? val : undefined
}

const readCrop = (value: unknown): CropLike => {
  if (!isRecord(value) || !isRecord(value.crop)) return undefined
  return {
    top: readNumber(value.crop, 'top'),
    right: readNumber(value.crop, 'right'),
    bottom: readNumber(value.crop, 'bottom'),
    left: readNumber(value.crop, 'left'),
  }
}

const readHotspot = (value: unknown): HotspotLike => {
  if (!isRecord(value) || !isRecord(value.hotspot)) return undefined
  return {
    x: readNumber(value.hotspot, 'x'),
    y: readNumber(value.hotspot, 'y'),
    width: readNumber(value.hotspot, 'width'),
    height: readNumber(value.hotspot, 'height'),
  }
}

export function createFixedAspectCropInput({ aspectRatio, label }: Options) {
  function FixedAspectCropInput(props: ObjectInputProps) {
    const client = useClient({ apiVersion: '2026-12-01' })
    const { projectId, dataset } = client.config()
    const zoomId = useId()
    const stageRef = useRef<HTMLDivElement | null>(null)
    const dragRef = useRef<DragState | null>(null)
    const latestBoxRef = useRef<CropBox | null>(null)
    const [interaction, setInteraction] = useState<InteractionState | null>(null)
    const [isDragging, setIsDragging] = useState(false)

    const assetRef = readAssetRef(props.value)
    const asset = parseImageAssetRef(assetRef)
    const imageAspect = asset ? asset.width / asset.height : aspectRatio
    const savedBox = initCropBox(
      imageAspect,
      aspectRatio,
      readCrop(props.value),
      readHotspot(props.value),
    )
    const activeBox = interaction && interaction.assetRef === assetRef ? interaction.box : savedBox
    const readOnly = Boolean(props.readOnly)
    const { onChange } = props

    const commitBox = useCallback(
      (box: CropBox) => {
        const { crop, hotspot } = toSanityCropAndHotspot(box)
        onChange([set(crop, ['crop']), set(hotspot, ['hotspot'])])
      },
      [onChange],
    )

    const handlePointerDown = useCallback(
      (event: React.PointerEvent<HTMLDivElement>) => {
        if (readOnly || !assetRef || !stageRef.current) return
        const rect = stageRef.current.getBoundingClientRect()
        if (rect.width <= 0 || rect.height <= 0) return
        event.preventDefault()
        event.currentTarget.setPointerCapture(event.pointerId)
        dragRef.current = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          stageWidth: rect.width,
          stageHeight: rect.height,
          startBox: activeBox,
        }
        latestBoxRef.current = activeBox
        setIsDragging(true)
      },
      [activeBox, assetRef, readOnly],
    )

    const handlePointerMove = useCallback(
      (event: React.PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current
        if (drag?.pointerId !== event.pointerId || !assetRef) return
        const deltaX = (event.clientX - drag.startX) / drag.stageWidth
        const deltaY = (event.clientY - drag.startY) / drag.stageHeight
        const nextBox = moveCropBox(drag.startBox, deltaX, deltaY)
        latestBoxRef.current = nextBox
        setInteraction({ assetRef, box: nextBox })
      },
      [assetRef],
    )

    const handlePointerEnd = useCallback(
      (event: React.PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current
        if (drag?.pointerId !== event.pointerId) return
        dragRef.current = null
        setIsDragging(false)
        const finalBox = latestBoxRef.current
        latestBoxRef.current = null
        setInteraction(null)
        if (finalBox) {
          commitBox(finalBox)
        }
      },
      [commitBox],
    )

    const handleZoomChange = useCallback(
      (event: React.ChangeEvent<HTMLInputElement>) => {
        if (readOnly || !assetRef) return
        const nextZoom = Number(event.currentTarget.value)
        if (!Number.isFinite(nextZoom)) return
        const nextBox = zoomCropBox(activeBox, imageAspect, aspectRatio, nextZoom)
        latestBoxRef.current = nextBox
        setInteraction({ assetRef, box: nextBox })
      },
      [activeBox, assetRef, imageAspect, readOnly],
    )

    const handleZoomCommit = useCallback(() => {
      const finalBox = latestBoxRef.current
      if (!finalBox) return
      latestBoxRef.current = null
      setInteraction(null)
      commitBox(finalBox)
    }, [commitBox])

    const handleReset = useCallback(() => {
      if (readOnly) return
      const resetBox = createBoxFromCenter(imageAspect, aspectRatio, 0.5, 0.5, MIN_ZOOM)
      latestBoxRef.current = null
      setInteraction(null)
      commitBox(resetBox)
    }, [commitBox, imageAspect, readOnly])

    const imageUrl =
      asset && projectId && dataset ? buildOriginalImageUrl(projectId, dataset, asset) : null

    return (
      <Wrapper>
        {props.renderDefault(props)}
        {imageUrl && asset ? (
          <Card data-testid="fixed-aspect-crop-editor">
            <HeaderRow>
              <Label>Ausschnitt ({label})</Label>
              <ResetButton type="button" onClick={handleReset} disabled={readOnly}>
                Zurücksetzen
              </ResetButton>
            </HeaderRow>
            <StageCenter>
              <Stage ref={stageRef}>
                <StageImage
                  src={imageUrl}
                  width={asset.width}
                  height={asset.height}
                  alt="Originalbild zum Zuschneiden"
                  draggable={false}
                />
                <CropFrame
                  data-testid="fixed-aspect-crop-frame"
                  $dragging={isDragging}
                  $disabled={readOnly}
                  style={{
                    left: `${activeBox.left * 100}%`,
                    top: `${activeBox.top * 100}%`,
                    width: `${activeBox.width * 100}%`,
                    height: `${activeBox.height * 100}%`,
                  }}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerEnd}
                  onPointerCancel={handlePointerEnd}
                />
              </Stage>
            </StageCenter>
            <ZoomRow>
              <ZoomLabel htmlFor={zoomId}>
                Zoom ({Math.round(activeBox.zoom * 100)}&nbsp;%)
              </ZoomLabel>
              <ZoomSlider
                id={zoomId}
                type="range"
                min={MIN_ZOOM}
                max={MAX_ZOOM}
                step={0.05}
                value={activeBox.zoom}
                disabled={readOnly}
                onChange={handleZoomChange}
                onPointerUp={handleZoomCommit}
                onKeyUp={handleZoomCommit}
                onBlur={handleZoomCommit}
              />
            </ZoomRow>
            <Hint>
              Rahmen verschieben oder zoomen – das Seitenverhältnis bleibt fest auf {label}.
            </Hint>
          </Card>
        ) : null}
      </Wrapper>
    )
  }

  FixedAspectCropInput.displayName = `FixedAspectCropInput(${label})`
  return FixedAspectCropInput
}
