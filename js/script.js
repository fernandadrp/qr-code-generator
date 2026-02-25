const container = document.querySelector(".container");
const qrCodeBtn = document.querySelector("#qr-form button");

const qrCodeInput = document.querySelector("#qr-form input");

const qrCodeImg = document.querySelector("#qr-code img");

//Função

//Gerar QR Code
function generateQrCode() {
  const qrCodeInputValue = qrCodeInput.value; // Pega o valor digitado no input
  if (!qrCodeInputValue) return; // Se o input estiver vazio, encerra a função

  qrCodeBtn.innerText = "Gerando código..."; // Altera o texto do botão enquanto o QR code é gerado

  qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrCodeInputValue}`; // Define a URL da imagem do QR code, usando uma API pública

  // Quando a imagem for carregada, ativa o container e atualiza o botão
  qrCodeImg.addEventListener("load", () => {
    container.classList.add("active");
    qrCodeBtn.innerText = "Código criado!";
  });
}

//Eventos

// Adiciona um evento de clique no botão para gerar o QR code
qrCodeBtn.addEventListener("click", () => {
  generateQrCode();
});

// Adiciona um evento de tecla pressionada no input
qrCodeInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    // Se a tecla pressionada for Enter, chama a função para gerar o QR code
    generateQrCode();
  }
});

//Limpar área do QR Code
// Adiciona um evento para limpar o QR code se o input estiver vazio
qrCodeInput.addEventListener("keyup", () => {
  if (!qrCodeInput.value) {
    container.classList.remove("active"); // Remove a classe 'active' do container
    qrCodeBtn.innerText = "Gerar QR Code"; // Restaura o texto original do botão
  }
});
