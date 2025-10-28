
// Envio de formulário (mock) — substitua pela sua integração (Formspree/GetForm/Netlify Forms)
function submitForm(e){
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  console.log('Contato XConcept', data);
  alert('Obrigado! Recebemos sua mensagem e retornaremos em breve.');
  e.target.reset();
}
