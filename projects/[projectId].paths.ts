import projectsData from '../projects.json'

export default {
  watch: ['../projects.json'],
  paths() {
    return projectsData.projects.map((project) => {
      return {
        params: {
          id: project.id,
          projectId: project.id,
          name: project.name,
          description: project.description,
          status: project.status,
          techStack: project.techStack,
          previewImage: project.previewImage,
          githubUrl: project.githubUrl,
          demoUrl: project.demoUrl
        }
      }
    })
  }
}
