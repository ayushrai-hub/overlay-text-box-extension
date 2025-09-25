// Create the overlay container
const overlayContainer = document.createElement("div");
overlayContainer.style.position = "fixed";
overlayContainer.style.top = "20px";
overlayContainer.style.right = "20px";
overlayContainer.style.zIndex = "10000";
overlayContainer.style.display = "none";
overlayContainer.style.backgroundColor = "#ffffff";
overlayContainer.style.border = "1px solid #000";
overlayContainer.style.padding = "15px";
overlayContainer.style.borderRadius = "8px";
overlayContainer.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
overlayContainer.style.width = "320px";
overlayContainer.style.minHeight = "200px";

// Create trigger button that appears near text fields
const triggerButton = document.createElement("button");
triggerButton.innerHTML = "Enable Typing";
triggerButton.title = "Open Text Simulator";
triggerButton.style.position = "absolute";
triggerButton.style.padding = "6px 12px";
triggerButton.style.backgroundColor = "#2196F3";
triggerButton.style.color = "white";
triggerButton.style.border = "none";
triggerButton.style.borderRadius = "4px";
triggerButton.style.cursor = "pointer";
triggerButton.style.fontSize = "14px";
triggerButton.style.display = "none";
triggerButton.style.zIndex = "9999";
triggerButton.style.boxShadow = "0 2px 5px rgba(0,0,0,0.2)";
triggerButton.style.fontWeight = "bold";
triggerButton.style.transition = "all 0.2s ease";

// Add hover effect
triggerButton.addEventListener("mouseover", () => {
  triggerButton.style.backgroundColor = "#1976D2";
  triggerButton.style.transform = "translateY(-1px)";
});

triggerButton.addEventListener("mouseout", () => {
  triggerButton.style.backgroundColor = "#2196F3";
  triggerButton.style.transform = "translateY(0)";
});

// Create the overlay textbox
const overlayBox = document.createElement("textarea");
overlayBox.style.width = "300px";
overlayBox.style.height = "100px";
overlayBox.style.marginBottom = "10px";
overlayBox.style.padding = "8px";
overlayBox.style.fontSize = "14px";
overlayBox.style.border = "1px solid #ccc";
overlayBox.style.borderRadius = "4px";
overlayBox.style.resize = "vertical";
overlayBox.placeholder = "Type your text here...";

// Create button container for side-by-side buttons
const buttonContainer = document.createElement("div");
buttonContainer.style.display = "flex";
buttonContainer.style.gap = "10px";
buttonContainer.style.width = "100%";

// Create the type button
const typeButton = document.createElement("button");
typeButton.textContent = "Start Typing";
typeButton.style.backgroundColor = "#4CAF50";
typeButton.style.color = "white";
typeButton.style.padding = "8px 16px";
typeButton.style.border = "none";
typeButton.style.borderRadius = "4px";
typeButton.style.cursor = "pointer";
typeButton.style.flex = "1";
typeButton.style.fontSize = "14px";

// Create the stop button
const stopButton = document.createElement("button");
stopButton.textContent = "Stop Typing";
stopButton.style.backgroundColor = "#f44336";
stopButton.style.color = "white";
stopButton.style.padding = "8px 16px";
stopButton.style.border = "none";
stopButton.style.borderRadius = "4px";
stopButton.style.cursor = "pointer";
stopButton.style.flex = "1";
stopButton.style.fontSize = "14px";
stopButton.style.display = "none";

// Create close button
const closeButton = document.createElement("button");
closeButton.textContent = "";
closeButton.style.position = "absolute";
closeButton.style.top = "5px";
closeButton.style.right = "5px";
closeButton.style.padding = "4px 8px";
closeButton.style.backgroundColor = "transparent";
closeButton.style.color = "#666";
closeButton.style.border = "none";
closeButton.style.borderRadius = "4px";
closeButton.style.cursor = "pointer";
closeButton.style.fontSize = "16px";

// Create status text
const statusText = document.createElement("div");
statusText.style.fontSize = "12px";
statusText.style.color = "#666";
statusText.style.marginBottom = "8px";
statusText.style.display = "none";

// Add elements to container
overlayContainer.appendChild(closeButton);
overlayContainer.appendChild(statusText);
overlayContainer.appendChild(overlayBox);
buttonContainer.appendChild(typeButton);
buttonContainer.appendChild(stopButton);
overlayContainer.appendChild(buttonContainer);

// Add elements to body
document.body.appendChild(overlayContainer);
document.body.appendChild(triggerButton);

let targetBox = null;
let isTyping = false;
let typingTimeout = null;

