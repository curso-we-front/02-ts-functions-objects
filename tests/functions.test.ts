import { greet, processArticles, parseId } from '../src/functions'
import { safeParseJSON, isArticle, parseArticle } from '../src/unknown'
import { handleInput } from '../src/narrowing'

const mockArticle = {
  id: 1, title: 'Test', content: 'Content body here',
  author: 'Ana', published: true, createdAt: new Date()
}

describe('greet', () => {
  test('saluda con greeting por defecto', () => {
    expect(greet('Ana')).toBe('Hello, Ana!')
  })
  test('saluda con greeting personalizado', () => {
    expect(greet('Ana', 'Hola')).toBe('Hola, Ana!')
  })
})

describe('parseId', () => {
  test('string → number', () => {
    expect(parseId('42')).toBe(42)
    expect(typeof parseId('42')).toBe('number')
  })
  test('number → string', () => {
    expect(parseId(42)).toBe('42')
    expect(typeof parseId(42)).toBe('string')
  })
})

describe('safeParseJSON', () => {
  test('parsea JSON válido', () => {
    expect(safeParseJSON('{"a":1}')).toEqual({ a: 1 })
  })
  test('devuelve null con JSON inválido', () => {
    expect(safeParseJSON('not json')).toBeNull()
  })
})

describe('isArticle', () => {
  test('devuelve true para un artículo válido', () => {
    expect(isArticle(mockArticle)).toBe(true)
  })
  test('devuelve false para objetos incompletos', () => {
    expect(isArticle({ title: 'Solo título' })).toBe(false)
    expect(isArticle(null)).toBe(false)
    expect(isArticle(42)).toBe(false)
  })
})

describe('handleInput', () => {
  test('string → mayúsculas', () => {
    expect(handleInput('hola')).toBe('HOLA')
  })
  test('number → string', () => {
    expect(handleInput(42)).toBe('42')
  })
  test('Article → título', () => {
    expect(handleInput(mockArticle)).toBe('Test')
  })
  test('Date → ISO string', () => {
    const d = new Date('2024-01-15')
    expect(handleInput(d)).toBe(d.toISOString())
  })
  test('resto → "unknown input"', () => {
    expect(handleInput(true)).toBe('unknown input')
  })
})
