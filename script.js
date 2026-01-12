const menu_btn = document.getElementById("menu_btn")
const menu = document.getElementById("menu")
let vaccancy = document.getElementById("vacancy")
let position = document.getElementById("position")
let hours = document.getElementById("hours")
let salary = document.getElementById("salary")
let job_image=document.getElementById("job_image")
let company_name=document.getElementById("company_name")
let city_name=document.getElementById("city_name")
let job_dis=document.getElementById("job_dis")
let time=document.getElementById("time")
let exp=document.getElementById("exp")
let main_section=document.getElementsByClassName("main_section")[0]
let search_qry=document.getElementById("search_qry")
let search_btn=document.getElementById("search_btn")
let contact_section=document.getElementsByClassName("contact_section")[0]
let contact=document.getElementById("contact")
let home=document.getElementById("home")

// =========== Menu 
menu_btn.addEventListener("click", () => {
    console.log("You Have Clicked ")
    // menu.classList.toggle("hide");
    if (menu.classList.contains("hide")) {
        menu.classList.remove("hide")
    }
    else {
        menu.classList.add("hide")
    }
})

const jobDetails = [
    {
        position: "Frontend Developer",
        salary: "30000/m",
        image: "./assests/img1.png",
        time: "Full Time",
        vaccancy: "02",
        hours: "40/week",
        job_dis: "Is role mein aapko modern aur responsive user interfaces develop karne honge. HTML, CSS, JavaScript aur React ka use karke scalable aur performance optimized UI banana hoga. Designers ke saath collaborate karke Figma ya design files ko pixel-perfect web pages mein convert karna hoga. Cross-browser compatibility aur mobile responsiveness ensure karna is job ka important hissa hoga.",
        experience: "1 to 3 year(s)",
        company: "Google",
        city: "Bangalore"
    },
    {
        position: "Backend Developer",
        salary: "42000/m",
        image: "./assests/img2.png",
        time: "Freelancer",
        vaccancy: "01",
        hours: "45/week",
        job_dis: "Backend developer ke taur par aapko Node.js aur Express ka use karke secure aur scalable APIs develop karni hongi. MongoDB ke saath database design, CRUD operations aur data optimization par kaam karna hoga. Authentication, authorization aur server-side validation bhi aapki responsibility hogi. Performance improvement aur bug fixing bhi regular tasks rahenge.",
        experience: "2 to 5 year(s)",
        company: "Microsoft",
        city: "Noida"
    },
    {
        position: "Full Stack Developer",
        salary: "55000/m",
        image: "./assests/img3.png",
        time: "Full Time",
        vaccancy: "03",
        hours: "45/week",
        job_dis: "Is role mein aap frontend aur backend dono par kaam karenge. React, Node.js aur database technologies ka use karke complete web applications develop karni hongi. UI se lekar server logic tak sab kuch handle karna hoga. APIs ka frontend ke saath integration, bug fixing aur application optimization aapke daily tasks ka hissa honge.",
        experience: "3 to 6 year(s)",
        company: "Uber",
        city: "Bangalore"
    },
    {
        position: "Frontend Developer",
        salary: "28000/m",
        image: "./assests/img4.png",
        time: "Part Time",
        vaccancy: "02",
        hours: "30/week",
        job_dis: "Is job mein aapko Figma ya Adobe XD designs ko clean aur structured HTML aur CSS mein convert karna hoga. Responsive layouts banana aur different screen sizes ke liye UI optimize karna zaroori hoga. JavaScript ka use karke basic interactivity add karni hogi. Code quality aur consistency maintain karna bhi important responsibility hogi.",
        experience: "0 to 2 year(s)",
        company: "Amazon",
        city: "Delhi"
    },
    {
        position: "Backend Developer",
        salary: "38000/m",
        image: "./assests/img5.png",
        time: "Part Time",
        vaccancy: "02",
        hours: "40/week",
        job_dis: "Backend developer ke roop mein aap database handling, API development aur server-side logic par kaam karenge. Authentication systems banana, user data ko secure rakhna aur APIs ko optimize karna aapki zimmedari hogi. Existing codebase ko improve karna aur bugs ko fix karna bhi daily work ka hissa rahega.",
        experience: "2 to 4 year(s)",
        company: "Flipkart",
        city: "Mumbai"
    },
    {
        position: "Full Stack Developer",
        salary: "60000/m",
        image: "./assests/img2.png",
        time: "Full Time",
        vaccancy: "01",
        hours: "50/week",
        job_dis: "Is senior full stack role mein aap MERN stack ka use karke scalable aur production-ready applications develop karenge. Application architecture design karna, APIs banana aur frontend ke saath smoothly integrate karna aapki responsibility hogi. Deployment, performance optimization aur security best practices follow karna bhi is job ka important hissa hoga.",
        experience: "4 to 7 year(s)",
        company: "Microsoft",
        city: "Hyderabad"
    },
    {
        position: "Frontend Developer",
        salary: "32000/m",
        image: "./assests/img4.png",
        time: "Full Time",
        vaccancy: "03",
        hours: "40/week",
        job_dis: "Is role mein aap modern UI libraries aur frameworks ka use karke interactive user interfaces develop karenge. JavaScript aur React ke saath smooth animations aur reusable components banana hoga. Performance optimization aur clean code likhna bahut zaroori hoga. Team ke saath collaborate karke features implement karna bhi daily kaam hoga.",
        experience: "1 to 4 year(s)",
        company: "Google",
        city: "Delhi"
    },
    {
        position: "Backend Developer",
        salary: "45000/m",
        image: "./assests/img1.png",
        time: "Full Time",
        vaccancy: "01",
        hours: "45/week",
        job_dis: "Is backend role mein aap secure aur high-performance APIs develop karenge. Server performance improve karna, database queries optimize karna aur security vulnerabilities ko handle karna aapki responsibility hogi. Monitoring, logging aur debugging par bhi kaam karna hoga. Production issues ko resolve karna is job ka important hissa hoga.",
        experience: "3 to 6 year(s)",
        company: "Uber",
        city: "Mumbai"
    },
    {
        position: "Full Stack Developer",
        salary: "52000/m",
        image: "./assests/img3.png",
        time: "Freelancer",
        vaccancy: "02",
        hours: "40/week",
        job_dis: "Is freelance role mein aap frontend frameworks aur backend services ke beech smooth integration karenge. Client requirements samajh kar features develop karna hoga. APIs banana, UI implement karna aur bug fixing karna daily kaam ka hissa hoga. Timely delivery aur code quality maintain karna is role mein bahut important hoga.",
        experience: "2 to 5 year(s)",
        company: "Amazon",
        city: "Bangalore"
    },
    {
        position: "Frontend Developer",
        salary: "35000/m",
        image: "./assests/img5.png",
        time: "Full Time",
        vaccancy: "02",
        hours: "40/week",
        job_dis: "Is position mein aap performance optimized aur SEO-friendly user interfaces develop karenge. Clean HTML structure, optimized CSS aur JavaScript ka use karke fast loading pages banana hoga. Accessibility aur best UI practices follow karna zaroori hoga. Cross-browser testing aur bug fixing bhi aapki daily responsibilities mein shamil hongi.",
        experience: "2 to 5 year(s)",
        company: "Flipkart",
        city: "Noida"
    }
];

