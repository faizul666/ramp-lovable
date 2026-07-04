// EXERCISE 3: Form with validation
// Write this yourself.
//
// Requirements:
// - Fields: name, email, password
// - Show an inline error if: name is empty, email doesn't contain "@",
//   password is under 8 characters
// - Errors should update live as the user types (or on blur — your choice)
// - Submit button is disabled until all fields are valid
// - On valid submit, just console.log the form data (no backend yet)
// - Use one useState per field, or one useState with an object — try both
//   across two attempts if you have time, notice which feels cleaner

export default function ValidatedForm() {
  // TODO: state for name, email, password
  // TODO: derive validity / error messages from that state

  return (
    <div>
      <h2>Sign Up</h2>
      {/* TODO: form fields with onChange handlers and inline error messages */}
    </div>
  );
}
