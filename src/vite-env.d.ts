/// <reference types="vite/client" />

// Déclaration pour les imports de fichiers markdown raw
declare module '*.md?raw' {
  const content: string
  export default content
}

// Déclaration pour les imports Vue
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
