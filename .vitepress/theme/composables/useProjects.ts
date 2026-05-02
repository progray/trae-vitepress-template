import type { Project, ProjectsData, ProjectStatus } from '../types/projects'
import { groupProjectsByStatus, sortStatuses, STATUS_CONFIG } from '../types/projects'
import projectsJson from '../../../projects.json'

const projectsData = projectsJson as ProjectsData

export function useProjects() {
  function getProjectById(id: string): Project | undefined {
    return projectsData.projects.find((p) => p.id === id)
  }

  function getProjectsByStatus(status: ProjectStatus): Project[] {
    return projectsData.projects.filter((p) => p.status === status)
  }

  function getGroupedProjects(): Record<ProjectStatus, Project[]> {
    return groupProjectsByStatus(projectsData.projects)
  }

  function getSortedStatuses(): ProjectStatus[] {
    const grouped = getGroupedProjects()
    return sortStatuses(Object.keys(grouped) as ProjectStatus[])
  }

  function getStatusConfig(status: ProjectStatus) {
    return STATUS_CONFIG[status]
  }

  return {
    projects: projectsData.projects,
    getProjectById,
    getProjectsByStatus,
    getGroupedProjects,
    getSortedStatuses,
    getStatusConfig
  }
}

export { STATUS_CONFIG }
