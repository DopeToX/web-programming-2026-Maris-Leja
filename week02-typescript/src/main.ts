import './style.css'
import { initialProjects, initialDeadlines } from './data'
import type { ProjectStatus } from './types'
import { renderProjects, renderDeadlines } from './render'

const projectGrid = document.querySelector<HTMLElement>('#projectGrid')
const deadlineList = document.querySelector<HTMLElement>('#deadlineList')
const filterButtons = document.querySelectorAll<HTMLButtonElement>('[data-filter]')
const menuButton = document.querySelector<HTMLButtonElement>('#menuButton')
const mainNav = document.querySelector<HTMLElement>('#mainNav')
const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link')

if (!projectGrid || !deadlineList || !menuButton || !mainNav) {
  throw new Error('Required HTML elements were not found')
}

type ProjectFilter = ProjectStatus | 'all'

let currentFilter: ProjectFilter = 'all'

function updateProjects(): void {
  const filteredProjects = initialProjects.filter((project) => {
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

updateProjects()
renderDeadlines(initialDeadlines, deadlineList)