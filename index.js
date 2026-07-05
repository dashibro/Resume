//Home button
document.querySelector(".home").addEventListener("click",() =>{
    window.location.href = "index.html";
});

//Contacts button
document.querySelector(".Contacts").addEventListener("click",() =>{
    window.location.href = "Contacts.html";
});

//Download button
document.querySelector(".download2").addEventListener("click",()=>{
    const link = document.createElement("a");
    link.href = "Shubh Resume.pdf";
    link.download = "shubh-resume.pdf";
    link.click();
});

//Scroll button
 document.querySelector(".download-button").addEventListener("click", ()=>{
    window.scrollTo({
      top: document.body.scrollHeight, behavior: "smooth"             
    });
  });