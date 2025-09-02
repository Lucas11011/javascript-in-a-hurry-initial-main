
//DOM: Document Object Model: object that contains all the html elements of the page

//console.log(document.getElementsByTagName("p"));
//console.log(document.querySel

// var variable is global and c an cause conflict if you end up using the same variable name later on
// let variable is better because it becomes only available in the block of code it is declared it

const weatherAPIKey = "2a5a3213bf871bc745b9e931330b577a";
const weatherAPIURL = `https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}&units=metric`;

// Putting all the images in an array
const galleryImages = [
    {
        src: "./assets/gallery/image1.jpg",
        alt: "Thumbnail Image 1"
    },
    {
        src: "./assets/gallery/image2.jpg",
        alt: "Thumbnail Image 2"
    },
    {
        src: "./assets/gallery/image3.jpg",
        alt: "Thumbnail Image 3"
    },
];

// Putting all the products in an array
const products = [
    {
        title: "AstroFiction",
        author: "John Doe",
        price: 49.9,
        image: "./assets/products/img6.png"
    },
    {
        title: "Space Odissey",
        author: "Marie Anne",
        price: 35,
        image: "./assets/products/img1.png"
    },
    {
        title: "Doomed City",
        author: "Jason Cobert",
        price: 0,
        image: "./assets/products/img2.png"
    },
    {
        title: "Black Dog",
        author: "John Doe",
        price: 85.35,
        image: "./assets/products/img3.png"
    },
    {
        title: "My Little Robot",
        author: "Pedro Paulo",
        price: 0,
        image: "./assets/products/img5.png"
    },
    {
        title: "Garden Girl",
        author: "Ankit Patel",
        price: 45,
        image: "./assets/products/img4.png"
    }
];

// Main Section
function menuHandler() {
    // To open the nav menu
    document.querySelector("#open-nav-menu").addEventListener("click", function () {
        console.log("menu button clicked");
        //addding nav open class
        document.querySelector("header nav .wrapper").classList.add("nav-open");
    });
    // To close the nav menu
    document.querySelector("#close-nav-menu").addEventListener("click", function () {
        console.log("menu close button clicked");
        //removing nav open class
        document.querySelector("header nav .wrapper").classList.remove("nav-open");
    });
}

function celsiusToFahr(temperature) {
    let fahr = (temperature * (9 / 5)) + 32;
    return fahr;
}

// Greeting section
function greetingHandler() {
    // Determening what the greeting message should be
    let currentHour = new Date().getHours();
    let greetingText;
    if (currentHour < 12) {
        greetingText = "Good morning!";
    } else if (currentHour < 19) {
        greetingText = "Good afternoon!";
    } else if (currentHour < 24) {
        greetingText = "Good evening!"
    } else {
        currentText = "Welcome!"
    }

    document.querySelector("#greeting").innerHTML = greetingText;
}

// Weather text
function weatherHandler() {
    navigator.geolocation.getCurrentPosition(position => {
        //console.log(position);
        let latitude = position.coords.latitude;
        let longitude = position.coords.longitude;

        let url = weatherAPIURL
            .replace("{lat}", latitude)
            .replace("{lon}", longitude)
            .replace("{API key}", weatherAPIKey);

        // fetch method
        fetch(url)
            .then(response => response.json())
            .then(data => {
                //console.log(data);
                // These can be found in the data that we sent to the console to see
                const condition = data.weather[0].description;
                const location = data.name;
                const temperature = data.main.temp;
                //console.log(condition, location, temperature);


                // use backtick ` to use ${ }
                let fahrText = `The weather in ${location} is ${condition} and it's ${celsiusToFahr(temperature).toFixed(1)}F outside.`;
                let celsiusText = `The weather in ${location} is ${condition} and it's ${temperature.toFixed(1)}C outside.`;

                document.querySelector("p#weather").innerHTML = celsiusText;


                document.querySelector(".weather-group").addEventListener("click", function (e) {
                    if (e.target.id == "celsius") {
                        document.querySelector("p#weather").innerHTML = celsiusText;
                    } else if (e.target.id == "fahr") {
                        document.querySelector("p#weather").innerHTML = fahrText;
                    }

                    // acessing the target object in the event
                    console.log(e.target.id);
                });

            }).catch((err => {
                //console.log("Error:", err);
                document.querySelector("p#weather").innerHTML = "Unable to get weather info.";
            }));
    });
}

// Local time section
function clockHandler() {
    setInterval(function () {
        let localTime = new Date();
        // textContent instead of innerHTML because we just have text instead of html code
        document.querySelector("span[data-time=hours]").textContent = localTime.getHours().toString().padStart(2, "0");
        document.querySelector("span[data-time=minutes]").textContent = localTime.getMinutes().toString().padStart(2, "0");
        document.querySelector("span[data-time=seconds]").textContent = localTime.getSeconds().toString().padStart(2, "0");
    }, 1000); // updating every 1000 milliseconds (1 second)
}

