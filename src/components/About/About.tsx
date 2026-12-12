import { Box, Typography } from "@mui/material"
import { BriefcaseBusiness, GraduationCap } from "lucide-react"

export default function About() {
    return (
        <Box component="section" aria-label="About Neil" className="portfolio-section about-section">
            <Box className="about-heading">
                <Typography component="span" className="about-eyebrow">A LITTLE INTRODUCTION</Typography>
                <Typography component="h2" className="about-title">About me</Typography>
            </Box>
            <Box className="about-copy">
                <Typography component="p" className="about-lead">
                    I am a Web Developer from Metro Manila with 6 years of hands-on experience building modern, user-friendly, and efficient full stack web applications.
                </Typography>
                <Typography component="p" className="about-body">
                    As a self-taught developer, I am passionate about continuous learning and always exploring new tools that help me create better digital experiences. I take pride in writing clean, maintainable code and delivering solutions that align with user needs and business goals.
                </Typography>
                <Typography component="p" className="about-body">
                    I hold a Bachelor’s degree in Computer Science from St. Clare College of Caloocan, which helped strengthen my foundation in software engineering. With my combination of experience, dedication, and curiosity, I strive to contribute to impactful projects and grow further in the tech industry.
                </Typography>
            </Box>
            <Box className="about-highlights" aria-label="Highlights">
                <Box className="about-highlight"><BriefcaseBusiness size={15} aria-hidden="true" /><Typography component="span">6 years in web development</Typography></Box>
                <Box className="about-highlight"><GraduationCap size={16} aria-hidden="true" /><Typography component="span">B.S. Computer Science</Typography></Box>
            </Box>
        </Box>
    )
}
