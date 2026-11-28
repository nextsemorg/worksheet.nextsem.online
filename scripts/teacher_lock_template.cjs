const fs = require('fs');
const path = require('path');

const PASSWORD = 'password 24031989'; // User requested: password 24031989 (we accept both '24031989' and 'password 24031989')

// Reusable Password Lock HTML & JS overlay
function getPasswordLockOverlay(sheetTitle) {
  return `
  <!-- TEACHER PASSWORD PROTECTION MODAL -->
  <div id="teacherLockOverlay" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(8px); z-index: 999999; display: flex; align-items: center; justify-content: center; font-family: 'Nunito', sans-serif;">
    <div style="background: #ffffff; width: 90%; max-width: 440px; padding: 28px; border-radius: 16px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); text-align: center; border: 2px solid #3b82f6;">
      <div style="font-size: 40px; margin-bottom: 12px;">🔒</div>
      <h2 style="font-size: 20px; font-weight: 900; color: #0f172a; margin: 0 0 6px 0;">Teacher's Solution Key</h2>
      <p style="font-size: 13px; color: #64748b; margin: 0 0 20px 0;">This document contains answers and model solutions. Enter the teacher passcode to unlock.</p>
      
      <div style="margin-bottom: 16px;">
        <input type="password" id="teacherPassInput" placeholder="Enter Teacher Passcode" style="width: 100%; padding: 12px 16px; border: 2px solid #cbd5e1; border-radius: 8px; font-size: 16px; font-weight: 800; text-align: center; letter-spacing: 2px; outline: none; box-sizing: border-box;" onkeypress="if(event.key === 'Enter') unlockTeacherKey();" autofocus>
      </div>

      <div id="lockErrorMsg" style="color: #ef4444; font-size: 13px; font-weight: 800; min-height: 20px; margin-bottom: 12px;"></div>

      <button onclick="unlockTeacherKey()" style="width: 100%; background: #2563eb; color: #ffffff; padding: 12px; border: none; border-radius: 8px; font-size: 15px; font-weight: 900; cursor: pointer; transition: all 0.2s;">
        Unlock Solution Key
      </button>

      <div style="margin-top: 16px; font-size: 11px; font-weight: 700; color: #94a3b8;">
        Protected NextSem Pedagogical Resource • For Teacher & Tutor Evaluation Only
      </div>
    </div>
  </div>

  <style>
    @media print {
      #teacherLockOverlay { display: none !important; }
      body.locked-mode { display: none !important; }
    }
  </style>

  <script>
    document.body.classList.add('locked-mode');
    function unlockTeacherKey() {
      const input = document.getElementById('teacherPassInput').value.trim();
      const err = document.getElementById('lockErrorMsg');
      // Accepts both 24031989 and "password 24031989"
      if (input === '24031989' || input.toLowerCase() === 'password 24031989') {
        document.getElementById('teacherLockOverlay').style.display = 'none';
        document.body.classList.remove('locked-mode');
        sessionStorage.setItem('teacher_auth_24031989', 'true');
      } else {
        err.innerText = 'Incorrect passcode! Please check and try again.';
        document.getElementById('teacherPassInput').select();
      }
    }
    // Auto unlock if session already authenticated in this tab
    if (sessionStorage.getItem('teacher_auth_24031989') === 'true') {
      document.getElementById('teacherLockOverlay').style.display = 'none';
      document.body.classList.remove('locked-mode');
    }
  </script>
  `;
}

console.log('Password Lock Template Defined with Passcode: 24031989');
