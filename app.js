const els=document.querySelectorAll('.card,.services div,.steps li,.head');
els.forEach(e=>e.classList.add('reveal'));
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
els.forEach(e=>io.observe(e));
