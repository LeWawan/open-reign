import type { Card, CardChoices, CardConditions, Phase } from '@/types'

interface FrontmatterResult {
  data: Record<string, any>
  content: string
}

/**
 * Parse simple YAML frontmatter (remplace gray-matter pour compatibilité navigateur).
 */
function parseFrontmatter(markdown: string): FrontmatterResult {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) return { data: {}, content: markdown }

  const yamlStr = match[1]
  const content = match[2]
  const data: Record<string, any> = {}
  let currentIndentKey: string | null = null

  if (!yamlStr || !content) {
    return { data: {}, content: markdown }
  }

  for (const line of yamlStr.split('\n')) {
    const indented = line.match(/^  ([\w-]+):\s*(.+)/)
    if (indented && currentIndentKey) {
      if (!data[currentIndentKey]) data[currentIndentKey] = {}
      const val = indented[2]?.trim() ?? ''
      const key = indented[1]
      if (key) {
        data[currentIndentKey][key] = isNaN(Number(val)) ? val : Number(val)
      }
      continue
    }

    const top = line.match(/^([\w-]+):\s*(.*)/)
    if (top) {
      const key = top[1]
      const val = top[2]?.trim() ?? ''
      if (!key) continue
      
      if (val === '') {
        currentIndentKey = key
        data[key] = {}
      } else {
        currentIndentKey = key
        data[key] = isNaN(Number(val)) ? val : Number(val)
      }
    }
  }

  return { data, content }
}

export function parseCard(markdown: string): Card {
  const { data: frontmatter, content } = parseFrontmatter(markdown)

  const lines = content.trim().split('\n')

  let text = ''
  const choices: CardChoices = { left: null, right: null }
  let currentChoice: 'left' | 'right' | null = null

  for (const line of lines) {
    const trimmed = line.trim()

    const choiceMatch = trimmed.match(/^>\s*\*\*(\w+)\*\*:\s*(.+)/)
    if (choiceMatch) {
      const side = choiceMatch[1]?.toLowerCase()
      const choiceText = choiceMatch[2]?.trim()
      
      if ((side === 'left' || side === 'right') && choiceText) {
        currentChoice = side
        choices[side] = {
          text: choiceText,
          effects: {},
          next: null,
          gameover: null
        }
        continue
      }
    }

    if (currentChoice && trimmed.startsWith('>')) {
      const effectLine = trimmed.replace(/^>\s*/, '')
      const effectMatch = effectLine.match(/^(\w+):\s*(.+)/)
      if (effectMatch) {
        const key = effectMatch[1]
        const value = effectMatch[2]?.trim()
        
        if (!key || !value) continue
        
        const choice = choices[currentChoice]
        if (!choice) continue

        if (key === 'next') {
          choice.next = value
        } else if (key === 'gameover') {
          choice.gameover = value
        } else if (key === 'survivors') {
          choice.effects.survivors = parseInt(value, 10)
        } else {
          // Autres effets de jauges (supplies, resources, discretion, wellbeing, etc.)
          ;(choice.effects as Record<string, number>)[key] = parseInt(value, 10)
        }
      }
      continue
    }

    if (!currentChoice) {
      text += (text ? '\n' : '') + trimmed
    }
  }

  return {
    id: frontmatter.id as string,
    character: (frontmatter.character as string) || 'Inconnu',
    art: (frontmatter.art as string) || 'survivor',
    phase: (frontmatter.phase as Phase) || 'early',
    conditions: (frontmatter.conditions as CardConditions) || {},
    weight: (frontmatter.weight as number) || 1,
    text: text.trim(),
    choices
  }
}

/**
 * Parse plusieurs cartes depuis un seul fichier Markdown.
 * Les cartes sont séparées par une ligne `===`.
 */
export function parseScenarioFile(markdown: string): Card[] {
  const cards = markdown.split(/^===$/m).map(s => s.trim()).filter(Boolean)
  return cards.map(parseCard)
}
