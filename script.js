/**
 * Responsividade da nav bar
 */
class MobileNavbar{
    constructor(mobileMenu, navList, navLinks){
        this.mobileMenu = document.querySelector(mobileMenu);
        this.navList = document.querySelector(navList);
        this.navLinks = document.querySelector(navLinks);
        this.activeClass = "active";
        this.handleClick = this.handleClick.bind(this);
    }

    handleClick(){
        this.navList.classList.toggle(this.activeClass);
        this.mobileMenu.classList.toggle(this.activeClass);
    }

    addClickEvent(){
        this.mobileMenu.addEventListener('click', this.handleClick);
    }

    init(){
        if(this.mobileMenu){
            this.addClickEvent();
        }
        return this;
    }
}
const mobileNavbar = new MobileNavbar(
    ".mobile-menu",
    ".nav-list",
    ".nav-list li",
);
mobileNavbar.init();

/**
 * Carrossel de imagens dos projetos
 */
    const slider = document.querySelectorAll('.slider'); 
    const btnPrev = document.querySelector('.prev-button');
    const btnNext = document.querySelector('.next-button');
    const projetos_texto = document.querySelector('.projetos-texto')

if (slider.length > 0 && btnPrev && btnNext && projetos_texto){

let currentSlide = 0;

const textos = [
    "Realizamos feiras de adoção e acompanhamos todo o processo, garantindo que cada cão e gato encontre um lar seguro e amoroso. Orientamos sobre cuidados, vacinação, castração e adaptação do animal ao novo ambiente.",
    "Promovemos palestras em escolas, empresas e comunidades para ensinar sobre guarda responsável, importância da castração, prevenção de maus-tratos e direitos dos animais, ajudando a construir uma sociedade mais empática e consciente."
]

function hidesSlider() {
    slider.forEach(item => item.classList.remove('on'))
}

function showSlider() {
    slider[currentSlide].classList.add('on');
    projetos_texto.textContent = textos[currentSlide];
}

function nextSlider() {
    hidesSlider()
    if(currentSlide === slider.length -1){
        currentSlide = 0
    } else {
        currentSlide++
    }
    showSlider();
}

function prevSlider() {
    hidesSlider()
    if(currentSlide === 0){
        currentSlide = slider.length -1
    } else {
        currentSlide--
    }
    showSlider();
}

    btnNext.addEventListener('click', nextSlider);
    btnPrev.addEventListener('click', prevSlider);

    showSlider();

    setInterval(nextSlider, 7000);
}

/**
 * Recebimento de informações do form com localStorage
 */
const submit = document.querySelector('#submitbtn'); 

if (submit) {
    submit.addEventListener('click', function(event) {
        event.preventDefault(); 
    
        const firstname = document.querySelector('#firstname_id').value;
        const secondname = document.querySelector('#secondname_id').value;
        const email = document.querySelector('#email_id').value;
        const cpf = document.querySelector('#cpf_id').value;
        const tell = document.querySelector('#telefone_id').value;
        const dataNasc = document.querySelector('#data-nasc_id').value;
        const cep = document.querySelector('#cep_id').value;
        const endereco = document.querySelector('#endereco_id').value;
        const cidade = document.querySelector('#cidade_id').value;
        const estado = document.querySelector('#estado_id').value;
        const password = document.querySelector('#password_id').value;
        const confirm_password = document.querySelector('#confirm-password_id').value;

        const newUser = {
            firstname: firstname,
            secondname: secondname,
            email: email,
            cpf: cpf,
            tell: tell,
            dataNasc: dataNasc,
            cep: cep,
            endereco: endereco,
            cidade: cidade,
            estado: estado,
            password: password 
        };

        const storedUsers = localStorage.getItem('users_ls'); 
        
        let users = storedUsers ? JSON.parse(storedUsers) : [];

        users.push(newUser);

        localStorage.setItem('users_ls', JSON.stringify(users)); 

        const tipo = localStorage.getItem("login_tipo");

        if (tipo === "voluntario") {
            window.location.href = 'voluntario.html'; 
        } else if (tipo === "gestor") {
            window.location.href = 'gestor-dashboard.html';
        }
  });
}

/**
 * Parte de login - compara os dados(email e senha)
 */
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.querySelector('#loginForm'); 
    const emailInput = document.querySelector('#email_id');
    const passwordInput = document.querySelector('#password_id');
    const loginError = document.querySelector('#loginError');

    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault(); 

            const enteredEmail = emailInput.value;
            const enteredPassword = passwordInput.value;

            const storedUsersString = localStorage.getItem('users_ls');
            
            const users = storedUsersString ? JSON.parse(storedUsersString) : [];

            loginError.style.display = 'none';

            if (users.length === 0) {
                loginError.textContent = 'Nenhum cadastro encontrado. Cadastre-se primeiro.';
                loginError.style.display = 'block';
                return;
            }

            const foundUser = users.find(user => 
                user.email === enteredEmail && user.password === enteredPassword
            );

            if (foundUser) {
              const firstName_nav = foundUser.firstname;
              localStorage.setItem('firstname_id', firstName_nav);
              

            const tipo = localStorage.getItem("login_tipo");

            if (tipo === "voluntario") {
                window.location.href = 'voluntario.html';
            } else if (tipo === "gestor") {
                window.location.href = 'gestor-dashboard.html';
            }    

            } else {
                loginError.textContent = 'Email ou senha incorretos.';
                loginError.style.display = 'block';
            }
        });
    }
});

