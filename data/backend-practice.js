const xhr = new XMLHttpRequest();

xhr.addEventListener('load', () => {
  console.log(xhr.response);
});
//the response won't come back immediately, so this waits for it to load


xhr.open('GET', 'https://supersimplebackend.dev');
xhr.send();
//just like an event listener for a click, the code inside the event listener
//runs after you CLICK it, and in this case it runs after you SEND it, and
//it gets the response back

//the BACKEND API is the list of all URL Paths that are supported

//holy SHIT when you TYPE A URL INTO THE BROWSER
//IT'S SENDING A GET REQUEST TO THAT URL PATH
//IT THEN RETURNS HTML, AND THE BROWSER DISPLAYS IT

//USING THE BROWSER IS THE SAME AS DOING A GET REQUEST