
const arrow = document.getElementById('nav');
const sidebar = document.getElementById('sidebar');
const logo = document.getElementById('logo')
const liItems = document.querySelectorAll('.li-item')
const liTag = document.querySelectorAll('.liTag')
const tp = document.querySelector('.top')
const name = document.querySelector('#name')
const img = document.getElementById('img')
const detailBox = document.getElementById('detailBox')
const options = document.getElementById('options')

arrow.addEventListener('click', () => {
    if (sidebar.style.width === "230px" || sidebar.style.width === "") {
        sidebar.style.width = "5%";
        logo.style.display = "none";
        name.style.display = "none";

        tp.style.gap = "0";

        liTag.forEach(tag => {
            tag.style.width = "78%";
            tag.style.marginLeft = "9%";
        });



        liItems.forEach(li => {
            li.style.display = "none"
        })

    } else {
        sidebar.style.width = "230px";
        logo.style.display = "flex";
        name.style.display = "flex";
        tp.style.gap = "60px";

        liTag.forEach(tag => {
            tag.style.width = "100%";
            tag.style.marginLeft = "0%";
        });


        liItems.forEach(li => {
            li.style.display = "flex";
        });


    }
});

img.addEventListener('click', (e) => {
    e.preventDefault()
    if (options.style.display != "block") {
        options.style.display = "block"
    }
    else {
        options.style.display = "none"
    }
})
