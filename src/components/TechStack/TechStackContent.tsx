import { Box, Typography } from "@mui/material"
import { Braces, Cloud, Database } from "lucide-react"

const groups = [
  {
    title: "Frontend",
    icon: Braces,
    items: [
      { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "TypeScript", url: "https://www.typescriptlang.org/docs/" },
      { name: "React.js", url: "https://react.dev/" },
      { name: "Next.js", url: "https://nextjs.org/docs" },
      { name: "React Testing Library", url: "https://testing-library.com/docs/react-testing-library/intro/" },
      { name: "Jest", url: "https://jestjs.io/docs/getting-started" },
      { name: "Mocha", url: "https://mochajs.org/" },
      { name: "Chai", url: "https://www.chaijs.com/" },
      { name: "JWT", url: "https://jwt.io/" },
    ],
  },
  {
    title: "Backend & data",
    icon: Database,
    items: [
      { name: "Node.js", url: "https://nodejs.org/docs/latest/api/" },
      { name: "Express.js", url: "https://expressjs.com/" },
      { name: "PHP", url: "https://www.php.net/docs.php" },
      { name: "Laravel", url: "https://laravel.com/docs" },
      { name: "MongoDB", url: "https://www.mongodb.com/docs/" },
      { name: "MySQL", url: "https://dev.mysql.com/doc/" },
      { name: "PostgreSQL", url: "https://www.postgresql.org/docs/" },
      { name: "Prisma", url: "https://www.prisma.io/docs" },
      { name: "Supabase", url: "https://supabase.com/docs" },
    ],
  },
  {
    title: "Cloud & delivery",
    icon: Cloud,
    items: [
      { name: "Azure DevOps", url: "https://learn.microsoft.com/azure/devops/" },
      { name: "Azure", url: "https://azure.microsoft.com/" },
      { name: "Git", url: "https://git-scm.com/doc" },
      { name: "GitHub", url: "https://github.com/" },
      { name: "GitLab", url: "https://docs.gitlab.com/" },
    ],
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
              {items.map((item) => (
                <Box component="li" key={item.name} className="tech-list-item">
                  <Box component="a" className="tech-chip" href={item.url} target="_blank" rel="noreferrer" aria-label={`${item.name} official website`}>
                    {item.name}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