// Gallery section
function galleryHandler() {
    // for (let i in galleryImages) {
    // }

    // set mainImage to carry the element
    // > to select the child element
    let mainImage = document.querySelector("#gallery > img");
    // Acessing the class thumbnails
    let thumbnails = document.querySelector("#gallery .thumbnails");

    // use .src to change the source of the element
    mainImage.src = galleryImages[0].src;
    mainImage.alt = galleryImages[0].alt;

    galleryImages.forEach(function (image, index) {
        // Creating an image element with all the correct properties and attributes
        let thumb = document.createElement("img");
        thumb.src = image.src;
        thumb.alt = image.alt;
        // To add the properties that start with data
        thumb.dataset.arrayIndex = index;

        // If = true, image will appear selected with the white border
        thumb.dataset.selected = index === 0 ? true : false;

        thumb.addEventListener("click", function (e) {
            // For clicked image index
            let selectedIndex = e.target.dataset.arrayIndex;
            let selectedImage = galleryImages[selectedIndex];

            mainImage.src = selectedImage.src;
            mainImage.alt = selectedImage.alt;

            // Setting all images to false for selected (no white borders on any)
            thumbnails.querySelectorAll("img").forEach(function (img) {
                img.dataset.selected = false;
            });

            // Setting the clicked one to true
            e.target.dataset.selected = true;
        });
        // Appending to the thumbnails section
        thumbnails.appendChild(thumb);
    });
}


// Turning html to js:
/* <div class="product-item">
    <img src="./assets/products/img6.png" alt="AstroFiction">
    <div class="product-details">
    <h3 class="product-title">AstroFiction</h3>
    <p class="product-author">John Doe</p>
    <p class="price-title">Price</p>
    <p class="product-price">$ 49.90</p>
    </div>
</div> */

//Products section

function populateProducts(productList) {

    // Acessing the div with the .products-area class
    let productsSection = document.querySelector(".products-area");
    productsSection.textContent = "";

    // loop through the products. create an html element for each product
    productList.forEach(function (product, index) {

        // Create html element for the individual product
        let productElm = document.createElement("div");
        productElm.classList.add("product-item");

        // Create the product image
        let productImage = document.createElement("img");
        productImage.src = product.image;
        productImage.alt = "Image for " + product.title;

        // Create the product details section
        let productDetails = document.createElement("div");
        productDetails.classList.add("product-details");

        // Create product title, author, price-title, price
        let productTitle = document.createElement("h3");
        productTitle.classList.add("product-title");
        productTitle.textContent = product.title;

        let productAuthor = document.createElement("p");
        productAuthor.classList.add("product-author");
        productAuthor.textContent = product.author;

        let priceTitle = document.createElement("p");
        priceTitle.classList.add("price-title");
        priceTitle.textContent = "Price";

        let productPrice = document.createElement("p");
        productPrice.classList.add("product-price");
        productPrice.textContent = product.price > 0 ? "$" + product.price.toFixed(2) : "Free";

        // Append the product details
        productDetails.append(productTitle);
        productDetails.append(productAuthor);
        productDetails.append(priceTitle);
        productDetails.append(productPrice);

        // Add all child html elements of the product
        productElm.append(productImage);
        productElm.append(productDetails);

        // Add complete individual product to the product section
        productsSection.append(productElm);
    });
}

function productsHandler() {
    // .filter() method creates a new array with all elements that pass the test implemented by the provided function

    // let freeProducts = products.filter(function (item) {
    //     return !item.price || item.price <= 0;
    // });
    // Turning the above code into using an arrow function:
    let freeProducts = products.filter(item => !item.price || item.price <= 0);

    let paidProducts = products.filter(item => item.price > 0);

    let totalProducts = products.length;
    document.querySelector(".products-filter label[for=all] span.product-amount").textContent = products.length;
    document.querySelector(".products-filter label[for=paid] span.product-amount").textContent = paidProducts.length;
    document.querySelector(".products-filter label[for=free] span.product-amount").textContent = freeProducts.length;

    let productsFilter = document.querySelector(".products-filter");
    productsFilter.addEventListener("click", function (e) {
        // To see what was clicked
        console.log(e.target.id);

        if (e.target.id === "all") {
            populateProducts(products);
        } else if (e.target.id === "paid") {
            populateProducts(paidProducts);
        } else if (e.target.id === "free") {
            populateProducts(freeProducts);
        }
    });
}

// Footer
function footerHandler() {
    let currentYear = new Date().getFullYear();
    document.querySelector("footer").textContent = `Copyright ${currentYear} - All rights reserved`;
}

// Page Load
menuHandler();
greetingHandler();
clockHandler();
galleryHandler();
populateProducts(products);
productsHandler();
footerHandler();
weatherHandler();
