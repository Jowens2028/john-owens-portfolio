(() => {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  const summary = document.querySelector("#form-errors");
  const status = document.querySelector("#form-status");
  const fields = [
    {
      input: document.querySelector("#contact-name"),
      error: document.querySelector("#name-error"),
      message: "Enter your name.",
      validate(value) {
        return value.trim() ? "" : this.message;
      },
    },
    {
      input: document.querySelector("#contact-email"),
      error: document.querySelector("#email-error"),
      message: "Enter an email address in the format name@example.com.",
      validate(value, input) {
        return value.trim() && input.validity.valid ? "" : this.message;
      },
    },
    {
      input: document.querySelector("#contact-message"),
      error: document.querySelector("#message-error"),
      message: "Enter a short message.",
      validate(value) {
        return value.trim() ? "" : this.message;
      },
    },
  ];

  const updateField = (field) => {
    const message = field.validate(field.input.value, field.input);
    field.input.classList.toggle("is-invalid", Boolean(message));
    if (message) {
      field.input.setAttribute("aria-invalid", "true");
    } else {
      field.input.removeAttribute("aria-invalid");
    }
    field.error.textContent = message;
    field.error.hidden = !message;
    return !message;
  };

  const showSummary = (invalidFields) => {
    summary.replaceChildren();
    const heading = document.createElement("p");
    heading.textContent = "Please correct these fields:";
    summary.append(heading);

    const list = document.createElement("ul");
    invalidFields.forEach((field) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `#${field.input.id}`;
      link.textContent = field.error.textContent;
      item.append(link);
      list.append(item);
    });
    summary.append(list);
    summary.hidden = false;
  };

  const checkForm = () => {
    status.textContent = "";
    const invalidFields = fields.filter((field) => !updateField(field));

    if (invalidFields.length) {
      showSummary(invalidFields);
      invalidFields[0].input.focus();
      return;
    }

    summary.hidden = true;
    summary.replaceChildren();
    status.textContent = "Your entries look complete. No message was sent or stored because this practice form is not connected to a delivery service.";
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    checkForm();
  });

  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (!field.error.hidden) updateField(field);
      if (!summary.hidden) {
        const invalidFields = fields.filter((item) => !updateField(item));
        if (invalidFields.length) {
          showSummary(invalidFields);
        } else {
          summary.hidden = true;
          summary.replaceChildren();
        }
      }
      status.textContent = "";
    });
  });

  summary.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link) return;
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.focus();
    }
  });
})();
