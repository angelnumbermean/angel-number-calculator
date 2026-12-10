# Angel Number Calculator

A tiny, free and open-source **angel number calculator** in plain JavaScript (no dependencies). Type any repeating number you keep seeing (111, 444, 1212, 8888...) and it returns the numerology root number and its core meaning.

**Live demo:** https://angelnumbermean.github.io/angel-number-calculator/

## Usage

Include `angel-number.js` and call:

- `AngelNumber.reduce('1212')` returns `6`
- `AngelNumber.meaning(6)` returns the theme and short meaning
- `AngelNumber.url('1212')` returns the link to the full 1212 guide

## How the root number is calculated

Add every digit together and keep adding until one digit is left. Master numbers 11, 22 and 33 are kept as they are. Example: 8888 = 8+8+8+8 = 32, then 3+2 = **5**.

## Full meanings

This tool gives a short summary. For complete angel number meanings for love, twin flames, career and money, see [AngelNumberMean](https://angelnumbermean.com/), for example:

- [111 angel number meaning](https://angelnumbermean.com/111-angel-number-meaning/)
- [444 angel number meaning](https://angelnumbermean.com/444-angel-number-meaning/)
- [1212 angel number meaning](https://angelnumbermean.com/1212-angel-number-meaning/)
- [8888 angel number meaning](https://angelnumbermean.com/8888-angel-number-meaning/)
- [Full angel numbers list](https://angelnumbermean.com/angel-numbers/)

## License

MIT
