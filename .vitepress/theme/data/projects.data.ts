import type { Project, ProjectStatus, ProjectsData } from '../types/projects'
import { groupProjectsByStatus, sortStatuses, STATUS_CONFIG } from '../types/projects'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const projectsJsonPath = path.resolve(__dirname, '../../../projects.json')

export default {
  watch: ['../../../projects.json'],
  load(): ProjectsData {
    const rawData = fs.readFileSync(projectsJsonPath, 'utf-8')
    const data = JSON.parse(rawData) as ProjectsData
    return data
  }
}

export function getGroupedProjects(projects: Project[]): Record<ProjectStatus, Project[]> {
  return groupProjectsByStatus(projects)
}

export function getSortedStatuses(statuses: ProjectStatus[]): ProjectStatus[] {
  return sortStatuses(statuses)
}

export { STATUS_CONFIG }
