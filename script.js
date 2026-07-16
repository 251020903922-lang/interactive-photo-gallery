function upDate(previewPic){

    console.log("Mouse Over");
    console.log("Alt:", previewPic.alt);
    console.log("Source:", previewPic.src);

    let imageDiv = document.getElementById("image");

    imageDiv.innerHTML = previewPic.alt;

    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo(){

    console.log("Mouse Out");

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('')";

    imageDiv.innerHTML = "Di chuột qua hình ảnh bên dưới để hiển thị tại đây.";
}