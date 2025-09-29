gsap.registerPlugin(ScrollTrigger);

const scrollTrigger = {
   trigger: '.section-2',
      start: 'top bottom',   
      end: 'center center',     
      scrub: true,
}
gsap.to('.cards-section',
  {
    y: '200%',       
    duration: 1,
    scrollTrigger: scrollTrigger
  }
);

// cards animation
gsap.to('.card-1',
  {
    rotate: '0deg',  
    left:30,
    right:0,
    duration: 1,
    scrollTrigger: scrollTrigger
  }
);
gsap.to('.card-2',
  {
     rotate: '0deg', 
     left: '50%',
  xPercent: -50,  
  width:'10rem',
    duration: 1,
    scrollTrigger: scrollTrigger
  }
);
gsap.to('.card-3',
  {
    rotate: '0deg', 

    right:30,       
    duration: 1,
    scrollTrigger: scrollTrigger
  }
);
