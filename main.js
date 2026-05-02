const Swal = window.Swal;  //initializing SweetAlert2 message notification

// INITIALIZING WEB APPLICATION
const initApp = () => {
    //DOM REFERENCES
    const menuBtn = document.getElementById("menu-btn");
    const mobileMenu = document.querySelector("[role='menubar']");
    const sideCart = document.querySelector(".cart");
    const cartBtn = document.getElementById("cart-icon");
    const closeBtn = document.getElementById("cart-close");
    const addButtons = document.querySelectorAll(".add-btn");
    const cartContent = document.querySelector(".cart-content");
    const totalPriceElt = document.querySelector(".total-price");
    const cartCountEl = document.getElementById("cart-item-count");

    let cartItems = []  //SERVES AS A DATABASE
    const productsData = [   //PRODUCT DATA ARRAY
        { id: "1", name: "Apple", price: "1.99", imgSrc: "../images/apple.png" },
        { id: "2", name: "Potato", price: "2.99", imgSrc: "../images/aloo.png" },
        { id: "3", name: "Bringle", price: "3.99", imgSrc: "../images/bringle.png" },
        { id: "4", name: "Coliflower", price: "4.99", imgSrc: "../images/coliflower.png" },
        { id: "5", name: "Garlic", price: "5.99", imgSrc: "../images/garlic.png" },
        { id: "6", name: "Green Vegetable", price: "6.99", imgSrc: "../images/green-veg.png" },
        { id: "7", name: "Ginger", price: "7.99", imgSrc: "../images/herbs.png" },
        { id: "8", name: "Cabbage", price: "8.99", imgSrc: "../images/kubi.png" },
        { id: "9", name: "Pumpkin", price: "9.99", imgSrc: "../images/pumkin.png" },
        { id: "10", name: "Tomato", price: "10.99", imgSrc: "../images/tomato.png" },
        { id: "11", name: "Pepper", price: "11.99", imgSrc: "../images/redmirch.png" },
        { id: "12", name: "Green Beans", price: "12.99", imgSrc: "../images/sproutes.png" },
    ]

    //FUNCTION TO SAVE ITEMS TO LOCAL STORAGE
    const saveCartToStorage = () => {
        try {
            const savedItems = JSON.stringify(cartItems, null, 2);  //TURN ARRAYS INTO STRINGS
            if (savedItems) {  //CHECK IF ARRAY EXISTS
                localStorage.setItem("myShop", savedItems);  //SETTING THE NAME OF THE STRINGS
            }
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'ERROR SAVING ITEM TO STORAGE',
                text: `Failed to save data to local storage ${error.message}`
            });
        }
    };

    //FUNCTION TO LOAD ITEMS FROM LOCAL STORAGE
    const loadCartStorage = () => {
        try {
            let loadSavedItems = localStorage.getItem("myShop");  //GET THE STRINGS FROM THE LOCAL STORAGE
            if (loadSavedItems) { //CHECK IF THE STRINGS EXIST
                let loadedCart = JSON.parse(loadSavedItems); //TURN THE STRINGS BACK TO AN ARRAY
                if (loadedCart) {  //CHECK IF THE ARRAY EXISTS
                    cartItems = loadedCart  //ASSIGN THE ARRAY BACK TO ITS DATABASE
                    if (cartItems.length > 0) {  //CHECK IF THE LENGTH OF ITEMS IN OUR DATABASE IS > 0
                        Swal.fire({
                            title: 'SUCCESS!',
                            text: `You have ${cartItems.length} item(s) in your Cart`,
                            icon: 'success',
                            showConfirmButton: false,
                            timer: 1500,
                        });
                    } else {  //IF THE LENGTH OF ITEMS IN OUR DATABASE IS < 0
                        Swal.fire({
                            title: 'CART IS EMPTY',
                            text: `You have ${cartItems.length} item(s) in your cart`,
                        });
                    }
                }
            }
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'ERROR LOADING ITEMS FROM STORAGE',
                text: `Failed to load saved item from storage ${error.message}`
            });
        }
    };

    //FUNCTION TO ADD ITEMS TO CART
    const handleAddtoCart = (e) => {
        const productId = e.currentTarget.dataset.productId;  //GETTING THE ID FOR EACH PRODUCT
        const productInfo = productsData.find((product) => product.id === productId); //FINDING THE ACTUAL OBJECT
        const existingItem = cartItems.find((item) => item.id === productId); //FINDING IF THE ACTUAL OBJECT EXIST IN THE DATABASE
        if (existingItem) { //CHECK IF IT EXISTS 
            Swal.fire({
                title: 'SUCCESS!',
                text: `${productInfo.name.charAt(0).toUpperCase() + productInfo.name.slice(1)} already exist in the cart`,
                icon: 'success',
                showConfirmButton: false,
                timer: 1500
            });
        } else {
            const newItem = { ...productInfo, quantity: 1 }; //ADDING A NEW PROPERTY 'QUANTITY: 1' TO THE DATABASE
            cartItems.push(newItem);  //ADDING A NEW ITEM TO OUR DATABASE
            Swal.fire({
                title: 'SUCCESS!',
                text: `${productInfo.name.charAt(0).toUpperCase() + productInfo.name.slice(1)} has been added to the cart`,
                icon: 'success',
                showConfirmButton: false,
                timer: 1500
            });
        }
        updateBadgeCount(); //INVOKING THE updateBadgeCount FUNCTION
        displayCartItems(); //INVOKING THE displayCartItems FUNCTION
    };

    //FUNCTION TO REMOVE ITEMS FROM THE CART
    const handleRemoveItem = (e) => {
        const deleteProductId = e.currentTarget.dataset.productId  //GET THE PRODUCT ID
        if (deleteProductId) {  //CHECK IF THE ID EXISTS
            Swal.fire({
                title: "Are you sure you want to delete item?",
                text: "You can't reverse this!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: "#d33",
                cancelButtonColor: "#27d",
                confirmButtonText: "Yes, Delete item!"
            }).then((result) => {
                if (result.isConfirmed) {  //CHECK IF WE HAVE CONFIRMATION TO DELETE
                    cartItems = cartItems.filter((item) => item.id !== deleteProductId)
                    displayCartItems();
                    Swal.fire({
                        title: "REMOVED!",
                        text: "Item has been successfully removed!",
                        icon: "success"
                    });
                } else if (result.dismiss === Swal.DismissReason.cancel) {  //CHECK IF WE HAVE CANCELLED
                    Swal.fire({
                        title: "CANCELLED",
                        text: "Item is not removed from cart",
                    });
                }
            });
        }
    };

    //FUNCTION TO HANDLE QUANTITY OF ITEMS
    const handleQuantity = (e) => {
        const qtyProductId = e.currentTarget.dataset.productId  //GET THE PRODUCT ID
        if (qtyProductId) {  //CHECK IF THE PRODUCT ID EXISTS
            let itemToUpdate = cartItems.find((item) => item.id === qtyProductId)  //GET THE ACTUAL OBJECT OF THE ITEM USING THE ID
            if (itemToUpdate) {  //CHECK IF IT EXISTS
                if (e.currentTarget.id === "increment") { //CHECK IF USER CLICKED THE INCREMENT BUTTON
                    itemToUpdate.quantity += 1
                } else if (e.currentTarget.id === "decrement") {  //CHECK IF USER CLICKED THE DECREMENT BUTTON
                    itemToUpdate.quantity -= 1
                    if (itemToUpdate.quantity < 1) {  //CHECKING IF ITEMS IS LESS THEN 1
                        cartItems = cartItems.filter((item) => item.id !== qtyProductId)  //REMOVE ITEM BY FILTERING THE ARRAY
                    }
                }
                displayCartItems();  //INVOKING THE DISPLAYCART FUNCTION
            }
        } else {
            Swal.fire({
                icon: 'error',
                title: 'ID ERROR',
                text: `Failed to fetch ID ${error.message}`
            });
        }
    }
    // -----------------DATA CENTRIC FUNCTIONS--------------

    //-----------------UI DISPLAY FUNCTIONS----------------
    //PROCESS: CLEAR => LOOP => CREATE => INSERTION => INJECT (FUNCTION TO DISPLAY ITEMS TO WEBPAGE)
    function displayCartItems(){
        cartContent.innerHTML = " ";  //ERASING OLD CONTENTS
        updateBadgeCount();
        if (cartItems.length === 0) {  //CHECK IF NO ITEMS EXISTS IN OUR DATABASE
            cartContent.innerHTML = `<p class="text-lg text-black text-center">No Items To Display</p>`;
        } else {
            const cartHtml = cartItems.map((item) => { //USE MAP TO CREATE A NEW ARRAY OF ELEMENTS THAT INSERTS HTML STRUCTURE FOR EVERY ITEM
                return `<div class="cart-box">
                            <img  src="${item.imgSrc}" alt="${item.name}" />
                            <div class="cart-details">
                                <h2 class="cart-item-title">${item.name}</h2>
                                <span class="cart-price">$${item.price}</span>
                                <div class="cart-quantity">
                                    <button type="button" id="increment" data-product-id="${item.id}">+</button>
                                    <span class="number">${item.quantity}</span>
                                    <button type="button" id="decrement" data-product-id="${item.id}">-</button>
                                </div>
                            </div>
                            <button type="button" class="cart-remove" data-product-id="${item.id}">&times;</button>
                        </div>`;
            }).join("")  //COMBINE EVERY HTML STRUCTURE 
            cartContent.innerHTML = cartHtml; //INJECT ALL FINAL COMBINATIONS OF STRINGS INTO THE WEB PAGE FOR USERS TO SEE.
            setCartListeners();  //INVOKING THE CARTLISTENER FUNCTION
        }
        updateTotalAmount();  //INVOKING THE UPDATETOTALAMOUNT FUNCTION
        saveCartToStorage(); //INVOKING THE saveCartToStorage FUNCTION
    }

    //FUNCTION TO CALCULATE TOTAL AMOUNT
    function updateTotalAmount(){
        let totalAmount = cartItems.reduce((acc, curr) => (acc + (curr.price * curr.quantity)), 0)
        totalPriceElt.textContent = `$${totalAmount.toFixed(2)}`
    }

    //FUNCTION TO UPDATE THE SHOPPING CART BADGE
    function updateBadgeCount(){
        let totalQty = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);
        cartCountEl.textContent = totalQty;
        if (totalQty > 0) {
            cartCountEl.style.display = "block";
        } else {
            cartCountEl.style.display = "none"
        }
    }
    //-----------------UI DISPLAY FUNCTIONS----------------

    // ----------TOGGLE FUNCTIONS--------------
    const toggleMenu = () => {
        const isExpanded = JSON.parse(menuBtn.getAttribute("aria-expanded"));
        menuBtn.setAttribute("aria-expanded", !isExpanded)
        mobileMenu.classList.toggle("hidden");
        mobileMenu.classList.toggle("flex");
    };

    const toggleSideCart = () => {
        if (sideCart) {
            sideCart.classList.toggle("translate-x-full")
        } else {
            console.log("The SideCart does not exist");
        }
    };
    // ----------TOGGLE FUNCTIONS--------------

    // -------------EVENT LISTENERS---------------
    const setAddButtonListeners = (buttons) => {
        buttons.forEach((button) => {
            button.addEventListener("click", handleAddtoCart)
        });
    };

    function setCartListeners(){
        const removeButtons = document.querySelectorAll(".cart-remove");
        const quantityBtns = document.querySelectorAll("#increment, #decrement");
        removeButtons.forEach((button) => {
            button.addEventListener("click", handleRemoveItem)
        });
        quantityBtns.forEach((button) => {
            button.addEventListener("click", handleQuantity);
        })
    };

    if (addButtons.length > 0) {
        setAddButtonListeners(addButtons)
    } else {
        console.log("The AddButtons element does not exist");
    }
    if (menuBtn) {
        menuBtn.addEventListener("click", toggleMenu)
    } else {
        console.log("The Menu button doesn't exist");
    }
    if (cartBtn) {
        cartBtn.addEventListener("click", toggleSideCart)
    } else {
        console.log("The Close button doesn't exist");
    }
    if (closeBtn) {
        closeBtn.addEventListener("click", toggleSideCart)
    } else {
        console.log("The Close button doesn't exist");
    }
    // -------------EVENT LISTENERS---------------

    loadCartStorage();  //INVOKING LOADCARTSTORAGE FUNCTION
    displayCartItems(); //INVOKING LOADCARTSTORAGE FUNCTION
};

document.addEventListener("DOMContentLoaded", initApp);