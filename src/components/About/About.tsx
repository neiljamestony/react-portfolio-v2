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
                    I’m a web developer based in Metro Manila with six years of experience building modern, user-friendly full-stack applications.
                </Typography>
                <Typography component="p" className="about-body">
                    I’m self-taught and committed to continuous learning. I care about writing clean, maintainable code and choosing practical tools to create better digital experiences that meet both user needs and business goals.
                </Typography>
                <Typography component="p" className="about-body">
                    I earned a Bachelor’s degree in Computer Science from St. Clare College of Caloocan. I bring curiosity, dedication, and a strong foundation in software engineering to every project, and I’m always looking for opportunities to keep growing as an engineer.
                </Typography>
            </Box>
            <Box className="about-highlights" aria-label="Highlights">
                <Box className="about-highlight"><BriefcaseBusiness size={15} aria-hidden="true" /><Typography component="span">{experienceYears} years in web development</Typography></Box>
                <Box className="about-highlight"><GraduationCap size={16} aria-hidden="true" /><Typography component="span">B.S. Computer Science</Typography></Box>
            </Box>
        </Box>
    )
}
