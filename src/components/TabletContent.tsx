import { Grid, Stack, Container } from '@mui/material'
import TabletViewPort from './Profile/TabletViewPort'
import About from './About/About'
import Experience from './Experience/Experience'
import TechStack from './TechStack/TechStack'
import Social from './Social/Social'
import Projects from './Projects/Projects'
import Recommendations from './Recommendations/Recommendations'

export default function TabletContent() {
  return (
    <Container maxWidth="md" className="portfolio-layout">
        <Stack spacing={2}>
            <TabletViewPort/>
            <Grid container spacing={2}>
                <Grid size={12}>
                    <About/>
                </Grid>
                <Grid size={12}>
                <Experience/>
                </Grid>
                <Grid size={12}>
                    <TechStack/>
                </Grid>
                <Grid size={12}>
                    <Social/>
                </Grid>
                <Grid size={12}>
                    <Projects/>
                </Grid>
                <Grid size={12}>
                    <Recommendations/>
                </Grid>
            </Grid>
        </Stack>
    </Container>
  )
}
