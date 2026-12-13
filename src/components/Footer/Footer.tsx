import { Divider, Box, Typography } from "@mui/material"
import { useAppSelector } from "../../redux/hook/hook"

export default function Footer() {
  const { theme } = useAppSelector((state) => state.themeState)
  return (
    <Box className="portfolio-footer" sx={{ color: theme === "dark" ? "#fff" : "black" }}>
        <Divider />
        <Box className="portfolio-footer-content">
            <Typography variant="subtitle2">© {new Date().getFullYear()} All rights reserved.</Typography>
        </Box>
    </Box>
  )
}
