import { Box } from "@mui/material"

export default function PixelDoom() {
  return (
    <Box component="section" aria-label="Pixel-art Doctor Doom, Thor, and Iron Man" className="portfolio-section pixel-doom-section">
      <Box className="pixel-heroes">
        <svg className="pixel-hero pixel-thor" viewBox="0 0 32 32" role="img" aria-label="Pixel-art Thor with his winged helmet, red cape, and hammer" shapeRendering="crispEdges">
          <g className="pixel-thor-cape">
            <path d="M10 12h12v3h4v13H6V18h2v-4h2z" fill="#8e2633" />
            <path d="M8 18h3v8H8zM21 16h3v10h-3z" fill="#b43b45" />
            <path d="M10 26h12v2H10z" fill="#671a28" />
          </g>
          <g className="pixel-thor-idle">
            <path d="M3 8h6v3H6v2H3zM23 8h6v5h-3v-2h-3z" fill="#c4cbd0" />
            <path d="M11 5h10v2h3v6h-2v3H10v-3H8V8h3z" fill="#c5cbd0" />
            <path d="M12 7h8v2h2v4h-2v2h-8v-2h-2V9h2z" fill="#e6bd9c" />
            <path d="M11 5h10v2h3v2H8V8h3z" fill="#89949c" />
            <path d="M13 7h2v1h-2zM17 7h2v1h-2z" fill="#dce0e3" />
            <path d="M9 16h14v2h3v7H6v-7h3z" fill="#8f9ba3" />
            <path d="M11 17h10v7H11z" fill="#c6cdd1" />
            <path d="M13 18h2v2h-2zM17 18h2v2h-2z" fill="#66737c" />
            <path d="M14 21h4v2h-4z" fill="#e0e4e6" />
            <path d="M6 18h4v5H6zM22 18h4v5h-4z" fill="#b8c0c5" />
            <path d="M10 25h5v3h-5zM17 25h5v3h-5z" fill="#68757d" />
          </g>
          <g className="pixel-thor-hammer" fill="#b8c0c5">
            <path d="M2 10h6v5H2z" />
            <path d="M3 9h4v1H3zM3 15h4v1H3z" fill="#e3e7e9" />
            <path d="M4 15h2v7H4z" fill="#805b3b" />
          </g>
        </svg>
        <svg className="pixel-hero pixel-doom" viewBox="0 0 32 32" role="img" aria-label="Pixel-art Doctor Doom wearing his green hood and metal mask" shapeRendering="crispEdges">
        <g className="pixel-doom-cape">
          <path d="M10 8h12v4h4v7h2v10H4V19h2v-7h4z" fill="#15543b" />
          <path d="M8 16h3v10H7v-5H5v-3h3zM22 16h3v3h2v3h-2v4h-4z" fill="#1f704d" />
          <path d="M9 22h14v4H9z" fill="#103d2c" />
          <path d="M7 20h2v7H7zM23 19h2v7h-2z" fill="#0d3325" />
          <path d="M5 27h22v2H5z" fill="#287d56" />
        </g>
        <g className="pixel-doom-idle">
          <path d="M11 3h10v2h3v4h2v5h-2v4H8v-4H6V9h2V5h3z" fill="#14543b" />
          <path d="M12 4h8v2h3v4h-2v2H9v-2H8V7h3z" fill="#287d56" />
          <path d="M9 8h2v5H9zM21 7h2v5h-2z" fill="#103d2c" />
          <path d="M11 8h10v2h2v7h-2v3H11v-3H9v-7h2z" fill="#b9c1c6" />
          <path d="M12 9h8v2h2v5h-2v2h-8v-2h-2v-5h2z" fill="#d8dddf" />
          <path d="M12 9h2v1h-2zM20 10h2v2h-2zM10 13h1v3h-1z" fill="#eff1f2" />
          <path d="M12 11h3v2h-3zM17 11h3v2h-3z" fill="#53616a" />
          <path className="pixel-doom-glint" d="M13 11h1v1h-1zM18 11h1v1h-1z" fill="#f1d996" />
          <path d="M14 14h4v1h2v2h-2v1h-4v-1h-2v-2h2z" fill="#89949b" />
          <path d="M14 15h4v1h-4zM13 17h6v1h-6zM15 14h2v4h-2z" fill="#53616a" />
          <path d="M13 19h6v1h-6z" fill="#3c4a53" />
          <path d="M9 19h14v2H9z" fill="#87939a" />
          <path d="M11 21h10v7H11z" fill="#9ca7ad" />
          <path d="M12 22h8v4h-8z" fill="#b9c1c6" />
          <path d="M13 22h6v2h-6zM14 25h4v1h-4z" fill="#68757d" />
          <path d="M7 19h4v6H7zM21 19h4v6h-4z" fill="#b9c1c6" />
          <path d="M6 20h2v4H6zM24 20h2v4h-2z" fill="#7b878f" />
          <path d="M11 27h4v2h-4zM17 27h4v2h-4z" fill="#7b878f" />
          <path d="M12 20h2v1h-2zM18 20h2v1h-2zM12 26h2v1h-2zM18 26h2v1h-2z" fill="#53616a" />
          <path d="M15 19h2v2h-2z" fill="#d8b65d" />
          <path d="M15 20h2v1h-2z" fill="#f0d98c" />
          <path d="M10 23h1v3h-1zM21 23h1v3h-1z" fill="#53616a" />
        </g>
        <g fill="#b7c0c5" opacity=".75">
          <path d="M3 7h2v2H3zM27 5h2v2h-2zM28 15h1v1h-1z" />
        </g>
        </svg>
        <svg className="pixel-hero pixel-ironman" viewBox="0 0 32 32" role="img" aria-label="Pixel-art Iron Man in red and gold armor" shapeRendering="crispEdges">
          <g className="pixel-ironman-idle">
            <path d="M12 3h8v2h3v3h2v7h-2v3H9v-3H7V8h2V5h3z" fill="#a6292b" />
            <path d="M12 5h8v2h3v3h-2v5h-2v2h-8v-2h-2v-5h-2V8h3z" fill="#c53c35" />
            <path d="M13 8h6v2h2v4h-2v2h-6v-2h-2v-4h2z" fill="#e1b64e" />
            <path d="M13 10h2v2h-2zM17 10h2v2h-2z" fill="#f4e8bb" />
            <path d="M14 13h4v2h-4z" fill="#987531" />
            <path d="M9 17h14v2h3v7H6v-7h3z" fill="#a6292b" />
            <path d="M11 18h10v7H11z" fill="#c53c35" />
            <path d="M12 19h3v2h-3zM17 19h3v2h-3z" fill="#e1b64e" />
            <path d="M14 21h4v4h-4z" fill="#5bc5dc" />
            <path d="M15 22h2v2h-2z" fill="#d7f7ff" />
            <path d="M6 18h4v5H6zM22 18h4v5h-4z" fill="#e1b64e" />
            <path d="M10 25h5v3h-5zM17 25h5v3h-5z" fill="#8f2528" />
            <path d="M10 27h5v2h-5zM17 27h5v2h-5z" fill="#e1b64e" />
          </g>
          <path className="pixel-ironman-glow" d="M15 22h2v2h-2z" fill="#d7f7ff" />
        </svg>
      </Box>
      <span className="pixel-doom-caption">HAPPY DOOM'S DAY</span>
    </Box>
  )
}
