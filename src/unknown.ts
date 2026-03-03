import { Article } from './functions'

/**
 * Tarea 2a: Parsea JSON de forma segura.
 * Devuelve unknown (no any) — el caller debe validar el resultado.
 * Si el JSON es inválido, devuelve null.
 */
export function safeParseJSON(raw: string): unknown {
  // TODO
  return null
}

/**
 * Tarea 2b: Type guard — comprueba si data tiene la forma de Article.
 * Verifica que existen y tienen el tipo correcto: id, title, content, author, published.
 *
 * La firma "data is Article" es lo que hace que TS entienda el narrowing.
 */
export function isArticle(data: unknown): data is Article {
  // TODO: comprueba cada campo necesario
  return false
}

/**
 * Tarea 2c: Convierte datos desconocidos en Article o lanza un error.
 * Usa isArticle() para validar antes de devolver.
 */
export function parseArticle(data: unknown): Article {
  // TODO
  throw new Error('Not implemented')
}
