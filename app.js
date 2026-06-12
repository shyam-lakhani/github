const URL = "https://api.github.com/users";
const searchInp = document.querySelector("#inpSearch");
const searchBtn = document.querySelector("#search-btn");
const avatar = document.querySelector("#avatar");
const profileCointainer = document.querySelector(".profileCointainer");
const loading = document.querySelector(".loading");


const fetchProfile = async () => {

    const username = searchInp.value;
    loading.innerText = "Loading....";
    loading.style.color = "black";
    
    try {
        const res = await fetch(`${URL}/${username}`);
        const data = await res.json();
        console.log(data);
        
        const card = `
        <div class="profile-box">
        <div class="top-section">
            <div class="left">
                <div class="avatar">
                    <img src= "${data.avatar_url}" id="avatar">
                </div>
                <div class="self">
                    <p id="name">${data.name}</p>
                    <p id="username">${data.login}</p>
                </div>
            </div>
                <div class="primary-btn">
                    <a href="${data.html_url}">
                    <button>Check Profile</button>
                    </a>
                </div>
        </div>
        <div class="about">
            <p>About</p>
            <p>${data.bio}</p>
        </div>
        <div class="bottom-section">
            <div class="followers">
                <p>${data.followers} Followers</p>
            </div>
            <div class="following">
                <p>${data.following} Following</p>
            </div>
            <div class="repos">
                <p>${data.public_repos} Repos</p>
        </div>
    </div>`
    loading.innerText = "";
    profileCointainer.innerHTML = card;
        
    } catch {
        loading.innerHTML = data.message;
        loading.style.color = "red";
        profileCointainer.innerHTML = "";
    }

}



searchBtn.addEventListener('click', fetchProfile);