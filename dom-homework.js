// Create a new HTML file called index.html.
//   Add a script tag to the head section of the HTML file to include an external JavaScript file called dom-homework.js.
//   In the body section of the HTML file, create a div element with an id of "myDiv".
//     Use JavaScript to add the following elements to the myDiv element:
//     A heading (h1) element with the text "Welcome to DOM homework".
//     A paragraph (p) element with the text "This is your first DOM homework assignment".
//     An unordered list (ul) element with three list items (li) containing any text you want.
//     Add a class of "highlight" to the heading (h1) element.
//     Add a background color to the heading with the "highlight" class.
//     Create a button element below the myDiv element with the text "Add new list item".
//     Add an event listener to the button that adds a new list item to the ul element each time it is clicked.
//     Each new list item should have a random color and the text "New List Item X", where X is the number of new list item. 
//     Use JavaScript to add an event listener to the myDiv element that changes the background color to a random color when the user clicks on the myDiv element.
const mydiv= document.getElementById('myDiv');
const myh1 = document.createElement('h1');
const myp = document.createElement('p');
const myul = document.createElement('ul');
const myli1 = document.createElement('li');
const myli2 = document.createElement('li');
const myli3 = document.createElement('li');
const mybutton = document.createElement('button');


mydiv.appendChild(myh1);
myh1.textContent = 'Welcome to DOM homework';
myh1.classList.add('highlight');
const highlight = document.querySelector('.highlight');
highlight.style.backgroundColor = 'darkgreen';

mydiv.appendChild(myp);
myp.textContent = 'This is your first DOM homework assignment';

mydiv.appendChild(myul);

myul.appendChild(myli1);
myli1.textContent = 'Keneil';

myul.appendChild(myli2);
myli2.textContent = 'Keneil';

myul.appendChild(myli3);
myli3.textContent = 'Keneil';

mybutton.textContent = 'Add new list item';
mybutton.id = 'mybutton';
document.body.appendChild(mybutton);
window.counter = 1;
const button = document.getElementById('mybutton');
button.addEventListener('click', function() {
    let hex = Math.floor(Math.random() * 0xFFFFFF).toString(16);
    console.log(hex);
    let content = "New List Item " + window.counter;
    myul.appendChild(document.createElement(("li")));
    myul.lastChild.textContent = content;
    myul.lastChild.style.color = "#" + hex;
    window.counter++;

});

mydiv.addEventListener('click', function() {
    let hex = Math.floor(Math.random() * 0xFFFFFF).toString(16);
    mydiv.style.backgroundColor = "#" + hex;
});