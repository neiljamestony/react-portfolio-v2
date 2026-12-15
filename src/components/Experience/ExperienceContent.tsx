import { useState } from "react"
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Typography } from "@mui/material"
import { BriefcaseBusiness, Code2, GraduationCap, X } from "lucide-react"

type ExperienceRole = {
  title: string
  organization: string
  period: string
  yearLabel: string
  startYear: number
  kind: "work" | "internship" | "milestone" | "education"
  current?: boolean
  summary: string
  highlights: string[]
  isSample?: boolean
}

const roles: ExperienceRole[] = [
  {
    title: "Software Engineer",
    organization: "Accenture Inc.",
    period: "Sep 2022 - Present",
    yearLabel: "Present",
    startYear: 2022,
    kind: "work",
    current: true,
    summary: "Front-end delivery across client products in e-commerce, banking, authentication, analytics, and workflow management.",
    highlights: [
      "Developed and enhanced front-end features for a Paris-based e-commerce application, aligning interfaces with designs, implementing pages, and optimizing performance.",
      "Built front-end functionality and new user interfaces for a Philippine banking application, with unit testing to support reliable delivery.",
      "Integrated Microsoft Authentication Library (MSAL) for secure third-party authentication on a Singapore-based IT metrics platform.",
      "Added Adobe Analytics to a Singapore-based banking application and tested event tracking for data accuracy.",
      "Developed workflow applications with a proprietary CMS for a major U.S.-based search engine company, following implementation standards and improving workflow performance.",
    ],
  },
  {
    title: "Frontend Developer",
    organization: "i4One Inc.",
    period: "Apr 2021 - Sep 2022",
    yearLabel: "2022",
    startYear: 2021,
    kind: "work",
    summary: "Led front-end work on a LinkedIn-like application for sharing certifications, training details, and achievements.",
    highlights: [
      "Designed and built responsive, interactive interfaces to improve usability and engagement.",
      "Connected application features to back-end APIs through AWS Lambda.",
      "Improved scalability, responsiveness, and performance across devices and browsers.",
    ],
  },
  {
    title: "Web Developer",
    organization: "Aktus Global Management Inc.",
    period: "Jun 2019 - Apr 2021",
    yearLabel: "2019",
    startYear: 2019,
    kind: "work",
    summary: "Maintained and modernized internal business tools, including attendance and asset management systems.",
    highlights: [
      "Migrated legacy applications to modern technologies to improve maintainability, usability, and performance.",
      "Handled front-end and back-end development tasks to keep applications working smoothly.",
      "Tested and troubleshot issues to support system reliability and operational efficiency.",
    ],
  },
  {
    title: "Web Developer",
    organization: "Shoppetown Property Management & Leasing",
    period: "2019",
    yearLabel: "2019",
    startYear: 2019,
    kind: "internship",
    summary: "Sample internship details because the CV does not include this role. Replace these notes with your actual responsibilities.",
    highlights: [
      "Assisted with building and updating website pages and front-end features.",
      "Helped test pages, identify interface issues, and make basic fixes.",
      "Supported the team with day-to-day website maintenance tasks.",
    ],
    isSample: true,
  },
  {
    title: "Hello World! 👋🏻",
    organization: "Wrote my first line of code",
    period: "2018",
    yearLabel: "2018",
    startYear: 2018,
    kind: "milestone",
    summary: "The first step in my coding journey.",
    highlights: ["Wrote my first line of code and began exploring web development."],
  },
]

const orderedRoles = [...roles].sort((first, second) => second.startYear - first.startYear)

