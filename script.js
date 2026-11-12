
/* Select HTML Elements */
var $ = function(s) {
    return document.querySelector(s);
};


// Mobile Menu
$('#mb').onclick = function() {
    $('#m').classList.toggle('on');
};

$('#m').onclick = function() {
    $('#m').classList.remove('on');
};


// FAQ Accordion
document.querySelectorAll('.fq button').forEach(function(b) {

    b.onclick = function() {

        var p = b.parentNode;
        var o = p.classList.toggle('o');

        b.setAttribute('aria-expanded', o);

        b.lastChild.textContent = o ? '–' : '+';

    };

});


// Form Validation
function val(f) {

    var ok = true;

    f.querySelectorAll('[required]').forEach(function(x) {

        var e = x.parentNode.querySelector('.err');

        var bad = !x.value.trim() ||
            (x.type == 'email' &&
            !/^\S+@\S+\.\S+$/.test(x.value));

        e.textContent = bad ? 'Please enter a valid value.' : '';

        if (bad) {
            ok = false;
        }

    });

    return ok;

}


// Form Submission
['f1', 'f2'].forEach(function(id) {

    var f = document.getElementById(id);

    f.onsubmit = function(ev) {

        ev.preventDefault();

        if (val(f)) {

            f.querySelector('.ok').style.display = 'block';

            f.reset();

        }

    };

});


// Transplant Centre Search and Filter
// Sample data – replace with verified records

var C = [

    ['Sample Institute of Medical Sciences', 'Delhi', ['Kidney', 'Liver', 'Heart']],

    ['Sample City Hospital', 'Mumbai', ['Kidney', 'Cornea']],

    ['Sample Heart Centre', 'Chennai', ['Heart']],

    ['Sample Eye Care Institute', 'Hyderabad', ['Cornea']],

    ['Sample Liver Institute', 'Bengaluru', ['Liver', 'Kidney']]

];


// Display Transplant Centres
function draw() {

    var q = $('#q').value.toLowerCase();

    var s = $('#s').value;

    var h = '';

    C.forEach(function(c) {

        if (
            (c[0] + c[1]).toLowerCase().indexOf(q) > -1 &&
            (!s || c[2].indexOf(s) > -1)
        ) {

            h += '<div class="card">' +
                '<h3>' + c[0] + '</h3>' +
                '📍 ' + c[1] +
                '<br>Services: ' + c[2].join(', ') +
                '<br><a href="https://notto.abdm.gov.in/" target="_blank" rel="noopener">' +
                'Verify with official source ↗</a>' +
                '</div>';

        }

    });

    $('#cl').innerHTML = h || '<p>No matching centres found.</p>';

}


// Search Input Event
$('#q').oninput = draw;


// Filter Selection Event
$('#s').onchange = draw;


// Display Centres Initially
draw();
// Hide Navbar During Welcome Screen
window.addEventListener("load", function() {

    const welcome = document.getElementById("welcome-screen");
    const header = document.querySelector("header");

    if (welcome && header) {

        header.style.visibility = "hidden";

        setTimeout(function() {

            welcome.classList.add("hide");
            header.style.visibility = "visible";

        }, 3000);

    }

});



// Animated Statistics Counter
const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.getAttribute("data-target"));
            let current = 0;

            const increment = Math.max(1, Math.ceil(target / 60));

            const timer = setInterval(function() {
                current += increment;

                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }

                counter.textContent = current;
            }, 30);

            observer.unobserve(counter);
        }

    });
}, { threshold: 0.5 });

counters.forEach(function(counter) {
    observer.observe(counter);
});

// Interactive Image Gallery

const galleryImages = document.querySelectorAll(".gal img");
const imagePopup = document.getElementById("imagePopup");
const popupImage = document.getElementById("popupImage");
const closePopup = document.getElementById("closePopup");

galleryImages.forEach(function(img) {
    img.addEventListener("click", function() {
        imagePopup.style.display = "flex";
        popupImage.src = img.src;
        popupImage.alt = img.alt;
    });
});

closePopup.addEventListener("click", function() {
    imagePopup.style.display = "none";
});

imagePopup.addEventListener("click", function(event) {
    if (event.target === imagePopup) {
        imagePopup.style.display = "none";
    }
});

// Back to Top Button

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// Dark and Light Theme Toggle

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function() {
        document.body.classList.toggle("light-theme");

        if (document.body.classList.contains("light-theme")) {
            themeToggle.textContent = "🌙";
            themeToggle.title = "Switch to Dark Theme";
        } else {
            themeToggle.textContent = "☀️";
            themeToggle.title = "Switch to Light Theme";
        }
    });
}

// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    ".reveal-left, .reveal-right, .reveal-up"
);

const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    revealObserver.observe(element);
});

