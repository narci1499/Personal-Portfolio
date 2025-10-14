function toggleMenu(){
    var menuToggle = document.querySelector('.toggle');
    var menu = document.querySelector('.menu');
    menuToggle.classList.toggle('active')
    menu.classList.toggle('active')
}

const sr = ScrollReveal({
    origin: 'top',
    distance: '85px',
    duration: 2000,
    reset: true
})

sr.reveal('.hometext', {})
sr.reveal('homeimg', {delay:300})

sr.reveal('.aboutimg', {})
sr.reveal('heading', {})
sr.reveal('abouttext', {delay:300})

sr.reveal('servicescontent', {})

sr.reveal('.worktext', {})
sr.reveal('workimg', {delay:300})

sr.reveal('.forminput', {})
sr.reveal('.formtextarea', {})



