export const randomInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min

export const getRandomItem = <T>(items: readonly T[]): T =>
  items[randomInt(0, items.length - 1)]

export const getRandomHexColor = (): string => {
  const channel = (): string => randomInt(0, 255).toString(16).padStart(2, '0')
  return `#${channel()}${channel()}${channel()}`
}
