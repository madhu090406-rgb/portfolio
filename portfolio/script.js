
// Smooth scrolling
document.querySelectorAll('.nav-link').forEach(link => {

    link.addEventListener('click', function() {

        const navbar = document.querySelector('.navbar-collapse');

        if (navbar.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(navbar).hide();
        }

    });

});

// Welcome message
window.addEventListener('load', function() {
    console.log("Welcome to Madhumitha's Portfolio!");
});
