/**
 * Parse simple YAML frontmatter (remplace gray-matter pour compatibilité navigateur).
 */
function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) return { data: {}, content: markdown }

  const yamlStr = match[1]
  const content = match[2]
  const data = {}
  let currentIndentKey = null

  for (const line of yamlStr.split('\n')) {
    const indented = line.match(/^  ([\w-]+):\s*(.+)/)
    if (indented && currentIndentKey) {
      if (!data[currentIndentKey]) data[currentIndentKey] = {}
      const val = indented[2].trim()
      data[currentIndentKey][indented[1]] = isNaN(val) ? val : Number(val)
      continue
    }

    const top = line.match(/^([\w-]+):\s*(.*)/)
    if (top) {
      const key = top[1]
      const val = top[2].trim()
      if (val === '') {
        currentIndentKey = key
        data[key] = {}
      } else {
        currentIndentKey = key
        data[key] = isNaN(val) ? val : Number(val)
      }
    }
  }

  return { data, content }
}

export function parseCard(markdown) {
  const { data: frontmatter, content } = parseFrontmatter(markdown)

  const lines = content.trim().split('\n')

  let text = ''
  const choices = { left: null, right: null }
  let currentChoice = null

  for (const line of lines) {
    const trimmed = line.trim()

    const choiceMatch = trimmed.match(/^>\s*\*\*(\w+)\*\*:\s*(.+)/)
    if (choiceMatch) {
      const side = choiceMatch[1].toLowerCase()
      if (side === 'left' || side === 'right') {
        currentChoice = side
        choices[side] = {
          text: choiceMatch[2].trim(),
          effects: {},
          next: null
        }
        continue
      }
    }

    if (currentChoice && trimmed.startsWith('>')) {
      const effectLine = trimmed.replace(/^>\s*/, '')
      const effectMatch = effectLine.match(/^(\w+):\s*(.+)/)
      if (effectMatch) {
        const key = effectMatch[1]
        const value = effectMatch[2].trim()
        if (key === 'next') {
          choices[currentChoice].next = value
        } else if (key === 'gameover') {
          choices[currentChoice].gameover = value
        } else if (key === 'survivors') {
          choices[currentChoice].effects.survivors = parseInt(value, 10)
        } else {
          choices[currentChoice].effects[key] = parseInt(value, 10)
        }
      }
      continue
    }

    if (!currentChoice) {
      text += (text ? '\n' : '') + trimmed
    }
  }

  return {
    id: frontmatter.id,
    character: frontmatter.character || 'Inconnu',
    art: frontmatter.art || 'survivor',
    phase: frontmatter.phase || 'early',
    conditions: frontmatter.conditions || {},
    weight: frontmatter.weight || 1,
    text: text.trim(),
    choices
  }
}

/**
 * Parse plusieurs cartes depuis un seul fichier Markdown.
 * Les cartes sont séparées par une ligne `===`.
 */
export function parseScenarioFile(markdown) {
  const cards = markdown.split(/^===$/m).map(s => s.trim()).filter(Boolean)
  return cards.map(parseCard)
}
