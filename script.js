// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
  navToggle.textContent = isOpen ? 'Close ✕' : 'Menu ☰';
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.textContent = 'Menu ☰';
  });
});

// Project Category Filtering
const filterBtns = document.querySelectorAll('.chip');
const projects = document.querySelectorAll('.project');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    const filter = btn.dataset.filter;
    projects.forEach(p => {
      if (filter === 'all' || p.dataset.status === filter) {
        p.style.display = 'flex';
      } else {
        p.style.display = 'none';
      }
    });
  });
});

// Project Details Dialog Modal
const dialog = document.getElementById('projectDialog');

function openProject(title, location, status, desc, imgSrc) {
  document.getElementById('dlgImg').src = imgSrc;
  document.getElementById('dlgImg').alt = title;
  document.getElementById('dlgTitle').textContent = title;
  document.getElementById('dlgMeta').textContent = `Location: ${location} | Status: ${status}`;
  document.getElementById('dlgStatus').textContent = status;
  document.getElementById('dlgStatus').className = status === 'Ongoing' ? 'status ongoing' : 'status';
  document.getElementById('dlgDesc').textContent = desc;

  dialog.showModal();
}

function closeProject() {
  dialog.close();
}

dialog.addEventListener('click', (e) => {
  if (e.target === dialog) {
    dialog.close();
  }
});

// Contact Form Validation
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let isValid = true;

  const fields = [
    { id: 'fullName', errId: 'nameErr', msg: 'Name is required (minimum 3 characters).' },
    { id: 'email', errId: 'emailErr', msg: 'Please enter a valid email address.' },
    { id: 'phone', errId: 'phoneErr', msg: 'Please enter a valid phone number.' },
    { id: 'subject', errId: 'subjectErr', msg: 'Subject is required.' },
    { id: 'message', errId: 'messageErr', msg: 'Message must be at least 10 characters long.' }
  ];

  fields.forEach(({ id, errId, msg }) => {
    const input = document.getElementById(id);
    const errSpan = document.getElementById(errId);
    const value = input.value.trim();

    if (id === 'email') {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        errSpan.textContent = msg;
        input.setAttribute('aria-invalid', 'true');
        isValid = false;
      } else {
        errSpan.textContent = '';
        input.removeAttribute('aria-invalid');
      }
    } else if (id === 'fullName' && value.length < 3) {
      errSpan.textContent = msg;
      input.setAttribute('aria-invalid', 'true');
      isValid = false;
    } else if (id === 'message' && value.length < 10) {
      errSpan.textContent = msg;
      input.setAttribute('aria-invalid', 'true');
      isValid = false;
    } else if (!value) {
      errSpan.textContent = msg;
      input.setAttribute('aria-invalid', 'true');
      isValid = false;
    } else {
      errSpan.textContent = '';
      input.removeAttribute('aria-invalid');
    }
  });

  if (isValid) {
    formStatus.style.color = '#1b6b3a';
    formStatus.textContent = 'Thank you! Your message has been sent successfully. AJ Builders will contact you soon.';
    form.reset();
  } else {
    formStatus.style.color = '#b3261e';
    formStatus.textContent = 'Please fix the errors above and try again.';
  }
});