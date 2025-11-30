// key for localStorage
var STORAGE_KEY = "myReviews";

// load reviews from localStorage when page opens
window.addEventListener("DOMContentLoaded", function () {
    var stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        try {
            var arr = JSON.parse(stored);
            arr.forEach(function (r) {
                addReviewToPage(r);
            });
        } catch (e) {
            console.log("error while reading local storage", e);
        }
    }
});

// form submit
var form = document.getElementById("reviewForm");
form.addEventListener("submit", function (e) {
    e.preventDefault();

    var username = document.getElementById("username").value.trim();
    var rating = document.getElementById("rating").value;
    var comment = document.getElementById("comment").value.trim();

    if (username === "" || rating === "" || comment === "") {
        alert("Please fill all fields.");
        return;
    }

    var now = new Date();
    var reviewObj = {
        username: username,
        rating: rating,
        comment: comment,
        time: now.toLocaleString()
    };

    // save in localStorage
    var existing = localStorage.getItem(STORAGE_KEY);
    var list = [];
    if (existing) {
        try {
            list = JSON.parse(existing);
        } catch (err) {
            list = [];
        }
    }
    list.push(reviewObj);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));

    // add to UI
    addReviewToPage(reviewObj);

    // clear form
    form.reset();
});

// function to show one review in the box
function addReviewToPage(r) {
    var box = document.getElementById("reviewsBox");

    var div = document.createElement("div");
    div.className = "review-item";

    div.innerHTML =
        '<div class="review-header">' +
            '<span>' + escapeHtml(r.username) + '</span>' +
            '<span>Rating: ' + r.rating + '/5</span>' +
        '</div>' +
        '<div class="review-time">Submitted: ' + r.time + '</div>' +
        '<div class="review-comment">' + escapeHtml(r.comment) + '</div>';

    box.appendChild(div);
}

// simple escaping so comments don't break HTML
function escapeHtml(text) {
    if (!text) return "";
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}
