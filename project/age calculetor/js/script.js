function resultage() {
  let today = new Date();
  let birthdateinput = document.getElementById("dateofbirth").value;
  let birthdateparts = birthdateinput.split("-");
  let birthDay = birthdateparts[2];
  let birthMonth = birthdateparts[1] - 1;
  let birthYear = birthdateparts[0];
  const birthDate = new Date(birthYear, birthMonth, birthDay);
  const ageInMilliSeconds= today - birthDate;
  
  const ageInSecond=Math.floor(ageInMilliSeconds/1000);
  const ageInMinutes=Math.floor(ageInSecond/60);
  const ageInHours=Math.floor(ageInMinutes/60);
  const ageInDays=Math.floor(ageInHours/24);
  const ageInWeeks=Math.floor(ageInDays/7);
  const ageInMonths=Math.floor(ageInDays/30.436875);
  const ageInYears=Math.floor(ageInDays/365.25);

  let resultcontainer = document.getElementById("resultcontainer");
  let result = document.getElementById("result");
  result.innerHTML = `

  <div class="result_item">
                <h3>Age:</h3>
 <p>${ageInYears} Years ${ageInMonths % 12}Months ${
    ageInDays % 30
  } Days</p>
 </div>
  <div class="result_item">
                <h3>Months Pass:</h3>
                <p>${ageInMonths} Weeks</p>
              </div>
               <div class="result_item">
                <h3>Weeks Pass</h3>
                <p>${ageInWeeks}</p>
              </div>
              <div class="result_item">
                <h3>Days Pass</h3>
                <p>${ageInDays}</p>
              </div>
              <div class="result_item">
                <h3>Hour Pass</h3>
                <p>${ageInHours}</p>
              </div>
              <div class="result_item">
                <h3>Minutes Pass</h3>
                <p>${ageInMinutes}</p>
              </div>
              <div class="result_item">
                <h3>Second Pass</h3>
                <p>${ageInSecond}</p>
              </div>
              
  `;
  
}
let agecalculator = document.getElementById("calculateage");
agecalculator.addEventListener("submit", (Event) => {
  Event.preventDefault();
  resultage();
});
