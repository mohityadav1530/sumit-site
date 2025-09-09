const navLinks = document.querySelectorAll('header nav a');
const logoLink = document.querySelector('.logo');
const sections = document.querySelectorAll('section');
const header = document.querySelector('header');
const barsBox = document.querySelector('.bars-box');
const menuIcon = document.querySelector('#menu-icon');
const navBar = document.querySelector('header nav');

// Select the element with the class 'Home'
let homeElement = document.querySelector('.Home');

if (homeElement) {
    homeElement.classList.add('active');
}


menuIcon.addEventListener('click',() => {
    menuIcon.classList.toggle('bx-x');
    navBar.classList.toggle('active');
});



// Function to reset active state on all nav links
const activePage = () => {
    navLinks.forEach(link => {
        link.classList.remove('active'); // Remove 'active' class from all links
    });

    barsBox.classList.remove('active');

    setTimeout(() => {
            barsBox.classList.add('active');
        }

        , 800);

    sections.forEach(section => {
        section.classList.remove('active'); // Remove 'active' class from all links
    });
    menuIcon.classList.remove('bx-x');
    navBar.classList.remove('active');
}

;

// Add event listener for each nav link
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Prevent the default link behavior (if needed)
        e.preventDefault();

        // Only add 'active' class if the link does not already have it
        if (!link.classList.contains('active')) {
            activePage(); // Reset all nav links
            link.classList.add('active'); // Add 'active' class to clicked link
        }
    });
});



// Pehle se active page ko reset karne ka function


// Get the active section index from localStorage if it exists
// const savedSectionIndex = localStorage.getItem('activeSectionIndex');

// // Apply active class to the saved section on page load
// if (savedSectionIndex !== null) {
//     navLinks[savedSectionIndex].classList.add('active');
//     sections[savedSectionIndex].classList.add('active');
// }

// Add event listeners for each nav link
navLinks.forEach((link, idx) => {
    link.addEventListener('click', () => {
        // Reset active classes
        activePage();

        // Add 'active' class to clicked link
        link.classList.add('active');

        // Add 'active' class to respective section after a delay
        setTimeout(() => {
            sections[idx].classList.add('active');

            // Save the active section index in localStorage
            // localStorage.setItem('activeSectionIndex', idx);
        }, 300);
    });
});



logoLink.addEventListener('click', () => {
    if (!navLinks[0].classList.contains('active')) {

        activePage();

        navLinks[0].classList.add('active');

        setTimeout(() => {
                sections[0].classList.add('active');
            }

            , 1100);
    }
});



const resumeBtns = document.querySelectorAll('.resume_btn');

resumeBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
        const resumeDetail = document.querySelectorAll('.resume_deatile');

        resumeBtns.forEach(btn => {
            btn.classList.remove('active');
        });
        btn.classList.add('active');

        resumeDetail.forEach(detail => {
            detail.classList.remove('active');
        });
        resumeDetail[idx].classList.add('active');
    });
});







// this sliders is not wordk k sla fskla fksa flksa kf salk kjsa lksa lk lska foasi foisafoias foias f
const arrowLeft = document.querySelectorAll('.arow-left');
const arrowRight = document.querySelectorAll('.arow-right');

let index = 0;
const portfolioDetails = document.querySelectorAll('.portfolio_deatile');
const maxSlides = portfolioDetails.length;

const slideContainer = document.querySelector('.portfolio_crausal .img_slide'); // <-- adjust to your HTML

const activePortfolio = () => {
    if (slideContainer) {
        slideContainer.style.transform = `translateX(-${index * 100}%)`;
    }

    portfolioDetails.forEach((detail, idx) => {
        detail.classList.toggle('active', idx === index);
    });

    arrowRight.forEach(arrow => arrow.classList.toggle('disabled', index >= maxSlides - 1));
    arrowLeft.forEach(arrow => arrow.classList.toggle('disabled', index <= 0));
};

arrowRight.forEach(arrow => {
    arrow.addEventListener('click', () => {
        if (index < maxSlides - 1) {
            index++;
            activePortfolio();
        }
    });
});

arrowLeft.forEach(arrow => {
    arrow.addEventListener('click', () => {
        if (index > 0) {
            index--;
            activePortfolio();
        }
    });
});

activePortfolio();