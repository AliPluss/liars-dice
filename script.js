document.getElementById('rollBtn').addEventListener('click', () => {

    const diceCount = parseInt(document.getElementById('diceCount').value)

    let total = 0;
    let resultsHTML = ''

    for (let i = 0; i < diceCount; i++) {
        const roll = Math.floor(Math.random() * 6) + 1;
        total += roll
        resultsHTML += `🎲 Terning ${i + 1} :  ${roll}`

    }

    document.getElementById('diceResult').innerHTML = resultsHTML
    document.getElementById('total').innerHTML = `Totalverdi: ${total}`
})