/**
 * Chama o primeiro nome do usuário e mostra na navbar quando esta logado (somente na area de projetos quando logado)
 */
document.addEventListener("DOMContentLoaded", function () {
    const storedUsers = localStorage.getItem('users_ls');

    if (storedUsers) {
        const users = JSON.parse(storedUsers);

        const lastUser = users[users.length - 1];

        const ul = document.getElementById('name_user');

        const li = document.createElement('li');
        li.textContent = `Olá, ${lastUser.firstname}!`;
        li.style.color = "white";
        li.style.fontSize = "1.5rem";

        ul.appendChild(li);
    }
});

/**
 * Parte de registro dos voluntarios para cada projeto e contador de registrados para visualização do gestor
 */

document.addEventListener("DOMContentLoaded", () => {

  const emailUser = localStorage.getItem("email_ls") || localStorage.getItem("currentUser");

  const buttonIds = ["btn1_voluntario", "btn2_voluntario"];

  const registros = JSON.parse(localStorage.getItem("registros_botoes")) || {};
  const totalUsers = JSON.parse(localStorage.getItem("total_usuarios_registrados")) || [];

  function salvarRegistros() {
    localStorage.setItem("registros_botoes", JSON.stringify(registros));
  }

  function salvarTotalUsers() {
    localStorage.setItem("total_usuarios_registrados", JSON.stringify(totalUsers));
  }

  function aplicarEstiloRegistrado(btn) {
    btn.style.setProperty("background-color", "#28a745", "important");
    btn.style.setProperty("color", "#ffffff", "important");
    btn.style.setProperty("border-color", "#1e7e34", "important");
    btn.style.setProperty("cursor", "pointer", "important");
    btn.style.setProperty("opacity", "0.95", "important");
  }

  function removerEstiloRegistrado(btn) {
    btn.style.removeProperty("background-color");
    btn.style.removeProperty("color");
    btn.style.removeProperty("border-color");
    btn.style.removeProperty("cursor");
    btn.style.removeProperty("opacity");
  }

  function totalBotoesMarcados(email) {
    if (!registros[email]) return 0;
    return Object.values(registros[email]).filter(v => v === true).length;
  }

  function garantirEstruturaEmail(email) {
    if (!registros[email]) {
      registros[email] = {};
      buttonIds.forEach(id => registros[email][id] = false);
      salvarRegistros();
    }
  }

  function atualizarEstadoBotoes() {
    garantirEstruturaEmail(emailUser);

    buttonIds.forEach(id => {
      const btn = document.getElementById(id);
      if (!btn) return;

      if (!btn.getAttribute("data-original")) {
        btn.setAttribute("data-original", btn.textContent);
      }

      if (registros[emailUser][id]) {
        btn.textContent = "Registrado";
        aplicarEstiloRegistrado(btn);
      } else {
        btn.textContent = btn.getAttribute("data-original");
        removerEstiloRegistrado(btn);
      }
    });
  }


  function atualizarContadoresIndividuais() {
    buttonIds.forEach(id => {
      const span = document.getElementById("cont_" + id);
      if (span) {
        span.textContent = registros[emailUser][id] ? 1 : 0;
      }
    });
  }


  function toggleRegistro(id, evt) {
    if (evt) evt.preventDefault();

    garantirEstruturaEmail(emailUser);

    const btn = document.getElementById(id);
    if (!btn) return;

    const estavaMarcado = registros[emailUser][id];

    if (estavaMarcado) {
      registros[emailUser][id] = false;
      salvarRegistros();

      btn.textContent = btn.getAttribute("data-original");
      removerEstiloRegistrado(btn);

      if (totalBotoesMarcados(emailUser) === 0) {
        const index = totalUsers.indexOf(emailUser);
        if (index !== -1) {
          totalUsers.splice(index, 1);
          salvarTotalUsers();
        }
      }
    } else {
      registros[emailUser][id] = true;
      salvarRegistros();

      btn.textContent = "Registrado";
      aplicarEstiloRegistrado(btn);

      if (!totalUsers.includes(emailUser)) {
        totalUsers.push(emailUser);
        salvarTotalUsers();
      }
    }

    atualizarContadoresIndividuais();
  }

  buttonIds.forEach(id => {
    const btnOriginal = document.getElementById(id);
    if (!btnOriginal) return;
    btnOriginal.replaceWith(btnOriginal.cloneNode(true));
  });

  buttonIds.forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", (e) => toggleRegistro(id, e));
  });

  atualizarEstadoBotoes();
  atualizarContadoresIndividuais();

  console.log("Sistema iniciado:", emailUser);
  window.__debugRegistros = registros;
  window.__debugTotalUsers = totalUsers;
});
