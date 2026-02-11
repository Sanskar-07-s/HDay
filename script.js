// Hug Day Lines
let lines = [
  "Sakshi, can I hug you ? 🤗💖",
  "A hug from you can fix everything 🥺",
  "Will you accept my virtual hug? 💗"
];

let index = 0;

// Start Hug
function startHug(){
  document.getElementById("popup1").classList.remove("show");
  document.getElementById("hugBox").classList.add("show");
  showLine();
}

// Typing Effect
function showLine(){
  const text = lines[index];
  const hugText = document.getElementById("hugText");
  hugText.innerHTML = "";
  let i = 0;

  const typing = setInterval(()=>{
    if(i < text.length){
      hugText.innerHTML += text[i] === " " ? "&nbsp;" : text[i];
      i++;
    } else {
      clearInterval(typing);
    }
  }, 50);
}

// YES Button
function hugYes(){
  index++;
  if(index < lines.length){
    showLine();
  } else {
    document.getElementById("hugBox").classList.remove("show");
    document.getElementById("finalBox").classList.add("show");
    hugAnimation();
  }
}

// NO Button
function hugNo1(){
  alert("Whyyy i want to hug you 🥺");

}

// Hug Animation
function hugAnimation(){
  for(let i=0;i<40;i++){
    setTimeout(()=>{
      let h = document.createElement("div");
      h.innerText = ["🤗","💖","💗","🥺"].sort(()=>0.5-Math.random())[0];
      h.className = "heart";
      h.style.left = Math.random()*100 + "vw";
      h.style.fontSize = (Math.random()*30+20)+"px";
      document.body.appendChild(h);
      setTimeout(()=>h.remove(),4000);
    }, i*100);
  }
}


// Floating hugs continuously
setInterval(()=>{
  let h = document.createElement("div");
  h.innerText = ["🤗","💖","💗"][Math.floor(Math.random()*3)];
  h.className = "heart";
  h.style.left = Math.random()*100 + "vw";
  h.style.fontSize = (Math.random()*20+15)+"px";
  document.body.appendChild(h);
  setTimeout(()=>h.remove(),5000);
}, 600);
