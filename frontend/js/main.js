function lähetä_viesti(saatuarvo = window.location.href) {
    $.ajax({
        url: '/viestikanava', type: 'POST', contentType: 'application/json',
        data: JSON.stringify({'lähetysarvo': saatuarvo}),
        success: function (response) {
            document.getElementById('vastausjuttu').innerHTML = response.result;
            console.log(response);
            return response.result;
        },
        error: function (error) {
            console.log(error);
        }
    });
}
lähetä_viesti();
document.addEventListener('click', () => {
  const äänet_html = document.querySelectorAll('audio');
  äänet_html.forEach((ääni) => {ääni.play();});});
