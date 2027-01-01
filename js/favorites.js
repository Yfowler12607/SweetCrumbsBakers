/* ==========================================
   NORTH STAR BAKERY
   Interactive Favorites Feature
   ========================================== */

// Bakery product information
const bakeryProducts = [
    {
        id: "sourdough",
        name: "Sourdough Bread",
        price: "$6 - $9"
    },
    {
        id: "croissant",
        name: "Butter Croissant",
        price: "$3 - $5"
    },
    {
        id: "muffin",
        name: "Blueberry Muffin",
        price: "$3 - $4"
    },
    {
        id: "signature",
        name: "Signature Artisan Loaf",
        price: "$7 - $10"
    },
    {
        id: "cake",
        name: "Vanilla Celebration Cake",
        price: "$25 - $45"
    }
];

// Storage key
const storageKey = "northStarFavorites";

// Load saved favorites
function loadFavorites() {

    const savedFavorites =
        localStorage.getItem(storageKey);

    return savedFavorites
        ? JSON.parse(savedFavorites)
        : [];
}

// Save favorites
function saveFavorites(favorites) {

    localStorage.setItem(
        storageKey,
        JSON.stringify(favorites)
    );

}

// Find product by ID
function findProduct(productId) {

    return bakeryProducts.find(
        product => product.id === productId
    );

}

// Display favorites
function displayFavorites() {

    const favorites = loadFavorites();

    const favoritesList =
        document.getElementById("favorites-list");

    favoritesList.innerHTML = "";

    if (favorites.length === 0) {

        const emptyMessage =
            document.createElement("li");

        emptyMessage.textContent =
            "You haven't saved any favorites yet.";

        favoritesList.appendChild(emptyMessage);

        return;
    }

    favorites.forEach(productId => {

        const product = findProduct(productId);

        if (!product) {
            return;
        }

        const listItem =
            document.createElement("li");

        const productText =
            document.createElement("span");

        productText.textContent =
            `${product.name} (${product.price}) `;

        const removeButton =
            document.createElement("button");

        removeButton.type = "button";

        removeButton.textContent = "Remove";

        removeButton.className =
            "btn btn--ghost";

        removeButton.addEventListener(
            "click",
            () => removeFavorite(productId)
        );

        listItem.appendChild(productText);
        listItem.appendChild(removeButton);

        favoritesList.appendChild(listItem);

    });

}

// Add favorite
function addFavorite() {

    const productId =
        document.getElementById(
            "favorite-product"
        ).value;

    const message =
        document.getElementById(
            "favorite-message"
        );

    if (!productId) {

        message.textContent =
            "Please select a bakery product.";

        return;
    }

    const favorites = loadFavorites();

    if (favorites.includes(productId)) {

        message.textContent =
            "This product is already in your favorites.";

        return;
    }

    favorites.push(productId);

    saveFavorites(favorites);

    message.textContent =
        "Product added to your favorites!";

    displayFavorites();

}

// Remove favorite
function removeFavorite(productId) {

    const favorites = loadFavorites();

    const updatedFavorites =
        favorites.filter(
            id => id !== productId
        );

    saveFavorites(updatedFavorites);

    document.getElementById(
        "favorite-message"
    ).textContent =
        "Product removed from your favorites.";

    displayFavorites();

}

// Initialize feature
document.addEventListener(
    "DOMContentLoaded",
    () => {

        const addButton =
            document.getElementById(
                "add-favorite"
            );

        if (addButton) {

            addButton.addEventListener(
                "click",
                addFavorite
            );

            displayFavorites();

        }

    }
);