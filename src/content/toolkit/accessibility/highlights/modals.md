### In short

A modal is a pop-up that shows extra information when someone chooses to open it. Move keyboard focus into it, and return focus to where it was when it closes. The HTML dialog element does a lot of this for you. Modals are also called dialogs or pop-up windows.

### What is it for?

Modals are manually triggered pop-ups that provide extra information. For example, a shop might use a modal to explain what each condition grade of a refurbished phone means, opened from a link next to the grades.

Modals make it possible to include all the required information on a page, without presenting users with a giant page full of text. It means they can choose when to view more information about certain things. Modals can also be used for filtering and sorting options, allowing those to take up less space too.

Well-built modals can help many people, including:

- People with cognitive impairments
- People with ADHD
- Autistic people
- Screen reader users

[Browser support for the dialog element (Can I use)](https://caniuse.com/dialog): Internet Explorer, Opera Mini, and KaiOS don't support it, though those aren't widely used.

### How to support it

In general, modals can be tricky to build accessibly. Important considerations include the user's focus and keyboard navigation.

- When the modal opens, move focus into it
- While it's open, keep focus inside the modal so keyboard users can't tab to the page behind it
- Let users close it with the Escape key as well as a visible close button
- When it closes, return focus to the element that opened it

The built-in HTML `<dialog>` element, opened with `showModal()`, does much of this for you. Use it, or an accessible modal component from your design system, rather than building your own.

### Useful links

- [Accessibility Essentials: Modals](https://martijnhols.nl/blog/accessibility-essentials-every-front-end-developer-should-know#modals)
