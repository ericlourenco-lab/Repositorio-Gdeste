//Area para responsividade Oque fazemos

const cardsInfo1 = document.querySelector(".cards-info-1");
const buttonsNavigate1 = document.querySelectorAll(".button-navigate-1");

let buttonLeft1 = buttonsNavigate1[0];
let buttonRight1 = buttonsNavigate1[1];

buttonRight1.addEventListener("click", ()=>{
    cardsInfo1.scrollLeft += 330;
})

buttonLeft1.addEventListener("click", ()=>{
    cardsInfo1.scrollLeft -= 330;
})

//Area para responsividade Institucional

const cardsInfo2 = document.querySelector(".cards-info-2");
const buttonsNavigate2 = document.querySelectorAll(".button-navigate-2");

let buttonLeft2 = buttonsNavigate2[0];
let buttonRight2 = buttonsNavigate2[1];

buttonRight2.addEventListener("click", ()=>{
    cardsInfo2.scrollLeft += 330;
})

buttonLeft2.addEventListener("click", ()=>{
    cardsInfo2.scrollLeft -= 330;
})

//função para abrir seção de membros

let buttonEquipe = document.querySelectorAll("#equipe");
let divPrincipal = document.querySelector("#EQUIPES");
let divEquipes = document.querySelector("#div-equipes");
let listMembersGeral = document.querySelectorAll('#list-members')
let setaMembrosGeral = document.querySelectorAll("#seta-equipes")

buttonEquipe.forEach((sectionAbrir) => {
    sectionAbrir.addEventListener("click", (section)=>{
        let setaMembros = section.currentTarget.querySelector("#seta-equipes");
        let listMembers = section.currentTarget.querySelector("#list-members");

        if(sectionAbrir.className == "equipe"){
            
            //Funções individuais

            //Abrir cada seção

            buttonEquipe.forEach((sectionsFechar) =>{
                sectionsFechar.className = "equipe";
            })

            //Girar as setas e indicar a seção aberta

            setaMembrosGeral.forEach((setaGeralFechar) => {
                setaGeralFechar.className = "seta-equipes";
            })

            //Fechar cada seção

            listMembersGeral.forEach((listMembersClose) => {
                listMembersClose.className = "list-members";
            })
            
            sectionAbrir.className = "equipe-active";
            divPrincipal.className = "EQUIPES-ACTIVE";
            divEquipes.className = "div-equipes-active";
            setaMembros.className = "seta-equipes-active";
            listMembers.className = "list-members-active";
            
        }
        else if(sectionAbrir.className == "equipe-active"){
            sectionAbrir.className = "equipe";
            divPrincipal.className = "EQUIPES";
            divEquipes.className = "div-equipes";
            setaMembros.className = "seta-equipes";
            listMembers.className = "list-members";
        }
    
    })
})

let buttonVerMais = document.querySelector("#button-ver-mais");
let buttonFechar = document.querySelector("#button-fechar");
let overlay = document.querySelector("#overlay");
let popUp = document.querySelector("#pop-up-historia");
let body = document.getElementsByTagName("body")[0];

//Função para abrir o pop-up de História

buttonVerMais.addEventListener("click", ()=>{
    overlay.className = "overlay-active";
    popUp.className = "pop-up-historia-active";
    body.style.overflow = "hidden";
})

//Função para fechar pop-up de história

buttonFechar.addEventListener("click", ()=>{
    overlay.className = "overlay";
    popUp.className = "pop-up-historia";
    body.style.overflow = "auto";
})
