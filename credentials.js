fetch("data/credentials.json").then(r=>r.json()).then(items=>{
const grid=document.getElementById("credentials-grid");
grid.innerHTML=items.map(x=>`<article class="credential"><div class="certificate-holder"><img src="${x.image}" alt="${x.title}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="image-fallback"><span>ADD CERTIFICATE IMAGE</span><small>${x.image}</small></div></div><p class="credential-type">${x.type} · ${x.year}</p><h3>${x.title}</h3><p>${x.issuer}</p></article>`).join("");
}).catch(console.error);