import { Typography, Box, Stack } from '@mui/material'
import { Quote } from 'lucide-react'
import { SwiperContainerMobile, ImageContainer, MobileImageStyle, ColleagueName, ColleaguePosition, ColleagueFeedback, MobileViewPortRecommendationTitle } from './Style';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { useAppSelector } from '../../redux/hook/hook';

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";


export default function MobileViewPort() {
  const { theme } = useAppSelector((state) => state.themeState)
  const recommendations = [
    {
      name: "Leonardo Victorio",
      position: "Web Content Manager",
      testimonial: "I had the privilege of working alongside James for several months, and I can confidently say that he is an exceptional programmer.He is not only highly skilled but also an excellent team player, always willing to offer his expertise and support to others. His positive attitude, strong work ethic, and attention to detail made him an asset to the team.",
      image: "/image/ace-img.png"
    },
    {
      name: "John Ree Vergara",
      position: "Solution Architect",
      testimonial: "I had the pleasure of working alongside James at our previous company,and I must say that he were an exceptional developer.His commitment to delivering excellence was evident in every aspect of his work.I have no doubt that he will continue to excel in his career as a developer and make significant contributions to any future projects he undertake.",
      image: "/image/bers-img.png"
    },
    {
      name: "Michael Antoni",
      position: "Senior Software Engineer",
      testimonial: "Neil is very passionate about learning and growing as a Full Stack Engineer. I’ve seen his transition over the years, and I can confidently say that his achievements are remarkable. His problem-solving skills are unmatched, and he always embraces new challenges with determination. Wishing him nothing but the best as he continues to excel in his career.",
      image: "/image/mike-img.png"
    },
        {
      name: "Alejandro Mendoza",
      position: "NOC Team Lead",
      testimonial: "I highly recommend Neil James Tony for his strong focus and excellent work ethic. During our college years, we balanced multiple sidelines while simultaneously refining and translating our thesis. Neil consistently showed dedication, discipline, and goal-oriented mindset, making him a reliable and hardworking teammate.",
      image: "/image/al-image.jpg"
    },
  ];

  return (
    <Box className="portfolio-section recommendation-section">
        <Box sx={{...MobileViewPortRecommendationTitle, color: theme === "dark" ? "#fff" : "black"}}>Recommendations</Box>
        <Box mt={2}>
            <Swiper
            slidesPerView={1}
            loop={true}
            autoplay={{
                delay: 2000,
                disableOnInteraction: false,
            }}
            modules={[Autoplay]}
            style={{...SwiperContainerMobile, backgroundColor: theme === "dark" ? "#111" : "#f6f6f6" }}
            className="mySwiper"
            >
            {recommendations.map((reco, idx) => (
                <SwiperSlide key={idx}>
                    <Stack className="recommendation-slide" spacing={2}>
                        <Quote className="recommendation-quote-mark" size={28} aria-hidden="true" />
                        <Typography variant="body2" sx={{...ColleagueFeedback, color: theme === "dark" ? "#fff" : "#242424" }}>{reco.testimonial}</Typography>
                        <Box className="recommendation-author" sx={{...ImageContainer, justifyContent: 'flex-start'}}>
                            <Box component="img" src={reco.image} alt={`${reco.name}-image`} sx={MobileImageStyle}/>
                            <Box>
                                <Typography variant="body1" sx={{...ColleagueName, color: theme === "dark" ? "#fff" : "black" }}>{reco.name}</Typography>
                                <Typography variant="body2" sx={{...ColleaguePosition, color: theme === "dark" ? "#ccc" : "#666" }}>{reco.position}</Typography>
                            </Box>
                        </Box>
                    </Stack>
                </SwiperSlide>
            ))}
        </Swiper>
        </Box>
     </Box>
  )
}
