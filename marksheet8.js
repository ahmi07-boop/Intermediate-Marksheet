// ===== Popup function (Error + Success) =====
function showPopup(message, type = "error") {
  let popup = document.createElement("div");
  popup.innerHTML = `<p>${message}</p>`;
  popup.classList.add("popup", type);
  document.body.appendChild(popup);

  setTimeout(() => popup.remove(), 3000);

  if (!document.getElementById("popup-style")) {
    const style = document.createElement("style");
    style.id = "popup-style";
    style.innerHTML = `
      .popup {
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        padding: 12px 20px;
        border-radius: 10px;
        font-weight: bold;
        z-index: 9999;
        animation: shake 0.5s ease-in-out, fadeout 3s forwards;
      }
      .popup.error {
        background: #ff0044;
        color: #fff;
        box-shadow: 0 0 15px #ff0044, 0 0 30px #ff3366;
      }
      .popup.success {
        background: #00cc66;
        color: #fff;
        box-shadow: 0 0 15px #00cc66, 0 0 30px #33ff99;
      }
      @keyframes shake {
        0%, 100% { transform: translateX(-50%); }
        20% { transform: translateX(-60%); }
        40% { transform: translateX(-40%); }
        60% { transform: translateX(-60%); }
        80% { transform: translateX(-40%); }
      }
      @keyframes fadeout {
        0% { opacity: 1; }
        80% { opacity: 1; }
        100% { opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}
function showError(message) { showPopup(message, "error"); }
function showSuccess(message) { showPopup(message, "success"); }

// ===== Base page styles =====
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.background = "#0f0f0f";
document.body.style.color = "#fff";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.minHeight = "100vh";

// ===== Form Creation =====
const form = document.createElement("form");
form.style.background = "#1a1a1a";
form.style.padding = "20px";
form.style.borderRadius = "12px";
form.style.boxShadow = "0 0 15px rgba(0,255,200,0.5)";
form.style.display = "flex";
form.style.flexDirection = "column";
form.style.gap = "12px";
form.style.width = "300px";

form.innerHTML = `
  <h2 style="text-align:center; color:#00ffcc;">Enter Details</h2>
  <input type="text" id="name" placeholder="Your Name" required style="padding:10px; border:none; border-radius:8px;">
  <input type="file" id="profile" accept="image/*" required style="color:white;">
  <img id="preview" style="
    display:none;
    margin:auto;
    margin-top:10px;
    width:80px;
    height:80px;
    border-radius:50%;
    border:2px solid #00ffcc;
    object-fit:cover;
    object-position:center;
  ">
  <button type="button" id="removeImageBtn" style="
    display:none;
    margin:auto;
    margin-top:6px;
    padding:6px 12px;
    background:#ff0044;
    color:#fff;
    border:none;
    border-radius:6px;
    cursor:pointer;
    font-size:0.9em;
  ">Remove Image</button>

  <input type="number" id="urdu" placeholder="Urdu Marks (out of 200)" required>
  <input type="number" id="english" placeholder="English Marks (out of 200)" required>
  <input type="number" id="islamic" placeholder="Islamic Education Marks (out of 50)" required>
  <input type="number" id="pakistan" placeholder="Pakistan Studies Marks (out of 50)" required>
  <input type="number" id="sociology" placeholder="Sociology Marks (out of 200)" required>
  <input type="number" id="economics" placeholder="Economics Marks (out of 200)" required>
  <input type="number" id="elective" placeholder="English Elective Marks (out of 200)" required>
  
  <button type="submit" style="padding:12px; background:#00ffcc; border:none; border-radius:8px; cursor:pointer; font-weight:bold;">Generate Marksheet</button>
`;
document.body.appendChild(form);

// ===== Image preview & remove logic =====
const profileInput = form.querySelector("#profile");
const previewImg = form.querySelector("#preview");
const removeImageBtn = form.querySelector("#removeImageBtn");

profileInput.addEventListener("change", () => {
  const file = profileInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      previewImg.src = e.target.result;
      previewImg.style.display = "block";
      removeImageBtn.style.display = "block";
    };
    reader.readAsDataURL(file);
  } else {
    previewImg.style.display = "none";
    removeImageBtn.style.display = "none";
  }
});

removeImageBtn.addEventListener("click", () => {
  profileInput.value = "";
  previewImg.src = "";
  previewImg.style.display = "none";
  removeImageBtn.style.display = "none";
});

// ===== Validation =====
function validateInputs(name, marks, profilePic) {
  if (!/^[A-Za-z\s]+$/.test(name)) {
    showError("❌ Name must contain only letters and spaces!");
    return false;
  }
  if (!profilePic) {
    showError("❌ Please upload a profile picture!");
    return false;
  }
  const maxMarks = { urdu:200, english:200, islamic:50, pakistan:50, sociology:200, economics:200, elective:200 };
  for (let subject in marks) {
    let value = marks[subject];
    if (isNaN(value)) {
      showError(`❌ ${subject.toUpperCase()} must be a number!`);
      return false;
    }
    if (value < 0 || value > maxMarks[subject]) {
      showError(`❌ ${subject.toUpperCase()} marks must be between 0 and ${maxMarks[subject]}!`);
      return false;
    }
  }
  return true;
}

// ===== Submit handler =====
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const profilePic = document.getElementById("profile").files[0];
  const marks = {
    urdu:+document.getElementById("urdu").value,
    english:+document.getElementById("english").value,
    islamic:+document.getElementById("islamic").value,
    pakistan:+document.getElementById("pakistan").value,
    sociology:+document.getElementById("sociology").value,
    economics:+document.getElementById("economics").value,
    elective:+document.getElementById("elective").value
  };
  if (!validateInputs(name, marks, profilePic)) return;

  const total = Object.values(marks).reduce((a,b)=>a+b,0);
  const percentage = Number(((total/1100)*100).toFixed(2));
  let grade="Fail";
  if (percentage>=80) grade="A+";
  else if (percentage>=70) grade="A";
  else if (percentage>=60) grade="B";
  else if (percentage>=50) grade="C";

  const reader = new FileReader();
  reader.onload = function(event){
    const imgURL = event.target.result;

    const logoURL = "BISE Karachi Logo.png";
    const stampURL = "Stamp.webp"; // ✅ provide your own stamp image file

    document.body.innerHTML = `
      <div class="card">
        <div class="header">
          <img src="${logoURL}" class="logo" alt="Logo">
          <h2>BOARD OF INTERMEDIATE EDUCATION KARACHI</h2>
          <h5>H.S.C PART - I & II INTERMEDIATE EDUCATION (Annual - 2022)
          <p>Statement of Marks</p>
        </div>
        <div class="profile">
          <img src="${imgURL}" alt="Profile">
          <h3>${name}</h3>
        </div>
        <table>
          <tr><th>Subject</th><th>Marks Obtained</th><th>Total</th></tr>
          <tr><td>Urdu</td><td>${marks.urdu}</td><td>200</td></tr>
          <tr><td>English</td><td>${marks.english}</td><td>200</td></tr>
          <tr><td>Islamic Education</td><td>${marks.islamic}</td><td>50</td></tr>
          <tr><td>Pakistan Studies</td><td>${marks.pakistan}</td><td>50</td></tr>
          <tr><td>Sociology</td><td>${marks.sociology}</td><td>200</td></tr>
          <tr><td>Economics</td><td>${marks.economics}</td><td>200</td></tr>
          <tr><td>English Elective</td><td>${marks.elective}</td><td>200</td></tr>
        </table>
        <div class="result">
          <p><b>Total Marks:</b> ${total} / 1100</p>
          <p><b>Percentage:</b> ${percentage}%</p>
          <p><b>Grade:</b> ${grade}</p>
        </div>
       <div class="signatures"> 
        <div>
          <hr>
          <p>Prepared By IT Department</p>
          <hr>
          <p>Checked By</p>
        </div>
        <div>
          <hr>
          <p>Controller of Examinations</p>
          <p style="margin-top:20px;"><b>Date: </b><span id="autoDate"></span></p>
          <img src="${stampURL}" class="stamp" alt="Official Stamp">
        </div>
      </div>
        <button id="printBtn">🖨 Print Out</button>
        <button id="downloadBtn">⬇ Download PDF</button>
      </div>
    `;

    const style=document.createElement("style");
    style.innerHTML=`
      .card {
        background:#111;
        border-radius:16px;
        padding:20px;
        max-width:500px;
        width:90%;
        margin:auto;
        box-shadow:0 0 25px #00ffcc, 0 0 50px #00ffaa;
        transition:transform 0.3s, box-shadow 0.3s;
      }
      .card:hover {
        transform:scale(1.03);
        box-shadow:0 0 40px #00ffcc, 0 0 80px #00ffaa;
      }
      .header {
        text-align:center;
        margin-bottom:15px;
      }
      .header .logo {
        width:80px;
        height:80px;
        object-fit:contain;
        margin-bottom:10px;
      }
      .header h2 {
        margin:0;
        position: relative;
        display: inline-block;
        color: #fff;
        font-family: "Georgia", "Times New Roman", serif;
      }
      .header h5 {
        margin:30px;
        position: relative;
        display: inline-block;
        color: #fff;
      }
      .header h2::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: -6px;
        width: 100%;
        height: 3px;
        background: #00ffcc;
        box-shadow: 0 0 8px #00ffcc, 0 0 16px #00ffaa;
      }
      .header p {
        margin:30px;
        position: relative;
        display: inline-block;
        color: #fff;
        font-weight: bold;
        font-size: 28px;
      }
      .header p::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: -4px;
        width: 100%;
        height: 2px;
        background: #00ffaa;
        box-shadow: 0 0 6px #00ffaa, 0 0 12px #00ffcc;
      }
      .profile { text-align:center; margin-bottom:20px; }
      .profile img {
        width:120px; height:120px; border-radius:50%;
        border:3px solid #00ffcc; margin-bottom:10px;
        object-fit:cover; object-position:center;
      }
      table { width:100%; border-collapse:collapse; margin-bottom:20px; }
      table th, table td {
        border:1px solid #444; padding:10px; text-align:center;
      }
      table th { background:#00ffcc; color:#000; }
      .result { text-align:center; font-size:1.1em; font-weight:bold; margin-bottom:20px; }
      .signatures {
        display:flex;
        justify-content:space-between;
        margin:30px 20px 10px;
      }
      .signatures div {
        text-align:center;
        width:45%;
      }
      .signatures hr {
        border:none;
        border-top:2px solid #00ffcc;
        margin-top:45px;
        margin-bottom:10px;
      }
      .stamp {
        margin-top:15px;
        width:100px;
        height:100px;
        object-fit:contain;
        opacity:0.8;
      }
      #printBtn, #downloadBtn {
        display:block; margin:12px auto; padding:12px 20px;
        border:none; border-radius:10px; font-weight:bold;
        cursor:pointer; transition:transform 0.3s, box-shadow 0.3s;
      }
      #printBtn { background:#ffaa00; color:#000; }
      #printBtn:hover { transform:scale(1.05); box-shadow:0 0 15px #ffaa00, 0 0 30px #ffcc66; }
      #downloadBtn { background:#00ffcc; color:#000; }
      #downloadBtn:hover { transform:scale(1.05); box-shadow:0 0 15px #00ffcc, 0 0 30px #00ffaa; }
      @media print {
        #printBtn, #downloadBtn { display:none !important; }
        body { background:#fff !important; color:#000 !important; }
        .card { box-shadow:none !important; border:1px solid #000 !important; }
      }
    `;
    document.head.appendChild(style);

    // ✅ Autofill today's date
    const today = new Date();
    const formattedDate = today.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
    document.getElementById("autoDate").textContent = formattedDate;

    showSuccess("✅ Marksheet generated successfully!");

    // Print button logic
    document.getElementById("printBtn").addEventListener("click", () => {
      window.print();
    });

    // Download PDF button logic
    document.getElementById("downloadBtn").addEventListener("click",()=>{
      const card=document.querySelector(".card");
      html2canvas(card).then((canvas)=>{
        const imgData=canvas.toDataURL("image/png");
        const { jsPDF }=window.jspdf;
        const pdf=new jsPDF("p","mm","a4");
        const imgWidth=190;
        const imgHeight=(canvas.height*imgWidth)/canvas.width;
        pdf.addImage(imgData,"PNG",10,10,imgWidth,imgHeight);
        pdf.save("Marksheet_"+name.replace(/\s+/g,"_")+".pdf");
      });
    });
  };
  reader.readAsDataURL(profilePic);
});
