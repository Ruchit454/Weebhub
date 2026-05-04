function showTab(tabId) {
    const tabs = document.querySelectorAll('.tab-content');
    const buttons = document.querySelectorAll('.tab-button');
  
    tabs.forEach(tab => tab.style.display = 'none');
    buttons.forEach(btn => btn.classList.remove('active'));
  
    document.getElementById(tabId).style.display = 'flex';
    document.querySelector(`.tab-button[onclick="showTab('${tabId}')"]`).classList.add('active');
  }
  
  async function fetchAnimeImage(title) {
    const res = await fetch(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(title)}&limit=1`);
    const data = await res.json();
    return data?.data?.[0]?.images?.jpg?.image_url || '';
  }
  
  async function addAnime() {
    const title = document.getElementById('animeTitle').value;
    const status = document.getElementById('animeStatus').value;
    if (!title) return;
  
    const imgUrl = await fetchAnimeImage(title);
  
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${imgUrl}" alt="${title}">
      <p>${title}</p>
    `;
    document.getElementById(status).appendChild(card);
  
    document.getElementById('animeTitle').value = '';
  }
  