import { auth } from './firebase-config.js';
import { signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js';

const inpEmail = document.querySelector("#email");
const inpPwd = document.querySelector("#password");
const loginform = document.querySelector("#login-form");

const handleLogin = function(event) {
    event.preventDefault();

    let email = inpEmail.value;
    let password = inpPwd.value;

    if (!email || !password){
        alert("Vui lòng điền đầy đủ thông tin");
        return;
    }

    signInWithEmailAndPassword(auth, email, password)
    .then((userCredential)=>{
        const user = userCredential.user;

        const userSession = {
            user: {
                email:user.email
            },
            expiry: new Date().getTime() + 2*60*60*1000 // 2h sau để tính thời điểm đnhap htai
        };
        

        localStorage.setItem('user_session', JSON.stringify(userSession));
        alert("Đăng nhập thành công!");
        window.location.href = '/client/trangchu.html';

    })
    .catch(e =>{
        alert("Lỗi: "+e.message);
    });
}

loginform.addEventListener('submit', handleLogin);
