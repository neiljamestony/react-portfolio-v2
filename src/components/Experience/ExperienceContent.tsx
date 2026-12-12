import { Box, Typography } from "@mui/material"
import { BriefcaseBusiness, Code2, GraduationCap } from "lucide-react"

const roles = [
  { title: "Software Engineer", organization: "Accenture Inc.", year: "Present", current: true, kind: "work" },
  { title: "Frontend Developer", organization: "i4One Inc.", year: "2022", kind: "work" },
  { title: "Web Developer", organization: "Aktus Global Management", year: "2019", kind: "work" },
  { title: "BS Computer Science", organization: "St. Clare College of Caloocan", year: "2019", kind: "education" },
  { title: "Hello World! 👋🏻", organization: "Wrote my first line of code", year: "2018", kind: "milestone" },
]

export default function ExperienceContent() {
  return (
    <Box component="section" aria-label="Career experience" className="portfolio-section experience-section">
      <Box className="experience-heading">
        <Typography component="span" className="experience-eyebrow">CAREER PATH</Typography>
        <Typography component="h2" className="experience-title">Experience</Typography>
        <Typography component="p" className="experience-intro">Work, education, and the first steps along the way.</Typography>
      </Box>
      <Box component="ol" className="experience-timeline">
        {roles.map((role) => {
          const Icon = role.kind === "education" ? GraduationCap : role.kind === "milestone" ? Code2 : BriefcaseBusiness
          return (
            <Box component="li" className={`experience-entry${role.current ? " is-current" : ""}`} key={`${role.title}-${role.year}`}>
              <Box className="experience-marker" aria-hidden="true" />
              <Box className="experience-entry-card">
                <Box className="experience-entry-topline">
                  <Typography component="h3" className="experience-role">{role.title}</Typography>
                  <Typography component="span" className={`experience-year${role.current ? " current-year" : ""}`}>{role.year}</Typography>
                </Box>
                <Box className="experience-organization">
                  <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
                  <Typography component="span">{role.organization}</Typography>
                </Box>
              </Box>
            </Box>
          )
        })}
      </Box>
    </Box>
  )
}
