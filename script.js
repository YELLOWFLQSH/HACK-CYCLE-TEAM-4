let items = [];

const lostForm = document.getElementById("lostForm");
const foundForm = document.getElementById("foundForm");
const lostTab = document.getElementById("lostTab");
const foundTab = document.getElementById("foundTab");
const itemsList = document.getElementById("itemsList");

function activateTab(tab) {
  if(tab === 'lost') {
    lostForm.classList.remove('hidden');
    foundForm.classList.add('hidden');
    lostTab.classList.add('active-tab');
    lostTab.classList.remove('inactive-tab');
    foundTab.classList.add('inactive-tab');
    foundTab.classList.remove('active-tab');
  } else {
    foundForm.classList.remove('hidden');
    lostForm.classList.add('hidden');
    foundTab.classList.add('active-tab');
    foundTab.classList.remove('inactive-tab');
    lostTab.classList.add('inactive-tab');
    lostTab.classList.remove('active-tab');
  }
}

lostTab.addEventListener('click', () => activateTab('lost'));
foundTab.addEventListener('click', () => activateTab('found'));

function getLocation(inputId) {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function(position) {
      const lat = position.coords.latitude.toFixed(5);
      const lon = position.coords.longitude.toFixed(5);
      document.getElementById(inputId).value = `Lat: ${lat}, Lon: ${lon}`;
    });
  } else alert('Geolocation is not supported.');
}

function handleFormSubmit(formId, type) {
  const form = document.getElementById(formId);
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const imageFile = document.getElementById(`${type}Image`).files[0];
    const imageURL = imageFile ? URL.createObjectURL(imageFile) : '';
    const item = {
      type: type.charAt(0).toUpperCase() + type.slice(1),
      name: document.getElementById(`${type}Name`).value,
      place: document.getElementById(`${type}Place`).value,
      date: document.getElementById(`${type}Date`).value,
      image: imageURL,
      phone: document.getElementById(`${type}Phone`).value,
      email: document.getElementById(`${type}Email`).value,
      address: document.getElementById(`${type}Address`).value
    };
    items.push(item);
    displayItems();
    this.reset();
  });
}

handleFormSubmit('lostForm', 'lost');
handleFormSubmit('foundForm', 'found');

document.getElementById('searchBox').addEventListener('keyup', function() {
  const keyword = this.value.toLowerCase();
  const filtered = items.filter(i => i.name.toLowerCase().includes(keyword));
  displayItems(filtered);
});

function displayItems(list = items) {
  itemsList.innerHTML = '';
  list.forEach(i => {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.innerHTML = `
      <div class="item-type">${i.type} Item</div>
      ${i.image ? `<img src="${i.image}" alt="Item Image">` : ''}
      <div class="item-info">
        <p><strong>Name:</strong> ${i.name}</p>
        <p><strong>Place:</strong> ${i.place}</p>
        <p><strong>Date:</strong> ${i.date}</p>
        <p><strong>Phone:</strong> ${i.phone}</p>
        <p><strong>Email:</strong> ${i.email}</p>
        <p><strong>Address:</strong> ${i.address}</p>
      </div>
    `;
    itemsList.appendChild(card);
  });
}
