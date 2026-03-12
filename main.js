async function loadCards() {
    const res = await fetch('data.json');
    const extensions = await res.json();
    console.log(extensions)
    const container = document.querySelector(".cards")

    extensions.forEach(ext => {
        const card = document.createElement('div');
        card.classList.add('card')
        card.innerHTML=`
        <div class="card__body">
            <div class="card__img">
                <img src="${ext.logo}" alt="logo ${ext.name}"/>
            </div>
            <div class="card__text">
                <h3>${ext.name}</h3>
                <p>${ext.description}<p>
            </div>            
        </div>
        <div class="card__footer">
            <button class="card__remove"> Remove </button>
            <label class="switch">
                <input type="checkbox" ${ext.isActive ? "checked" : ''}>
                <span class="slider"></span>
            </label>
        </div>
        
        `
        container.appendChild(card);
    });

}

loadCards();