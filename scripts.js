fetch('videos.json')
  .then(res => res.json())
  .then(videos => {
    const container = document.getElementById('playlist');
    videos.forEach(v => {
      const card = document.createElement('article');
      card.className = 'card animate';
      card.innerHTML = `
        <div class="video ${v.orientation}">
          <iframe src="${v.url}" allowfullscreen></iframe>
          <div class="btn-play">▶</div>
          <div class="ind-video">${v.orientation}</div>
          <div class="btn-fav">♥</div>
          <div class="btn-share">⤴</div>
        </div>
        <h3>${v.title}</h3>
        <p>${v.description}</p>
      `;
      container.appendChild(card);
    });

    const cards = document.querySelectorAll('.animate');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting) entry.target.classList.add('in-view');
      });
    }, { threshold: 0.2 });
    cards.forEach(card => observer.observe(card));
  });
   
