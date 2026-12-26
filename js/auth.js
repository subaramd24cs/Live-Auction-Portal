(function(){
  const S=window.AuctionStore, A=window.AuctionApp;
  function validateEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}
  function showError(form,message){let el=form.querySelector('.form-message');if(!el){el=document.createElement('div');el.className='auth-alert form-message';form.prepend(el)}el.textContent=message}
  document.querySelectorAll('.password-toggle').forEach(btn=>btn.addEventListener('click',()=>{const input=btn.parentElement.querySelector('input');input.type=input.type==='password'?'text':'password';btn.innerHTML=`<i class="fa-solid fa-eye${input.type==='password'?'':'-slash'}"></i>`}));
  const reg=document.querySelector('#registerForm');
  if(reg)reg.addEventListener('submit',e=>{
    e.preventDefault();const d=new FormData(reg);const name=d.get('name').trim(),email=d.get('email').trim().toLowerCase(),phone=d.get('phone').trim(),password=d.get('password'),confirm=d.get('confirm');
    if(name.length<2||!validateEmail(email)||phone.length<7||password.length<6||password!==confirm){showError(reg,'Please complete every field correctly. Passwords must match and be at least 6 characters.');return}
    const users=S.get('users');if(users.some(u=>u.email===email)){showError(reg,'An account with this email already exists.');return}
    const user={id:S.uid('user'),name,email,phone,password:S.hash(password),role:'bidder',createdAt:new Date().toISOString()};
    users.push(user);S.set('users',users);A.toast('Registration successful. Please sign in.');setTimeout(()=>location.href='login.html',500);
  });
  const login=document.querySelector('#loginForm');
  if(login)login.addEventListener('submit',e=>{
    e.preventDefault();const d=new FormData(login),email=d.get('email').trim().toLowerCase(),password=d.get('password');
    if(!validateEmail(email)||!password){showError(login,'Enter a valid email and password.');return}
    let user=S.get('users').find(u=>u.email===email&&u.password===S.hash(password));
    if(!user){showError(login,'Invalid demo account credentials.');return}
    S.set('session',{id:user.id,name:user.name,email:user.email,role:user.role});location.href=user.role==='admin'?'admin.html':'index.html';
  });
})();
