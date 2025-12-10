/**
 * <p>{@link #GenerateRandomNumber()} and {@link #WaitForInput()} functions have been included to be used in the game.</p>
 *
 * @param {number} maxGuesses - The maximum amount of guesses before game over.
 * @param {number} guessingRange - The total maximum range that the number generator should pick from.
 */
class NumberGuessingGame {
  constructor(maxGuesses, guessingRange) {
    this.maxGuesses = maxGuesses;
    this.guessingRange = guessingRange;
    this.totalGuesses = 0;
    this.guesses = [];
    this.secretNumber = 0;
    this.numberInput = null;
    this.guessInput = document.getElementById('text-input');
    this.guessButton = document.getElementById('btn-input');
    this.guessText = document.getElementById('guess-text');
    this.guessPrevious = document.getElementById('guess-previous');
    this.guessButton.addEventListener('click', () => this.HandleGuess());
    this.guessInput.addEventListener('keypress', (event) => {
      if (event.key === 'Enter') {
        this.HandleGuess();
      }
    });

    this.init();
  }

  /**
    * Task:
    * <ol>
    * <li>Add logic to check if the guess is correct.</li>
    * <li>Show the user if the guess is higher/lower than the secret number.</li>
    * <li>Show message to the user if they win or lose (by running out of guesses).</li>
    * <li>Prompt the user to play again if they win or lose (use the {@link #PlayAgain()} function).</li>
    * </ol>
   */
  winLogic() {
    // TODO: Implement the main game loop logic below.
    if (this.numberInput === this.secretNumber) {
      alert(`Congratulations! You've guessed the correct number: ${this.secretNumber}`);
      if (this.PlayAgain()) {
        this.init();
      }
    } else if (this.totalGuesses >= this.maxGuesses) {
      alert(`Game Over! The correct number was: ${this.secretNumber}`);
      if (this.PlayAgain()) {
        this.init();
      }
    } else if (this.numberInput < this.secretNumber) {
      alert(`Your guess is too low. Try again!\n(Hint: The number is between 1 and ${this.guessingRange})`);
    } else if (this.numberInput > this.secretNumber) {
      alert(`Your guess is too high. Try again!\n(Hint: The number is between 1 and ${this.guessingRange})`);
    }
  }
  
  // ------------------------ Functions ------------------------------ //
  //         These functions can be used in your game loop.            //
  //       You don't need to worry about the contents of them.         //
  // ----------------------------------------------------------------- //

  /**
   * Initializes the game by generating a new secret number within the guessing range.
   */
  init() {
    this.secretNumber = this.GenerateRandomNumber(this.guessingRange);
    this.totalGuesses = 0;
    this.guesses = [];
    this.numberInput = null;
    this.guessInput.value = '';
    this.guessText.textContent = `Guesses remaining: ${this.maxGuesses - this.totalGuesses}`;
    this.guessInput.placeholder = `Enter a number between 1 and ${this.guessingRange}`;
    this.guessPrevious.textContent = 'Previous Guesses: None';
    this.guessInput.focus();
  }
  
  /**
   * Displays a dialog overlay with a message and optional deny button.
   * @param {string} message - The message to display in the dialog.
   * @param {boolean} showDeny - Whether to show the deny button.
   * @return {Promise<boolean>} - Resolves to true if confirmed, false if denied.
   */
  showDialog(message, showDeny = false) {
    const overlay = document.getElementById('overlay');
    const overlayMessage = document.getElementById('overlay-message');
    const overlayButtonConfirm = document.getElementById('overlay-button-confirm');
    const overlayButtonDeny = document.getElementById('overlay-button-deny');
    overlayMessage.textContent = message;
    overlayButtonDeny.style.display = showDeny ? 'inline-block' : 'none';
    overlay.style.display = 'flex';
    requestAnimationFrame(() => {
      overlayButtonConfirm.focus();
    });
    return new Promise((resolve) => {
      overlayButtonConfirm.onclick = () => {
        overlay.style.display = 'none';
        resolve(true);
      };
      overlayButtonDeny.onclick = () => {
        overlay.style.display = 'none';
        resolve(false);
      };
    });
  }

  /**
   * Prompts the user with a confirmation dialog to decide whether to play the game again.
   * If the user chooses to play again, resets the total guesses to zero and generates a new secret number.
   *
   * @return {boolean} Returns true if the user opts to play again, otherwise returns false.
   */
  PlayAgain() {
    this.showDialog('Do you want to play again?', true).then((answer) => {
      if (answer) {
        this.init();
        return true;
      }
      document.querySelector('.form-input').innerHTML = '<h2>Thank you for playing!</h2>';
      return false;
    });
  }

  /**
   * Handles the user's guess input by reading the value from the input field,
   * validating it, and adding it to the guess queue if it's a valid number.
   * Alerts the user if the input is invalid.
   */
  HandleGuess() {
    const userGuess = parseInt(this.guessInput.value, 10);
    if (isNaN(userGuess) || userGuess < 1) {
      alert(`Please enter a valid number.`);
      return;
    }
    this.numberInput = userGuess;
    this.guessInput.value = '';
    this.totalGuesses++;
    this.guessText.textContent = `Guesses remaining: ${this.maxGuesses - this.totalGuesses}`;
    const isLower = this.numberInput < this.secretNumber;
    const isHigher = this.numberInput > this.secretNumber;
    const guessClass = isLower ? 'low' : isHigher ? 'high' : 'correct';
    const guessSpan = `<span class="${guessClass}">${this.numberInput} ${isLower ? '(↑)' : isHigher ? '(↓)' : '(✓)'}</span>`;
    this.guesses.push(guessSpan);
    this.guessPrevious.innerHTML = `<p>Previous Guesses:</br> ${this.guesses.join(', ')}</p>`;
    this.winLogic();
    this.guessInput.focus();
  }

  /**
   * Generates a random number within the specified range.
   *
   * @param {number} guessingRange - The maximum value (exclusive) for the random number generator.
   * @return {number} - A randomly generated number between 1 and the specified guessingRange (inclusive).
   */
  GenerateRandomNumber(guessingRange) {
    return Math.floor(Math.random() * guessingRange) + 1;
  }
}