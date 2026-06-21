function showtab(id){
    let tabs = document.querySelectorAll(".tab");
    tabs.forEach(tab => tab.style.display = "none");
    document.getElementById(id).style.display="block";
    localStorage.setItem("currentTab", id);
}
window.onload = function(){ //Khi F5 thì không chuyển trang được
    let currentTab =
        localStorage.getItem("currentTab")
        || "trangchu";

    showtab(currentTab);

    render();
    renderRoom();

    loadMovieSelect();
    loadRoomSelect();

    renderShowTimes();
}
function Themphim(id){
    let form = document.getElementById('themphim');
    if(form.style.display === "block"){
        form.style.display = "none";
    }
    else{
        form.style.display = "block";
    }
}

let movies = JSON.parse(localStorage.getItem('movies')) || [];
function luuPhim(){
    let tenPhim = document.getElementById('tenPhim').value;
    let theLoai = document.getElementById('theLoai').value;
    let giaVe = document.getElementById('giaVe').value;
    let poster = document.getElementById('img').value;

    let movie = {
        id: Date.now(),
        tenPhim: tenPhim,
        theLoai: theLoai,
        poster: poster
    };
    movies.push(movie);
    localStorage.setItem("movies", JSON.stringify(movies));
    document.getElementById('tenPhim').value="";
    render();
    loadMovieSelect();
}

function render(){
    let movies = JSON.parse(localStorage.getItem('movies')) || [];
    let html = "";
    movies.forEach(movie => 
        {html += `<tr>
        <td>${movie.id}</td>
        <td>${movie.tenPhim}</td>
        <td>${movie.theLoai}</td>
        <td>${movie.poster}</td>
        </tr>`;
    });
    document.getElementById('dsPhim').innerHTML = html;
}
render();

function themPhong(id){
    let form = document.getElementById('themphong');
    if(form.style.display === "none"){
        form.style.display = "block";
    }
    else{
        form.style.display = "none";
    }
}

let rooms = JSON.parse(localStorage.getItem('rooms')) || [];
function luuPhong(){
    let tenPhong = document.getElementById('tenPhong').value;
    let soHang = document.getElementById('soHang').value;
    let soCot = document.getElementById('soCot').value;

    let room = {
        id: Date.now(),
        tenPhong: tenPhong,
        soHang: soHang,
        soCot: soCot,
        soGhe: soHang * soCot
    }
    rooms.push(room);
    localStorage.setItem("rooms", JSON.stringify(rooms));
    renderRoom();
    loadRoomSelect();
}
function renderRoom(){
    let rooms = JSON.parse(localStorage.getItem('rooms')) || [];

    let html ="";
    rooms.forEach(room => {
        html += `<tr>
        <td>${room.id}</td>
        <td>${room.tenPhong}</td>
        <td>${room.soHang}</td>
        <td>${room.soCot}</td>
        <td>${room.soGhe}</td>
        </tr>`;
    });
    document.getElementById('dsPhong').innerHTML = html;

}
renderRoom();

function themShowtime(id){
    let themShowtime = document.getElementById('themShowtime');
    if(themShowtime.style.display === "none"){
        themShowtime.style.display = "block";
    }
    else{
        themShowtime.style.display = "none";
    }
}

function loadMovieSelect(){
    let movies = JSON.parse(localStorage.getItem('movies')) || [];
    let html = "";
    movies.forEach(movie => {
        html += `
        <option value=${movie.id}>${movie.tenPhim}</option>
        `;
    });
    document.getElementById('movieSelect').innerHTML = html;
}
function loadRoomSelect(){
    let rooms = JSON.parse(localStorage.getItem("rooms")) || [];
    let html = "";
    rooms.forEach(room=>{
        html += `
        <option value="${room.id}">
            ${room.tenPhong}
        </option>
        `;
    });
    document.getElementById("roomSelect").innerHTML = html;
}
let showTimes = JSON.parse(localStorage.getItem('showTimes')) || [];
function luuLichChieu(){
    let movieID = document.getElementById('movieSelect').value;
    let roomID = document.getElementById('roomSelect').value;
    let date = document.getElementById('date').value;
    let hour = document.getElementById('time').value;
    let giaVe = document.getElementById('giaVe').value;

    let showTime ={
        id: Date.now(),
        movieID: movieID,
        roomID: roomID,
        date: date,
        hour: hour,
        giaVe: giaVe
    };
    showTimes.push(showTime);
    localStorage.setItem("showTimes", JSON.stringify(showTimes));
    renderShowTimes();
}
function renderShowTimes(){
    let movies = JSON.parse(localStorage.getItem("movies")) || [];
    let rooms = JSON.parse(localStorage.getItem('rooms')) || [];
    let showTimes = JSON.parse(localStorage.getItem('showTimes')) || [];
    let html ="";

    showTimes.forEach(showTime =>{
        let movie = movies.find(m => m.id == showTime.movieID);
        let room = rooms.find(r => r.id == showTime.roomID);
        html += `<tr>
        <td>${showTime.id}</td>
        <td>${movie ? movie.tenPhim : "Lỗi phim"}</td>
        <td>${room ? room.tenPhong : "Lỗi phòng"}</td>
        <td>${showTime.date}</td>
        <td>${showTime.hour}</td>
        <td>${showTime.giaVe}</td>
        </tr>`;
    });
    document.getElementById('thongtin').innerHTML = html;
}
renderShowTimes();