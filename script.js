// 🚦 Traffic light switch logic
function checkLight() {
  const input = document.getElementById("lightInput").value.toLowerCase().trim();
  let response;

  switch (input) {
    case "red":
      response = "🔴 STOP immediately.";
      break;
    case "yellow":
      response = "🟡 Slow down. Prepare to stop.";
      break;
    case "green":
      response = "🟢 GO if the way is clear.";
      break;
    case "flashing red":
      response = "🚨 STOP completely, then proceed with caution.";
      break;
    case "flashing yellow":
      response = "⚠️ Caution — slow down, proceed carefully.";
      break;
    case "red arrow":
      response = "🔴⬅️ STOP. No turns allowed unless signs permit.";
      break;
    case "green arrow":
      response = "🟢➡️ GO in the direction of the arrow if safe.";
      break;
    default:
      response = "❌ Invalid input. Try: red, yellow, green, flashing red, green arrow, etc.";
  }

  document.getElementById("lightOutput").innerText = response;
}

// 🎓 Updated Grade converter logic (detailed ranges)
function convertGrade() {
  const grade = parseFloat(document.getElementById("gradeInput").value);
  let letter;

  if (grade >= 94 && grade <= 100) {
    letter = "A";
  } else if (grade >= 90) {
    letter = "A-";
  } else if (grade >= 87) {
    letter = "B+";
  } else if (grade >= 84) {
    letter = "B";
  } else if (grade >= 80) {
    letter = "B-";
  } else if (grade >= 77) {
    letter = "C+";
  } else if (grade >= 74) {
    letter = "C";
  } else if (grade >= 70) {
    letter = "C-";
  } else if (grade >= 67) {
    letter = "D+";
  } else if (grade >= 64) {
    letter = "D";
  } else if (grade >= 60) {
    letter = "D-";
  } else if (grade >= 0) {
    letter = "F";
  } else {
    letter = "Invalid input. Enter a number from 0 to 100.";
  }

  document.getElementById("gradeOutput").innerText = "Your letter grade is: " + letter;
}

