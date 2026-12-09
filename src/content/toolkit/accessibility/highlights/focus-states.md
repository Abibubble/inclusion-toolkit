### In short

Keyboard users need to see which link, button, or field they’ve reached. Make the focus indicator visible, with a contrast of at least 3:1 against nearby colours. Don’t let sticky headers or other content hide it. Focus states are also called focus indicators, focus rings, or focus outlines.

### What is it for?

Focus states occur when an interactive element receives focus. Interactive elements include links, buttons, and input fields. Clicking some elements, such as an input field, also gives them focus, but browsers often don't show a focus indicator after a mouse click. You can also press the Tab key until the element is selected.

Focus states have their own requirements in Web Content Accessibility Guidelines (WCAG). The focus indicator must be visible. This is SC 2.4.7, at Level AA. It needs a contrast ratio of at least 3:1 against the colours next to it. This is SC 1.4.11, at Level AA. It must not be completely hidden by sticky headers, footers, or other content. This is SC 2.4.11, at Level AA, and is new in WCAG 2.2.

### How to support it

If you're building or designing a new component, make sure its focus state meets all three of these requirements.

### Useful links

- [Understanding focus state styles](https://design-system.service.gov.uk/get-started/focus-states/)
- [Wise: Focus states](https://wise.design/foundations/focus-states)
- [Focusing on focus states](https://iknowdavehouse.medium.com/focusing-on-focus-states-7c64089d805c)
