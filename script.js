document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");

    if(form){
        form.addEventListener("submit", (e)=>{
            e.preventDefault();

            let name = document.getElementById("name").value;
            let email = document.getElementById("email").value;
            let message = document.getElementById("message").value;

            if(!name || !email || !message){
                alert("Please fill all fields!");
            } else {
                alert("Message Sent Successfully!");
                form.reset();
            }
        });
    }
});