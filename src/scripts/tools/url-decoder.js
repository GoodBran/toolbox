/**
 * URL Decoder Tool
 * Handles encoding and decoding of URLs and URI components
 */

(function() {
  'use strict';

  // DOM Elements
  let form, input, output, operationRadios, encodingRadios;
  let inputCharCount, outputCharCount, errorMessage, errorText;
  let swapBtn, clearBtn, copyBtn, copyBtnText;
  let exampleChips;

  /**
   * Initialize the URL decoder tool
   */
  function init() {
    // Get DOM elements
    form = document.getElementById('urlDecoderForm');
    input = document.getElementById('urlInput');
    output = document.getElementById('urlOutput');
    operationRadios = document.querySelectorAll('input[name="operation"]');
    encodingRadios = document.querySelectorAll('input[name="encoding"]');
    inputCharCount = document.getElementById('inputCharCount');
    outputCharCount = document.getElementById('outputCharCount');
    errorMessage = document.getElementById('errorMessage');
    errorText = document.getElementById('errorText');
    swapBtn = document.getElementById('swapBtn');
    clearBtn = document.getElementById('clearBtn');
    copyBtn = document.getElementById('copyBtn');
    copyBtnText = document.getElementById('copyBtnText');
    exampleChips = document.querySelectorAll('.example-chip');

    if (!form) return; // Not on the decoder page

    // Bind events
    bindEvents();

    // Initial character count update
    updateCharCounts();
  }

  /**
   * Bind all event listeners
   */
  function bindEvents() {
    // Form submission
    form.addEventListener('submit', handleSubmit);

    // Character count updates
    input.addEventListener('input', updateCharCounts);

    // Button actions
    swapBtn.addEventListener('click', handleSwap);
    clearBtn.addEventListener('click', handleClear);
    copyBtn.addEventListener('click', handleCopy);

    // Example chips
    exampleChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const example = chip.dataset.example;
        if (example) {
          input.value = example;
          updateCharCounts();
          processUrl();
        }
      });
    });

    // Auto-process on radio change
    operationRadios.forEach(radio => {
      radio.addEventListener('change', () => {
        if (input.value.trim()) {
          processUrl();
        }
      });
    });

    encodingRadios.forEach(radio => {
      radio.addEventListener('change', () => {
        if (input.value.trim()) {
          processUrl();
        }
      });
    });
  }

  /**
   * Handle form submission
   * @param {Event} e
   */
  function handleSubmit(e) {
    e.preventDefault();
    processUrl();
  }

  /**
   * Process the URL based on selected operation
   */
  function processUrl() {
    const value = input.value;

    if (!value.trim()) {
      output.value = '';
      hideError();
      updateCharCounts();
      return;
    }

    const operation = document.querySelector('input[name="operation"]:checked').value;
    const encoding = document.querySelector('input[name="encoding"]:checked').value;

    try {
      let result;

      if (operation === 'decode') {
        result = decode(value, encoding);
      } else {
        result = encode(value, encoding);
      }

      output.value = result;
      hideError();
    } catch (err) {
      showError(err.message || 'Invalid input for the selected operation');
      output.value = '';
    }

    updateCharCounts();
  }

  /**
   * Decode a URL or URI component
   * @param {string} value
   * @param {string} type - 'component' or 'full'
   * @returns {string}
   */
  function decode(value, type) {
    if (type === 'component') {
      return decodeURIComponent(value);
    } else {
      return decodeURI(value);
    }
  }

  /**
   * Encode a URL or URI component
   * @param {string} value
   * @param {string} type - 'component' or 'full'
   * @returns {string}
   */
  function encode(value, type) {
    if (type === 'component') {
      return encodeURIComponent(value);
    } else {
      return encodeURI(value);
    }
  }

  /**
   * Swap input and output values
   */
  function handleSwap() {
    const temp = input.value;
    input.value = output.value;
    output.value = temp;

    // Toggle operation
    const currentOp = document.querySelector('input[name="operation"]:checked').value;
    const newOp = currentOp === 'decode' ? 'encode' : 'decode';
    document.querySelector(`input[name="operation"][value="${newOp}"]`).checked = true;

    updateCharCounts();

    // Clear output if input is now empty
    if (!input.value.trim()) {
      output.value = '';
    }
  }

  /**
   * Clear all fields
   */
  function handleClear() {
    input.value = '';
    output.value = '';
    hideError();
    updateCharCounts();
    input.focus();
  }

  /**
   * Copy output to clipboard
   */
  async function handleCopy() {
    const value = output.value;

    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      showCopySuccess();
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = value;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();

      try {
        document.execCommand('copy');
        showCopySuccess();
      } catch (fallbackErr) {
        console.error('Failed to copy:', fallbackErr);
      }

      document.body.removeChild(textArea);
    }
  }

  /**
   * Show copy success feedback
   */
  function showCopySuccess() {
    const originalText = copyBtnText.textContent;
    copyBtnText.textContent = 'Copied!';
    copyBtn.classList.add('mzp-t-success');

    setTimeout(() => {
      copyBtnText.textContent = originalText;
      copyBtn.classList.remove('mzp-t-success');
    }, 2000);
  }

  /**
   * Update character counts
   */
  function updateCharCounts() {
    inputCharCount.textContent = `${input.value.length} chars`;
    outputCharCount.textContent = `${output.value.length} chars`;
  }

  /**
   * Show error message
   * @param {string} message
   */
  function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.remove('hidden');
    input.parentElement.classList.add('mzp-has-error');
  }

  /**
   * Hide error message
   */
  function hideError() {
    errorMessage.classList.add('hidden');
    input.parentElement.classList.remove('mzp-has-error');
  }

  // Expose init function for the app to call
  window.UrlDecoder = { init };
})();
