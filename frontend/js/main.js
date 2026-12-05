function lähetä_viesti(saatuarvo = window.location.href) {
    $.ajax({
        url: '/viestikanava', type: 'POST', contentType: 'application/json',
        data: JSON.stringify({'lähetysarvo': saatuarvo}),
        success: function (response) {
            if (response.result.length > 5) {
                if (response.result.slice(0, 5) == "MENE_") {
                    window.location.href = response.result.slice(5);
                };
            }

            try {
                document.getElementById('vastausjuttu').innerHTML = response.result;
            }
            catch {
                
            }
            console.log("losodaoaisudfhdfsauhudsfhudsfjds " + response.result);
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
