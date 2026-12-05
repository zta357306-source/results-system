// كلاس الطالب مع الحقول الخاصة (#) ودوال set للحماية
class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  static #validateNumber(value, label) {
    if (value === "" || value === null || value === undefined || String(value).trim() === "") {
      throw new Error(`حقل ${label} فارغ، من فضلك أدخل قيمة.`);
    }
    const num = Number(value);
    if (Number.isNaN(num)) {
      throw new Error(`قيمة ${label} يجب أن تكون رقماً.`);
    }
    if (num < 0 || num > 100) {
      throw new Error(`قيمة ${label} يجب أن تكون بين 0 و 100.`);
    }
    return num;
  }

  get name() { return this.#name; }
  set name(value) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error("اسم الطالب مطلوب ولا يمكن أن يكون فارغاً.");
    }
    this.#name = value.trim();
  }

  get grade1() { return this.#grade1; }
  set grade1(value) { this.#grade1 = Student.#validateNumber(value, "درجة المادة الأولى"); }

  get grade2() { return this.#grade2; }
  set grade2(value) { this.#grade2 = Student.#validateNumber(value, "درجة المادة الثانية"); }

  get grade3() { return this.#grade3; }
  set grade3(value) { this.#grade3 = Student.#validateNumber(value, "درجة المادة الثالثة"); }

  get attendance() { return this.#attendance; }
  set attendance(value) { this.#attendance = Student.#validateNumber(value, "نسبة الحضور"); }

  get average() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

const studentsList = [];

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

function showError(message) {
  errorBox.textContent = message;
  errorBox.classList.remove("d-none");
}

function clearError() {
  errorBox.textContent = "";
  errorBox.classList.add("d-none");
}

function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderStudents() {
  studentsBox.innerHTML = `<ul>${studentsList
    .map((s) => `<li>${escapeHTML(s.name)} - المتوسط: ${s.average.toFixed(2)} - الحضور: ${s.attendance}%</li>`)
    .join("")}</ul>`;
}

addBtn.onclick = function () {
  try {
    const student = new Student(
      nameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );
    studentsList.push(student);
    clearError();
    renderStudents();
    [nameInput, grade1Input, grade2Input, grade3Input, attendanceInput].forEach((i) => (i.value = ""));
  } catch (error) {
    showError(error.message);
  }
};

mercyBtn.onclick = function () {
  // Filter: المتوسط بين 40 و 49
  const struggling = studentsList.filter((s) => s.average >= 40 && s.average < 50);

  // Map: إضافة 5 درجات رأفة
  const adjusted = struggling.map((s) => ({ name: s.name, newAverage: s.average + 5 }));

  // Reduce: جمع المتوسطات الجديدة
  const total = adjusted.reduce((sum, s) => sum + s.newAverage, 0);
  const overall = adjusted.length === 0 ? 0 : total / adjusted.length;

  if (adjusted.length === 0) {
    reportBox.innerHTML = `<div class="alert alert-info mb-0">لا يوجد طلاب متعثرون (متوسط بين 40 و 49).</div>`;
    return;
    }
