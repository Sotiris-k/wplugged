---
title: "Changelog"
layout: "layouts/simple.html"
---

## 1.12.0
- Added compatibility with WordPress 7.1 and the always-iframed block editor
- Verified Block API v3 support and added an explicit server-side save callback
- Fixed PHP 8.4 compatibility issues around date parsing and option handling
- Fixed translations being loaded before the `init` action
- Added safer defaults and validation for shortcode, widget, and block attributes
- Fixed widget settings incorrectly dropping values set to `0`
- Fixed hotel seasons that wrap around the end of the year
- Added direct-access protection to all PHP templates
- Hardened the bundled Codestar backup AJAX handlers with capability checks and an option allowlist
- Replaced the external Ko-fi widget script with a privacy-friendly link
- Tested up to WordPress 7.1

## 1.11.0
- Changed text domain to match plugin slug for WordPress.org compliance
- Updated Gutenberg block dependencies (@wordpress/scripts to v31)
- Tested up to WordPress 6.9

## 1.10.0
- Added proper security escaping to form output to prevent XSS vulnerabilities
- Optimized CSS for better performance and maintainability
- Improved plugin structure with better options handling
- Enhanced code quality and security throughout
- Tested up to WordPress 6.8.1

## 1.9.2
- Tested up to WordPress 6.7

## 1.9.1
- Removes unused code

## 1.9.0
- Complete refactoring of the Gutenberg block
- Fixes a shortcode bug related to the opening and closing dates
- Fixes a bug occuring solely on Safari

## 1.8.2
- Fixes some deprecation notices
- Tested up to WordPress 6.4.3

## 1.8.1
- Fixes a default option check
- Tested up to WordPress 6.4

## 1.8.0
- Updates codestar framework to 2.3.0
- Tested up to WordPress 6.2.2

## 1.7.7
- Fixes a legacy widget bug related to the opening and closing dates

## 1.7.6
- Updates codestart framework to v2.2.9
- Tested up to WordPress 6.1.1

## 1.7.5
- Adds a title attribute to flatpickr inputs for accessibility tools to not display related errors
- Updates flatpickr
- Updates admin framework
- Tested up to WordPress 6.0

## 1.7.4
- Fixes a PHP Notice
- Tested up to WordPress 5.9

## 1.7.3
- Adds more robust activation logic

## 1.7.2
- Adds a fix for the upgrade process

## 1.7.1
- Updates Greek translation

## 1.7
- Replaces Titan framework completely

## 1.6.1
- Fixes a framework bug

## 1.6
- Changes the way flatpickr displays enabled dates based on the opening and closing dates of the form. The year part is ignored.

## 1.5
- Adds the ability to define your custom calendar date format

## 1.4
- Adds the ability for the calendar to load its respected locale

## 1.3
- Adds the ability to choose default nights, rooms, adults, children and infants

## 1.2.2
- Adds a better fix for orientation

## 1.2.1
- Fixes a form orientation error

## 1.2.0
- Adds compatibility ensurance with WP 5.6.2
- Adds the choice of opening WebHotelier in a new tab
- Adds the current locale as an instruction to WebHotelier to open the respected locale in its platform if it exists

## 1.1.7
- Adds compatibility ensurance with WP 5.6.1
- Fixes the nights field
- Fixes the closing date

## 1.1.6
- Adds compatibility ensurance with WP 5.5.3

## 1.1.5
- Fixes a custom CSS class error
- Adds compatibility ensurance with WP 5.3

## 1.1.4
- Fixes a PHP Notice
- Optimization changes

## 1.1.3
- Fixes a plugin activation error

## 1.1.2
- Fixes a Gutenberg error

## 1.1.1
- Fixes an update error

## 1.1.0
- Adds the ability to choose how many days forward you want the default check-in date to be.
- Adds Opening and Closing Dates of the Hotel(s) to correctly calculate each year the correct default Check-in date

## 1.0.3
- Fixes a Flatpickr position issue
- Fixes Custom CSS not being removed when it has been emptied

## 1.0.2
- Fixes a script loading error

## 1.0.1
- Updates Flatpickr Library
- Fixes Custom CSS

## 1.0
- First version of WebHotelier for WordPress
