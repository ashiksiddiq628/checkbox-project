let text = document.getElementById("text")
      let ischeckboxes = document.querySelectorAll("input[type = checkbox ]")
      let btn = document.getElementById("resetbtn")
      ischeckboxes.forEach(cb => {
        cb.addEventListener("change",()=>{
          let style = cb.dataset.style
          let value = cb.dataset.type
          if(cb.checked){
            text.style[style]=value
          }
          else{
            text.style[style]="unset"
          }
        })
      });
      btn.addEventListener("click",()=>{
        ischeckboxes.forEach(c => c.checked = false)
        text.style.fontWeight="unset"
        text.style.fontStyle="unset"
        text.style.textDecoration="unset"
        text.style.color="unset"
      })