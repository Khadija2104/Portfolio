// custom cursor - moves with mouse
var cursor = document.getElementById('cursor');
var ring = document.getElementById('cursor-ring');

var mouseX = 0;
var mouseY = 0;
var ringX = 0;
var ringY = 0;

document.addEventListener('mousemove', function(e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// animate the ring to follow with a slight delay
function moveCursor() {
  ringX += (mouseX - ringX) * 0.14;
  ringY += (mouseY - ringY) * 0.14;

  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';

  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';

  requestAnimationFrame(moveCursor);
}
moveCursor();

// make cursor bigger when hovering links/buttons
var hoverElements = document.querySelectorAll('a, button, .skill-card, .project-card');

for (var i = 0; i < hoverElements.length; i++) {
  hoverElements[i].addEventListener('mouseenter', function() {
    cursor.style.width = '16px';
    cursor.style.height = '16px';
    ring.style.width = '52px';
    ring.style.height = '52px';
    ring.style.opacity = '0.25';
  });

  hoverElements[i].addEventListener('mouseleave', function() {
    cursor.style.width = '10px';
    cursor.style.height = '10px';
    ring.style.width = '36px';
    ring.style.height = '36px';
    ring.style.opacity = '0.5';
  });
}

// change navbar style when scrolling
var navbar = document.getElementById('navbar');

window.addEventListener('scroll', function() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// scroll reveal - show elements when they come into view
var revealElements = document.querySelectorAll('.reveal');

function checkReveal() {
  for (var i = 0; i < revealElements.length; i++) {
    var rect = revealElements[i].getBoundingClientRect();
    var windowHeight = window.innerHeight;

    if (rect.top < windowHeight * 0.88) {
      revealElements[i].classList.add('visible');
    }
  }
}

window.addEventListener('scroll', checkReveal);
checkReveal(); // run once on load too

// mobile menu open/close
document.getElementById('hamburger').addEventListener('click', function() {
  document.getElementById('mobileMenu').classList.add('open');
});

document.getElementById('mobileClose').addEventListener('click', function() {
  closeMobile();
});

function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// contact form submit
function handleSubmit(e) {
  e.preventDefault();
  var msg = document.getElementById('formMsg');
  msg.style.display = 'block';
  e.target.reset();

  // hide the message after 4 seconds
  setTimeout(function() {
    msg.style.display = 'none';
  }, 4000);
}
