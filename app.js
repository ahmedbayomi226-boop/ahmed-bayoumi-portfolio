const els=document.querySelectorAll('.pc,.sv,.steps li,.stats div,h2');
els.forEach(e=>e.classList.add('rv'));
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
els.forEach(e=>io.observe(e));
