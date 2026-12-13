
import { Stack, Box, Container } from '@mui/material'

import About from './About/About'
import Experience from './Experience/Experience'
import DesktopViewPort from './Profile/DesktopViewPort'
import TechStack from './TechStack/TechStack'
import Projects from './Projects/Projects'
import Recommendations from './Recommendations/Recommendations'
import DancingCat from './DancingCat/DancingCat'

export default function DesktopContent() {
  return (
    <Container maxWidth="md" className="portfolio-layout">
        <Stack spacing={2}>
            <DesktopViewPort/>
            <Box className="desktop-content-grid">
                <Box className="desktop-about">
                    <About/>
                </Box>
                <Box className="desktop-experience">
                    <Experience/>
                </Box>
                <Box className="desktop-tech-column">
                    <TechStack/>
                    <DancingCat/>
                </Box>
                <Box className="desktop-project-column">
                    <Projects/>
                    <Recommendations/>
                </Box>
            </Box>
        </Stack>
    </Container>
  )
}
