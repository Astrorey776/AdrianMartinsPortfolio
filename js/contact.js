const form = document.querySelector("#contact");
const button = form.querySelector("button");
const statusText = form.querySelector("[role=status]");
const fields = [...form.querySelectorAll("input, textarea")];

const required = {
  name: "Enter your name.",
  email: "Enter your email address.",
  message: "Enter a message.",
};

function validate(field) {
  let error = "";
  if (!field.value.trim()) error = required[field.name];
  else if (!field.validity.valid) error = "Enter a valid email address, such as name@example.com.";
  document.getElementById(field.id + "-error").textContent = error;
  field.setAttribute("aria-invalid", String(Boolean(error)));
  return !error;
}

form.addEventListener("input", ({ target }) => {
  if (target.hasAttribute("aria-invalid")) validate(target);
  if (!button.disabled) statusText.textContent = "";
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (button.disabled) return;
  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) {
    statusText.textContent = "Check the highlighted fields before sending.";
    invalid[0].focus();
    return;
  }

  button.disabled = true;
  fields.forEach((field) => (field.readOnly = true));
  statusText.textContent = "Sending your message…";
  const params = Object.fromEntries(fields.map((field) => [field.name, field.value.trim()]));
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        service_id: "service_gfuh9rf",
        template_id: "template_olth8dk",
        user_id: "GuejPo4T-bkdr2nfu",
        template_params: params,
      }),
    });
    if (!response.ok) throw new Error();
    form.reset();
    statusText.textContent = "Thank you. Your message has been sent.";
  } catch {
    statusText.textContent = "I couldn’t confirm delivery. Please try again or reach me on LinkedIn.";
  } finally {
    clearTimeout(timeout);
    fields.forEach((field) => (field.readOnly = false));
    button.disabled = false;
  }
});

form.noValidate = true;
statusText.textContent = "";
button.hidden = false;
