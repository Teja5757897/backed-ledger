const profiles = [

    {
        name: "Mike",
        age: 20,
        img: "https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda",
        interests: ["Music", "Reading", "Game"],
        bio: "I love travelling and gaming"
    },

    {
        name: "Anna",
        age: 22,
        img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
        interests: ["Dance", "Art", "Movies"],
        bio: "Art lover and movie fan"
    },

    {
        name: "John",
        age: 24,
        img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
        interests: ["Gym", "Music", "Coding"],
        bio: "Fitness and coding enthusiast"
    }

];

let index = 0;
let likedProfiles = [];

function loadProfile() {

    let p = profiles[index];

    document.getElementById("profileImg").src = p.img;
    document.getElementById("name").innerText = p.name;
    document.getElementById("age").innerText = p.age;
    document.getElementById("bioText").innerText = p.bio;

    let interestHTML = "";

    p.interests.forEach(i => {
        interestHTML += `<div>${i}</div>`;
    });

    document.getElementById("interests").innerHTML = interestHTML;

}

function nextProfile() {

    index++;

    if (index >= profiles.length) {
        index = 0;
    }

    loadProfile();

}

const card = document.getElementById("card");

document.getElementById("likeBtn").onclick = () => {

    card.classList.add("swipe-right");

    likedProfiles.push(profiles[index]);

    console.log("Liked Profiles:", likedProfiles);

    setTimeout(() => {
        card.classList.remove("swipe-right");
        nextProfile();
    }, 500);

}

document.getElementById("dislikeBtn").onclick = () => {

    card.classList.add("swipe-left");

    setTimeout(() => {
        card.classList.remove("swipe-left");
        nextProfile();
    }, 500);

}

loadProfile();