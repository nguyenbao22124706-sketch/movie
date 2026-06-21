function sangDN(){
    window.location.href = 'index.html';
}
let users = JSON.parse(localStorage.getItem('users')) || [];
function Dangky(){
    let hoTen = document.getElementById('hoTen').value.trim();
    let userName = document.getElementById('tenDangNhap').value.trim();
    let password = document.getElementById('password').value.trim();
    let phone = document.getElementById('tel').value.trim();
    let checkPassword = document.getElementById('checkPassword').value.trim();

    if(password !== checkPassword){
        alert('Mật khẩu không khớp');
        return;
    }
    if(hoTen ==="" || userName === "" || password === "" || phone === ""){
        alert("Vui lòng nhập đầy đủ thông tin");
        return;
    }
    if(!/[A-Z]/.test(userName)){
        return;
    }
    if(!Number(phone)){
        return;
    }
    if(!/\d/.test(userName)){
        return;
    }
    if(!checkbox.checked){
        document.getElementById('loiCheckbox').innerHTML = "Bạn phải đồng ý với Điều khoản sử dụng";
        return;
    }
    else{
        document.getElementById('loiCheckbox').innerHTML = "";
    }
    let user = ({
        id: Date.now(),
        hoTen: hoTen,
        username: userName,
        password: password,
        phone: phone,
        role: "customer"
    });
    users.push(user);
    localStorage.setItem('users',JSON.stringify(users));
    alert('Đăng ký thành công');
    window.location.href = "dangnhap.html";
}
let input = document.getElementById('tenDangNhap');
input.addEventListener("input", function(){
    let username = input.value;
    if(!/[A-Z]/.test(username)){
        document.getElementById('loiDangnhap').innerHTML = "Tên đăng nhập phải có ít nhất 1 chứ viết hoa";
    }
    else if(!/\d/.test(username)){
        document.getElementById('loiDangnhap').innerHTML = "Tên đăng nhập phải có ít nhất 1 chữ số";
    }
    else{
        document.getElementById('loiDangnhap').innerHTML = "";
    }
});
let input_number = document.getElementById('tel');
input_number.addEventListener("input",function(){
    let phone = input_number.value;
    if(!/[0-9]/.test(phone)){
        document.getElementById('loiSodienthoai').innerHTML = "Số điện thoại bắt buộc phải là số";
    }
    else{
        document.getElementById('loiSodienthoai').innerHTML = "";
    }
});