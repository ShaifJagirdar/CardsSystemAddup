document.addEventListener('DOMContentLoaded', () => {
  let newCardBtn = document.querySelector('#newcard');
  let clickcount = 0;
  let usersData = []; // store API data once

  // Fetch users only once on page load
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(raw => raw.json())
    .then(data => {
      usersData = data; // save data globally
    })
    .catch(err => console.log(err));

  newCardBtn.addEventListener('click', () => {
    console.log('clicked');

    if (clickcount < usersData.length) {
      const { name, email, phone } = usersData[clickcount]; // get next user
      clickcount++; // increment click count

      document.querySelector('#parent').innerHTML += `
        <div class="cards mt-10 gap-5 flex flex-wrap">
          <div class="card bg-teal-700 w-60 p-3 rounded-lg">
            <div class="desc text-white">
              <h2 class="text-xl font-bold">${name}</h2>
              <h3 class="text-md">${email}</h3>
              <h3 class="text-md">${phone}</h3>
            </div>
          </div>
        </div>`;
    } else {
      console.log('All users displayed');
      alert('All users are already shown!');
    }
  });
});
