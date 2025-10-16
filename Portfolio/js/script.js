document.addEventListener('DOMContentLoaded', () => {

    // --- LÓGICA PARA O MENU MOBILE ---
    const menuIcon = document.querySelector('.menu-icon');
    const navList = document.querySelector('.nav-list');

    menuIcon.addEventListener('click', () => {
        navList.classList.toggle('active');
    });

    // Fecha o menu ao clicar em um link
    document.querySelectorAll('.nav-list li a').forEach(link => {
        link.addEventListener('click', () => {
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
            }
        });
    });

    // --- LÓGICA PARA O BOTÃO DE CONTATO ---
    const contactButton = document.getElementById('contactButton');
    contactButton.addEventListener('click', () => {
        alert('E-mail para contato: william.h.santos@aluno.senai.br');
    });

    // --- LÓGICA PARA ADICIONAR E SALVAR POSTS ---
    const addPostForm = document.getElementById('addPostForm');
    const postImageInput = document.getElementById('postImage');
    const postTextInput = document.getElementById('postText');
    const postsContainer = document.getElementById('postsContainer');

    // Carrega os posts do localStorage quando a página é iniciada
    const posts = JSON.parse(localStorage.getItem('portfolioPosts')) || [];

    // Função para renderizar (mostrar) os posts na tela
    const renderPosts = () => {
        postsContainer.innerHTML = ''; // Limpa o container antes de adicionar os posts
        posts.forEach((post, index) => {
            const postCard = document.createElement('div');
            postCard.classList.add('post-card');
            
            postCard.innerHTML = `
                <img src="${post.image}" alt="Imagem do trabalho">
                <div class="post-card-content">
                    <p>${post.text}</p>
                </div>
            `;
            postsContainer.appendChild(postCard);
        });
    };

    // Event listener para o envio do formulário
    addPostForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o recarregamento da página

        const text = postTextInput.value;
        const imageFile = postImageInput.files[0];

        if (text && imageFile) {
            const reader = new FileReader();

            reader.onload = (event) => {
                const newPost = {
                    image: event.target.result, // Converte a imagem para base64
                    text: text
                };

                posts.unshift(newPost); // Adiciona o novo post no início do array
                localStorage.setItem('portfolioPosts', JSON.stringify(posts)); // Salva no localStorage
                
                renderPosts(); // Atualiza a exibição dos posts

                // Limpa o formulário
                addPostForm.reset();
            };

            reader.readAsDataURL(imageFile);
        }
    });

    // Renderiza os posts que já estavam salvos ao carregar a página
    renderPosts();
});