$(document).ready(function(){

    let time = $("#time").val();
    let local = $("#local").val();
    let ano = $("#ano").val();
    let superbowls = $("#quant").val();
    let conferencia = $("#conferencia").val();
    let logo = $("#logo").val();

    $("#salvar").click(function(){
        $("#container").append('<div id="resultado"></div>');
    })

});