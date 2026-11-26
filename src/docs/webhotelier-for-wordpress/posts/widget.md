---
title: "Widget"
layout: "layouts/post.html"
permalink: /docs/webhotelier-for-wordpress/widget/
eleventyNavigation:
  key: Widget
  parent: WebHotelier for WordPress
  order: 4
---

## Widget
You can add the WebHotelier Availability Form as a widget via **Appearance →
Widgets** in WordPress.

Select **WebHotelier Booking Form** from the available widgets and place it in
any widget area (sidebar, footer, etc.). Each widget instance supports the
same options available to the shortcode (URL, max rooms, max adults, nights,
orientation, custom CSS class, etc.) and optionally a title.

Best practice

- Use `vertical` orientation for sidebars and narrow containers.
- The widget supports all shortcode attributes so you can customize behaviour
	per-instance.
- Settings set to `0` are preserved; for example, setting the maximum number of
	children to `0` hides that field.

![Widget example](/img/docs/Widget-form-full.png)