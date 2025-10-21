// ============================
// Auto-grow textareas (overlay style)
// ============================
const overlayTextareas = document.querySelectorAll('.transparent-input0');

overlayTextareas.forEach(t => {
  const defaultHeight = t.scrollHeight;

  t.addEventListener('input', () => {
    t.style.height = 'auto';
    t.style.height = t.scrollHeight + 'px';
  });

  t.addEventListener('mouseenter', () => {
    t.style.height = t.scrollHeight + 'px';
  });

  t.addEventListener('mouseleave', () => {
    t.style.height = defaultHeight + 'px';
  });
});

// ============================
// Image preview
// ============================
const imgInput = document.getElementById('imgInput');
const imgPreview = document.getElementById('imgPreview');

if (imgInput && imgPreview) {
  imgInput.addEventListener('change', () => {
    const file = imgInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      imgPreview.src = e.target.result;
      imgPreview.style.display = 'block';
    };
    reader.readAsDataURL(file);
  });
}

// ============================
// Location button
// ============================
function getLocation() {
  const input = document.getElementById('locationInput');
  input.classList.remove('locked-input');

  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude, longitude } = pos.coords;
      input.value = `Lat: ${latitude.toFixed(5)}, Lon: ${longitude.toFixed(5)}`;
      input.setCustomValidity('');
      input.reportValidity();
      input.classList.add('locked-input');
    },
    () => alert('Unable to retrieve location. Please allow access!')
  );
}



// ============================
// Popup handling
// ============================
// function showPopup(id) {
//   const popup = document.getElementById(id);
//   if (!popup) return;
//   popup.classList.add('show');
//   popup.classList.remove('hide');
// }

// function hidePopup(id) {
//   const popup = document.getElementById(id);
//   if (!popup) return;
//   popup.classList.add('hide');
//   popup.classList.remove('show');
// }

// // Example: auto-hide after 4s
// document.querySelectorAll('.popup').forEach(p => {
//   p.addEventListener('animationend', () => {
//     if (p.classList.contains('hide')) p.style.display = 'none';
//   });
// });
function showPopup() {
  const popup = document.getElementById('popup');
  if (!popup) return; // prevent error if not found
  popup.classList.add('show');
  
  setTimeout(() => {
    popup.classList.remove('show');
  }, 7000); // stays visible for 5 seconds
}

window.onload = () => {
  if (!sessionStorage.getItem('popupShown')) {
    showPopup();                    // your existing function
    sessionStorage.setItem('popupShown', 'true');
  }
};
function setCustomRadioMessage(el) {
  el.setCustomValidity('Select at least one!');
}
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('reviewForm'); // now the right form
  const fileInput = document.getElementById('imgInput');
  const fileLabel = document.querySelector('label[for="imgInput"]'); // shake this

  form.addEventListener('submit', (e) => {
    if (!fileInput.files.length) {
      e.preventDefault(); // stop form submission
      fileLabel.classList.add('shake'); // trigger shake on label
      setTimeout(() => fileLabel.classList.remove('shake'), 500);
    }
  });
});
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('reviewForm'); // only the review form
  if (!form) return; // safe-guard if not present

  const starRadios = form.querySelectorAll('input[name="rating"]');
  const starContainer = form.querySelector('.star-rating');

  form.addEventListener('submit', e => {
    // only run if star rating exists
    if (starContainer && starRadios.length) {
      const selected = Array.from(starRadios).some(r => r.checked);
      if (!selected) {
        e.preventDefault(); 
        starContainer.classList.add('shake'); 
        setTimeout(() => starContainer.classList.remove('shake'), 500);
      }
    }
  });
});
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('reviewForm');

form.addEventListener('submit', e => {
  // Kolkata region radios
  const kolRadios = document.querySelectorAll('.region_4 input[name="choice_worth"]');
  const kolContainer = document.querySelector('.region_4'); // only the div with class region_4
  if (kolContainer && !Array.from(kolRadios).some(r => r.checked)) {
    e.preventDefault();
    kolContainer.classList.add('shake');
    setTimeout(() => kolContainer.classList.remove('shake'), 500);
  }

// Worth visiting radios
const worthRadios = document.querySelectorAll('.yes_no input[name="choice_worth"]');
const worthContainer = document.querySelector('.yes_no'); // only the inner div
if (worthContainer && !Array.from(worthRadios).some(r => r.checked)) {
  e.preventDefault();
  worthContainer.classList.add('shake');
  setTimeout(() => worthContainer.classList.remove('shake'), 500);
}

  });
});