export default function ExperienceContent() {
  const [selectedRole, setSelectedRole] = useState<ExperienceRole | null>(null)

  return (
    <Box component="section" aria-label="Career experience" className="portfolio-section experience-section">
      <Box className="experience-heading">
        <Typography component="span" className="experience-eyebrow">CAREER PATH</Typography>
        <Typography component="h2" className="experience-title">Experience</Typography>
        <Typography component="p" className="experience-intro">Work, education, and the first steps along the way.</Typography>
      </Box>
      <Box component="ol" className="experience-timeline">
        {orderedRoles.map((role) => {
          const Icon = role.kind === "education" ? GraduationCap : role.kind === "milestone" ? Code2 : BriefcaseBusiness
          return (
            <Box component="li" className={`experience-entry${role.current ? " is-current" : ""}${role.kind === "internship" ? " is-internship" : ""}`} key={`${role.title}-${role.period}`}>
              <Box className="experience-marker" aria-hidden="true" />
              <Box
                component="button"
                type="button"
                className="experience-entry-trigger"
                aria-haspopup="dialog"
                aria-label={`View details for ${role.title} at ${role.organization}`}
                onClick={() => setSelectedRole(role)}
              >
                <Box className="experience-entry-card">
                  <Box className="experience-entry-topline">
                    <Box className="experience-role-group">
                      <Typography component="h3" className="experience-role">{role.title}</Typography>
                      {role.kind === "internship" && <Typography component="span" className="experience-kind-badge">Internship</Typography>}
                    </Box>
                    <Typography component="span" className={`experience-year${role.current ? " current-year" : ""}`}>{role.yearLabel}</Typography>
                  </Box>
                  <Box className="experience-organization">
                    <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
                    <Typography component="span">{role.organization}</Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          )
        })}
      </Box>

      <Dialog
        open={selectedRole !== null}
        onClose={() => setSelectedRole(null)}
        fullWidth
        maxWidth="sm"
        aria-labelledby="experience-details-title"
        className="experience-dialog"
      >
        {selectedRole && (() => {
          const DetailIcon = selectedRole.kind === "milestone" ? Code2 : selectedRole.kind === "internship" ? GraduationCap : BriefcaseBusiness
          return (
            <>
              <DialogTitle className="experience-dialog-title">
                <Box className="experience-dialog-heading">
                  <Box className="experience-dialog-icon"><DetailIcon size={19} aria-hidden="true" /></Box>
                  <Box>
                    <Typography component="span" className="experience-dialog-eyebrow">
                      {selectedRole.isSample ? "SAMPLE DETAILS - EDIT THESE" : selectedRole.kind === "milestone" ? "CAREER MILESTONE" : "CAREER EXPERIENCE"}
                    </Typography>
                    <Typography component="h2" id="experience-details-title" className="experience-dialog-heading-text">{selectedRole.title}</Typography>
                  </Box>
                </Box>
                <IconButton className="experience-dialog-close" aria-label="Close experience details" onClick={() => setSelectedRole(null)}>
                  <X size={18} aria-hidden="true" />
                </IconButton>
              </DialogTitle>
              <DialogContent className="experience-dialog-content">
                {selectedRole.isSample && (
                  <Box className="experience-sample-notice" role="note">
                    These internship details are sample copy because the role was not listed in the CV. Edit them to match your experience.
                  </Box>
                )}
                <Box className="experience-dialog-meta">
                  <Box className="experience-dialog-meta-item"><DetailIcon size={14} aria-hidden="true" /><Typography component="span">{selectedRole.organization}</Typography></Box>
                  <Typography component="span" className="experience-dialog-period">{selectedRole.period}</Typography>
                </Box>
                <Typography component="p" className="experience-dialog-summary">{selectedRole.summary}</Typography>
                <Typography component="h3" className="experience-dialog-subtitle">Highlights</Typography>
                <Box component="ul" className="experience-detail-list">
                  {selectedRole.highlights.map((highlight) => <Box component="li" key={highlight}>{highlight}</Box>)}
                </Box>
              </DialogContent>
              <DialogActions className="experience-dialog-actions">
                <Button className="experience-dialog-done" onClick={() => setSelectedRole(null)}>Close</Button>
              </DialogActions>
            </>
          )
        })()}
      </Dialog>
    </Box>
  )
}
