// ── Paw particles ──
  const container = document.getElementById('particles');
  const paws = ['🐾','🐾','🐾','🐕','🐈','🌿'];
  for(let i=0;i<18;i++){
    const el = document.createElement('div');
    el.className = 'paw';
    el.textContent = paws[Math.floor(Math.random()*paws.length)];
    el.style.left = Math.random()*100+'vw';
    el.style.animationDelay = Math.random()*12+'s';
    el.style.animationDuration = (10+Math.random()*8)+'s';
    el.style.fontSize = (.7+Math.random()*.8)+'rem';
    container.appendChild(el);
  }

  // ── Nav scroll ──
  window.addEventListener('scroll',()=>{
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY>60);
  });

  // ── Reveal on scroll ──
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

  // ── Counter animation ──
  const counters = document.querySelectorAll('[data-target]');
  const cObs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.target;
      let count = 0;
      const step = target/60;
      const timer = setInterval(()=>{
        count = Math.min(count+step, target);
        el.textContent = Math.floor(count).toLocaleString();
        if(count>=target) clearInterval(timer);
      },24);
      cObs.unobserve(el);
    });
  },{threshold:.5});
  counters.forEach(c=>cObs.observe(c));

  // ── Report ──
  function submitReport(){
    const type = document.getElementById('animalType').value;
    const loc  = document.getElementById('location').value;
    if(!type||!loc){ alert('Please fill in animal type and location.'); return; }
    const toast = document.getElementById('reportToast');
    toast.classList.add('show');
    setTimeout(()=>toast.classList.remove('show'),5000);
    document.getElementById('animalType').value='';
    document.getElementById('condition').value='';
    document.getElementById('location').value='';
    document.getElementById('phone').value='';
  }

  // ── Volunteer ──
  function selectRole(el, role){
    document.querySelectorAll('.role-pill').forEach(p=>p.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('volRole').value = role;
  }
  function joinVolunteer(){
    const name = document.getElementById('volName').value;
    const city = document.getElementById('volCity').value;
    if(!name||!city){ alert('Please enter your name and city.'); return; }
    const toast = document.getElementById('volToast');
    toast.classList.add('show');
    setTimeout(()=>toast.classList.remove('show'),5000);
    document.getElementById('volName').value='';
    document.getElementById('volCity').value='';
    document.getElementById('volEmail').value='';
  }

  // ── Donate ──
  let selectedAmount = '100';
  function selectAmount(el, val){
    document.querySelectorAll('.amount-btn').forEach(b=>b.classList.remove('active'));
    el.classList.add('active');
    selectedAmount = val;
    document.getElementById('customInput').style.display = val==='custom'?'block':'none';
  }
  function donate(){
    const amt = selectedAmount==='custom'
      ? (document.getElementById('customAmt').value||0)
      : selectedAmount;
    if(!amt||amt<1){ alert('Please select or enter a donation amount.'); return; }
    const toast = document.getElementById('donateToast');
    toast.classList.add('show');
    setTimeout(()=>toast.classList.remove('show'),5000);
  }

  // ── Adopt Modal ──
  const animalInfo = {
    'Bruno':{ emoji:'🐕', desc:'Bruno is a friendly 2-year-old vaccinated dog looking for an active family. He loves outdoor walks and gets along with children and other pets.' },
    'Meenu':{ emoji:'🐈', desc:'Meenu is a gentle 1-year-old tabby cat recovering from a road injury. She needs a calm, quiet foster home while she heals.' },
    'Golu': { emoji:'🐶', desc:'Golu is a tiny 4-month-old puppy rescued from a storm drain. Playful and full of energy, he needs a loving forever family.' },
    'Rani': { emoji:'🐄', desc:'Rani is a 5-year-old cow rescued from a busy highway. She needs a gaushala or farm with open space and good care.' },
  };
  function showAdopt(name){
    const info = animalInfo[name];
    document.getElementById('modalEmoji').textContent  = info.emoji;
    document.getElementById('modalTitle').textContent  = 'Interested in ' + name + '?';
    document.getElementById('modalBody').textContent   = info.desc;
    document.getElementById('modalToast').style.display='none';
    const m = document.getElementById('modal');
    m.style.display='flex';
  }
  function closeModal(){ document.getElementById('modal').style.display='none'; }
  function confirmAdopt(){
    document.getElementById('modalToast').style.display='block';
    setTimeout(closeModal,2800);
  }
  document.getElementById('modal').addEventListener('click',function(e){
    if(e.target===this) closeModal();
  });

  // ── Progress bar animate ──
  window.addEventListener('load',()=>{
    setTimeout(()=>{ document.getElementById('progressFill').style.width='68%'; },400);
  });