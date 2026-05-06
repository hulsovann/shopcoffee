let products = [
            { id: 1, name: "Espresso ", category: "hot", price: 4.5, img: "img/coffee1.jpg" },
            { id: 2, name: "Cappuccino", category: "hot", price: 5.2, img: "img/coffee2.jpg" },
            { id: 3, name: "Flat White", category: "hot", price: 4.8, img: "img/coffee3.jpg" },
            { id: 4, name: "Mocha", category: "hot", price: 5.8, img: "img/coffee4.jpg" },
            { id: 5, name: "Iced Caramel Latte", category: "cold", price: 6.0, img: "img/coffee5.jpg" },
            { id: 6, name: "Cold Brew", category: "cold", price: 5.2, img: "img/coffee6.jpg" },
            { id: 7, name: "Iced Caramel Macchiato", category: "cold", price: 4.3, img: "img/coffee7.jpg" },
            { id: 8, name: "Matcha Latte", category: "cold", price: 6.5, img: "img/coffee8.jpg" },
            { id: 9, name: "Butter Croissant", category: "specialty", price: 4.25, img: "img/specialty9.jpg" },
            { id: 10, name: "Chocolate Chip Cookie", category: "specialty", price: 3.5, img: "img/specialty10.jpg" },
            { id: 11, name: "Matcha Cheesecake", category: "specialty", price: 6.5, img: "img/specialty11.jpg" },
            { id: 12, name: "Butter Croissant", category: "specialty", price: 3.75, img: "img/specialty12.jpg" },

        ];

        let cart = [];

        function renderProducts(filtered) {
            const grid = document.getElementById('products-grid');
            grid.innerHTML = '';
            
            filtered.forEach(product => {
                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `
                    <img src="${product.img}" alt="${product.name}" class="product-img" onerror="this.src='https://source.unsplash.com/600x400/?coffee'">
                    <div class="product-info">
                        <div class="product-category">${product.category}</div>
                        <div class="product-name">${product.name}</div>
                        <div class="price">$${product.price.toFixed(2)}</div>
                        <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        // ... [Rest of the JavaScript is the same as previous version - addToCart, filter, cart functions]

        function addToCart(id) {
            const product = products.find(p => p.id === id);
            const existing = cart.find(item => item.id === id);
            if (existing) existing.quantity += 1;
            else cart.push({...product, quantity: 1});
            updateCartCount();
            showToast(`${product.name} added to cart`);
        }

        function updateCartCount() {
            const count = cart.reduce((sum, item) => sum + item.quantity, 0);
            document.getElementById('cart-count').textContent = count;
        }

        function filterProducts() {
            const search = document.getElementById('search-input').value.toLowerCase();
            const category = document.querySelector('.filter-btn.active').dataset.category;
            const min = parseFloat(document.getElementById('min-price').value) || 0;
            const max = parseFloat(document.getElementById('max-price').value) || 999;

            let filtered = products.filter(p => 
                (category === 'all' || p.category === category) &&
                p.name.toLowerCase().includes(search) &&
                p.price >= min && p.price <= max
            );
            renderProducts(filtered);
        }

        function renderCart() {
            const container = document.getElementById('cart-items');
            container.innerHTML = '';
            let total = 0;

            if (cart.length === 0) {
                container.innerHTML = `<p style="text-align:center;padding:60px 20px;color:#999;">Your cart is empty</p>`;
                document.getElementById('cart-total').textContent = '0.00';
                return;
            }

            cart.forEach((item, i) => {
                total += item.price * item.quantity;
                const div = document.createElement('div');
                div.className = 'cart-item';
                div.innerHTML = `
                    <img src="${item.img}" onerror="this.src='https://source.unsplash.com/600x400/?coffee'">
                    <div style="flex:1">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)} × ${item.quantity}</p>
                        <div class="quantity-controls" style="margin-top:8px;">
                            <button onclick="changeQuantity(${i}, -1)">–</button>
                            <span style="margin:0 12px;font-weight:600;">${item.quantity}</span>
                            <button onclick="changeQuantity(${i}, 1)">+</button>
                        </div>
                    </div>
                    <div style="text-align:right">
                        <strong>$${(item.price*item.quantity).toFixed(2)}</strong><br><br>
                        <button onclick="removeFromCart(${i})" style="color:#e74c3c;background:none;border:none;font-size:1.6rem;cursor:pointer;">×</button>
                    </div>
                `;
                container.appendChild(div);
            });

            document.getElementById('cart-total').textContent = total.toFixed(2);
            document.getElementById('modal-cart-count').textContent = cart.reduce((a,b)=>a+b.quantity,0);
        }

        function changeQuantity(i, change) {
            cart[i].quantity += change;
            if (cart[i].quantity < 1) cart[i].quantity = 1;
            renderCart();
            updateCartCount();
        }

        function removeFromCart(i) {
            cart.splice(i, 1);
            renderCart();
            updateCartCount();
        }

        function openCart() {
            renderCart();
            document.getElementById('cart-modal').style.display = 'flex';
        }

        function closeCart() {
            document.getElementById('cart-modal').style.display = 'none';
        }

        function checkout() {
            if(cart.length === 0) return;
            alert("🎉 Thank you for shopping at Brew Haven!");
            cart = [];
            updateCartCount();
            closeCart();
        }

        function showToast(text) {
            const t = document.createElement('div');
            t.style.cssText = `position:fixed;bottom:30px;left:50%;transform:translateX(-50%);background:#3c2f2f;color:white;padding:16px 32px;border-radius:50px;z-index:3000;`;
            t.textContent = text;
            document.body.appendChild(t);
            setTimeout(() => t.remove(), 2000);
        }

        document.addEventListener('DOMContentLoaded', () => {
            renderProducts(products);
            
            document.getElementById('search-input').addEventListener('input', filterProducts);
            document.getElementById('min-price').addEventListener('input', filterProducts);
            document.getElementById('max-price').addEventListener('input', filterProducts);

            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    filterProducts();
                });
            });

            document.getElementById('cart-btn').addEventListener('click', openCart);
        });