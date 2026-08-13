let sessionUsername = localStorage.getItem("username");
let isLoggedIn = localStorage.getItem("isLoggedIn");

document.getElementById("logged_username").innerHTML = sessionUsername;


function sessionLogout() {
    const logout_wrap = document.getElementById("user_logout_wrap");
    logout_wrap.style.display = "none";
    const login_wrap = document.getElementById("user_login_wrap");
    login_wrap.style.display = "block";
    if (isLoggedIn) {
        const logout_wrap = document.getElementById("user_logout_wrap");
        logout_wrap.style.display = "block";
        const login_wrap = document.getElementById("user_login_wrap");
        login_wrap.style.display = "none";
    }
}
sessionLogout();
console.log("isLoggedIn", isLoggedIn);
// const product = [                              //Array of object
//     {
//         id: 0,
//         image: 'image/gg-1.jpg',
//         title: 'Z Flip Foldable Mobile',
//         price: 120,
//     },
//     {
//         id: 1,
//         image: 'image/hh-2.jpg',
//         title: 'Air Pods Pro',
//         price: 60,
//     },
//     {
//         id: 2,
//         image: 'image/ee-3.jpg',
//         title: '250D DSLR Camera',
//         price: 230,
//     },
//     {
//         id: 3,
//         image: 'image/aa-1.jpg',
//         title: 'Head Phones',
//         price: 100,
//     }
// ];

var allProducts = [];
var categories = [];
const getProducts = async () => {
    const response = await fetch('http://127.0.0.1:5000/products');
    allProducts = await response.json();
    console.log("allProducts", allProducts);

    categories = [...new Set(allProducts.map((item) => { return item }))]
    let i = 0;
    document.getElementById('root').innerHTML = categories.map((item) => {
        var { image, title, price } = item;
        return (
            `<div class='box'>
        <div class='img-box'>
            <img class='images' src=${image}></img>
        </div>
    <div class='bottom'>
    <p>${title}</p>
    <h2>$ ${price}.00</h2>
            <button onclick='addtocart( ${(i++)} )'>Add to cart</button> 
            </div>
    </div>`
        )
    }).join('')

}

getProducts();



var cart = [];

function addtocart(a) {
    cart.push({ ...categories[a] });
    displaycart();
}
function delElement(a) {
    cart.splice(a, 1);
    displaycart();
}

function displaycart() {
    let j = 0, total = 0;
    document.getElementById("count").innerHTML = cart.length;
    if (cart.length == 0) {
        document.getElementById('cartItem').innerHTML = "Your cart is empty";
        document.getElementById("total").innerHTML = "$ " + 0 + ".00";
    }
    else {
        document.getElementById("cartItem").innerHTML = cart.map((items) => {
            var { image, title, price } = items;
            total = parseFloat(total) + parseFloat(price);
            document.getElementById("total").innerHTML = "$ " + total + ".00";
            return (
                `<div class='cart-item'>
                <div class='row-img'>
                    <img class='rowimg' src=${image}>
                </div>
                <p style='font-size:12px;'>${title}</p>
                <h2 style='font-size: 15px;'>$ ${price}.00</h2>
                <i class='fa-solid fa-trash' onclick='delElement(" + (j++) + ")'></i></div>`
            );
        }).join('');
    }
}
function showloginpopup() {
    const login_form = document.getElementById("login-form");
    login_form.style.display = "block"
}
function closeform() {
    const login_form = document.getElementById("login-form");
    login_form.style.display = "none"
}



function submitForm() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    if (username === "") {
        alert("Please enter username.");
        return;
    }
    if (password === "") {
        alert("Please enter password.");
        return;
    }
    alert("Login successful.");
    localStorage.setItem("username", username);
    localStorage.setItem("isLoggedIn", true);
    location.reload();
};


function logout() {
    localStorage.removeItem("username");
    localStorage.removeItem("isLoggedIn");

    const logout_wrap = document.getElementById("user_logout_wrap");
    logout_wrap.style.display = "none";
    const login_wrap = document.getElementById("user_login_wrap");
    login_wrap.style.display = "block";

    document.getElementById("logged_username").innerHTML = "";
}

