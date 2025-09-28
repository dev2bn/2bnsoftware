import {Box} from '@mui/material'
import { useState } from 'react';
import '../index.css'


export default function Heros() {
    // ... (le tableau slides ne change pas)
    const slides = [
        {
            className: 'hero hero_slide01',
            style: { backgroundColor: 'green', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'baseline'},
            content: 'Bienvenue sur notre site' // Texte pour la slide 1
        },
        {
            className: 'hero hero_slide02',
            style: { backgroundColor: 'blue' },
            content: 'Découvrez nos services' // Texte pour la slide 2
        },
        {
            className: 'hero hero_slide03',
            style: { backgroundColor: 'red' },
            content: 'Contactez-nous !' // Texte pour la slide 3
        }
    ];

    const [activeIndex, setActiveIndex] = useState(0);

    const goToNext = () => {
        if (activeIndex < slides.length - 1) {
            setActiveIndex(activeIndex + 1);
        }
    };

    const goToPrev = () => {
        if (activeIndex > 0) {
            setActiveIndex(activeIndex - 1);
        }
    };

    return (
        <Box className='heros_container' sx={{position:'relative', height: '80vh', width:'100%', overflow:'hidden'}}>
            
            {/* Le conteneur des slides. Il ne bouge plus. */}
            <div 
                className="slides-container"
                style={{
                    display: 'flex',
                    height: '100%',
                }}
            >
                {slides.map((slide, index) => {
                    // On détermine le style de chaque slide individuellement
                    const slideStyle = {
                        height: '100%', 
                        width: '100%', 
                        flexShrink: 0,
                        transition: 'margin-left 0.5s ease-in-out', // Animation sur chaque slide
                        ...slide.style
                    };

                    // C'est ici que votre logique est appliquée :
                    // Si l'index de cette slide est plus petit que l'index actif,
                    // on la décale vers la gauche.
                    if (index < activeIndex) {
                        slideStyle.marginLeft = '-100%';
                    }

                    return (
                        <div 
                            key={index}
                            className={`${slide.className} ${index === activeIndex ? 'slide_actif' : ''}`} 
                            style={slideStyle}
                        >
                            <h1 style={{color: 'white', textAlign: 'center', fontSize: '3rem'}}>{slide.content}</h1>
                        </div>
                    );
                })}
            </div>

            {/* Les boutons de navigation ne changent pas */}
            <div className='navigator_slide' style={{position:'absolute', backgroundColor:'rgba(0,0,0,0.5)', color: 'white', borderRadius: '10px', margin: 0,padding: '10px',left: '90%',top: '60%', transform: 'translateY(-10%)', display: 'flex', gap: '10px'}}>
                <span id='prev' onClick={goToPrev} style={{cursor: 'pointer', userSelect: 'none'}}>❮</span>
                <span id='next' onClick={goToNext} style={{cursor: 'pointer', userSelect: 'none'}}>❯</span>
            </div>
        </Box>
    )
}