$(document).ready(function(){

    $("#salvar").click(function(){

        let time = $("#time").val();
        let local = $("#local").val();
        let ano = $("#ano").val();
        let superbowls = $("#quant").val();
        let conferencia = $("#conferencia").val();
        let arquivo = $("#logo")[0].files[0];

        let duplicado = false;

        $(".resultado h3").each(function(){
            if($(this).text().toLowerCase() == time.toLowerCase()){
                duplicado = true;
            }
        });

        if(duplicado){
            alert("Este time já foi adicionado!");
            return;
        }

        let resultado = $("<div>").addClass("resultado");

        resultado.append("<h3>" + time + "</h3>");
        resultado.append("<p>Localização: " + local + "</p>");
        resultado.append("<p>Ano de Fundação: " + ano + "</p>");
        resultado.append("<p>Superbowls: " + superbowls + "</p>");
        resultado.append("<p>Conferência: " + conferencia + "</p>");
        
        resultado.attr("data-conferencia", conferencia);

        if (arquivo) {
            let imagem = $("<img>");
            imagem.attr("src", URL.createObjectURL(arquivo));
            imagem.attr("alt", "Logo do " + time);
            imagem.addClass("logo-time");

            resultado.append(imagem);
        }

        let apagar = $("<button>")
            .text("Apagar")
            .addClass("apagar");

        apagar.click(function(){
            resultado.remove();
        });

        resultado.append(apagar);

        $("#container").append(resultado);
    })

    $("#filtro").change(function(){
        let filtro = $(this).val();

    $(".resultado").each(function(){
        let conferencia = $(this).attr("data-conferencia");

        if(filtro == "Todas" || filtro == conferencia){
            $(this).show();
        } else {
            $(this).hide();
        }});

    });
    
});
