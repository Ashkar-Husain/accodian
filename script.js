
const accordionModal = new bootstrap.Modal(
  document.getElementById("accordionModal")
);

function createNewAccordion() {
  const title = document.querySelector("#title").value.trim();
  const description = document.querySelector("#description").value.trim();

  let error = 0;
  if (!title) {
    document.querySelector("#title_error").innerHTML =
      "This is field is required!";
    error++;
  } else {
    document.querySelector("#title_error").innerHTML = "";
  }

  if (!description) {
    document.querySelector("#description_error").innerHTML =
      "This is field is required!";
    error++;
  } else {
    document.querySelector("#description_error").innerHTML = "";
  }
  const accordions = JSON.parse(localStorage.getItem("accordions")) || [];

  const accordion = {
    id: Date.now(),
    title: title,
    description: description,
  };

  accordions.push(accordion);
  localStorage.setItem("accordions", JSON.stringify(accordions));
  accordionModal.hide();
  document.querySelector("#title").value = "";
  document.querySelector("#description").value = "";
  alert("Data inserted successfully!");
  showAccordion();
}

function showAccordion() {
  const accordion = document.querySelector(".accordions");
  const accordions = JSON.parse(localStorage.getItem("accordions")) || [];

  let acc = "";
  
  for (let ac of accordions) {
    acc += `
        <div class="accordion">
        <h4>
          ${ac.title} <span><i class="fa fa-plus"></i></span>
        </h4>
        <p class="para">${ac.description}</p>
      </div>
        `;
  }
  accordion.innerHTML = acc;
  expandAccordion();
}

function expandAccordion(){
    const plusIcons = document.querySelectorAll(".fa-plus");

plusIcons.forEach((icon) => {
  icon.addEventListener("click", () => {
    const accordion = icon.closest(".accordion");
    const para = accordion.querySelector(".para");

    para.classList.toggle("active");
    icon.classList.toggle("fa-plus");
    icon.classList.toggle("fa-minus");
  });
});

}

showAccordion();
