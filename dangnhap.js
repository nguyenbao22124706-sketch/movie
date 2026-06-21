function chuyenDangnhap(){
    window.location.href = "dangky.html";
}
let users = JSON.parse(localStorage.getItem('users')) || [];
let admin = users.find(u => u.username === "admin");
if(!admin){
    users.push({
        id: 1,
        hoTen: "admin",
        username: "admin",
        password: "admin",
        phone: 123,
        role: "admin"
    });

    localStorage.setItem('users', JSON.stringify(users));
}
users.push(user);
localStorage.setItem('users',JSON.stringify(users))
function Dangnhap(){
    let username = document.getElementById('username').value.trim();
    let password = document.getElementById('password').value.trim();

    let user = users.find(u => u.username === username && u.password === password);
    if(user){
        alert("Đăng nhập thành công");
        localStorage.setItem('user',JSON.stringify(user));
    if(user.role === "customer"){
        window.location.href= "customer.html";
    }
    else{
        window.location.href = "admin.html";
    }   
    }    
    else{
        alert("Sai tên đăng nhập hoặc mật khẩu");
    }
}
