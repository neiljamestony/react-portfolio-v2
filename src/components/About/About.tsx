import { Box, Typography } from "@mui/material"
import { BriefcaseBusiness, GraduationCap } from "lucide-react"

export default function About() {
    const startedYear = 2019;
    const currentYear = new Date().getFullYear();
    const experienceYears = currentYear - startedYear;
    
    return (
        <Box component="section" aria-label="About Neil" className="portfolio-section about-section">
            <Box className="about-heading">
                <Typography component="span" className="about-eyebrow">A LITTLE INTRODUCTION</Typography>
                <Typography component="h2" className="about-title">About me</Typography>
            </Box>
            <Box className="about-copy">
                <Typography component="p" className="about-lead">
                    I’m a full-stack web developer based in Metro Manila. For {experienceYears} years, I’ve built web applications that are useful, reliable, and easy to use.
                </Typography>
                <Typography component="p" className="about-body">
                    I’m self-taught and enjoy learning new tools and techniques. I focus on clean, maintainable code and practical solutions that serve both users and business goals.
                </Typography>
                <Typography component="p" className="about-body">
                    I hold a Bachelor’s degree in Computer Science from St. Clare College of Caloocan. I bring curiosity and a steady engineering mindset to my work, and I’m always looking to grow through meaningful projects.
                </Typography>
                <Typography component="p" className="about-body">
                    Right now, I'm focused on learning more on latest AI technologies and generative AI.
                </Typography>
            </Box>
            <Box className="about-highlights" aria-label="Highlights">
                <Box className="about-highlight"><BriefcaseBusiness size={15} aria-hidden="true" /><Typography component="span">{experienceYears} years in web development</Typography></Box>
                <Box className="about-highlight"><GraduationCap size={16} aria-hidden="true" /><Typography component="span">B.S. Computer Science</Typography></Box>
            </Box>
        </Box>
    )
}
