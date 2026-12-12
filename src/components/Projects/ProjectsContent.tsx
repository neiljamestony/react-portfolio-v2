import { Box, Typography } from "@mui/material"
import { ArrowUpRight, FolderGit2 } from "lucide-react"

const projects = [
  { name: "Quiz App", url: "https://quiz-daily.netlify.app/" },
  { name: "Taskflow", url: "https://taskflow-fe-new.vercel.app/" },
  { name: "NutStuff", url: "https://nutstuff.vercel.app/" }
]

export default function ProjectsContent() {
  return (
    <Box component="section" aria-label="Selected projects" className="portfolio-section projects-section">
      <Box className="projects-heading">
        <Typography component="span" className="projects-eyebrow">SELECTED WORK</Typography>
        <Box className="projects-title-row">
          <Box>
            <Typography component="h2" className="projects-title">Projects</Typography>
            <Typography component="p" className="projects-intro">A few things I’ve built and worked on.</Typography>
          </Box>
        </Box>
      </Box>
      <Box className="projects-grid">
        {projects.map((project) => (
          <Box component="a" className="project-card" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} project`} key={project.name}>
            <Box className="project-card-topline">
              <Box className="project-icon"><FolderGit2 size={17} strokeWidth={1.8} aria-hidden="true" /></Box>
              <ArrowUpRight size={17} className="project-arrow" aria-hidden="true" />
            </Box>
            <Typography component="h3" className="project-name">{project.name}</Typography>
            <Typography component="span" className="project-link-label">View project</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
