
import { Stack, Grid, Container } from '@mui/material'

import About from './About/About'
import Experience from './Experience/Experience'
import DesktopViewPort from './Profile/DesktopViewPort'
import TechStack from './TechStack/TechStack'
import Social from './Social/Social'
import Projects from './Projects/Projects'
import Recommendations from './Recommendations/Recommendations'

export default function DesktopContent() {
  return (
    <Container maxWidth="md" className="portfolio-layout">
        <Stack spacing={2}>
            <DesktopViewPort/>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <About/>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                <Experience/>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <TechStack/>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Social/>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Projects/>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Recommendations/>
                </Grid>
            </Grid>
        </Stack>
    </Container>
  )
}
