const numarInput=document.getElementById("number");
const rez=document.getElementById("output");
const btn=document.getElementById("convert-btn");

let roman = "";

const decimalToRoman = (nr) => {

  if (nr === 0) return "";
  if (nr >= 1 && nr <= 3) return "I" + decimalToRoman(nr-1);
  if (nr === 4) return "IV";
  if (nr >= 5 && nr <= 8) return "V" + decimalToRoman(nr-5);
  if (nr === 9) return "IX";
  if (nr >= 10 && nr <= 39) return "X" + decimalToRoman(nr-10);
  if (nr >= 40 && nr <= 49) return "XL" + decimalToRoman(nr-40);
  if (nr >= 50 && nr <= 89) return "L" + decimalToRoman(nr-50);
  if (nr >= 90 && nr <= 99) return "XC" + decimalToRoman(nr-90);
  if (nr >= 100 && nr <= 399) return "C" + decimalToRoman(nr-100);
  if (nr >= 400 && nr <= 499) return "CD" + decimalToRoman(nr-400);
  if (nr >= 500 && nr <= 899) return "D" + decimalToRoman(nr-500);
  if (nr >= 900 && nr <= 999) return "CM" + decimalToRoman(nr-900);
  if (nr >=1000) return "M" + decimalToRoman(nr-1000);
}

const checkUserInput = () => {
  const nr = parseInt(numarInput.value);
  rez.classList.add("wrong");

  if(isNaN(nr)) {
    rez.textContent="Please enter a valid number";
    return;
  }
  else if (nr<1) {
    rez.textContent="Please enter a number greater than or equal to 1";
    return;
  }
  else if (nr>3999) {
    rez.textContent="Please enter a number less than or equal to 3999"
    return;
  }
  else{
    rez.classList.remove("wrong");
    roman = decimalToRoman(nr);
    rez.textContent = roman;
  }
}

btn.addEventListener("click", checkUserInput);
numarInput.addEventListener("keydown", (e) => {
  if(e.key === "Enter") checkUserInput();
})