import { Box, Typography } from "@mui/material"
import { Blocks, Braces, Cloud, Database, FlaskConical, Wrench } from "lucide-react"

const groups = [
  {
    title: "Frontend",
    icon: Braces,
    items: [
      { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "TypeScript", url: "https://www.typescriptlang.org/docs/" },
      { name: "React.js", url: "https://react.dev/" },
      { name: "Next.js", url: "https://nextjs.org/docs" },
      { name: "Styled Components", url: "https://styled-components.com/docs" },
      { name: "Material UI", url: "https://mui.com/material-ui/getting-started/overview/" },
      { name: "SCSS", url: "https://sass-lang.com/documentation" },
      { name: "Tailwind CSS", url: "https://tailwindcss.com/docs" }
    ],
  },
  {
    title: "Testing",
    icon: FlaskConical,
    items: [
      { name: "React Testing Library", url: "https://testing-library.com/docs/react-testing-library/intro/" },
      { name: "Jest", url: "https://jestjs.io/docs/getting-started" },
      { name: "Mocha", url: "https://mochajs.org/" },
      { name: "Chai", url: "https://www.chaijs.com/" },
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
      { name: "JWT", url: "https://jwt.io/" },
      { name: "OAuth", url: "https://oauth.net/2/" },
      { name: "REST", url: "https://restfulapi.net/" },
    ],
  },
  {
    title: "Cloud & delivery",
    icon: Cloud,
    items: [
      { name: "Azure", url: "https://azure.microsoft.com/" },
      { name: "AWS Lambda", url: "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html" },
      { name: "Vercel", url: "https://vercel.com/docs" },
      { name: "Render", url: "https://render.com/docs" },
      { name: "Netlify", url: "https://docs.netlify.com/" },
    ],
  },
  {
    title: "CMS & No-code",
    icon: Blocks,
    items: [
      { name: "Google Automation Workflow", url: "" }
    ]
  },
  {
    title: "Developer Tools",
    icon: Wrench,
    items: [
      { name: "Git", url: "https://git-scm.com/doc" },
      { name: "GitHub", url: "https://github.com/" },
      { name: "GitLab", url: "https://docs.gitlab.com/" },
      { name: "VS Code", url: "https://code.visualstudio.com/docs" },
      { name: "Postman", url: "https://learning.postman.com/docs/getting-started/introduction/" },
      { name: "Jira", url: "https://www.atlassian.com/software/jira/guides" },
    ]
  }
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
