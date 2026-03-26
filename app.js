document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector(".navbar");
    if(navbar && !navbar.classList.contains("navbar-solid")) {
        window.addEventListener("scroll", () => {
            if(window.scrollY > 50) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        });
    }

    // Parse URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const product = productId ? getProductById(productId) : null;

    // 2. Product Page Logic
    const productLayout = document.getElementById("product-layout");
    if(productLayout) {
        if(!product) {
            productLayout.innerHTML = `
                <div class="error-state">
                    <h2>Product Not Found</h2>
                    <p>Sorry, we couldn't find the dress you're looking for.</p>
                    <a href="index.html" class="btn btn-secondary mt-20">Return Home</a>
                </div>
            `;
            return;
        }

        // Generate Thumbnails HTML
        let thumbnailsHTML = '';
        product.images.forEach((img, index) => {
            thumbnailsHTML += `
                <img src="${img}" 
                     class="thumbnail ${index === 0 ? 'active' : ''}" 
                     alt="${product.name} Thumbnail ${index + 1}"
                     onclick="changeMainImage('${img}', this)">
            `;
        });

        const productHTML = `
            <div class="product-gallery">
                <div class="main-image-container">
                    <img src="${product.images[0]}" alt="${product.name}" id="main-product-image" class="main-image fade-in-fast">
                </div>
                <div class="thumbnail-row">
                    ${thumbnailsHTML}
                </div>
            </div>
            <div class="product-details slide-up">
                <span class="product-badge">Premium Collection</span>
                <h1 class="product-title">${product.name}</h1>
                <p class="product-tagline">${product.tagline}</p>
                <div class="product-price">${product.price}</div>
                <div class="product-description">
                    <p>${product.description}</p>
                </div>
                
                <div class="product-actions">
                    <button class="btn btn-secondary btn-large" onclick="alert('Added to cart successfully!')">Add to Cart</button>
                    <a href="checkout.html?id=${product.id}" class="btn btn-primary btn-large">Buy Now</a>
                </div>

                <div class="product-features">
                    <div class="feature-item">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="currentColor" stroke-width="1.5"/><path d="M12 8V13" stroke="currentColor" stroke-width="1.5"/><path d="M11.9945 16H12.0035" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                        <span>Authentic Indian Heritage</span>
                    </div>
                    <div class="feature-item">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor" stroke-width="1.5"/><path d="M2 13H22" stroke="currentColor" stroke-width="1.5"/><path d="M9 2V22" stroke="currentColor" stroke-width="1.5"/></svg>
                        <span>Exquisite Craftsmanship</span>
                    </div>
                </div>
            </div>
        `;
        
        productLayout.innerHTML = productHTML;
    }

    // 3. Checkout Page Logic
    const checkoutForm = document.getElementById("checkout-form");
    if(checkoutForm) {
        if(!product) {
            window.location.href = "index.html"; // Redirect if no valid product
            return;
        }

        // Inject Product Info
        document.getElementById("checkout-product-name").innerText = product.name;
        document.getElementById("checkout-price").innerText = product.price;

        checkoutForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Show success message
            checkoutForm.style.display = "none";
            
            const successMsg = document.getElementById("success-message");
            successMsg.style.display = "flex";
            successMsg.classList.add("scale-up");
        });
    }

});

// Global function for gallery clicks
window.changeMainImage = function(src, element) {
    const mainImg = document.getElementById('main-product-image');
    mainImg.src = src;
    
    // Add slightly transparent effect to main image while swapping
    mainImg.classList.remove("fade-in-fast");
    void mainImg.offsetWidth; // trigger reflow
    mainImg.classList.add("fade-in-fast");

    // Update active state on thumbnails
    document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
    element.classList.add('active');
};
