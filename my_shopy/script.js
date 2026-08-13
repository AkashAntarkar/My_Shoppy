document.getElementById('checkout-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission
    
    // You can add your logic here for handling form submission, like sending data to a server
    // For this example, let's just log the form data to the console
    
    const formData = new FormData(event.target);
    const formObject = {};
    
    formData.forEach((value, key) => {
      formObject[key] = value;
    });
    
    console.log(formObject);
    setTimeout(function() {
        window.location.href = 'success.html'; // Redirect to the success page
      }, 2000); 
  });
  