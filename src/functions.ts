import { Article } from './types'

// Copia el tipo Article aquí o impórtalo de un fichero compartido
// Para este ejercicio lo redefinimos localmente:
export interface Article {
  id: number
  title: string
  content: string
  author: string
  published: boolean
  createdAt: Date
  tags?: string[]
}

/**
 * Tarea 1a: Saludo con parámetro opcional.
 * Si no se pasa greeting, usa "Hello" por defecto.
 * Ejemplo: greet("Ana") → "Hello, Ana!"
 * Ejemplo: greet("Ana", "Hola") → "Hola, Ana!"
 */
export function greet(name: string, greeting?: string): string {
  // TODO
  return ''
}

/**
 * Tarea 1b: Aplica una función de transformación a cada artículo.
 */
export function processArticles(
  articles: Article[],
  transform: (article: Article) => Article
): Article[] {
  // TODO
  return []
}

/**
 * Tarea 1c: Función sobrecargada.
 * parseId("42") → 42 (number)
 * parseId(42)   → "42" (string)
 */
export function parseId(id: string): number
export function parseId(id: number): string
export function parseId(id: string | number): string | number {
  // TODO
  return id
}
