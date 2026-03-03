# 02 — TypeScript: Funciones y Objetos

## Objetivo

Tipar correctamente funciones complejas, entender `unknown` vs `any`, y aprender a trabajar con objetos de forma segura usando type guards.

## Tareas

### Tarea 1 — Funciones tipadas (`src/functions.ts`)
Implementa las siguientes funciones con todos sus tipos:

```ts
// Función con parámetro opcional y valor por defecto
function greet(name: string, greeting?: string): string

// Función que acepta callback tipado
function processArticles(
  articles: Article[],
  transform: (article: Article) => Article
): Article[]

// Función sobrecargada: acepta string o número, devuelve el tipo correspondiente
function parseId(id: string): number
function parseId(id: number): string
function parseId(id: string | number): string | number
```

### Tarea 2 — Unknown vs Any (`src/unknown.ts`)
Demuestra la diferencia:
- Crea una función `safeParseJSON(raw: string): unknown` que parsee JSON sin explotar
- Crea una función `parseArticle(data: unknown): Article` que valide el resultado antes de usarlo (type guard manual)
- Crea el type guard `isArticle(data: unknown): data is Article`

### Tarea 3 — Readonly y tipos de objetos (`src/readonly.ts`)
```ts
// Un artículo una vez creado no puede modificarse (todos los campos readonly)
type ImmutableArticle = Readonly<Article>

// Solo los campos públicos (sin author ni createdAt)
type PublicArticle = Pick<Article, 'id' | 'title' | 'content' | 'tags'>

// Un Record para mapear ids a artículos
type ArticleMap = Record<number, Article>

// Implementa:
function toArticleMap(articles: Article[]): ArticleMap
function getPublicView(article: Article): PublicArticle
```

### Tarea 4 — Type assertions y narrowing (`src/narrowing.ts`)
```ts
// Recibe un valor de tipo unknown y lo maneja según su tipo real
function handleInput(input: unknown): string {
  // usa typeof, instanceof y type guards para narrowing
  // si es string → lo devuelve en mayúsculas
  // si es number → lo convierte a string
  // si es Article → devuelve su título
  // si es Date → devuelve la fecha en ISO
  // si es ninguno de los anteriores → "unknown input"
}
```

## Estructura esperada

```
02-ts-functions-objects/
├── src/
│   ├── functions.ts
│   ├── unknown.ts
│   ├── readonly.ts
│   └── narrowing.ts
├── tests/
│   ├── functions.test.ts
│   ├── unknown.test.ts
│   ├── readonly.test.ts
│   └── narrowing.test.ts
├── tsconfig.json
└── package.json
```

## Criterios de evaluación

- [ ] No hay ningún `any` — si necesitas flexibilidad usa `unknown` y luego narrowing
- [ ] `isArticle` es un type guard real (`data is Article`), no devuelve boolean simple
- [ ] `handleInput` cubre todos los casos sin casting inseguro
- [ ] Los tests pasan y el typecheck no da errores
