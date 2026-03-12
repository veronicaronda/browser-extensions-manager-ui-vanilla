async function loadCards() {
    const res = await fetch('data.json');
    const extensions =  res.json;

    const container = document.querySelector(".cards")

    extensions.array.forEach(ext => {
        const card = document.createElement('div');
        card.classList.add('card')
        card.innerHTML=`
        <h3>${card.name}<h3>
        <p>${card.description}<p>
        `
        
    });

}