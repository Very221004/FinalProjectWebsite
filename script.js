// script.js — calculator, form validation (realtime), helpers
document.addEventListener('DOMContentLoaded', function(){
  /*** Calculator functions ***/
  window.press = function(val){
    const d = document.getElementById('display');
    if(!d) return;
    if(d.value === '' || d.value === '0') d.value = String(val);
    else d.value = d.value + String(val);
  };

  window.clearDisplay = function(){
    const d = document.getElementById('display');
    if(d) d.value = '';
  };

  window.calculate = function(){
    const d = document.getElementById('display');
    if(!d) return;
    try{
      if(!/^[0-9+\-*/().\s]+$/.test(d.value)) { 
        alert('Invalid characters'); 
        return; 
      }
      const res = Function('"use strict";return (' + d.value + ')')();
      d.value = String(res);
    }catch(e){
      alert('Error in expression');
    }
  };

  /*** DOM event binding ***/
  document.querySelectorAll(".calc-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.value;

      if(value === "C") return clearDisplay();
      if(value === "=") return calculate();

      press(value);
    });
  });

  /*** Registration realtime validation ***/
  const rules = {
    fname: v => v.length>0 && v.length<=40,
    lname: v => v.length>0 && v.length<=40,
    nim: v => /^\d{1,7}$/.test(v),
    phone: v => /^\d{7,15}$/.test(v),
    email: v => /^[A-Za-z0-9._%+-]+@unai\.edu$/.test(v),
    password: v => /^(?=.{8,16}$)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]+$/.test(v)
  };

  const errMsgs = {
    fname: 'First name required (max 40 chars).',
    lname: 'Last name required (max 40 chars).',
    nim: 'NIM harus angka (maks 7 digit).',
    phone: 'Phone numeric 7-15 digit.',
    email: 'Email harus valid dan berakhiran @unai.edu.',
    password: 'Password 8-16, min 1 uppercase, 1 lowercase, 1 number, tanpa simbol.'
  };

  const fields = ['fname','lname','nim','phone','email','password'];
  function validateField(id){
    const el = document.getElementById(id);
    const err = document.getElementById('err-'+id);
    if(!el || !err) return false;
    const val = el.value.trim();
    const ok = rules[id](val);
    if(!ok) { err.textContent = errMsgs[id]; el.classList.add('invalid'); }
    else { err.textContent = ''; el.classList.remove('invalid'); }
    return ok;
  }

  function updateFormStatus(){
    const allOk = fields.every(f => validateField(f));
    const btn = document.getElementById('submitBtn');
    if(btn) btn.disabled = !allOk;
    return allOk;
  }

  // Attach listeners
  fields.forEach(id=>{
    const el = document.getElementById(id);
    if(!el) return;
    el.addEventListener('input', function(){ validateField(id); updateFormStatus(); });
    el.addEventListener('blur', function(){ validateField(id); updateFormStatus(); });
  });

  // Submit
  const form = document.getElementById('regForm');
  if(form){
    form.addEventListener('submit', function(evt){
      evt.preventDefault();
      if(!updateFormStatus()) return;
      alert('Registration Successful');
      form.reset();
      updateFormStatus();
    });
  }
});
