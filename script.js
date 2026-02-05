function addCommentGeneric(button) {
  const container = button.parentElement;
  const input = container.querySelector(".commentInput");
  const commentsSection = container.querySelector(".commentsSection");

  const commentText = input.value.trim();
  if (commentText === "") {
    alert("Please write your opinion before submitting!");
    return;
  }

  const newComment = document.createElement("p");
  newComment.textContent = commentText;
  newComment.style.opacity = 0;
  commentsSection.appendChild(newComment);

  setTimeout(() => {
    newComment.style.transition = "opacity 0.5s";
    newComment.style.opacity = 1;
  }, 10);

  input.value = "";
}

function addCommentWithThank(button) {
  addCommentGeneric(button); 
  const thankBox = document.getElementById("thankBox");
  thankBox.style.display = "block";

  for(let i=0;i<100;i++){
    const confetti = document.createElement("div");
    confetti.style.position="fixed";
    confetti.style.width="8px";
    confetti.style.height="8px";
    confetti.style.backgroundColor=`hsl(${Math.random()*360},100%,50%)`;
    confetti.style.top="0px";
    confetti.style.left=Math.random()*window.innerWidth+"px";
    confetti.style.opacity=1;
    confetti.style.zIndex=30000;
    document.body.appendChild(confetti);

    const fall = confetti.animate([
      {transform: `translateY(0px) rotate(0deg)`},
      {transform: `translateY(${window.innerHeight}px) rotate(${Math.random()*720}deg)`}
    ], {duration:2000+Math.random()*2000, iterations:1, easing:"ease-out"});

    fall.onfinish=()=>{confetti.remove();}
  }

  setTimeout(()=>{thankBox.style.display="none";},10000);
}
window.addEventListener("load", function() {
  const boxTitle = document.querySelector(".page-box h2");
  if(boxTitle && boxTitle.textContent.includes("Great, you've arrived")) {
    for(let i=0;i<50;i++){
      const confetti = document.createElement("div");
      confetti.style.position="fixed";
      confetti.style.width="6px";
      confetti.style.height="6px";
      confetti.style.backgroundColor=`hsl(${Math.random()*360},100%,50%)`;
      confetti.style.top="0px";
      confetti.style.left=Math.random()*window.innerWidth+"px";
      confetti.style.opacity=1;
      confetti.style.zIndex=30000;
      document.body.appendChild(confetti);

      const fall = confetti.animate([
        {transform: `translateY(0px) rotate(0deg)`},
        {transform: `translateY(${window.innerHeight}px) rotate(${Math.random()*720}deg)`}
      ], {duration:1000+Math.random()*1000, iterations:1, easing:"ease-out"});

      fall.onfinish=()=>{confetti.remove();}
    }
  }
});
