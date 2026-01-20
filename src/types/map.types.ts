export interface MapLocation {
  lat: number
  lng: number
  name: string
}

export interface MapMarker {
  position: [number, number]
  title: string
  description?: string
  color?: string
}

export type MapTheme = 'light' | 'dark' | 'street' | 'satellite'