const checkSession = function(){
    let userSession = JSON.parse(localStorage.getItem('user_session'));

    if (userSession){
        const now = new Date().getItem();
        if (now > userSession.expiry){
            localStorage.removeItem('user_session');
            window.location.href = 'login.html';
        }else{
            console.log('Phiên còn hợp lệ.')
        }
    }else{
        window.location.href = '';
    }
}

export { checkSession };