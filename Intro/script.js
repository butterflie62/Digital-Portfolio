let  username = prompt("Please Enter Your Name:", "Emma Portnoy");
let usernameDisplay = document.getElementById('username');
usernameDisplay.innerHTML = "Welcome, " + username+"!";

//button
let button = document.getElementById('Button');
button.addEventListener('click', () => {
    alert('BEWARE! Button has been clicked.');  
});

//mode
let modeToggle = document.getElementById('mode');

const savedTheme = localStorage.getItem('theme');
// Check system preference (returns true if user's OS is in dark mode)
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
} else {
    document.documentElement.setAttribute('data-theme', 'light');
}

modeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme = 'light';

    if (currentTheme === 'light')
        newTheme = 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

});
