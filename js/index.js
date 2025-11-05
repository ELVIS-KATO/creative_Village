
// // const form = document.querySelector("form");
// const Form = document.getElementById("form");
// const fullName = document.getElementById("fullname");
// const email = document.getElementById("email");
// const message = document.getElementById("message");

// function sendEmail() {
//     const Message = `Full Name: ${fullName.value} <br>
//                      Email: ${email.value} <br
//                      Message:${message.value}`;
//     Email.send({
//         Host : "s1.maildns.net",
//         Username : "elikats59@gmail.com",
//         Password : "86D2C6F600AEC52A474F008CC4695512B767",
//         To : 'elikats59@gmail.com',
//         From : fullName.value,
//         Subject : "Am here for Buisness",
//         Body : Message
//     }).then(
//         message => {
//             if (message == "ok") {
//                 console.log("sucess!");
//                 Swal.fire({
//                     title: "SUCCESS!!",
//                     text: "Message has been sent sucessfully!",
//                     icon: "success"
//                   });
//             } else {
//                 console.log("failed!");
//                 Swal.fire({
//                   icon: "error",
//                   title: "Oops...",
//                   text: "Something went wrong!",
//                   footer: '<a> Hope thats not my problem!</a>'
//                 });
//             }
//         }
//     );
// }

// Form.addEventListener("submit", (e) =>{
//     e.preventDefault();
//     sendEmail();
// })

// document.addEventListener('DOMContentLoaded', function() {
//     const form = document.getElementById('form');
//     const fullName = document.getElementById('fullname');
//     const email = document.getElementById('email');
//     const message = document.getElementById('message');

//     form.addEventListener("submit", (e) => {
//         e.preventDefault();
//         if (!fullName.value || !email.value || !message.value) {
//             alert("Please fill in all fields.");
//             return;
//         }
//         alert(`Message Sent! \nName: ${fullName.value} \nEmail: ${email.value} \nMessage: ${message.value}`);
//         form.reset();
//     });
// });

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('form');
    const fullName = document.getElementById('fullname');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    function sendEmail() {
        const Message = `Full Name: ${fullName.value} <br>
                         Email: ${email.value} <br>
                         Message: ${message.value}`;
        Email.send({
            Host: "s1.maildns.net",
            Username: "elikats59@gmail.com",
            Password: "86D2C6F600AEC52A474F008CC4695512B767",
            To: 'katoelvis23@gmail.com',
            From: fullName.value,
            Subject: "Am here for Buisness",
            Body: Message
        }).then(
            message => {
                if (message == "ok") {
                    console.log("success!");
                    Swal.fire({
                        title: "SUCCESS!!",
                        text: "Message has been sent successfully!",
                        icon: "success"
                    });
                } else {
                    console.log("failed!");
                    Swal.fire({
                        icon: "error",
                        title: "Oops...",
                        text: "Something went wrong!",
                        footer: '<a> Hope that’s not my problem!</a>'
                    });
                }
            }
        );
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent the default form submission

        // Validate form fields
        if (!fullName.value.trim() || !email.value.trim() || !message.value.trim()) {
            alert("Please fill in all fields.");
            return;
        }

        sendEmail(); // Call the sendEmail function after validation
        
        // Reset the form fields
        form.reset();
    });
});