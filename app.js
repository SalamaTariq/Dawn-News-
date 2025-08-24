function clickhere(){
    document.getElementById("picContainer").className ="hidden"
}





let readMore=document.getElementById('readMore');
let extraPara=document.getElementById('extraPara');
readMore.onclick = ()=>{
    if(extraPara.style.display==="none"){
        extraPara.style.display="inline";
        readMore.textContent="Read Less"
    }
    else{
     extraPara.style.display="none";
        readMore.textContent="Read More"   
    }
}



let readM=document.getElementById('readM');
let extraText=document.getElementById('extraText');
readM.onclick = ()=>{
    if(extraText.style.display==="none"){
        extraText.style.display="inline";
        readM.textContent="Read Less"
    }
    else{
     extraText.style.display="none";
       readM.textContent="Read More"   
    }
}


let reMo=document.getElementById('reMo');
let extraLine=document.getElementById('extraLine');
reMo.onclick = ()=>{
    if(extraLine.style.display==="none"){
        extraLine.style.display="inline";
        reMo.textContent="Read Less"
    }
    else{
     extraLine.style.display="none";
        reMo.textContent="Read More"   
    }
}



let read=document.getElementById('read');
let extraWord=document.getElementById('extraWord');
read.onclick = ()=>{
    if(extraWord.style.display==="none"){
        extraWord.style.display="inline";
        read.textContent="Read Less"
    }
    else{
     extraWord.style.display="none";
        read.textContent="Read More"   
    }
}