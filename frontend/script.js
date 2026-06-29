console.log("SCRIPT LOADED"); 

document.addEventListener("DOMContentLoaded", () => { 
  const form = document.getElementById("contactForm"); 
  if (!form) { 
    console.log("FORM NOT FOUND"); 
    return; 
  } 
  form.addEventListener("submit", (e) => { 
    e.preventDefault(); 
    console.log("FORM SUBMITTED"); 
    fetch("http://127.0.0.1:3000/contact", { 
      method: "POST", 
      headers: { 
        "Content-Type": "application/json" 
      }, 
      body: JSON.stringify({ 
        name: document.getElementById("name").value, 
        email: document.getElementById("email").value, 
        message: document.getElementById("message").value 
      }) 
    }) 
    .then(res => res.json()) 
    .then(data => { 
      console.log("RESPONSE:", data); 
      if (data.success) { 
        alert("Message Sent Successfully 🚀"); 
      } else { 
        alert("Failed to send message ❌"); 
      } 
    }) 
    .catch(err => { 
      console.log("FETCH ERROR:", err); 
      alert("Server not reachable"); 
    }); 
  }); 
});