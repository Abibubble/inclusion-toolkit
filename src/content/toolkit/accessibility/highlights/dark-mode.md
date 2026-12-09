### In short

Light text on a dark background helps some people, such as those who are sensitive to light. It can blur text for some people with astigmatism, so it isn’t right for everyone. Follow the device setting and add a switch to change it. Dark mode is also called dark theme or night mode.

### What is it for?

Dark mode is a colour option that flips the user's view from the typical dark text on a light background to light text on a dark background. So instead of bright white screens, things look darker. It applies a separate, darker colour scheme to websites, apps, operating systems, and devices to tone down the brightness.

Dark mode is widely used, with [many users preferring it over light mode across various operating systems](https://www.blogcadre.com/resources/how-many-people-use-dark-mode/).

However, dark mode isn't the all-encompassing accessibility fix that many people believe it to be. Let's take a look at the pros and cons of incorporating dark mode.

#### Pros

1. Many people prefer dark mode (but not all)
2. On OLED and AMOLED screens, pixels showing pure black are switched off. This saves battery and can be more eco-friendly
3. Some people find it more comfortable to read, especially in low light
4. For users with light sensitivity or photophobia, it provides a gentler visual experience, allowing for better focus

#### Cons

1. Some visually impaired users can find light mode more comfortable
2. Some users with astigmatism may have issues with reading white text on a black background, as the edges can become blurred. This is similar to the issue caused by street lights when driving at night, and is called halation
3. Some colour combinations can be harder to tell apart for users with certain types of colour blindness
4. Lack of consistency across platforms. Email is especially complex, which can lead to a bad user experience

### How to support it

In code, add a line to use the user's system preferences, using the [prefers-color-scheme media query](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme). Or add a toggle switch to allow the user to switch between dark and light mode. Ideally, do both: follow the system setting by default, and offer a toggle. This gives the user full control of their experience. The difficulty is ensuring the correct CSS is in place to handle differing colours.

In emails, it's much more complex, as different email clients will render dark mode differently. Some will use the email’s own styling, whereas others apply a basic colour inversion, and others apply their own dark mode styling.

### Useful links

- [Dark mode & accessibility myth](https://stephaniewalter.design/blog/dark-mode-accessibility-myth-debunked/)
- [Inclusive Dark Mode: Designing Accessible Dark Themes For All Users](https://www.smashingmagazine.com/2025/04/inclusive-dark-mode-designing-accessible-dark-themes/)
- [Pros and cons of using dark mode](https://accessibility.wayne.edu/news/pros-and-cons-of-using-dark-mode-62969)
- [5 myths about dark mode, and the realities](https://builtin.com/articles/myths-realities-dark-mode-ui)
