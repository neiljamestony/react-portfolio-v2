import { Box } from "@mui/material"

export default function DancingCat() {
  return (
    <Box component="section" aria-label="Nyan Cat animation" className="portfolio-section dancing-cat-section">
      <picture className="nyan-cat-picture">
        <source srcSet="/nyan-cat-static.png" media="(prefers-reduced-motion: reduce)" />
        <img className="nyan-cat-gif" src="/nyan-cat.gif" alt="Nyan Cat flying with a rainbow trail" />
      </picture>
      <Box component="a" className="dancing-cat-caption" href="https://www.nyan.cat/credits.php" target="_blank" rel="noreferrer" aria-label="Nyan Cat original GIF credited to Chris Torres" title="Original GIF credited to Chris Torres">
        A LITTLE PIXEL JOY
      </Box>
    </Box>
  )
}
