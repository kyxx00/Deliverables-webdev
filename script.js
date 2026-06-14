"use strict";
// alle knoppen ophalen die "Bekijk project" zijn
var projectKnoppen = document.querySelectorAll('.project-btn');
projectKnoppen.forEach(function (knop) {
    knop.addEventListener('click', function () {
        var projectNaam = knop.getAttribute('data-project');
        alert('Je bekijkt ' + projectNaam);
        console.log('Je bekijkt ' + projectNaam);
    });
});