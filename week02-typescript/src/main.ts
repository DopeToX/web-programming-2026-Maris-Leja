import './style.css'
import { initialProjects, initialDeadlines } from './data'
import type { Project, ProjectStatus, Category } from './types'
import { renderProjects, renderDeadlines } from './render'

const projectGrid = document.querySelector<HTMLElement>('#projectGrid')
const deadlineList = document.querySelector<HTMLElement>('#deadlineList')
const filterButtons = document.querySelectorAll<HTMLButtonElement>('[data-filter]')
const menuButton = document.querySelector<HTMLButtonElement>('#menuButton')
const mainNav = document.querySelector<HTMLElement>('#mainNav')
const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link')
const projectForm = document.querySelector<HTMLFormElement>('#projectForm')

if (
  !projectGrid ||
  !deadlineList ||
  !menuButton ||
  !mainNav ||
  !projectForm
) {
  throw new Error('Required HTML elements were not found')
}

type ProjectFilter = ProjectStatus | 'all'

let currentFilter: ProjectFilter = 'all'

function loadProjects(): Project[] {
  try {
    const savedProjects = localStorage.getItem('campusflow-projects')

    if (savedProjects) {
      return JSON.parse(savedProjects) as Project[]
    }
  } catch {
    console.error('Could not load projects from localStorage')
  }

  return [...initialProjects]
}

let projects: Project[] = loadProjects()

function saveProjects(): void {
  try {
    localStorage.setItem('campusflow-projects', JSON.stringify(projects))
  } catch {
    alert('Could not save projects. Your browser storage may be full.')
  }
}

function updateProjects(): void {
  const filteredProjects = projects.filter((project) => {
    return currentFilter === 'all' || project.status === currentFilter
  })

  renderProjects(filteredProjects, projectGrid!)
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter

    if (filter !== 'all' && filter !== 'active' && filter !== 'done') {
      return
    }

    currentFilter = filter

    filterButtons.forEach((item) => {
      item.classList.toggle('active', item === button)
    })

    updateProjects()
  })
})

menuButton.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open')
  menuButton.setAttribute('aria-expanded', String(isOpen))
})

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open')
    menuButton.setAttribute('aria-expanded', 'false')

    navLinks.forEach((item) => {
      item.classList.toggle('active', item === link)
    })
  })
})

function isCategory(value: string): value is Category {
  return (
    value === 'Frontend' ||
    value === 'API' ||
    value === 'JavaScript' ||
    value === 'Backend'
  )
}

projectForm.addEventListener('submit', (event) => {
  event.preventDefault()

  const formData = new FormData(projectForm)

  const title = String(formData.get('title') ?? '').trim()
  const description = String(formData.get('description') ?? '').trim()
  const categoryValue = String(formData.get('category') ?? '')
  const dueDate = String(formData.get('dueDate') ?? '')
  const progress = Number(formData.get('progress'))

  if (
    !title ||
    !description ||
    !dueDate ||
    !isCategory(categoryValue) ||
    !Number.isInteger(progress) ||
    progress < 0 ||
    progress > 100
  ) {
    alert('Please enter valid project information.')
    return
  }

  const newProject: Project = {
    id: crypto.randomUUID(),
    title,
    description,
    category: categoryValue,
    status: progress === 100 ? 'done' : 'active',
    dueDate,
    progress,
  }

  projects.push(newProject)

  saveProjects()
  updateProjects()
  projectForm.reset()
})

updateProjects()
renderDeadlines(initialDeadlines, deadlineList)