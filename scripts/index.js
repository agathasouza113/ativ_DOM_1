const caixaMagica = document.querySelector('#caixa-magica');
const titulo = document.querySelector('#titulo');
const principal = document.querySelector('#principal');

//# -> id
//. -> classe

window.addEventListener('keydown', () => {
    if(event.key == 'r'){
        caixaMagica.style.backgroundColor = "#fb4242";
        principal.style.color = "#fb4242"
    }

    if(event.key == "m"){
        caixaMagica.style.backgroundColor = "#9247f5"
        principal.style.color = "#9247f5"
    }

    if(event.key == 'b'){
        caixaMagica.style.backgroundColor ="#51a9fb";
        principal.style.color = "#51a9fb"
    }

    if(event.key == 'g'){
        caixaMagica.style.backgroundColor ="#80f768";
        principal.style.color = "#80f768"
    }

    if(event.key == 'Backspace'){
        titulo.innerHTML = "";
    }

    else{
        titulo.innerText = 'Tecla ' + event.key;
    }
    
    let larguraAtual = caixaMagica.style.width = caixaMagica.offsetWidth;
    let alturaAtual = caixaMagica.style.height = caixaMagica.offsetHeight;

    if(event.key == 'Enter'){
        caixaMagica.style.width = (larguraAtual + 10) + 'px';
        caixaMagica.style.height = (alturaAtual + 10) + 'px';
    }

    if(event.key == 'Shift'){
        caixaMagica.style.width = (larguraAtual - 10) + 'px';
        caixaMagica.style.height = (alturaAtual - 10) + 'px';
    }
});