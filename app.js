let display = document.getElementById('display');
setInterval(() => {let time = new Date().toLocaleTimeString();
    display.textContent = time;
    
}, 1000);