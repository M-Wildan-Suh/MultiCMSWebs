(function () {
  function renderTextInputField(label, key, value, helpers) {
    return `
      <label class="block mb-2 text-sm">
        <span class="font-semibold text-slate-700">${label}</span>
        <input data-cms="${key}" type="text" value="${helpers.escapeAttr(value)}" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
      </label>
    `;
  }

  function renderTextareaField(label, key, value, helpers) {
    return `
      <label class="block mb-2 text-sm">
        <span class="font-semibold text-slate-700">${label}</span>
        <textarea data-cms="${key}" rows="3" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">${helpers.escapeHtml(value)}</textarea>
      </label>
    `;
  }

  function renderColorField(label, key, value, helpers) {
    return `
      <label class="block mb-2 text-sm">
        <span class="font-semibold text-slate-700">${label}</span>
        <div class="mt-1 flex gap-2">
          <input data-cms="${key}" type="color" value="${value}" class="w-14 h-10 rounded border border-slate-300 p-1" />
          <input data-cms="${key}" type="text" value="${helpers.escapeAttr(value)}" class="flex-1 rounded-lg border border-slate-300 px-3 py-2" />
        </div>
      </label>
    `;
  }

  function renderSelectField(label, key, value, options, helpers) {
    return `
      <label class="block mb-2 text-sm">
        <span class="font-semibold text-slate-700">${label}</span>
        <select data-cms="${key}" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
          ${(options || []).map((option) => `
            <option value="${helpers.escapeAttr(option.value)}" ${option.value === value ? 'selected' : ''}>${option.label}</option>
          `).join('')}
        </select>
      </label>
    `;
  }

  function renderPackageModalInput(label, key, value, required, type, helpers) {
    let inputId = '';
    if (key === 'title') inputId = 'packageTitleField';
    if (key === 'image') inputId = 'packageImageUrlField';

    return `
      <label class="block text-sm">
        <span class="font-semibold text-slate-700">${label}</span>
        <input id="${inputId}" data-package-field="${key}" type="${type || 'text'}" value="${helpers.escapeAttr(value)}" ${required ? 'required' : ''} class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
      </label>
    `;
  }

  window.CmsFormFieldRenderers = {
    renderTextInputField,
    renderTextareaField,
    renderColorField,
    renderSelectField,
    renderPackageModalInput
  };
})();
