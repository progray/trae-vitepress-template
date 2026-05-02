import projectsData from '../../projects.json'

export default {
  watch: ['../../projects.json'],
  paths() {
    return projectsData.projects.map((project) => {
      return {
        params: {
          projectId: project.id
        }
      }
    })
  }
}