const jobs = document.getElementsByClassName("jobs")[0]
const create_ul = document.createElement("ul")
const create_l1 = document.createElement("li")
const create_img = document.createElement("img")
const create_l2 = document.createElement("li")
const create_l3 = document.createElement("li")
const create_l4 = document.createElement("li")

home.addEventListener("click",()=>{
window.scrollBy(home.scrollIntoView(true))
contact_section.style.display="none"
      main_section.style.display="block"
        document.getElementsByClassName("view_section")[0].style.display="none"
})
contact.addEventListener("click",()=>{
    contact_section.style.display="block"
      main_section.style.display="none"
        document.getElementsByClassName("view_section")[0].style.display="none"
})
search_btn.addEventListener("click",(e)=>{
    if(search_qry.value.trim().length>=0){
        addJobDetails(search_qry.value.trim())
        window.scrollTo(jobs.scrollIntoView(true,{behavior:"smooth"}))
        search_qry.value=""
    }
})
function addJobDetails(type) {
    document.getElementsByClassName("jobs")[0].innerHTML = ""
    setTimeout(() => {
        let arr;
        console.log(type)
        if (type == "Recent Jobs" || !type) {
            console.log(type)
            arr = jobDetails
        }
        else {
            arr = jobDetails.filter((elem) => elem.time == type)
        }
        arr.forEach((elem, index) => {

            const create_ul = document.createElement("ul");
            create_ul.style.opacity = "0";
            create_ul.style.transform = "translateY(20px)";
            create_ul.style.transition = "0.5s ease";
            create_ul.style.transitionDelay = `${index * 0.2}s`;

            const create_l1 = document.createElement("li");
            const create_l2 = document.createElement("li");
            const create_l3 = document.createElement("li");
            const create_l4 = document.createElement("li");

            const create_img = document.createElement("img");
            create_img.setAttribute("src", elem.image);
            create_img.alt = elem.position;

            create_l2.innerText = elem.position;
            create_l3.innerText = elem.salary;
            create_l4.innerText = elem.time;

            create_l1.appendChild(create_img);

            create_ul.appendChild(create_l1);
            create_ul.appendChild(create_l2);
            create_ul.appendChild(create_l3);
            create_ul.appendChild(create_l4);

            // {
            //     position: "Full Stack Developer",
            //         salary: "55000/m",
            //             image: "./assests/img3.png",
            //                 time: "Full Time",
            //                     vaccancy: "03",
            //                         hours: "45/week",
            //                             job_dis: "Frontend aur backend dono par kaam karke complete web apps banana.",
            //                                 experience: "3 to 6 year(s)"
            // },

            create_ul.addEventListener("click", (e) => {
                console.log("you have lciked")
                console.log(elem.vaccancy)
                vaccancy.innerText=elem.vaccancy
                position.innerText=elem.position
                hours.innerText=elem.hours
                salary.innerText=elem.salary
                job_image.src=elem.image
                company_name.innerText=elem.company
                city_name.innerText=elem.city
                job_dis.innerText=elem.job_dis
                time.innerText=elem.time
                exp.innerText=elem.experience

                main_section.style.display="none"
                document.getElementsByClassName("view_section")[0].style.display="block"
                document.getElementsByClassName("footer_section")[0].style.marginTop="300px"
            })
        

            jobs.appendChild(create_ul);

            // animation trigger
            setTimeout(() => {
                create_ul.style.opacity = "1";
                create_ul.style.transform = "translateY(0)";
            }, 50);

        });

    }, 500); // 2 sec delay

}

addJobDetails("")


const getUl = document.getElementsByClassName("job_types")[0].children
Array.from(getUl).forEach((elem, index) => {
    elem.addEventListener("click", (e) => {
        const getType = e.target.innerHTML.trim()
        console.log(getType)
        addJobDetails(getType)

    })
    // console.log(elem)
})


//==================== 


