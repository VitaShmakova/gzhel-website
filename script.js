if (document.getElementById("cookie-notice")) {
    if (localStorage.getItem("cookiesAccepted") == "yes") {
        document.getElementById("cookie-notice").style.display = "none";
    }
}

function acceptCookies() {
    localStorage.setItem("cookiesAccepted", "yes");
    document.getElementById("cookie-notice").style.display = "none";
}

let galleries = [
    {
        images: [
            "images/classic1.jpg",
            "images/classic2.jpg",
            "images/classic3.jpg"
        ],
        current: 0,
        id: "classic-gallery"
    },
    {
        images: [
            "images/floral1.jpg",
            "images/floral2.jpg",
            "images/floral3.jpg"
        ],
        current: 0,
        id: "floral-gallery"
    },
    {
        images: [
            "images/modern1.jpg",
            "images/modern2.jpg",
            "images/modern3.jpg"
        ],
        current: 0,
        id: "modern-gallery"
    }
];

function nextImage(number) {
    let gallery = galleries[number];

    gallery.current++;

    if (gallery.current >= gallery.images.length) {
        gallery.current = 0;
    }

    document.getElementById(gallery.id).src = gallery.images[gallery.current];
}

function previousImage(number) {
    let gallery = galleries[number];

    gallery.current--;

    if (gallery.current < 0) {
        gallery.current = gallery.images.length - 1;
    }

    document.getElementById(gallery.id).src = gallery.images[gallery.current];
}