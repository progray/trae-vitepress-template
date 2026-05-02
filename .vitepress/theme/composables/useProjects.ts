import type { Project, ProjectsData, ProjectStatus } from '../types/projects'
import { groupProjectsByStatus, sortStatuses, STATUS_CONFIG } from '../types/projects'

import projectsJson from '../../../projects.json'

const projectsData: ProjectsData = projectsJson as ProjectsData

export function useProjects() {
  const projects = projectsData.projects

  function getProjectById(id: string): Project | undefined {
    return projects.find((p) => p.id === id)
  }

  function getProjectsByStatus(status: ProjectStatus): Project[] {
    return projects.filter((p) => p.status === status)
  }

  function getGroupedProjects(): Record<ProjectStatus, Project[]> {
    return groupProjectsByStatus(projects)
  }

  function getSortedStatuses(): ProjectStatus[] {
    const grouped = getGroupedProjects()
    return sortStatuses(Object.keys(grouped) as ProjectStatus[])
  }

  function getStatusConfig(status: ProjectStatus) {
    return STATUS_CONFIG[status]
  }

  return {
    projects,
    getProjectById,
    getProjectsByStatus,
    getGroupedProjects,
    getSortedStatuses,
    getStatusConfig
  }
}