// Position the trigger button next to an input field
const positionTriggerButton = (inputElement) => {
  const rect = inputElement.getBoundingClientRect();
  const top = rect.top + window.scrollY;
  const left = rect.right + window.scrollX + 5;

  // Ensure the button stays within viewport
  const viewportWidth = window.innerWidth;
  const buttonWidth = 120; // Approximate width of the button

  triggerButton.style.top = `${top}px`;
  triggerButton.style.left =
    left + buttonWidth > viewportWidth
      ? `${rect.left + window.scrollX - buttonWidth - 5}px` // Place on the left if not enough space on right
      : `${left}px`;
  triggerButton.style.display = "block";
};

// Add event listeners to all text fields on the page
document.addEventListener("click", (event) => {
  const isTextField =
    event.target.tagName === "TEXTAREA" ||
    (event.target.tagName === "INPUT" &&
      event.target.type !== "submit" &&
      event.target.type !== "button");

  if (isTextField) {
    // Don't show trigger button if this is our overlay's textarea
    if (!overlayContainer.contains(event.target)) {
      targetBox = event.target;
      positionTriggerButton(event.target);
    }
  } else if (
    !overlayContainer.contains(event.target) &&
    !triggerButton.contains(event.target)
  ) {
    // Hide trigger button when clicking elsewhere
    if (!isTyping) {
      triggerButton.style.display = "none";
    }
  }
});

// Function to stop typing
const stopTyping = () => {
  if (typingTimeout) {
    clearTimeout(typingTimeout);
    typingTimeout = null;
  }
  isTyping = false;
  typeButton.disabled = false;
  typeButton.textContent = "Start Typing";
  stopButton.style.display = "none";
  statusText.textContent = "Typing stopped";

  // Re-enable the target input box
  if (targetBox) {
    targetBox.disabled = false;
    targetBox.style.opacity = "1";
  }

  // Hide overlay and trigger button after a short delay
  setTimeout(() => {
    if (!isTyping) {
      overlayContainer.style.display = "none";
      triggerButton.style.display = "none";
      overlayBox.value = "";
      statusText.style.display = "none";
    }
  }, 1500);
};

// Function to simulate typing
const simulateTyping = () => {
  if (targetBox && overlayBox.value) {
    const inputValue = overlayBox.value;
    targetBox.value = ""; // Clear the targetBox for simulating keystrokes

    // Disable and style the target input box
    targetBox.disabled = true;
    targetBox.style.opacity = "0.7";

    typeButton.disabled = true;
    typeButton.textContent = "Typing...";
    stopButton.style.display = "block";
    statusText.textContent = "Typing in progress...";
    isTyping = true;

    let currentIndex = 0;
    const typeNextChar = () => {
      if (currentIndex < inputValue.length && isTyping) {
        const char = inputValue[currentIndex];
        const keydownEvent = new KeyboardEvent("keydown", {
          key: char,
          bubbles: true,
        });
        const inputEvent = new Event("input", { bubbles: true });
        const keyupEvent = new KeyboardEvent("keyup", {
          key: char,
          bubbles: true,
        });

        targetBox.dispatchEvent(keydownEvent);
        targetBox.value += char;
        targetBox.dispatchEvent(inputEvent);
        targetBox.dispatchEvent(keyupEvent);

        currentIndex++;
        typingTimeout = setTimeout(typeNextChar, 50 + Math.random() * 100);
      } else {
        if (isTyping) {
          // Only if not stopped
          isTyping = false;
          typeButton.disabled = false;
          typeButton.textContent = "Start Typing";
          stopButton.style.display = "none";
          overlayContainer.style.display = "none";
          triggerButton.style.display = "none";
          overlayBox.value = "";
          statusText.style.display = "none";

          // Re-enable the target input box
          if (targetBox) {
            targetBox.disabled = false;
            targetBox.style.opacity = "1";
          }
        }
      }
    };

    typeNextChar();
  }
};

// Add click event listeners to the buttons
triggerButton.addEventListener("click", (e) => {
  e.stopPropagation(); // Prevent event from bubbling up

  // Position the overlay near the target input
  const targetRect = targetBox.getBoundingClientRect();
  overlayContainer.style.top = `${targetRect.top + window.scrollY - 10}px`;
  overlayContainer.style.right = "20px";

  // Show the overlay and prepare it
  overlayContainer.style.display = "block";
  statusText.style.display = "block";
  statusText.textContent = `Target: ${targetBox.tagName.toLowerCase()}${
    targetBox.id ? " #" + targetBox.id : ""
  }`;
  overlayBox.value = "";
  overlayBox.focus();

  // Hide the trigger button while overlay is shown
  triggerButton.style.display = "none";
});

typeButton.addEventListener("click", simulateTyping);
stopButton.addEventListener("click", stopTyping);
closeButton.addEventListener("click", () => {
  overlayContainer.style.display = "none";
  triggerButton.style.display = "none";
  if (targetBox) {
    targetBox.disabled = false;
    targetBox.style.opacity = "1";
  }
});
