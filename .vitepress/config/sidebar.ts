import projectsData from '../../projects.json'
import { groupProjectsByStatus, sortStatuses, STATUS_CONFIG } from './projects'
import type { DefaultTheme } from 'vitepress'

const groupedProjects = groupProjectsByStatus(projectsData.projects)
const sortedStatuses = sortStatuses(Object.keys(groupedProjects) as Array<keyof typeof groupedProjects>)

function generateProjectsSidebar(): DefaultTheme.SidebarItem[] {
  const sidebarItems: DefaultTheme.SidebarItem[] = [
    {
      text: '项目概览',
      link: '/docs/projects/',
      items: []
    }
  ]

  sortedStatuses.forEach((status) => {
    const projects = groupedProjects[status]
    if (projects && projects.length > 0) {
      const config = STATUS_CONFIG[status]
      sidebarItems.push({
        text: `${config.label} (${projects.length})`,
        collapsible: true,
        collapsed: status === 'Archived',
        items: projects.map((project) => ({
          text: project.name,
          link: `/docs/projects/${project.id}`
        }))
      })
    }
  })

  return sidebarItems
}

export const sidebar: DefaultTheme.Sidebar = {
  '/docs/': [
    {
      text: '快速上手',
      collapsible: true,
      link: '/docs/hello',
      items: [
        { text: 'hello', link: '/docs/hello' },
        { text: '欢迎使用', link: '/docs/welcome' }
      ]
    }
  ],
  '/docs/projects/': generateProjectsSidebar()
}

