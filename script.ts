// Bron: MDN Web Docs - querySelectorAll, addEventListener, alert
// https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll
// Zelf geschreven met assistentie van ai
// alle knoppen ophalen die "Bekijk project" zijn
    const projectKnoppen = document.querySelectorAll<HTMLButtonElement>('.project-btn');

    projectKnoppen.forEach(function (knop) {
    knop.addEventListener('click', function () {
        const projectNaam = knop.getAttribute('data-project');
        alert('Je bekijkt ' + projectNaam);
        console.log('Je bekijkt ' + projectNaam);
    });
    });