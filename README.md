# Frontend Mentor - Contact form solution

This is a solution to the [Contact form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Complete the form and see a success toast message upon successful submission
- Receive form validation messages if:
  - A required field has been missed
  - The email address is not formatted correctly
- Complete the form only using their keyboard
- Have inputs, error messages, and the success message announced on their screen reader
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

**Solution mobile**

![Solution mobile](./design/contact-form-mobile.png)

**Solution desktop**

![Solution desktop](./design/contact-form-desktop.png)


### Links

- Solution URL: [GitHub](https://github.com/marco-moya/Contact-form)
- Live Site URL: [GitHub Pages](https://marco-moya.github.io/Contact-form)

## My process

### Built with

- Semantic HTML5 markup
- SCSS/CSS custom properties and variables
- CSS Flexbox
- Mobile-first responsive design
- JavaScript ES6+ (Vanilla JavaScript)
- Form validation with regex patterns
- CSS mixins for reusable styles
- Accessibility features (ARIA attributes, focus management)

### What I learned

During this project, I reinforced my knowledge in form validation and accessibility. Some of the most notable aspects include:

**Real-time validation with JavaScript:**
```js
const validateTextField = (fieldName, value) => {
  const regex = expression[fieldName];
  const isEmpty = value.trim() === "";
  
  if (isEmpty) {
    showError(fieldName, messages[fieldName]);
    return false;
  } else if (regex && !regex.test(value)) {
    showError(fieldName, messages[fieldName]);
    return false;
  } else {
    hideError(fieldName);
    return true;
  }
}
```

**SCSS mixins for maintainable code:**
```scss
@mixin content-center($direction: column, $justify: center, $align: center){
  display: flex;
  flex-direction: $direction;
  justify-content: $justify;
  align-items: $align;
}

@mixin respond-to($breakpoint) {
  @if ($breakpoint == desktop) {
    @media (min-width: 62rem) {@content};
  }
}
```

**Semantic HTML with accessibility:**
```html
<fieldset class="contact-form__group--query">
  <legend class="contact-form__label">Query Type <span class="contact-form__required">*</span></legend>
  <div class="contact-form__options">
    <label class="contact-form__option">
      <input type="radio" name="queryType" value="general" class="contact-form__radio" aria-required="true">
      <span class="contact-form__option-label">General Enquiry</span>
    </label>
  </div>
</fieldset>
```

I learned the importance of using `fieldset` and `legend` to group related form elements, and how to implement validation both on submission and in real-time for a better user experience.

### Useful resources

- [MDN Web Docs - Form Validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation) - Excellent resource for understanding both native and custom form validation.
- [WebAIM - Creating Accessible Forms](https://webaim.org/techniques/forms/) - Complete guide on form accessibility that was fundamental for implementing ARIA features.
- [CSS-Tricks - A Complete Guide to Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) - Essential reference for responsive design with Flexbox.
- [Sass Documentation - Mixins](https://sass-lang.com/documentation/at-rules/mixin) - Official documentation that helped create reusable and efficient mixins.

## Author

- Frontend Mentor - [@marco-moya](https://www.frontendmentor.io/profile/marco-moya)

