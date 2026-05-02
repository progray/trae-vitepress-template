export type ProjectStatus = 'Development' | 'Internal' | 'Public' | 'Archived'

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  techStack: string[]
  previewImage: string
  githubUrl: string
  demoUrl: string | null
}

export interface ProjectsData {
  projects: Project[]
}

export const STATUS_CONFIG: Record<ProjectStatus, { color: string; label: string; order: number }> = {
  Development: {
    color: '#f59e0b',
    label: '开发中',
    order: 1
  },
  Internal: {
    color: '#8b5cf6',
    label: '内部项目',
    order: 2
  },
  Public: {
    color: '#22c55e',
    label: '公开项目',
    order: 3
  },
  Archived: {
    color: '#6b7280',
    label: '已归档',
    order: 4
  }
}

export function groupProjectsByStatus(projects: Project[]): Record<ProjectStatus, Project[]> {
  return projects.reduce((acc, project) => {
    const status = project.status
    if (!acc[status]) {
      acc[status] = []
    }
    acc[status].push(project)
    return acc
  }, {} as Record<ProjectStatus, Project[]>)
}

export function getStatusOrder(status: ProjectStatus): number {
  return STATUS_CONFIG[status]?.order || 999
}

export function sortStatuses(statuses: ProjectStatus[]): ProjectStatus[] {
  return [...statuses].sort((a, b) => getStatusOrder(a) - getStatusOrder(b))
}
