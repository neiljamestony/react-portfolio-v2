import { Box, Typography } from "@mui/material"
import { ArrowUpRight, Github, Instagram, Linkedin } from "lucide-react"

const links = [
  { name: "LinkedIn", detail: "Professional profile", url: "https://www.linkedin.com/in/neil-james-tony-perdigon-631422207/", Icon: Linkedin },
  { name: "GitHub", detail: "@neiljamestony", url: "https://github.com/neiljamestony", Icon: Github },
  { name: "Instagram", detail: "@jameeesverse", url: "https://www.instagram.com/jameeesverse/", Icon: Instagram },
]

export default function SocialContent() {
  return (
    <Box component="section" aria-label="Social links" className="portfolio-section social-section">
      <Box className="social-heading">
        <Typography component="span" className="social-eyebrow">LET’S CONNECT</Typography>
        <Typography component="h2" className="social-title">Around the web</Typography>
        <Typography component="p" className="social-intro">Follow my work and say hello.</Typography>
      </Box>
      <Box className="social-link-list">
        {links.map(({ name, detail, url, Icon }) => (
          <Box component="a" className="social-link-card" href={url} target="_blank" rel="noreferrer" key={name}>
            <Box className="social-link-icon"><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></Box>
            <Box className="social-link-copy">
              <Typography component="span" className="social-link-name">{name}</Typography>
              <Typography component="span" className="social-link-detail">{detail}</Typography>
            </Box>
            <ArrowUpRight size={17} className="social-link-arrow" aria-hidden="true" />
          </Box>
        ))}
      </Box>
    </Box>
  )
}
