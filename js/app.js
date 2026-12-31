// Build the dashboard, farming tools, and placeholder views from starter data.
(function () {
  const data = window.KISAN_SATHI_DATA;
  const grid = document.getElementById("feature-grid");
  const homeView = document.getElementById("home-view");
  const sectionView = document.getElementById("section-view");
  const languageButton = document.getElementById("language-toggle");
  const backButton = document.getElementById("back-button");
  const calculatorContainer = document.getElementById("calculator-container");
  let language = "en";
  let activeFeature = null;
  const formValues = {};
  const calculatedFeatures = {};
  const invalidFields = {};
  const toolState = {
    shopsLocation: "",
    shopsError: "",
    shopsLoading: false,
    shopsResults: [],
    marketState: "rajasthan",
    marketDistrict: "jaipur",
    marketCrop: "wheat",
    schemeQuery: "",
    schemeCategory: "all",
    powerLocation: "",
    powerError: "",
    weatherLocation: "",
    weatherError: "",
    weatherLoading: false,
    weatherResult: null,
    weatherRequestId: 0,
    diseaseCrop: "wheat",
    diseaseSymptoms: [],
    diseasePhotoFile: null,
    diseasePhotoUrl: "",
    diseaseError: "",
    diseaseResults: false,
    diseaseAiLoading: false,
    diseaseAiError: "",
    diseaseAiResult: null
  };
  const powerStorageKey = "kisanSathiPowerHistoryV1";
  const fertilizerResultsStorageKey = "kisanSathiFertilizerResultsV1";

  const textElements = {
    eyebrow: document.getElementById("welcome-eyebrow"),
    greeting: document.getElementById("welcome-title"),
    welcome: document.getElementById("welcome-copy"),
    back: document.getElementById("back-label"),
    sectionEyebrow: document.getElementById("section-eyebrow"),
    sectionCopy: document.getElementById("section-copy"),
    footer: document.getElementById("footer-copy")
  };

  const calculatorTitles = {
    seeding: "seedingTitle",
    fertilizer: "fertilizerTitle",
    irrigation: "irrigationTitle",
    "crop-advisor": "advisorTitle"
  };
  const interactiveTitles = {
    "disease-doctor": "diseaseTitle",
    "shops-kvk": "shopsTitle",
    "mandi-rates": "mandiTitle",
    "govt-schemes": "schemesTitle",
    "power-cut": "powerTitle",
    weather: "weatherTitle"
  };

  // Keep the form shape in one place so all calculator views share the same helpers.
  const calculatorFields = {
    seeding: ["crop", "area", "unit", "bighaSize", "sowingMethod"],
    fertilizer: ["crop", "area", "unit", "bighaSize", "soil", "stage"],
    irrigation: ["crop", "sowingDate", "soil"],
    "crop-advisor": ["season", "soil", "water"]
  };

  function localized(item) {
    return item[language];
  }

  function renderCards() {
    grid.replaceChildren();

    data.features.forEach(function (feature) {
      const card = document.createElement("button");
      const icon = document.createElement("span");
      const text = document.createElement("span");
      const title = document.createElement("span");
      const subtitle = document.createElement("span");

      card.className = "feature-card";
      card.type = "button";
      icon.className = "card-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = feature.icon;
      text.className = "card-text";
      title.className = "card-title";
      title.textContent = language === "en" ? feature.en : feature.hi;
      subtitle.className = "card-subtitle";
      subtitle.textContent = language === "en" ? feature.enHint : feature.hiHint;
      card.setAttribute("aria-label", title.textContent + ": " + subtitle.textContent);

      text.append(title, subtitle);
      card.append(icon, text);
      card.addEventListener("click", function () {
        openFeature(feature);
      });
      grid.append(card);
    });
  }

  // Update shared labels, then redraw the current view in the selected language.
  function renderLanguage() {
    const copy = data.copy[language];
    Object.keys(textElements).forEach(function (key) {
      textElements[key].textContent = copy[key];
    });
    languageButton.textContent = copy.languageButton;
    languageButton.setAttribute("aria-label", copy.languageLabel);
    grid.setAttribute("aria-label", copy.toolsLabel);
    document.documentElement.lang = language === "en" ? "en" : "hi";
    renderCards();

    if (activeFeature) {
      renderSection(activeFeature);
    }
  }

  function makeField(feature, name, options) {
    const field = document.createElement("div");
    const label = document.createElement("label");
    const controlId = "field-" + name;
    const savedValues = formValues[feature.id] || {};
    let control;

    field.className = "form-field";
    label.className = "form-label";
    label.htmlFor = controlId;
    label.textContent = options.label;
    field.append(label);

    if (options.choices) {
      control = document.createElement("select");
      options.choices.forEach(function (choice) {
        const option = document.createElement("option");
        option.value = choice.id;
        option.textContent = choice[language] || choice.label;
        control.append(option);
      });
    } else {
      control = document.createElement("input");
      control.type = options.type;
      if (options.type === "number") {
        control.min = "0.01";
        control.step = "any";
        control.inputMode = "decimal";
      }
    }

    control.id = controlId;
    control.name = name;
    control.className = "form-control";
    control.required = options.required !== false;
    if (options.value !== undefined) {
      control.value = savedValues[name] === undefined ? options.value : savedValues[name];
    } else if (savedValues[name] !== undefined) {
      control.value = savedValues[name];
    }
    field.append(control);
    return { field: field, control: control };
  }

  function formChoices(name) {
    if (name === "crop") {
      return data.crops;
    }
    if (name === "unit") {
      return data.units;
    }
    if (name === "soil") {
      return data.soils;
    }
    if (name === "sowingMethod") {
      return [
        { id: "line", label: data.ui[language].line },
        { id: "broadcast", label: data.ui[language].broadcast }
      ];
    }
    if (name === "stage") {
      return [
        { id: "sowing", label: data.ui[language].sowing },
        { id: "topDressing", label: data.ui[language].topDressing }
      ];
    }
    if (name === "season") {
      return data.advisorOptions.seasons;
    }
    if (name === "water") {
      return data.advisorOptions.water;
    }
    return null;
  }

  function fieldLabel(name) {
    const ui = data.ui[language];
    if (name === "sowingMethod") {
      return ui.sowingMethod;
    }
    return ui[name];
  }

  function refreshBighaField(form) {
    const unitSelect = form.elements.unit;
    const bighaField = form.querySelector(".bigha-size-field");
    if (unitSelect && bighaField) {
      bighaField.hidden = unitSelect.value !== "bigha";
    }
  }

  function saveFormValues(feature, form) {
    const values = {};
    Array.prototype.forEach.call(form.elements, function (control) {
      if (control.name) {
        values[control.name] = control.value;
      }
    });
    formValues[feature.id] = values;
  }

  function renderCalculatorForm(feature) {
    const ui = data.ui[language];
    const form = document.createElement("form");
    const fields = calculatorFields[feature.id];
    const result = document.createElement("div");
    const fertilizerSaveAction = document.createElement("div");
    const fertilizerSavedResults = document.createElement("section");

    form.className = "calculator-form";
    form.noValidate = true;
    form.setAttribute("aria-label", ui[calculatorTitles[feature.id]]);

    fields.forEach(function (name) {
      let options;
      if (name === "area" || name === "bighaSize") {
        options = {
          label: name === "bighaSize" ? ui.bighaSizeInput : ui[name],
          type: "number",
          value: name === "area" ? "" : String(data.defaultBighaSquareFeet)
        };
      } else if (name === "sowingDate") {
        options = { label: ui[name], type: "date", value: "" };
      } else {
        options = {
          label: fieldLabel(name),
          choices: formChoices(name),
          value: name === "unit" ? "acre" : undefined
        };
      }

      const created = makeField(feature, name, options);
      if (name === "bighaSize") {
        created.field.classList.add("bigha-size-field");
      }
      form.append(created.field);
    });

    const submit = document.createElement("button");
    submit.className = "calculate-button";
    submit.type = "submit";
    submit.textContent = ui.calculate;
    form.append(submit);

    const error = document.createElement("p");
    error.className = "form-error";
    error.setAttribute("role", "alert");
    error.hidden = true;

    result.className = "result-box";
    result.setAttribute("aria-live", "polite");
    result.hidden = true;
    fertilizerSaveAction.className = "fertilizer-save-action";
    fertilizerSaveAction.hidden = true;
    fertilizerSavedResults.className = "fertilizer-saved-results";
    if (feature.id === "fertilizer") {
      fertilizerSavedResults.hidden = false;
      fertilizerSaveAction.hidden = true;
      const saveButton = document.createElement("button");
      const saveMessage = document.createElement("p");
      saveButton.className = "save-result-button";
      saveButton.type = "button";
      saveButton.textContent = ui.saveResult;
      saveMessage.className = "fertilizer-save-message";
      saveMessage.setAttribute("role", "alert");
      saveMessage.hidden = true;
      fertilizerSaveAction.append(saveButton, saveMessage);
      saveButton.addEventListener("click", function () {
        const saved = saveFertilizerResult(formValues[feature.id], fertilizerSavedResults);
        saveMessage.textContent = saved ? "" : ui.fertilizerSaveError;
        saveMessage.hidden = saved;
      });
    } else {
      fertilizerSavedResults.hidden = true;
    }
    calculatorContainer.replaceChildren(form, error, result, fertilizerSaveAction, fertilizerSavedResults);
    calculatorContainer.hidden = false;
    refreshBighaField(form);
    if (feature.id === "fertilizer") {
      renderFertilizerSavedResults(fertilizerSavedResults);
    }

    form.addEventListener("input", function () {
      saveFormValues(feature, form);
      delete invalidFields[feature.id];
      error.hidden = true;
      result.hidden = true;
      fertilizerSaveAction.hidden = true;
      calculatedFeatures[feature.id] = false;
    });
    form.addEventListener("change", function () {
      saveFormValues(feature, form);
      refreshBighaField(form);
      delete invalidFields[feature.id];
      error.hidden = true;
      result.hidden = true;
      fertilizerSaveAction.hidden = true;
      calculatedFeatures[feature.id] = false;
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      saveFormValues(feature, form);
      const values = formValues[feature.id];
      const validationMessage = validateForm(feature, values);

      if (validationMessage) {
        invalidFields[feature.id] = validationMessage.field;
        error.textContent = validationMessage.message;
        error.hidden = false;
        if (form.elements[validationMessage.field]) {
          form.elements[validationMessage.field].focus();
        }
        return;
      }

      error.hidden = true;
      delete invalidFields[feature.id];
      calculatedFeatures[feature.id] = true;
      renderResult(feature, values, result);
      if (feature.id === "fertilizer") {
        fertilizerSaveAction.hidden = false;
      }
    });

    if (calculatedFeatures[feature.id] && formValues[feature.id]) {
      renderResult(feature, formValues[feature.id], result);
      if (feature.id === "fertilizer") {
        fertilizerSaveAction.hidden = false;
      }
    } else if (invalidFields[feature.id] && formValues[feature.id]) {
      const validationMessage = validateForm(feature, formValues[feature.id]);
      if (validationMessage) {
        error.textContent = validationMessage.message;
        error.hidden = false;
      }
    }
  }

  function renderSection(feature) {
    const ui = data.ui[language];
    const calculatorTitle = calculatorTitles[feature.id];
    const interactiveTitle = interactiveTitles[feature.id];
    document.getElementById("section-icon").textContent = feature.icon;
    document.getElementById("section-title").textContent = calculatorTitle
      ? ui[calculatorTitle]
      : interactiveTitle
        ? ui[interactiveTitle]
        : (language === "en" ? feature.en : feature.hi);
    textElements.sectionEyebrow.textContent = calculatorTitle
      ? ui.calculatorEyebrow
      : interactiveTitle
        ? ui.toolEyebrow
        : data.copy[language].sectionEyebrow;

    if (calculatorFields[feature.id]) {
      textElements.sectionCopy.hidden = true;
      calculatorContainer.hidden = false;
      renderCalculatorForm(feature);
    } else if (interactiveTitle) {
      textElements.sectionCopy.hidden = true;
      calculatorContainer.hidden = false;
      renderInteractiveFeature(feature);
    } else {
      calculatorContainer.hidden = true;
      textElements.sectionCopy.hidden = false;
      textElements.sectionCopy.textContent = data.copy[language].sectionPlaceholder;
    }
  }

  // Shared helpers keep the newer tools' controls consistent and easy to build.
  function makeToolField(name, labelText, type, value, placeholder) {
    const field = document.createElement("div");
    const label = document.createElement("label");
    const input = document.createElement("input");
    field.className = "form-field";
    label.className = "form-label";
    label.htmlFor = "tool-" + name;
    label.textContent = labelText;
    input.id = "tool-" + name;
    input.name = name;
    input.type = type;
    input.className = "form-control";
    input.value = value || "";
    if (placeholder) {
      input.placeholder = placeholder;
    }
    field.append(label, input);
    return { field: field, input: input };
  }

  function makeToolSelect(name, labelText, options, selectedValue) {
    const field = document.createElement("div");
    const label = document.createElement("label");
    const select = document.createElement("select");
    field.className = "form-field";
    label.className = "form-label";
    label.htmlFor = "tool-" + name;
    label.textContent = labelText;
    select.id = "tool-" + name;
    select.name = name;
    select.className = "form-control";
    options.forEach(function (item) {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = item[language];
      option.selected = item.id === selectedValue;
      select.append(option);
    });
    field.append(label, select);
    return { field: field, select: select };
  }

  function makeToolButton(label, className, handler) {
    const button = document.createElement("button");
    button.className = className || "calculate-button";
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", handler);
    return button;
  }

  function renderInteractiveFeature(feature) {
    if (feature.id === "disease-doctor") {
      renderDiseaseDoctor();
    } else if (feature.id === "shops-kvk") {
      renderShops();
    } else if (feature.id === "mandi-rates") {
      renderMandiRates();
    } else if (feature.id === "govt-schemes") {
      renderSchemes();
    } else if (feature.id === "power-cut") {
      renderPowerTracker();
    } else if (feature.id === "weather") {
      renderWeather();
    }
  }

  function compressDiseasePhoto(file) {
    return new Promise(function (resolve, reject) {
      if (!file || file.type.indexOf("image/") !== 0) {
        reject(new Error("invalid-photo"));
        return;
      }
      const reader = new FileReader();
      reader.onload = function () {
        const image = new Image();
        image.onload = function () {
          const scale = Math.min(1, 1024 / Math.max(image.width, image.height));
          const width = Math.max(1, Math.round(image.width * scale));
          const height = Math.max(1, Math.round(image.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const context = canvas.getContext("2d");
          if (!context) {
            reject(new Error("canvas-unavailable"));
            return;
          }
          context.drawImage(image, 0, 0, width, height);
          canvas.toBlob(function (blob) {
            if (!blob) {
              reject(new Error("compression-failed"));
              return;
            }
            const blobReader = new FileReader();
            blobReader.onload = function () {
              const dataUrl = String(blobReader.result || "");
              resolve({
                imageBase64: dataUrl.indexOf(",") !== -1 ? dataUrl.split(",")[1] : "",
                imageMimeType: "image/jpeg"
              });
            };
            blobReader.onerror = function () {
              reject(new Error("read-failed"));
            };
            blobReader.readAsDataURL(blob);
          }, "image/jpeg", 0.75);
        };
        image.onerror = function () {
          reject(new Error("image-read-failed"));
        };
        image.src = String(reader.result);
      };
      reader.onerror = function () {
        reject(new Error("read-failed"));
      };
      reader.readAsDataURL(file);
    });
  }

  async function askDiseaseAi(result, error, button) {
    const ui = data.ui[language];
    if (!toolState.diseaseSymptoms.length) {
      toolState.diseaseError = "errorSymptoms";
      error.textContent = ui.errorSymptoms;
      error.hidden = false;
      return;
    }

    toolState.diseaseAiLoading = true;
    toolState.diseaseAiError = "";
    toolState.diseaseAiResult = null;
    button.disabled = true;
    button.textContent = ui.askingAi;
    error.hidden = true;

    let imagePayload = {};
    try {
      if (toolState.diseasePhotoFile) {
        imagePayload = await compressDiseasePhoto(toolState.diseasePhotoFile);
      }
      const crop = data.crops.find(function (item) { return item.id === toolState.diseaseCrop; });
      const symptoms = data.diseaseSymptoms
        .filter(function (symptom) { return toolState.diseaseSymptoms.indexOf(symptom.id) !== -1; })
        .map(function (symptom) { return symptom[language]; });
      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          crop: crop ? crop[language] : toolState.diseaseCrop,
          symptoms: symptoms,
          language: language,
          imageBase64: imagePayload.imageBase64 || "",
          imageMimeType: imagePayload.imageMimeType || ""
        })
      });
      const payload = await response.json().catch(function () { return {}; });
      if (!response.ok) {
        throw new Error(payload.error || ui.aiUnavailable);
      }
      toolState.diseaseAiResult = payload;
      toolState.diseaseAiError = "";
      renderAiDiseaseResult(result);
    } catch (requestError) {
      toolState.diseaseAiError = requestError.message === "invalid-photo" ||
        requestError.message === "canvas-unavailable" ||
        requestError.message === "compression-failed" ||
        requestError.message === "image-read-failed" ||
        requestError.message === "read-failed"
        ? ui.photoCompressionError
        : (requestError.message || ui.aiUnavailable);
      error.textContent = toolState.diseaseAiError;
      error.hidden = false;
    } finally {
      toolState.diseaseAiLoading = false;
      button.disabled = false;
      button.textContent = ui.askAi;
    }
  }

  function renderAiDiseaseResult(result) {
    const ui = data.ui[language];
    const ai = toolState.diseaseAiResult;
    if (!ai) {
      return;
    }
    result.replaceChildren();
    result.hidden = false;

    const title = document.createElement("h2");
    title.className = "disease-result-title";
    title.textContent = ui.aiResult;
    result.append(title);

    const urgency = ["low", "medium", "high"].indexOf(ai.urgency) !== -1 ? ai.urgency : "medium";
    const urgencyBadge = document.createElement("p");
    urgencyBadge.className = "urgency-badge urgency-" + urgency;
    urgencyBadge.textContent = ui.urgency + ": " +
      ui["urgency" + urgency.charAt(0).toUpperCase() + urgency.slice(1)];
    result.append(urgencyBadge);

    if (Array.isArray(ai.possibilities) && ai.possibilities.length) {
      const heading = document.createElement("h3");
      heading.className = "disease-list-heading";
      heading.textContent = ui.possibleIssues;
      const list = document.createElement("ul");
      list.className = "disease-guidance-list";
      ai.possibilities.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        list.append(li);
      });
      result.append(heading, list);
    }

    if (Array.isArray(ai.careSteps) && ai.careSteps.length) {
      const heading = document.createElement("h3");
      heading.className = "disease-list-heading";
      heading.textContent = ui.safeCare;
      const list = document.createElement("ul");
      list.className = "disease-guidance-list";
      ai.careSteps.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        list.append(li);
      });
      result.append(heading, list);
    }

    const warning = document.createElement("p");
    warning.className = "disease-warning";
    warning.textContent = ai.expertReminder || ui.diseaseWarning;
    result.append(warning);
  }

  function renderDiseaseDoctor() {
    const ui = data.ui[language];
    const panel = document.createElement("div");
    const cropField = makeToolSelect("disease-crop", ui.diseaseCrop, data.crops, toolState.diseaseCrop);
    const photoField = makeToolField("disease-photo", ui.photoUpload, "file", "", "");
    const photoNote = document.createElement("p");
    const previewArea = document.createElement("div");
    const preview = document.createElement("img");
    const removePhoto = makeToolButton(ui.removePhoto, "remove-photo-button", function () {
      if (toolState.diseasePhotoUrl) {
        URL.revokeObjectURL(toolState.diseasePhotoUrl);
      }
      toolState.diseasePhotoUrl = "";
      toolState.diseasePhotoFile = null;
      photoField.input.value = "";
      preview.removeAttribute("src");
      preview.hidden = true;
      removePhoto.hidden = true;
    });
    const symptomsTitle = document.createElement("h2");
    const symptoms = document.createElement("div");
    const error = document.createElement("p");
    const actions = document.createElement("div");
    const result = document.createElement("section");

    panel.className = "tool-layout disease-layout";
    photoField.input.accept = "image/*";
    photoNote.className = "photo-note";
    photoNote.textContent = ui.photoNote;
    previewArea.className = "disease-photo-preview";
    preview.className = "disease-preview";
    preview.alt = ui.photoPreviewAlt;
    preview.hidden = !toolState.diseasePhotoUrl;
    if (toolState.diseasePhotoUrl) {
      preview.src = toolState.diseasePhotoUrl;
    }
    removePhoto.hidden = !toolState.diseasePhotoUrl;
    previewArea.append(preview, removePhoto);
    symptomsTitle.className = "tool-subheading";
    symptomsTitle.textContent = ui.chooseSymptoms;
    symptoms.className = "symptom-list";
    error.className = "form-error";
    error.setAttribute("role", "alert");
    error.textContent = toolState.diseaseError ? ui[toolState.diseaseError] : "";
    error.hidden = !toolState.diseaseError;
    actions.className = "disease-actions";
    result.className = "disease-result";
    result.setAttribute("aria-live", "polite");
    result.hidden = !toolState.diseaseResults;

    cropField.select.addEventListener("change", function () {
      toolState.diseaseCrop = cropField.select.value;
      toolState.diseaseError = "";
      toolState.diseaseResults = false;
      toolState.diseaseAiResult = null;
      toolState.diseaseAiError = "";
      error.hidden = true;
      result.hidden = true;
    });

    photoField.input.addEventListener("change", function () {
      const file = photoField.input.files && photoField.input.files[0];
      if (!file) {
        return;
      }
      if (!file.type || file.type.indexOf("image/") !== 0) {
        toolState.diseaseError = "errorPhoto";
        error.textContent = ui.errorPhoto;
        error.hidden = false;
        photoField.input.value = "";
        return;
      }
      if (toolState.diseasePhotoUrl) {
        URL.revokeObjectURL(toolState.diseasePhotoUrl);
      }
      toolState.diseasePhotoFile = file;
      toolState.diseasePhotoUrl = URL.createObjectURL(file);
      toolState.diseaseError = "";
      toolState.diseaseResults = false;
      toolState.diseaseAiResult = null;
      toolState.diseaseAiError = "";
      error.hidden = true;
      result.hidden = true;
      preview.src = toolState.diseasePhotoUrl;
      preview.hidden = false;
      removePhoto.hidden = false;
    });

    data.diseaseSymptoms.forEach(function (symptom) {
      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      const text = document.createElement("span");
      label.className = "symptom-option";
      checkbox.type = "checkbox";
      checkbox.name = "disease-symptom";
      checkbox.value = symptom.id;
      checkbox.checked = toolState.diseaseSymptoms.indexOf(symptom.id) !== -1;
      label.classList.toggle("is-checked", checkbox.checked);
      text.textContent = symptom[language];
      label.append(checkbox, text);
      checkbox.addEventListener("change", function () {
        label.classList.toggle("is-checked", checkbox.checked);
        if (checkbox.checked && toolState.diseaseSymptoms.indexOf(symptom.id) === -1) {
          toolState.diseaseSymptoms.push(symptom.id);
        } else if (!checkbox.checked) {
          toolState.diseaseSymptoms = toolState.diseaseSymptoms.filter(function (id) {
            return id !== symptom.id;
          });
        }
        toolState.diseaseError = "";
        toolState.diseaseResults = false;
        toolState.diseaseAiResult = null;
        toolState.diseaseAiError = "";
        error.hidden = true;
        result.hidden = true;
      });
      symptoms.append(label);
    });

    const checkButton = makeToolButton(ui.checkSymptoms, "calculate-button", function () {
      if (!toolState.diseaseSymptoms.length) {
        toolState.diseaseError = "errorSymptoms";
        error.textContent = ui.errorSymptoms;
        error.hidden = false;
        return;
      }
      toolState.diseaseError = "";
      toolState.diseaseResults = true;
      toolState.diseaseAiResult = null;
      error.hidden = true;
      renderDiseaseResult(result);
    });
    const aiButton = makeToolButton(
      toolState.diseaseAiLoading ? ui.askingAi : ui.askAi,
      "calculate-button",
      function () {
        askDiseaseAi(result, error, aiButton);
      }
    );
    aiButton.disabled = toolState.diseaseAiLoading;
    const resetButton = makeToolButton(ui.resetDisease, "disease-reset-button", function () {
      if (toolState.diseasePhotoUrl) {
        URL.revokeObjectURL(toolState.diseasePhotoUrl);
      }
      toolState.diseaseCrop = "wheat";
      toolState.diseaseSymptoms = [];
      toolState.diseasePhotoFile = null;
      toolState.diseasePhotoUrl = "";
      toolState.diseaseError = "";
      toolState.diseaseResults = false;
      toolState.diseaseAiLoading = false;
      toolState.diseaseAiError = "";
      toolState.diseaseAiResult = null;
      renderDiseaseDoctor();
      document.getElementById("tool-disease-crop").focus();
    });
    actions.append(checkButton, aiButton, resetButton);

    panel.append(
      cropField.field,
      photoField.field,
      photoNote,
      previewArea,
      symptomsTitle,
      symptoms,
      error,
      actions,
      result
    );
    calculatorContainer.replaceChildren(panel);
    if (toolState.diseaseResults) {
      renderDiseaseResult(result);
    }
  }

  // Match selected symptoms to broad sample references, never a confirmed diagnosis.
  function renderDiseaseResult(result) {
    const ui = data.ui[language];
    const matches = data.diseaseGuidance.filter(function (guidance) {
      return guidance.crops.indexOf(toolState.diseaseCrop) !== -1 &&
        toolState.diseaseSymptoms.indexOf(guidance.symptom) !== -1;
    });
    const crop = data.crops.find(function (item) { return item.id === toolState.diseaseCrop; });
    const urgencyOrder = { low: 1, medium: 2, high: 3 };
    let urgency = "low";
    const issues = [];
    const careSteps = [];
    result.replaceChildren();
    result.hidden = false;

    matches.forEach(function (guidance) {
      if (urgencyOrder[guidance.urgency] > urgencyOrder[urgency]) {
        urgency = guidance.urgency;
      }
      guidance.possibleIssues[language].forEach(function (issue) {
        if (issues.indexOf(issue) === -1) {
          issues.push(issue);
        }
      });
      guidance.care[language].forEach(function (step) {
        if (careSteps.indexOf(step) === -1) {
          careSteps.push(step);
        }
      });
    });

    const title = document.createElement("h2");
    const urgencyBadge = document.createElement("p");
    title.className = "disease-result-title";
    title.textContent = ui.diseasePossibilities + " — " + crop[language];
    urgencyBadge.className = "urgency-badge urgency-" + urgency;
    urgencyBadge.textContent = ui.urgency + ": " + ui["urgency" + urgency.charAt(0).toUpperCase() + urgency.slice(1)];
    result.append(title, urgencyBadge);

    if (!matches.length) {
      const empty = document.createElement("p");
      empty.className = "tool-empty";
      empty.textContent = ui.noDiseaseGuidance;
      result.append(empty);
    } else {
      const issueHeading = document.createElement("h3");
      const issueList = document.createElement("ul");
      issueHeading.className = "disease-list-heading";
      issueHeading.textContent = ui.possibleIssues;
      issueList.className = "disease-guidance-list";
      issues.forEach(function (issue) {
        const item = document.createElement("li");
        item.textContent = issue;
        issueList.append(item);
      });
      const careHeading = document.createElement("h3");
      const careList = document.createElement("ul");
      careHeading.className = "disease-list-heading";
      careHeading.textContent = ui.safeCare;
      careList.className = "disease-guidance-list";
      careSteps.forEach(function (step) {
        const item = document.createElement("li");
        item.textContent = step;
        careList.append(item);
      });
      result.append(issueHeading, issueList, careHeading, careList);
    }

    const warning = document.createElement("p");
    warning.className = "disease-warning";
    warning.textContent = ui.diseaseWarning;
    result.append(warning);
  }

  function renderNearbyShopResults(container) {
    const ui = data.ui[language];
    container.replaceChildren();
    container.hidden = !toolState.shopsLoading &&
      toolState.shopsResults.length === 0 &&
      !toolState.shopsError;

    if (toolState.shopsLoading) {
      const loading = document.createElement("p");
      loading.className = "tool-empty";
      loading.textContent = ui.loadingNearbyShops;
      container.append(loading);
      container.hidden = false;
      return;
    }

    if (!toolState.shopsResults.length) {
      if (!toolState.shopsError) {
        const empty = document.createElement("p");
        empty.className = "tool-empty";
        empty.textContent = ui.noNearbyShops;
        container.append(empty);
        container.hidden = false;
      }
      return;
    }

    const heading = document.createElement("h2");
    heading.className = "tool-subheading nearby-shops-heading";
    heading.textContent = ui.nearbyShops;
    container.append(heading);

    toolState.shopsResults.forEach(function (place) {
      const card = document.createElement("article");
      card.className = "nearby-shop-card";
      const name = document.createElement("h3");
      name.textContent = place.name;
      card.append(name);

      if (place.address) {
        const address = document.createElement("p");
        address.textContent = place.address;
        card.append(address);
      }

      if (typeof place.rating === "number") {
        const rating = document.createElement("p");
        rating.className = "nearby-shop-rating";
        rating.textContent = ui.rating + ": " + place.rating.toFixed(1);
        card.append(rating);
      }

      if (place.googleMapsUri) {
        const link = document.createElement("a");
        link.className = "nearby-shop-map-link";
        link.href = place.googleMapsUri;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = ui.openInMaps;
        card.append(link);
      }
      container.append(card);
    });
  }

  async function loadNearbyShops(location, button, container, error) {
    const ui = data.ui[language];
    if (!location) {
      toolState.shopsError = "errorLocation";
      error.textContent = ui.errorLocation;
      error.hidden = false;
      return;
    }

    toolState.shopsLoading = true;
    toolState.shopsError = "";
    toolState.shopsResults = [];
    button.disabled = true;
    button.textContent = ui.loadingNearbyShops;
    error.hidden = true;
    renderNearbyShopResults(container);

    try {
      const response = await fetch("/api/shops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location: location,
          language: language
        })
      });
      const payload = await response.json().catch(function () { return {}; });
      if (!response.ok) {
        throw new Error(payload.error || ui.nearbyShopsError);
      }
      toolState.shopsResults = Array.isArray(payload.results) ? payload.results : [];
    } catch (requestError) {
      toolState.shopsError = "nearbyShopsError";
      toolState.shopsResults = [];
      error.textContent = requestError.message || ui.nearbyShopsError;
      error.hidden = false;
    } finally {
      toolState.shopsLoading = false;
      button.disabled = false;
      button.textContent = ui.loadNearbyShops;
      renderNearbyShopResults(container);
    }
  }

  function renderShops() {
    const ui = data.ui[language];
    const panel = document.createElement("div");
    const field = makeToolField(
      "shop-location",
      ui.shopLocation,
      "text",
      toolState.shopsLocation,
      ui.shopLocationPlaceholder
    );
    const actions = document.createElement("div");
    const error = document.createElement("p");
    const nearbyContainer = document.createElement("section");
    panel.className = "tool-layout";
    actions.className = "tool-action-list";
    error.className = "form-error";
    error.setAttribute("role", "alert");
    error.textContent = toolState.shopsError ? ui[toolState.shopsError] : "";
    error.hidden = !toolState.shopsError;
    nearbyContainer.className = "nearby-shops-results";
    nearbyContainer.hidden = true;

    field.input.addEventListener("input", function () {
      toolState.shopsLocation = field.input.value;
      toolState.shopsError = "";
      toolState.shopsResults = [];
      error.hidden = true;
      nearbyContainer.replaceChildren();
      nearbyContainer.hidden = true;
      actions.querySelectorAll("a[data-map-query]").forEach(function (link) {
        link.href = "https://www.google.com/maps/search/?api=1&query=" +
          encodeURIComponent(link.dataset.mapQuery + field.input.value.trim());
      });
    });

    [
      { label: ui.mapKrishiSeva, query: "Krishi Seva Kendra near " },
      { label: ui.mapSeedShop, query: "Seed and Fertilizer shop near " },
      { label: ui.mapKvk, query: "Krishi Vigyan Kendra near " }
    ].forEach(function (action) {
      const link = document.createElement("a");
      link.className = "tool-action-button";
      link.href = "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(action.query + field.input.value.trim());
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.dataset.mapQuery = action.query;
      link.textContent = action.label;
      link.addEventListener("click", function (event) {
        const location = field.input.value.trim();
        if (!location) {
          event.preventDefault();
          toolState.shopsLocation = "";
          toolState.shopsError = "errorLocation";
          error.textContent = ui.errorLocation;
          error.hidden = false;
          field.input.focus();
          return;
        }
        toolState.shopsLocation = location;
        link.href = "https://www.google.com/maps/search/?api=1&query=" +
          encodeURIComponent(action.query + location);
      });
      actions.append(link);
    });

    const loadButton = makeToolButton(
      toolState.shopsLoading ? ui.loadingNearbyShops : ui.loadNearbyShops,
      "calculate-button",
      function () {
        const location = field.input.value.trim();
        if (!location) {
          toolState.shopsLocation = "";
          toolState.shopsError = "errorLocation";
          error.textContent = ui.errorLocation;
          error.hidden = false;
          field.input.focus();
          return;
        }
        toolState.shopsLocation = location;
        loadNearbyShops(location, loadButton, nearbyContainer, error);
      }
    );
    loadButton.disabled = toolState.shopsLoading;
    actions.append(loadButton);

    panel.append(field.field, error, actions, nearbyContainer);
    calculatorContainer.replaceChildren(panel);
    if (toolState.shopsLoading || toolState.shopsResults.length || toolState.shopsError) {
      renderNearbyShopResults(nearbyContainer);
    }
  }

  function uniqueMarketOptions(idKey, enKey, hiKey, rows) {
    const found = {};
    rows.forEach(function (row) {
      if (!found[row[idKey]]) {
        found[row[idKey]] = {
          id: row[idKey],
          en: row[enKey],
          hi: row[hiKey]
        };
      }
    });
    return Object.keys(found).map(function (key) { return found[key]; });
  }

  function renderMandiRates() {
    const ui = data.ui[language];
    const panel = document.createElement("div");
    const badge = document.createElement("p");
    const filters = document.createElement("div");
    const stateOptions = uniqueMarketOptions("stateId", "stateEn", "stateHi", data.mandiRates);
    const selectedState = stateOptions.some(function (item) { return item.id === toolState.marketState; })
      ? toolState.marketState : stateOptions[0].id;
    const stateRows = data.mandiRates.filter(function (row) { return row.stateId === selectedState; });
    const districtOptions = uniqueMarketOptions("districtId", "districtEn", "districtHi", stateRows);
    const selectedDistrict = districtOptions.some(function (item) { return item.id === toolState.marketDistrict; })
      ? toolState.marketDistrict : districtOptions[0].id;
    const stateField = makeToolSelect("market-state", ui.state, stateOptions, selectedState);
    const districtField = makeToolSelect("market-district", ui.district, districtOptions, selectedDistrict);
    const cropField = makeToolSelect("market-crop", ui.marketCrop, data.marketCrops, toolState.marketCrop);
    const results = document.createElement("div");
    panel.className = "tool-layout";
    badge.className = "sample-badge";
    badge.textContent = ui.sampleBadge;
    filters.className = "tool-filter-grid";
    results.className = "market-results";
    filters.append(stateField.field, districtField.field, cropField.field);
    panel.append(badge, filters, results);

    stateField.select.addEventListener("change", function () {
      toolState.marketState = stateField.select.value;
      toolState.marketDistrict = "";
      renderMandiRates();
    });
    districtField.select.addEventListener("change", function () {
      toolState.marketDistrict = districtField.select.value;
      renderMandiRates();
    });
    cropField.select.addEventListener("change", function () {
      toolState.marketCrop = cropField.select.value;
      renderMandiRates();
    });

    const matchingRows = stateRows.filter(function (row) {
      return row.districtId === selectedDistrict && row.cropId === toolState.marketCrop;
    });
    if (!matchingRows.length) {
      const empty = document.createElement("p");
      empty.className = "tool-empty";
      empty.textContent = ui.noMarketRates;
      results.append(empty);
    } else {
      matchingRows.forEach(function (row) {
        const card = document.createElement("article");
        const heading = document.createElement("h2");
        const detail = document.createElement("dl");
        card.className = "market-card";
        heading.textContent = language === "en" ? row.mandiEn : row.mandiHi;
        detail.className = "breakdown-list";
        const crop = data.marketCrops.find(function (item) { return item.id === row.cropId; });
        const district = districtOptions.find(function (item) { return item.id === row.districtId; });
        const date = new Intl.DateTimeFormat(language === "hi" ? "hi-IN" : "en-IN", {
          day: "numeric", month: "short", year: "numeric"
        }).format(new Date(row.sampleDate + "T12:00:00"));
        [
          [ui.state, localized(stateOptions.find(function (item) { return item.id === row.stateId; }))],
          [ui.district, localized(district)],
          [ui.marketCrop, localized(crop)],
          [ui.minRate, "₹" + row.min],
          [ui.maxRate, "₹" + row.max],
          [ui.modalRate, "₹" + row.modal],
          [ui.sampleDate, date]
        ].forEach(function (entry) {
          const term = document.createElement("dt");
          const value = document.createElement("dd");
          term.textContent = entry[0];
          value.textContent = entry[1];
          detail.append(term, value);
        });
        card.append(heading, detail);
        results.append(card);
      });
    }
    calculatorContainer.replaceChildren(panel);
  }

  function renderSchemes() {
    const ui = data.ui[language];
    const panel = document.createElement("div");
    const filters = document.createElement("div");
    const search = makeToolField(
      "scheme-search",
      ui.searchSchemes,
      "search",
      toolState.schemeQuery,
      ui.schemeSearchPlaceholder
    );
    const category = makeToolSelect(
      "scheme-category",
      ui.schemeCategory,
      data.schemeCategories,
      toolState.schemeCategory
    );
    const list = document.createElement("div");
    filters.className = "tool-filter-grid";
    list.className = "scheme-list";
    filters.append(search.field, category.field);
    panel.className = "tool-layout";
    panel.append(filters, list);

    function updateList() {
      toolState.schemeQuery = search.input.value;
      toolState.schemeCategory = category.select.value;
      const query = toolState.schemeQuery.trim().toLocaleLowerCase();
      const matching = data.schemes.filter(function (scheme) {
        const translatedText = [
          scheme.name[language],
          scheme.summary[language],
          scheme.eligibility[language],
          scheme.documents[language],
          scheme.name[language === "en" ? "hi" : "en"],
          scheme.summary[language === "en" ? "hi" : "en"]
        ].join(" ").toLocaleLowerCase();
        return (toolState.schemeCategory === "all" || scheme.category === toolState.schemeCategory) &&
          (!query || translatedText.indexOf(query) !== -1);
      });
      list.replaceChildren();
      if (!matching.length) {
        const empty = document.createElement("p");
        empty.className = "tool-empty";
        empty.textContent = ui.noSchemes;
        list.append(empty);
      }
      matching.forEach(function (scheme) {
        const card = document.createElement("article");
        const heading = document.createElement("h2");
        card.className = "scheme-card";
        heading.textContent = scheme.name[language];
        [
          [ui.schemeSummary, scheme.summary[language]],
          [ui.schemeEligibility, scheme.eligibility[language]],
          [ui.schemeDocuments, scheme.documents[language]]
        ].forEach(function (entry) {
          const title = document.createElement("h3");
          const content = document.createElement("p");
          title.textContent = entry[0];
          content.textContent = entry[1];
          card.append(title, content);
        });
        card.prepend(heading);
        const note = document.createElement("p");
        note.className = "official-note";
        note.textContent = ui.officialPortalNote;
        card.append(note);
        list.append(card);
      });
    }

    search.input.addEventListener("input", updateList);
    category.select.addEventListener("change", updateList);
    updateList();
    calculatorContainer.replaceChildren(panel);
  }

  function readPowerHistory() {
    try {
      const saved = window.localStorage.getItem(powerStorageKey);
      if (!saved) {
        return [];
      }
      const history = JSON.parse(saved);
      return Array.isArray(history) ? history.filter(function (entry) {
        return entry && typeof entry.location === "string" &&
          (entry.status === "on" || entry.status === "off") &&
          typeof entry.timestamp === "string";
      }) : [];
    } catch (error) {
      return null;
    }
  }

  function savePowerUpdate(status, location, messageElement) {
    const ui = data.ui[language];
    const cleanLocation = location.trim();
    if (!cleanLocation) {
      toolState.powerError = "errorLocation";
      renderPowerTracker();
      const input = document.getElementById("tool-power-location");
      if (input) {
        input.focus();
      }
      return;
    }
    const history = readPowerHistory();
    if (!history) {
      toolState.powerError = "powerStorageError";
      messageElement.textContent = ui.powerStorageError;
      messageElement.hidden = false;
      return;
    }
    history.unshift({
      status: status,
      location: cleanLocation,
      timestamp: new Date().toISOString()
    });
    try {
      window.localStorage.setItem(powerStorageKey, JSON.stringify(history.slice(0, 50)));
      toolState.powerError = "";
      renderPowerTracker();
    } catch (error) {
      toolState.powerError = "powerSaveError";
      messageElement.textContent = ui.powerSaveError;
      messageElement.hidden = false;
    }
  }

  function renderPowerTracker() {
    const ui = data.ui[language];
    const panel = document.createElement("div");
    const field = makeToolField(
      "power-location",
      ui.powerLocation,
      "text",
      toolState.powerLocation,
      ui.powerLocationPlaceholder
    );
    const actions = document.createElement("div");
    const message = document.createElement("p");
    const note = document.createElement("p");
    const historyTitle = document.createElement("h2");
    const historyList = document.createElement("ol");
    const history = readPowerHistory();
    panel.className = "tool-layout";
    actions.className = "power-actions";
    message.className = "form-error";
    message.setAttribute("role", "alert");
    message.textContent = toolState.powerError
      ? ui[toolState.powerError]
      : (history === null ? ui.powerStorageError : "");
    message.hidden = !message.textContent;
    note.className = "info-note";
    note.textContent = ui.powerDemoNote;
    historyTitle.className = "tool-subheading";
    historyTitle.textContent = ui.powerHistory;
    historyList.className = "power-history";

    field.input.addEventListener("input", function () {
      toolState.powerLocation = field.input.value;
      toolState.powerError = "";
      message.hidden = true;
    });
    actions.append(
      makeToolButton(ui.powerOn, "status-button status-on", function () {
        toolState.powerLocation = field.input.value;
        savePowerUpdate("on", field.input.value, message);
      }),
      makeToolButton(ui.powerOff, "status-button status-off", function () {
        toolState.powerLocation = field.input.value;
        savePowerUpdate("off", field.input.value, message);
      })
    );

    if (history && history.length) {
      history.slice(0, 20).forEach(function (entry) {
        const item = document.createElement("li");
        const status = document.createElement("strong");
        const location = document.createElement("span");
        const time = document.createElement("time");
        const parsedDate = new Date(entry.timestamp);
        status.className = entry.status === "on" ? "history-on" : "history-off";
        status.textContent = entry.status === "on" ? ui.powerOn : ui.powerOff;
        location.textContent = entry.location;
        time.dateTime = entry.timestamp;
        time.textContent = Number.isNaN(parsedDate.getTime())
          ? entry.timestamp
          : new Intl.DateTimeFormat(language === "hi" ? "hi-IN" : "en-IN", {
            dateStyle: "medium", timeStyle: "short"
          }).format(parsedDate);
        item.append(status, location, time);
        historyList.append(item);
      });
    } else {
      const empty = document.createElement("li");
      empty.className = "tool-empty";
      empty.textContent = ui.emptyPowerHistory;
      historyList.append(empty);
    }

    const clearButton = makeToolButton(ui.clearHistory, "clear-history-button", function () {
      try {
        window.localStorage.removeItem(powerStorageKey);
        toolState.powerError = "";
        renderPowerTracker();
      } catch (error) {
        toolState.powerError = "powerClearError";
        message.textContent = ui.powerClearError;
        message.hidden = false;
      }
    });
    panel.append(field.field, actions, message, note, historyTitle, historyList, clearButton);
    calculatorContainer.replaceChildren(panel);
  }

  function renderWeatherResult(result, forecast) {
    const ui = data.ui[language];
    const current = forecast.current;
    const hourly = forecast.hourly;
    const probability = hourly && hourly.precipitation_probability
      ? Math.max.apply(null, hourly.precipitation_probability.slice(0, 24).filter(Number.isFinite))
      : 0;
    const rainChance = Number.isFinite(probability) ? probability : 0;
    const wind = Number(current.wind_speed_10m);
    const avoidSpray = rainChance >= 50 || wind >= 25;
    const card = document.createElement("article");
    const heading = document.createElement("h2");
    const details = document.createElement("dl");
    const alert = document.createElement("p");
    const note = document.createElement("p");
    card.className = "weather-card";
    heading.textContent = result.name + (result.admin1 ? ", " + result.admin1 : "");
    details.className = "breakdown-list";
    [
      [ui.temperature, Number(current.temperature_2m).toFixed(1) + " °C"],
      [ui.rainProbability, Math.round(rainChance) + "%"],
      [ui.currentPrecipitation, Number(current.precipitation).toFixed(1) + " mm"],
      [ui.windSpeed, wind.toFixed(1) + " km/h"]
    ].forEach(function (entry) {
      const term = document.createElement("dt");
      const value = document.createElement("dd");
      term.textContent = entry[0];
      value.textContent = entry[1];
      details.append(term, value);
    });
    alert.className = "spray-alert " + (avoidSpray ? "spray-avoid" : "spray-ok");
    alert.textContent = ui.sprayAlert + ": " + (avoidSpray ? ui.avoidSpray : ui.generallySuitable);
    note.className = "info-note";
    note.textContent = ui.sprayConditionNote;
    card.append(heading, details, alert, note);
    return card;
  }

  async function checkWeather(place, resultBox, button) {
    const ui = data.ui[language];
    const requestId = toolState.weatherRequestId + 1;
    toolState.weatherRequestId = requestId;
    toolState.weatherLocation = place;
    toolState.weatherLoading = true;
    toolState.weatherError = "";
    toolState.weatherResult = null;
    button.disabled = true;
    button.textContent = ui.weatherLoading;
    resultBox.replaceChildren();
    const loading = document.createElement("p");
    loading.className = "tool-empty";
    loading.textContent = ui.weatherLoading;
    resultBox.append(loading);

    try {
      const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" +
        encodeURIComponent(place) + "&count=1&format=json";
      const geoResponse = await fetch(geoUrl);
      if (!geoResponse.ok) {
        throw new Error("weather-request-failed");
      }
      const geoData = await geoResponse.json();
      if (requestId !== toolState.weatherRequestId) {
        return;
      }
      if (!geoData.results || !geoData.results.length) {
        toolState.weatherError = "weatherNotFound";
        return;
      }

      const location = geoData.results[0];
      const forecastUrl = "https://api.open-meteo.com/v1/forecast?latitude=" +
        encodeURIComponent(location.latitude) + "&longitude=" +
        encodeURIComponent(location.longitude) +
        "&current=temperature_2m,wind_speed_10m,precipitation" +
        "&hourly=precipitation_probability&forecast_days=1&timezone=auto";
      const forecastResponse = await fetch(forecastUrl);
      if (!forecastResponse.ok) {
        throw new Error("weather-request-failed");
      }
      const forecast = await forecastResponse.json();
      if (requestId !== toolState.weatherRequestId) {
        return;
      }
      if (!forecast.current || !Number.isFinite(Number(forecast.current.temperature_2m)) ||
        !Number.isFinite(Number(forecast.current.wind_speed_10m))) {
        toolState.weatherError = "weatherNoData";
        return;
      }
      toolState.weatherResult = { location: location, forecast: forecast };
    } catch (error) {
      if (requestId === toolState.weatherRequestId) {
        toolState.weatherError = "weatherUnavailable";
      }
    } finally {
      if (requestId === toolState.weatherRequestId) {
        toolState.weatherLoading = false;
        renderWeather();
      }
    }
  }

  function renderWeather() {
    const ui = data.ui[language];
    const panel = document.createElement("div");
    const field = makeToolField(
      "weather-location",
      ui.weatherLocation,
      "text",
      toolState.weatherLocation,
      ui.weatherLocationPlaceholder
    );
    const button = document.createElement("button");
    const resultBox = document.createElement("div");
    const error = document.createElement("p");
    panel.className = "tool-layout";
    button.className = "calculate-button weather-submit";
    button.type = "button";
    button.disabled = toolState.weatherLoading;
    button.textContent = toolState.weatherLoading ? ui.weatherLoading : ui.checkWeather;
    resultBox.className = "weather-result";
    error.className = "form-error";
    error.setAttribute("role", "alert");
    error.textContent = toolState.weatherError ? ui[toolState.weatherError] : "";
    error.hidden = !toolState.weatherError;
    field.input.addEventListener("input", function () {
      toolState.weatherLocation = field.input.value;
      toolState.weatherError = "";
      toolState.weatherResult = null;
      error.hidden = true;
    });
    button.addEventListener("click", function () {
      const place = field.input.value.trim();
      if (!place) {
        toolState.weatherError = "weatherEmptyLocation";
        error.textContent = ui.weatherEmptyLocation;
        error.hidden = false;
        field.input.focus();
        return;
      }
      checkWeather(place, resultBox, button);
      renderWeather();
    });
    field.input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        button.click();
      }
    });
    panel.append(field.field, button, error);
    if (toolState.weatherLoading) {
      const loading = document.createElement("p");
      loading.className = "tool-empty";
      loading.textContent = ui.weatherLoading;
      resultBox.append(loading);
    } else if (toolState.weatherResult) {
      resultBox.append(renderWeatherResult(
        toolState.weatherResult.location,
        toolState.weatherResult.forecast
      ));
    }
    if (resultBox.childNodes.length) {
      panel.append(resultBox);
    }
    calculatorContainer.replaceChildren(panel);
  }

  function validateForm(feature, values) {
    const ui = data.ui[language];
    if (feature.id === "seeding" || feature.id === "fertilizer") {
      if (!values.area || !Number.isFinite(Number(values.area)) || Number(values.area) <= 0) {
        return { field: "area", message: ui.errorArea };
      }
      if (values.unit === "bigha" &&
        (!values.bighaSize || !Number.isFinite(Number(values.bighaSize)) || Number(values.bighaSize) <= 0)) {
        return { field: "bighaSize", message: ui.errorBigha };
      }
    }
    if (feature.id === "irrigation" && !values.sowingDate) {
      return { field: "sowingDate", message: ui.errorDate };
    }
    return null;
  }

  function areaInHectares(values) {
    const area = Number(values.area);
    if (values.unit === "hectare") {
      return area;
    }
    if (values.unit === "bigha") {
      return area * Number(values.bighaSize) * data.squareFeetToHectares;
    }
    return area * 0.40468564224;
  }

  function formatNumber(value) {
    return Number(value).toFixed(1);
  }

  function addResultHeading(result, text) {
    const heading = document.createElement("h2");
    heading.className = "result-title";
    heading.textContent = text;
    result.append(heading);
  }

  function addBreakdown(result, rows) {
    const heading = document.createElement("h3");
    const list = document.createElement("dl");
    heading.className = "breakdown-heading";
    heading.textContent = data.ui[language].calculation;
    list.className = "breakdown-list";
    rows.forEach(function (row) {
      const term = document.createElement("dt");
      const detail = document.createElement("dd");
      term.textContent = row[0];
      detail.textContent = row[1];
      list.append(term, detail);
    });
    result.append(heading, list);
  }

  function addDemoNote(result) {
    const note = document.createElement("p");
    note.className = "demo-note";
    note.textContent = data.ui[language].note;
    result.append(note);
  }

  function unitName(unit, amount) {
    const ui = data.ui[language];
    if (language === "en" && Number(amount) === 1) {
      return unit === "hectare" ? "hectare" : unit === "bigha" ? "bigha" : "acre";
    }
    if (unit === "hectare") {
      return ui.unitHectare;
    }
    if (unit === "bigha") {
      return ui.unitBigha;
    }
    return ui.unitAcre;
  }

  function displayDate(date) {
    const locale = language === "hi" ? "hi-IN" : "en-IN";
    return new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(date);
  }

  function createResultTable(columns, rows) {
    const wrapper = document.createElement("div");
    const table = document.createElement("table");
    const head = document.createElement("thead");
    const headRow = document.createElement("tr");
    const body = document.createElement("tbody");
    wrapper.className = "result-table-wrap";

    columns.forEach(function (column) {
      const cell = document.createElement("th");
      cell.scope = "col";
      cell.textContent = column;
      headRow.append(cell);
    });
    head.append(headRow);
    rows.forEach(function (row) {
      const tableRow = document.createElement("tr");
      row.forEach(function (value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        tableRow.append(cell);
      });
      body.append(tableRow);
    });
    table.append(head, body);
    wrapper.append(table);
    return wrapper;
  }

  function readFertilizerResults() {
    try {
      const saved = window.localStorage.getItem(fertilizerResultsStorageKey);
      if (!saved) {
        return [];
      }
      const results = JSON.parse(saved);
      return Array.isArray(results) ? results.filter(function (entry) {
        return entry && entry.id && entry.timestamp && entry.cropId;
      }) : [];
    } catch (error) {
      return [];
    }
  }

  function formatSavedDate(timestamp) {
    const locale = language === "hi" ? "hi-IN" : "en-IN";
    const date = new Date(timestamp);
    if (Number.isNaN(date.getTime())) {
      return timestamp;
    }
    return date.toLocaleString(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  }

  function saveFertilizerResult(values, savedResultsSection) {
    if (!values) {
      return false;
    }
    const hectares = areaInHectares(values);
    const rates = data.fertilizerRatesKgPerHectare[values.crop][values.stage];
    const soilFactor = data.soilFertilizerFactors[values.soil];
    const products = {};
    data.fertilizerProducts.forEach(function (product) {
      const kg = rates[product.id] * soilFactor * hectares;
      products[product.id] = {
        kg: Number(formatNumber(kg)),
        bags: Number(formatNumber(kg / product.bagKg))
      };
    });
    const timestamp = new Date().toISOString();
    const entry = {
      id: timestamp + "-" + Math.random().toString(36).slice(2, 8),
      timestamp: timestamp,
      cropId: values.crop,
      area: Number(values.area),
      unitId: values.unit,
      bighaSize: values.unit === "bigha" ? Number(values.bighaSize) : null,
      soilId: values.soil,
      stageId: values.stage,
      products: products
    };
    try {
      const results = readFertilizerResults();
      results.unshift(entry);
      window.localStorage.setItem(fertilizerResultsStorageKey, JSON.stringify(results.slice(0, 50)));
      renderFertilizerSavedResults(savedResultsSection);
      return true;
    } catch (error) {
      return false;
    }
  }

  function renderFertilizerSavedResults(section) {
    const ui = data.ui[language];
    section.replaceChildren();

    const header = document.createElement("div");
    header.className = "fertilizer-saved-header";
    const heading = document.createElement("h2");
    heading.textContent = ui.savedResults;
    const clearButton = document.createElement("button");
    clearButton.className = "clear-saved-results-button";
    clearButton.type = "button";
    clearButton.textContent = ui.clearAllResults;
    header.append(heading, clearButton);

    const message = document.createElement("p");
    message.className = "fertilizer-save-message";
    message.setAttribute("role", "alert");
    message.hidden = true;

    const list = document.createElement("div");
    list.className = "fertilizer-saved-list";
    const results = readFertilizerResults();

    clearButton.disabled = results.length === 0;
    clearButton.addEventListener("click", function () {
      try {
        window.localStorage.removeItem(fertilizerResultsStorageKey);
        renderFertilizerSavedResults(section);
      } catch (error) {
        message.textContent = ui.fertilizerClearError;
        message.hidden = false;
      }
    });

    if (results.length === 0) {
      const empty = document.createElement("p");
      empty.className = "tool-empty";
      empty.textContent = ui.noSavedResults;
      list.append(empty);
    } else {
      results.forEach(function (entry) {
        const card = document.createElement("article");
        card.className = "fertilizer-saved-card";

        const cardHeader = document.createElement("div");
        cardHeader.className = "fertilizer-saved-card-header";
        const date = document.createElement("time");
        date.dateTime = entry.timestamp;
        date.textContent = formatSavedDate(entry.timestamp);
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-saved-result-button";
        deleteButton.type = "button";
        deleteButton.textContent = ui.deleteResult;
        deleteButton.addEventListener("click", function () {
          try {
            const remaining = readFertilizerResults().filter(function (item) {
              return item.id !== entry.id;
            });
            window.localStorage.setItem(fertilizerResultsStorageKey, JSON.stringify(remaining));
            renderFertilizerSavedResults(section);
          } catch (error) {
            message.textContent = ui.fertilizerDeleteError;
            message.hidden = false;
          }
        });
        cardHeader.append(date, deleteButton);

        const crop = data.crops.find(function (item) { return item.id === entry.cropId; });
        const soil = data.soils.find(function (item) { return item.id === entry.soilId; });
        const breakdown = document.createElement("dl");
        breakdown.className = "fertilizer-saved-details";

        function addDetail(label, value) {
          const term = document.createElement("dt");
          const detail = document.createElement("dd");
          term.textContent = label;
          detail.textContent = value;
          breakdown.append(term, detail);
        }

        addDetail(ui.crop, crop ? localized(crop) : entry.cropId);
        addDetail(ui.area, String(entry.area) + " " + unitName(entry.unitId, entry.area));
        if (entry.unitId === "bigha" && entry.bighaSize) {
          addDetail(ui.bighaSize, entry.bighaSize + " sq ft");
        }
        addDetail(ui.soil, soil ? localized(soil) : entry.soilId);
        addDetail(ui.timing, entry.stageId === "sowing" ? ui.sowing : ui.topDressing);

        data.fertilizerProducts.forEach(function (product) {
          const savedProduct = entry.products && entry.products[product.id];
          if (savedProduct) {
            addDetail(
              localized(product),
              formatNumber(savedProduct.kg) + " " + ui.kg + " / " +
                formatNumber(savedProduct.bags) + " " + ui.bags
            );
          }
        });

        card.append(cardHeader, breakdown);
        list.append(card);
      });
    }

    section.append(header, message, list);
  }

  function renderSeedResult(values, result) {
    const ui = data.ui[language];
    const crop = data.crops.find(function (item) { return item.id === values.crop; });
    const hectares = areaInHectares(values);
    const rate = data.seedRatesKgPerHectare[values.crop][values.sowingMethod];
    const amount = hectares * rate;
    const method = values.sowingMethod === "line" ? ui.line : ui.broadcast;

    addResultHeading(result, ui.estimatedSeed + ": " + formatNumber(amount) + " kg");
    const breakdown = [
      [ui.crop, localized(crop)],
      [ui.area, values.area + " " + unitName(values.unit, values.area)],
      [ui.hectares, formatNumber(hectares)],
      [ui.rate, rate + " " + ui.perHectare],
      [ui.method, method]
    ];
    if (values.unit === "bigha") {
      breakdown.splice(2, 0, [ui.bighaSize, values.bighaSize + " sq ft"]);
    }
    addBreakdown(result, breakdown);
  }

  function renderFertilizerResult(values, result) {
    const ui = data.ui[language];
    const hectares = areaInHectares(values);
    const rates = data.fertilizerRatesKgPerHectare[values.crop][values.stage];
    const soilFactor = data.soilFertilizerFactors[values.soil];
    const rows = data.fertilizerProducts.map(function (product) {
      const kg = rates[product.id] * soilFactor * hectares;
      return [
        localized(product),
        formatNumber(kg) + " kg",
        formatNumber(kg / product.bagKg)
      ];
    });
    const soil = data.soils.find(function (item) { return item.id === values.soil; });

    addResultHeading(result, ui.result + " — " + values.area + " " + unitName(values.unit, values.area));
    addBreakdown(result, [
      [ui.crop, localized(data.crops.find(function (item) { return item.id === values.crop; }))],
      [ui.hectares, formatNumber(hectares)],
      [ui.soil, localized(soil)],
      [ui.stage, values.stage === "sowing" ? ui.sowing : ui.topDressing]
    ]);
    result.append(createResultTable(
      [ui.product, ui.quantity, ui.approxBags],
      rows
    ));
  }

  function makeLocalDate(dateText) {
    const parts = dateText.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function renderIrrigationResult(values, result) {
    const ui = data.ui[language];
    const soilOffset = data.soilIrrigationDayAdjustment[values.soil];
    const sowingDate = makeLocalDate(values.sowingDate);
    const stages = data.irrigationStages[values.crop];
    const rows = stages.map(function (stage) {
      const days = Math.max(1, stage.days + soilOffset);
      const wateringDate = new Date(sowingDate.getTime());
      wateringDate.setDate(wateringDate.getDate() + days);
      return [
        localized(stage),
        String(days),
        displayDate(wateringDate)
      ];
    });

    addResultHeading(result, ui.result);
    result.append(createResultTable(
      [ui.irrigationStage, ui.daysAfterSowing, ui.estimatedDate],
      rows
    ));
  }

  function renderAdvisorResult(values, result) {
    const ui = data.ui[language];
    const rankedCrops = data.advisorCrops.map(function (crop, index) {
      const seasonMatch = crop.seasons.indexOf(values.season) !== -1;
      const soilMatch = crop.soils.indexOf(values.soil) !== -1;
      const waterMatch = crop.water.indexOf(values.water) !== -1;
      return {
        crop: crop,
        index: index,
        score: (seasonMatch ? 3 : 0) + (soilMatch ? 2 : 0) + (waterMatch ? 2 : 0)
      };
    });

    rankedCrops.sort(function (a, b) {
      return b.score - a.score || a.index - b.index;
    });
    addResultHeading(result, ui.matches);

    const list = document.createElement("ol");
    list.className = "crop-match-list";
    rankedCrops.slice(0, 3).forEach(function (match) {
      const item = document.createElement("li");
      const name = document.createElement("strong");
      const reason = document.createElement("span");
      name.textContent = localized(match.crop);
      reason.textContent = match.crop.reason[language];
      item.append(name, reason);
      list.append(item);
    });
    result.append(list);
  }

  function renderResult(feature, values, result) {
    result.replaceChildren();
    result.hidden = false;

    if (feature.id === "seeding") {
      renderSeedResult(values, result);
    } else if (feature.id === "fertilizer") {
      renderFertilizerResult(values, result);
    } else if (feature.id === "irrigation") {
      renderIrrigationResult(values, result);
    } else if (feature.id === "crop-advisor") {
      renderAdvisorResult(values, result);
    }
    addDemoNote(result);
  }

  function openFeature(feature) {
    activeFeature = feature;
    renderSection(feature);
    homeView.hidden = true;
    sectionView.hidden = false;
    backButton.focus();
    window.scrollTo(0, 0);
  }

  function goHome() {
    activeFeature = null;
    sectionView.hidden = true;
    homeView.hidden = false;
    document.getElementById("welcome-title").focus();
    window.scrollTo(0, 0);
  }

  languageButton.addEventListener("click", function () {
    language = language === "en" ? "hi" : "en";
    renderLanguage();
  });
  backButton.addEventListener("click", goHome);

  // Headings are not normally focusable, so allow focus when returning home.
  document.getElementById("welcome-title").setAttribute("tabindex", "-1");
  renderLanguage();
}());
