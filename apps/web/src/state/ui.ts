import { atom } from 'jotai'

export const mobileNavOpenAtom = atom(false)

/** Index des im Lightbox geöffneten Fotos, `-1` = geschlossen. */
export const lightboxIndexAtom = atom(-1)
