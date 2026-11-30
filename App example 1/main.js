function handleClick() {
    const ol = document.querySelector('ol');

    const newItem = document.createElement('li');
    newItem.className = 'new-item';
    newItem.textContent = 'New Item';

    ol.appendChild(newItem);

    // or use innerHTML
    // ol.innerHTML += '<li class="new-item">New Item</li>';
}
