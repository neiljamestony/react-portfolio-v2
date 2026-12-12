import { Box, Typography } from "@mui/material"
import { Braces, Cloud, Database } from "lucide-react"

const groups = [
  {
    title: "Frontend",
    icon: Braces,
    items: ["JavaScript", "TypeScript", "React.js", "Next.js", "React Testing Library", "Jest", "Mocha & Chai", "JWT"],
  },
  {
    title: "Backend & data",
    icon: Database,
    items: ["Node.js", "Express.js", "PHP", "Laravel", "MongoDB", "MySQL", "PostgreSQL", "Prisma", "Supabase"],
  },
  {
    title: "Cloud & delivery",
    icon: Cloud,
    items: ["Azure DevOps", "Azure", "Git", "GitHub", "GitLab"],
  },
]

export default function TechStackContent() {
  return (
    <Box component="section" aria-label="Technology skills" className="tech-stack-section portfolio-section">
      <Box className="tech-stack-heading">
        <Typography component="span" className="tech-stack-eyebrow">CAPABILITIES</Typography>
        <Box className="tech-stack-title-row">
          <Box>
            <Typography component="h2" className="tech-stack-title">Tech stack</Typography>
            <Typography component="p" className="tech-stack-intro">Tools I use to build and ship reliable products.</Typography>
          </Box>
        </Box>
      </Box>

      <Box className="tech-category-grid">
        {groups.map(({ title, icon: Icon, items }) => (
          <Box component="section" aria-label={title} className="tech-category" key={title}>
            <Box className="tech-category-heading">
              <Box className="tech-category-icon"><Icon size={17} strokeWidth={1.8} /></Box>
              <Typography component="h3" className="tech-category-title">{title}</Typography>
            </Box>
            <Box component="ul" className="tech-list">
              {items.map((item) => <Box component="li" key={item} className="tech-chip">{item}</Box>)}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
