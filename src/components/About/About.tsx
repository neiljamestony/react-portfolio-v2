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
                    I’m a full-stack software engineer based in Metro Manila, with {experienceYears} years of experience building practical, reliable web applications.
                </Typography>
                <Typography component="p" className="about-body">
                    I work across the frontend and backend, shaping ideas into thoughtful digital experiences. I value clear interfaces, maintainable code, and solutions that work well for both people and the teams behind them.
                </Typography>
                <Typography component="p" className="about-body">
                    I earned my Bachelor’s degree in Computer Science from St. Clare College of Caloocan. I’m self-taught by nature and continue to explore new tools, with a growing interest in AI and generative AI.
                </Typography>
            </Box>
        </Box>
    )
}
