### In short

Some text should be hidden on screen but still read out by screen readers. For example, ‘Read more’ links can include hidden words saying which article they’re for. Use a special CSS class to hide text this way.

### What is it for?

Screen reader only styling ensures that everyone who uses a website can access the important information it contains. In most cases, semantic HTML, alt text, and ARIA labels do this. However, sometimes text should only be read out by screen readers.

For instance, a blog page might have several 'Read more' links. Sighted users can see which article each link is for, but a screen reader user moving from link to link would only hear 'Read more, Read more, Read more'. You can add extra words to each link, such as 'about accessible meetings', that are hidden visually but still read out by screen readers.

### How to support it

You can add the following to your CSS, LESS, SASS, or any other CSS-based styling:

```css
.sr-only {
  border: 0;
  clip-path: inset(50%);
  height: 0.0625rem;
  margin: -0.0625rem;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 0.0625rem;
  white-space: nowrap;
}
```

When you're using things like `display: none;`, consider whether a screen reader user would benefit from the thing you're hiding. If they would, use this styling instead.

### Useful links

- [WebAIM: Invisible content](https://webaim.org/techniques/css/invisiblecontent/#offscreen)
- [CSS Tricks: Inclusively Hidden](https://css-tricks.com/inclusively-hidden/)
