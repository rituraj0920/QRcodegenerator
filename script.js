let qrtext= document.getElementById("qrtext");
const sizes=document.getElementById("sizes");
const generatebtn=document.getElementById("generate");
const downloadbtn = document.getElementById("download");
const qrcontainer= document.querySelector(".qrbody");

let size=sizes.value;


//size option
sizes.addEventListener("change",(e)=>{
   size=e.target.value;
   isEmptyInput();
})

//download option
downloadbtn.addEventListener("click",()=>{
    animation(downloadbtn);
     let img = document.querySelector(".qrbody img");

     if(img !== null){
        let imgAtrr=img.getAttribute("src");
        downloadbtn.setAttribute("href",imgAtrr);
     }else{
          downloadbtn.setAttribute("href",`${document.querySelector("canvas").toDataURL()}`);
     }
})

//generate code option
function generateQrcode(){
    qrcontainer.innerHTML="";
    new QRCode(qrcontainer,{
    text: qrtext.value ,
    width: size,
    height: size,
    colorDark : "#f5faf5ff",
    colorLight : "#68875a",
    correctLevel : QRCode.CorrectLevel.H
    });
};

//check input
function isEmptyInput(){
     if(qrtext.value.length>0){
            generateQrcode();  
    }else{
   
    }
}

//click on generate
generatebtn.addEventListener("click" ,(e) =>{
    animation(generatebtn);
    e.preventDefault();
    isEmptyInput();
});

//animation on click
function animation(btnname){
 btnname.classList.remove("animate");
 void btnname.offsetWidth;
 btnname.classList.add("animate");

}