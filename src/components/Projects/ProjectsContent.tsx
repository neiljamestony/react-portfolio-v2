import { Box, Typography } from "@mui/material"
import { ArrowUpRight, FolderGit2 } from "lucide-react"

const projects = [
  { name: "TriviaFern", url: "https://trivia-fern.vercel.app/", description: "a quick, friendly quiz app for exploring fun topics and testing what you know." },
  { name: "TaskFlow", url: "https://taskflow-fe-new.vercel.app/", description: "a task management app designed to help you stay organized and productive." },
  { name: "NutStuff", url: "https://nutstuff.vercel.app/", description: "Investment insights, stock ideas, and market analysis for smarter decisions." }
]

export default function ProjectsContent() {
  return (
    <Box component="section" aria-label="Selected projects" className="portfolio-section projects-section">
      <Box className="projects-heading">
        <Typography component="span" className="projects-eyebrow">PROJECTS</Typography>
        <Box className="projects-title-row">
          <Box>
            <Typography component="h2" className="projects-title">Selected work</Typography>
            <Typography component="p" className="projects-intro">A few things I’ve built and worked on.</Typography>
          </Box>
        </Box>
      </Box>
      <Box component="ul" className="projects-list">
        {projects.map((project) => (
          <Box component="li" className="project-list-item" key={project.name}>
            <Box component="a" className="project-row" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} project`}>
              <Box className="project-icon"><FolderGit2 size={19} strokeWidth={1.8} aria-hidden="true" /></Box>
              <Box className="project-copy">
                <Typography component="h3" className="project-name">{project.name}</Typography>
                <Typography component="span" className="project-link-label">{project.description}</Typography>
              </Box>
              <ArrowUpRight size={19} className="project-arrow" aria-hidden="true" />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
