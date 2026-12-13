import { useState } from "react"
import { Box, Button, IconButton, Typography } from "@mui/material"
import { Code2, Download, Github, Instagram, Linkedin, Mail, MapPin, Moon, Sun } from "lucide-react"
import { useAppDispatch, useAppSelector } from "../../redux/hook/hook"
import { setTheme } from "../../redux/reducer/ThemeReducer"
import SendEmailComponent from "../SendEmail/SendEmail"

type ProfileContentProps = { variant: "mobile" | "tablet" | "desktop" }

const desktopSocialLinks = [
  { label: "LinkedIn", accessibleName: "LinkedIn", url: "https://www.linkedin.com/in/neil-james-tony-perdigon-631422207/", Icon: Linkedin },
  { label: "@neiljamestony", accessibleName: "GitHub @neiljamestony", url: "https://github.com/neiljamestony", Icon: Github },
  { label: "@jameeesverse", accessibleName: "Instagram @jameeesverse", url: "https://www.instagram.com/jameeesverse/", Icon: Instagram },
]

export default function ProfileContent({ variant }: ProfileContentProps) {
  const dispatch = useAppDispatch()
  const { theme } = useAppSelector((state) => state.themeState)
  const [emailOpen, setEmailOpen] = useState(false)
  const ThemeIcon = theme === "dark" ? Sun : Moon

  const downloadCv = () => {
    window.open("https://drive.google.com/uc?export=download&id=1AoVA7mhtfzMxgyS82MHTx-X_a2lNXwiD", "_blank", "noopener,noreferrer")
  }

  return (
    <>
      <Box component="header" className={`profile-card profile-card-${variant}`}>
        <Box className="profile-main">
          <Box className="profile-photo-wrap">
            <Box component="img" src="/image/profile.jpeg" alt="Neil James Tony Perdigon" className="profile-photo" />
          </Box>
          <Box className="profile-details">
            <Box className="profile-topline">
              <Box className="profile-name-wrap">
                <Typography component="h1" className="profile-name">Neil James Tony Perdigon</Typography>
                <Box component="img" src="/image/metaicon.png" alt="Verified profile" className="profile-verified" />
              </Box>
              <IconButton
                className="profile-theme-toggle"
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                aria-pressed={theme === "dark"}
                title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                onClick={() => dispatch(setTheme(theme === "light" ? "dark" : "light"))}
              >
                <ThemeIcon size={17} strokeWidth={1.8} aria-hidden="true" />
              </IconButton>
            </Box>
            {variant === "desktop" && (
              <Box component="nav" aria-label="Social profiles" className="profile-social-links">
                {desktopSocialLinks.map(({ label, accessibleName, url, Icon }) => (
                  <Box component="a" className="profile-social-chip" href={url} target="_blank" rel="noreferrer" aria-label={accessibleName} key={label}>
                    <Icon size={13} strokeWidth={1.8} aria-hidden="true" />
                    <span>{label}</span>
                  </Box>
                ))}
              </Box>
            )}
            <Box className="profile-role-chip"><Code2 size={14} strokeWidth={1.8} aria-hidden="true" /><Typography component="span">Software Engineer</Typography></Box>
            <Box className="profile-location">
              <Box className="profile-location-icon"><MapPin size={13} strokeWidth={1.8} aria-hidden="true" /></Box>
              <Box className="profile-location-copy">
                <Typography component="span" className="profile-location-name">Metro Manila, Philippines</Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        <Box className="profile-actions">
          <Button variant="outlined" className="profile-action profile-action-primary" onClick={() => setEmailOpen(true)} startIcon={<Mail size={16} />}>Email me</Button>
          <Button variant="outlined" className="profile-action" onClick={downloadCv} startIcon={<Download size={16} />}>Download CV</Button>
        </Box>
      </Box>
      <SendEmailComponent open={emailOpen} handleClose={() => setEmailOpen(false)} />
    </>
  )
}
