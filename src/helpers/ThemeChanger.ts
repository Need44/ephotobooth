export type Theme = 'light' | 'dark'

export class ThemeToggle {
  private static readonly STORAGE_KEY = 'theme'

  private readonly button: HTMLButtonElement
  private readonly root: HTMLElement
  private readonly systemQuery = window.matchMedia('(prefers-color-scheme: dark)')

  constructor(button: HTMLButtonElement, root: HTMLElement = document.documentElement) {
    this.button = button
    this.root = root
    this.button.addEventListener('click', this.handleClick)
    this.systemQuery.addEventListener('change', this.handleSystemChange)
    this.updateLabel()
  }

  /** The theme currently shown: the user's choice, otherwise the system's. */
  get theme(): Theme {
    const chosen = this.root.dataset.theme
    if (chosen === 'light' || chosen === 'dark') return chosen
    return this.systemQuery.matches ? 'dark' : 'light'
  }

  set theme(value: Theme) {
    this.root.dataset.theme = value
    this.save(value)
    this.updateLabel()
  }

  toggle(): void {
    this.theme = this.theme === 'dark' ? 'light' : 'dark'
  }

  /** Removes the event listeners. */
  destroy(): void {
    this.button.removeEventListener('click', this.handleClick)
    this.systemQuery.removeEventListener('change', this.handleSystemChange)
  }

  // Arrow properties keep `this` bound and allow removing the listeners
  private readonly handleClick = (): void => this.toggle()
  private readonly handleSystemChange = (): void => this.updateLabel()

  // The button names the theme you will switch to
  private updateLabel(): void {
    this.button.textContent = this.theme === 'dark' ? 'Light theme' : 'Dark theme'
  }

  private save(value: Theme): void {
    try {
      localStorage.setItem(ThemeToggle.STORAGE_KEY, value)
    } catch {
      // Storage blocked: the choice lasts until reload
    }
  }
}