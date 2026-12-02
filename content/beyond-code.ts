/**
 * "Beyond the Code" — small, uncrowded interest items.
 * All editable; keep the tone humble and human.
 */

export type BeyondItem = {
  icon: string
  label: string
}

export const beyondCode: BeyondItem[] = [
  { icon: "book-open", label: "Learning new technologies" },
  { icon: "book", label: "Reading technical books and essays" },
  { icon: "code-2", label: "Building side projects in the open" },
  { icon: "git-branch", label: "Contributing to open source" },
  { icon: "palette", label: "Creative experiments" },
  { icon: "bot", label: "Automating small, boring tasks" },
]
