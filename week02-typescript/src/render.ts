import type { Project, Deadline, Category } from './types'

const categoryColors: Record<Category, string> = {
  Frontend: 'bg-purple-100 text-purple-700',
  API: 'bg-blue-100 text-blue-700',
  JavaScript: 'bg-yellow-100 text-yellow-700',
  Backend: 'bg-green-100 text-green-700',
}

function createElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = '',
  text = '',
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag)
  element.className = className
  element.textContent = text
  return element
}

function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export function renderProjects(
  projects: Project[],
  container: HTMLElement,
): void {
  container.replaceChildren()

  projects.forEach((project) => {
    const card = createElement(
      'article',
      'project-card rounded-xl border border-gray-200 bg-white p-5 shadow-sm',
    )

    const category = createElement(
      'span',
      `inline-block rounded-full px-3 py-1 text-xs font-semibold ${categoryColors[project.category]}`,
      project.category,
    )

    const title = createElement(
      'h3',
      'mt-4 text-lg font-bold text-gray-900',
      project.title,
    )

    const description = createElement(
      'p',
      'mt-2 text-sm text-gray-600',
      project.description,
    )

    const dateLabel = project.status === 'done' ? 'Submitted' : 'Due'

    const date = createElement(
      'p',
      'mt-4 text-xs text-gray-500',
      `${dateLabel} ${formatDate(project.dueDate)}`,
    )

    const progressWrapper = createElement(
      'div',
      'mt-4 h-2 overflow-hidden rounded-full bg-gray-200',
    )

    const progressBar = createElement(
      'div',
      'h-full rounded-full bg-purple-600',
    )

    progressBar.style.width = `${project.progress}%`
    progressWrapper.append(progressBar)

    const progressText = createElement(
      'p',
      'mt-2 text-xs text-gray-500',
      `${project.progress}% completed`,
    )

    card.append(
      category,
      title,
      description,
      date,
      progressWrapper,
      progressText,
    )

    container.append(card)
  })
}

export function renderDeadlines(
  deadlines: Deadline[],
  container: HTMLElement,
): void {
  container.replaceChildren()

  deadlines.forEach((deadline) => {
    const row = createElement(
      'div',
      'flex items-center justify-between gap-4 border-b border-gray-100 py-4',
    )

    const info = createElement('div', 'min-w-0')

    const title = createElement(
      'h3',
      'text-sm font-semibold text-gray-900',
      deadline.title,
    )

    const course = createElement(
      'p',
      'mt-1 text-xs text-gray-500',
      deadline.course,
    )

    info.append(title, course)

    const dateInfo = createElement('div', 'shrink-0 text-right')

    const date = createElement(
      'p',
      'text-sm font-medium text-gray-700',
      formatDate(deadline.date),
    )

    const time = createElement(
      'p',
      'mt-1 text-xs text-gray-500',
      deadline.time,
    )

    dateInfo.append(date, time)
    row.append(info, dateInfo)
    container.append(row)
  })
}