function qrgenerator(){
    let text= document.getElementById("text").value;
    if(!text){
        swal({
            title:'Error',
            text:' text or URL empty',
            icon:'error',
    })
        return;
    }
  let qr='https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' + encodeURIComponent(text);
  document.getElementById("codebox").innerHTML = "<img src='"+ qr +"'>";

}

