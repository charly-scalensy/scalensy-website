// worker.js
var HTML = `<!doctype html>
<html lang="fr">
<head>
  <link rel="stylesheet" href="/assets/scalensy-consent.css">
  <script src="/assets/scalensy-consent.js"><\/script>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Scalensy \u2014 Syst\xE8mes de prospection B2B</title>
  <meta name="description" content="Scalensy construit les syst\xE8mes de ciblage, data et prospection qui permettent aux \xE9quipes commerciales d'identifier, qualifier et contacter les bons comptes.">
  <meta name="theme-color" content="#071722">
  <link rel="canonical" href="https://scalensy.com/">
  <link rel="icon" type="image/png" sizes="64x64" href="data:image/png;base64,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">
  <link rel="shortcut icon" href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABQGlDQ1BJQ0MgUHJvZmlsZQAAGJV9kDFLQmEUhh9TEUKwoaGhwUAiyCJMqlUdImgQK8i26/WmgV4/rjeivaBRaAoawv5AU60N7Q1FQ0Q/oDVyKbmdTyutqA9e3of3ezkcDgxgKFUJAFXbdXKL6eh6fiMaesJPkAiTjBlmXaWy2WWp8OnfX+sOn/abKT3r9/+/b7Bo1U3xN9GEqRwXfDHh7I6rNIsYdmQp4QPNpS4fay50+azTWc1lhK+Eh8yyURS+FY4X+vJSH1cr2+bHDnr7sGWvrWgXjZImR4Ik8+T/6CU7vQw1FLs4bFGijEuUlCSKCpbwEjYm08SFE8yI5vR9f96tl9WasPAC/kYvKxzBxT6M3Pey2AlE9uD8WhmO8XVNXytQ35xNdDmchuCj5z2PQ+gQ2g3Pe216XvtU5j/Apf0OV79a0eqrXpEAAABWZVhJZk1NACoAAAAIAAGHaQAEAAAAAQAAABoAAAAAAAOShgAHAAAAEgAAAESgAgAEAAAAAQAAAECgAwAEAAAAAQAAAEAAAAAAQVNDSUkAAABTY3JlZW5zaG90mNOcuwAAAdZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IlhNUCBDb3JlIDYuMC4wIj4KICAgPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4KICAgICAgPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIKICAgICAgICAgICAgeG1sbnM6ZXhpZj0iaHR0cDovL25zLmFkb2JlLmNvbS9leGlmLzEuMC8iPgogICAgICAgICA8ZXhpZjpQaXhlbFlEaW1lbnNpb24+NDIwPC9leGlmOlBpeGVsWURpbWVuc2lvbj4KICAgICAgICAgPGV4aWY6UGl4ZWxYRGltZW5zaW9uPjQyMDwvZXhpZjpQaXhlbFhEaW1lbnNpb24+CiAgICAgICAgIDxleGlmOlVzZXJDb21tZW50PlNjcmVlbnNob3Q8L2V4aWY6VXNlckNvbW1lbnQ+CiAgICAgIDwvcmRmOkRlc2NyaXB0aW9uPgogICA8L3JkZjpSREY+CjwveDp4bXBtZXRhPgo19PZJAAAJmElEQVR4Ae1ae2zT1xX+/IrzJu+ERyA82wZYIWjjtXVAgWaUwTZtaFK1/cOkvVptf1RdWaVCpWnT0LRpaVdNUzWxddM0VZ3oHqgbRaJQOgYZo4XSElhJWUJCQuIkzsN27Hjfd+0fjYyhJnFsI3OVy+/p3z3nO+ee891zsQEIs2dts2et5lHFnS6XK6sxcNrt2e0E2a09ff8uAFkdAO56wN0pkJ4YEAqFEc4Q+pXyIBik8vULClFY4MgIEFIOgKz/+M55WLKwCMHgWNpjcEoBCI2FUV2Rg63rq/Dg6nKM8TrdLaUABEfDWPmxEpRW52HTmkrk5KR/GqQUAC08P7uhmkYPY1l9Me6ZVwDFhHS2lAEgdy8vc2Pz2grAP4a8aS56QQXGQumNAykDIBgMo4FWr52VD8jqBGQbvcHlsqe1IJEyAMJM/A+vq4ItJzok40HD4mmoIyAhgpOulhIAFOyLi1xoXFsJjEZdnjeLynKwYVU5QmmcBikBIEil5f4L5xcAsrbdBvBPTEjTwO7QRXpaSgCQ+2+i9e25DqO4pz8ApUSwr1legrqZ+WnLBlMOgDh/fp4TWz5N95f1GQOe+/0HuHB5yCzFSipysaahlHEgPdlgygEYpWJL7ynCkkVFJvr7vEG8uL8dh0/0AswAmgrbN1bDpmmRhjblAIQZ7BofqISzwAk4bTh9bgAXWgfx6tGuiEcwPqz/eBlmVecyGNJDUtymFAC5v9vtwGcIgMn9DHYHjnSb4Hf8dB/a24aNuuVVuVi7ojQti6MpBUCrvfvmF+L+e4uNtf10/wNHuqBKdFdPAEf/HZ0GdP+t60WRU9/ol/GbnUJJgUS5uqx9QwuHsJGrvtxi7j0wAL570YtzFwfhdNoRCISw/9BVfPlzs4x3rPtEGcpKc9DrCTAuTC4emF/HfEL6OOOk27gAaC7WVLjx1LcWoK42H35f6AbdYm8IqDEG8vHjjhGVlUtLgAAfMPr/441ujIwEzbQQCG80e9Dd6UNlpRszOQ1eamqAp3+UNGH8V2JH+uhrbXU4qGwECBvsHPvg4S78/DeXDPUe/4W4AOjH7Vd9eP53H6Bp92Js2lwTUUKU7qaNw8WTW8yP4IQI4l8Pd9O4kZc0RkeXD2+e9mD7lunmnQ2fZKwYnw2s7+logWKdm6PuSyDzD4+UTyKqK6BKXqVelw1tjDfx6g82t9ut1+O2AIXPJXpPfn0BvveN+cZy16ms9QsqIuvesjHdtbzdhxVfOAZ909LF7w9h547ZeIGW1wrR1Mh4MIBx+gVIlPx8f5TdTy/ysQ8PhzA4EsLQcBD9jClD9CgdB4aC8A7yyD7Id7y81nGYz4d8Y7jW68c1z+j1sS15bwmAXhJqEqDxgSo0Pb0YC5XPKYBpVP74KQ/+dLATLrq0g0QvXrPx2Rmmv1cORd6z3lGFqIpL5Ee2zaCgIfRL+Kjgg1RQ94boOX6CIzDEKSRLgFbVNDVpM27w0Qg0jP5Mt8FBGykOxLaPBMD6gaxVOz0PP9lVjx0U2LgWFfBSwKZ9rdjT1MKgGeTrN/EGSuKO4ykWwNY4sYIbBfjQ8hprClnXH/5uYmcJA6DPjxJ5gfjoV+rwzHcXoVjRnRYBOf6x4z147Jmz+M87/abUlSwBJ6ZW4r9yOJ3OPYm+7qD2ssAx5u/X/9WL5fXTMF0FDnrB7Nn5+GLjdPT0jeLU2X4Th+K5XKJjpeq92wJAQsmySmGtbSN4+dUOlJDirmChE3SEfHrCtk01mDMjz4A0wODkJP3N5HbbAFjKSLERRte/kMy8/79hUtkyFLDooSmxbFkpHmLV9xyJzyWmH6W8TG0TBkAKycXV5fJ/J8evJ+2tm1topkR1TS52bJ2B/7YO4cx5b8aCcJOQnbi9NCW04Dl7wYuHv3YCP/vVRYQVKZmzC/IdBqB4BCTxEab2zUkDYImXQ7IjcnLozZ4Im6Pbd3X4TLB0at2fYBMrU2qP7SJ1AtLq4hDiAaLgpjNDKUsZniCuwC7yZDp5hJ7Fa3GpcLwXE733pcYa2Ezgs+HIyV50dPsgcKwmxQIULMJXo7GBB3mSMoycR8URXetcmUfTzCIy5pzgKq5ocaNunbs4rq41nmKUyJmLNNjNHSjR7rfeGzDfsmTRMWkAGFbHBdTG1dz4EDegAPtfuwoVRKymvQEptnNHLVaxDJZDxSS09gYsod3mXIpQeKNE9JyKGIV5zygtUKhshIFGviOlTcCl4uAzw8k0PL/5632XsHPXWxE6bwnEY9IAkHKrGP1nihdQabn/4ZM9JmVqPDHJmQyMP37iPjzyeS6BJeCH2ER8Xi+Ov6drNb4acQ2d80LXek8LHrk5eYjWAj19AcP3r3FJLYu3X/WjncfOa360MBgL6NiWNAA0abc/yKIGrYCwDUebe9HOpa4GlfIPfaoKz+7hWoLb4iJOGI2KQktG/J3XOrdklHL0JK0HtMARweru8aODXYq1cbV6hb2z249eVpn7BiILIh+/bea75prVCJo1Vaxb1jEpACgwlZe6sWFlecT96b5/e501v/AYDW3HrscW4fvfXAC3yuJSXpag5YZ5rgWQlOuiYle6pJzPnHdQsSu0XndvwNQIvFzZSTl52ng3UdxQzFANQHUEnbtz5CKJtaQAIMRX3j8Nc+bQ/Smfh4HvANf+c2sL8NzuJdhCdmiKIpTJx1Xd3l+0mOKIZ2AU6t6h+MrJMwz9jiqnDRS3pk4SW1IAkPurpmeTZekNr/2zh/t+xfjlD5ZyjcDdIE4BLZgukCt8e/dZHGRlSMpFiFTEclOhXCI43dZqMN4HVQYrJOFpfnkt5s2lsrx+p8WL+Syl5fL/AelaFZk//vkKHv/hObR1jtwQieN9N1X3Ju0BKpyuWFKGuXOovJmfwGJuhJhyFOejChxP/+g8nv1tqyE3Yo2Z1CYNwPVtbzfd36oUKffT5d8+049H6fJHm3sytkYwKQCUaQoLndz4JPmJWj9CQGzY94fLeGLvu0xdgYxy+VjvmxQAqtGtXl6Oe/n//gz7oxd4mLae3PseXnjpMuMco7Y8I4PbpAAQzd26rhIO7v5qgp8g+VGUbz7Tl7EuH2uLCQMg9y/IdxKAKhPwnt/3Pp766XnDyDIt0MUqPf56wgDI/dc0RLazvvqdU3jxlXZDN+NVfscPmGnnE+YBSn+bye+14XCSmx45TG/J5WipgWrCAEg8ZTsVJbRsvVPbhKeAFDaLtztYeaPDnWq5ZMmd2Uk6WVre4jt3AbgFOFnxyDmm9WwWN+UvJrPsbVkfA/4PBOEGQtkNu/YAAAAASUVORK5CYII=">
  <link rel="apple-touch-icon" sizes="180x180" href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAYAAAA9zQYyAAABQGlDQ1BJQ0MgUHJvZmlsZQAAGJV9kDFLQmEUhh9TEUKwoaGhwUAiyCJMqlUdImgQK8i26/WmgV4/rjeivaBRaAoawv5AU60N7Q1FQ0Q/oDVyKbmdTyutqA9e3of3ezkcDgxgKFUJAFXbdXKL6eh6fiMaesJPkAiTjBlmXaWy2WWp8OnfX+sOn/abKT3r9/+/b7Bo1U3xN9GEqRwXfDHh7I6rNIsYdmQp4QPNpS4fay50+azTWc1lhK+Eh8yyURS+FY4X+vJSH1cr2+bHDnr7sGWvrWgXjZImR4Ik8+T/6CU7vQw1FLs4bFGijEuUlCSKCpbwEjYm08SFE8yI5vR9f96tl9WasPAC/kYvKxzBxT6M3Pey2AlE9uD8WhmO8XVNXytQ35xNdDmchuCj5z2PQ+gQ2g3Pe216XvtU5j/Apf0OV79a0eqrXpEAAABWZVhJZk1NACoAAAAIAAGHaQAEAAAAAQAAABoAAAAAAAOShgAHAAAAEgAAAESgAgAEAAAAAQAAALSgAwAEAAAAAQAAALQAAAAAQVNDSUkAAABTY3JlZW5zaG90Ows8JQAAAdZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IlhNUCBDb3JlIDYuMC4wIj4KICAgPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4KICAgICAgPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIKICAgICAgICAgICAgeG1sbnM6ZXhpZj0iaHR0cDovL25zLmFkb2JlLmNvbS9leGlmLzEuMC8iPgogICAgICAgICA8ZXhpZjpQaXhlbFlEaW1lbnNpb24+NDIwPC9leGlmOlBpeGVsWURpbWVuc2lvbj4KICAgICAgICAgPGV4aWY6UGl4ZWxYRGltZW5zaW9uPjQyMDwvZXhpZjpQaXhlbFhEaW1lbnNpb24+CiAgICAgICAgIDxleGlmOlVzZXJDb21tZW50PlNjcmVlbnNob3Q8L2V4aWY6VXNlckNvbW1lbnQ+CiAgICAgIDwvcmRmOkRlc2NyaXB0aW9uPgogICA8L3JkZjpSREY+CjwveDp4bXBtZXRhPgo19PZJAAAgo0lEQVR4Ae1dCZQdR3V9s2+aGY1GmpE0yLI0siVZsiVhtFmyjCTLC7YDCQmQk5ycHGIghAQCxoCBYyBBEEOcsPjkOA4YyAY5rMfY2GDJm2xhYVtehLXZ2veZ0Syafc+99X+N/nx19++/zMzv1qujUf/fXV1d9er+17devXqVIyLD+NOkEgiFBHJD0QpthEogKgEFtEIhVBJQQIeqO7UxCmjFQKgkkI8UqgZpYy5uCeTn5eVd3BLQ1odKAko5QtWd2hgFtGIgVBJQQIeqO7UxCmjFQKgkoIAOVXdqYxTQioFQSUABHaru1MYooBUDoZKAAjpU3amNUUArBkIlAQV0qLpTG6OAVgyESgIK6FB1pzZGAa0YCJUEFNCh6k5tjAJaMRAqCSigQ9Wd2hgFtGIgVBJQQIeqO7UxCmjFQKgkoIDOYHcODA7LsAZWy6BEky9KAZ28zBzvGAaSVy+dLCXFeQpqRwmNz0kFdAbkTK1cWJArn/5AvcyuK5HBIVXTGRBrSkUooFMS2+ibBgaG5Yp5k2T92qlyzbLJMjgwNDqDfhs3CSigMyDqoaEhueHaaVJWXSTr3jZF8vJyNUZxBuSaShEK6FSkFnOPoRtFubJuRbVI/5CsWz5F6mqLZAgDRE3jLwEFdJoyp2Vj3qwyWXZFhUjvkNTNKJFVGBwOKO1IU7Kp3a6ATk1uI3cNDUIrr6qWqVOLRKiV83PlXddPB+3IUdoxIqXx+6CATkPWpBsFsG7cuqFGJCcnUhI083Urq0E7SpR2pCHbVG9VQKcqOdw3BPPczNpiuXpBpeHPpiho6RnTS2QpKAitH5rGVwIK6DTkTZ587dVTZPr04gjdiJaVk58jm9ZMg9ZOo3C9NSUJKKBTElvkppzcHLkBtmeJD7ENoG9aUy21MOMNqrUjDQknf6sCOnmZmTs4GzizpljWr5gCuhFHLQDi+tllsnRhuQI6RfmmepsCOkXJDdDm/LYqqasrHUU3THE0dsCnY+M1U9WvI0X5pnqbAjoFyVEf54Ju3Lq+VnJgpnNM0NKb1kyVqskFZvDomEdPZlwCLr2R8eeEqsBBWC/mzCo15jl4Ijm3jf4dl5XLIvh4qLXDWURjcVYBnYJUBwHiVUurZOZMWDfcTHMwUheW5MuNa6eBdsRx7BSeqbf4k4AC2p+cRuXKwSTKOgwGXemGzY2B403rpsmksnxRj1IrlLE9KqCTlC8nUyorC2TVsip37WzLBI++cn6FLFnISRYXamLz6jEjElBAJylGOiMtXVAh8+eUAdAJQArwF03Klz/YUCvDCbImWQ3N7iIBBbSLYNxODwOkm8CLi0AjfHkfIf/b4dsxqSwP1g63UvV8piSggE5CkhzblU8qkOuvge+z22AwvjxaO2DpmPOWUkyyKKLjxZPp7wroJCRKHrwEs39XzS9PTDdsudDQk8rzZflVk1VDW5mM4VEBnYRwOSC8+doaKQYv9kU3bNm5ufLOTbVSWIilWWrBs1IZk6MC2qdYCUSa34wz0qDPm2w2TJNf89YqqcdkjDorWaGMzVEB7VOupBvkwovmJUE3bNnQ7FzRshqgVkBboYzNUQHtU66kG7eur5GSiiTpRkz5NN9xaZamsZOAAtqHbEk3SkvyjLkuKe4cWzZcTK+9ukouRSAa2rI1jY0EFNA+5Eq6sbCejkakGymCERp+CmjHxtXVGojGh8xTzaKA9iE50o3VmOouryrEQkIPQCeiE1jZctO6msiKcI9ifFRJs7hIQAHtIpjY0/nweb6WK1O8QAhqfOhol7erKGgHY3bQ9VTj38VKOHOfFdAJZEm+SwDSu87Ld4NM5J7vHJATDT1YY+gy8ENZM7CgdvmVGv8ugdhTvqyATiA6OvMzzkYt1g+aQDJO+bHK+9DxLvnFb07LC6+1IViHh1gB9hvgC8IVL5oyLwEPyWf+YUErkQyjoCBH3nHdNMSR8QAgKMlTz5+VM03dsv2VFm9qgkmZlaAdleVcmhU0iWR/fRXQHn3ESZBZiFW3DrE3vOgGNffW7U0oKUe24NhytheLDl1+AHBQqp9dKm9dXKk+0h6yT/WSAtpDcozzzIWu1dOiceuc8oJuHD3WJc+/3ALrRZ7sO9Qp215sdqcdUPuFpfnyRzdO9xxjOj1KzyWWgALaQ0bkuVwTOBK3zikvYkE/CwAfO90j+QB3X9+gPPpMA3J6mETg28HISjUMRONlBnR6np7zlIAC2kU8tG7UwSKx4krErYOmdkxgFcO49tATZ0ZCFTDY+RO/PSuNjR60AwPNeaAdK5cw7K4H8B0fqie9JKCAdpEO6Qaj8dfNLHGfTIEGb2joledeaoF2joiSvhqHQEFe23MOtMOFR+OZObCEvGsj4nq4PF9PpyYBBbSL3AhMbjMhoBGu7AHXfvdqi5xu6h0xw9EY0g9K8ZihHS6F8zQ08xp431VXaSAaDyklfUkB7SAyWjfqEBL37SsRiNGLEgznyENPNhjaEGvVy4VD/5bnmqS9pc/T2jHv0jK5elGl9Hs9w6F+espdAgpoB9mQ13KLiVl1mExxG7SBbpxt6pFtLzVLHrV4TOLgcP/hTnl5N2hH3LWRbKDOecW5spYmQV3GMiKWdD8ooJ0kCHzeCLphAsm4jdnAj5+Dqe7gse4LfJyprbu6B2UrBoeeJBljzXe8vUYqK3SSxakbUjmngI6TGs1oU+FVZ3a1AvVwTbj06NON0g8z3Wj9HLmDsaOf3NEkPe0D7mY/DDy5CubKy8vhI+1iSXGtgF5wkoACOk4qpBvLr6qUBfWTzm8zEZeHzken4YT0JDSw2woU0o5X97Yb6iFY5OKY8KMoxhT4zdfVIBCNx4/H8WY96SQBBXScVKhtb+NSKew96JpAN3a80grzXCcA7ZwvF7zjHLTz45wSdwu5ywcAyGuxtyH3CFdMu0rc9wXn3vB9e7gycmxWjhAF18Kc5mndAMl4esdZ6YN5Lta6ES+NHEj3YVhB+rrgkeTES3gDyuAAlKF3Nf5dvAST/66AjpFZPzjtEsStu3wu6IabKQ3cuPtcv2zf2SLkyV4pH9Tk5d1tsvuNdk9rRzmCP16/GtH+VUV7idPXNTd25+tmm4majWAIvPVpeFA2YBPNwlKslcKusI4JIN39ZofsPdAxMjvomA8n6QvSBvA/8lSDLEXkJOl3CeiBRzHs7r0PHpTeXmpz7x+K2/NCcR5YyoWMC9zMnQkamTagud6uFos/b4KZq7goD33mAoQEFUn3Mn9MHV0DaUX5JI7eDS84V0d+VhLvtF9va5C29n4pQnsTJhRK19I7b58rhegox1nHqN37g++7RJowGZOXQPMnfGYWZEB3SCGm90tha+dnv4lvNSoMOnylsggibUDT8f1cB4CEGn/2I/NkBvyHjTNPMq3w29oE+cwbO43nEtBmQ2M3uoHr/eDDW7afTUg3bFVp7di175wcPt4NKsMQvA4VRMUrwd3v+8Li4L/log1nK/m7pEyTShgcP/hfh+VJLJgoKkz2ZjC7pB7mkJkV7sHr+Xs/OS6vvH5OvvbpBbIBPsQG4ePMCdNWbOwFB7yNNBsWjd17W2UneLF1Rhq55vKB2ra5tR8rWprkctibYXB2zonn8seUfBc6F5cVZynLZF/YsP2ns5InI4NCgppLlXbuaZP3fGynfO3+A9JHMKfIg1LuDAow3T+vh6M9v4GPRtu5AdcFKU63k5bR6X8YFg3PlG7ds/F+zwZn/mJGAG2rRc7Uis7+4n375c8//rLsw8BJyDPDoHbQhv7uATjvN4Ju2Bb7O+bBDr3txRY5frLbfUW4v6KClYv9PuoPX/ga5ViCf1R4wIwgKqv5o+0ff6Rpqaa0KUf8g1mZQbxVf/yrU/I6zFVf/Nh8+ZObMdCichpnChJft7S+A5T7wIVfhZ9zvstkilv5HOgcO9Utv4Xvx6xLHDbqdLtxos7H48kSYXveHKNf7DnWNfaz7W/0Od0JOAPLgfsAPnf1DGJlz5B04tgNusrBPD0OOzA+6YGVZ9sLmIFNkT9mHNCmXWhYEX5pe6Chb7/rVXkVnPPTH6qXckzzciIhkAk/1MegnZvb+jBY8WHdiGskacfDTzTIe26ri7uS4a+xoLJA5CN43l6z50fO4QPRZigL/ot2EbejQ7WlF28m8loCkU5XbAuB2A++ew5myQ5cJxhJxWi+bcUMKb939QxIJ46duKcV+QjaVliHenEvVwT1AtS9wEMPyqUS7IFfDMtmSlVLjwmgTY3wHylINyr7Tw8ckJ2vt8rmOxbIsqswC4eKew6+bAHZckR/93UOyK9gT84ZQUVylTO0A66mZ7D2sLbGYdGtBZstlqCz53iMBaHNw2Ok/8+fAVA4QUOwcQsMHgkSmsC7oAkHEL2pvbPfgLMDQCOo2EetbQAcrp1t7TOmwz58buuIgLAdViwCsA1HTuezXALWal5qXfqQMw9/F4xlYpKtP76MVN80y/wXaV7ko2lrRLb4P+a+8w3z92lMAc0q0JaYg/Y9+nST7D20Uz55+1z58J/OjvBQCCClZPlXSjencBN+mIdANXbtPXeB77Pf0kg7joJDP4nX6fvee0lk4oa9T22I4zBkQRM+JUKA9OHVS0++Lmizbnwm+Pja5rEDoOIru5UAw1/ruT7pi2q/HgDN5uPrm9qR3/m5u2fIgJAAJnipHXnNToqZ6rAutlvsMQo6jh1sfJIRRgD0WfzRf4V52NaJSmMOaDaMvzhSkMOILnTnV3fLXhjOP//heVKDRagwh/hvO8rhq2/Hy63wYsNMHQQXEbCVvP+iksmZV5An2188Ky14bfo117mV/72fHpchCKQFmpAak6/kboCuDW8Alk+ANePI13B/X+S1bIAJMA4B8QSoAT5QR1lQ+/KPEjg/dQ5BRTFlDtGvFozsD143B4KQfwAiU769MfI1cP/nFBUVjS0a4kQyhI6gdliDWMlf+ujlshGuk4aC+MU1euHQiW6585498tCWM6ZX3Fw44x6d8ld2PEFkgJByKZEbCT6+taxWHFVcbE8QcHwwAMajfbYB36ibzl+LO31Rfs3Lz8//4ni2nB1CzXoIKz2ewGxQMQZbSxZUSh5NNz5BXQUH/JvwQ+CeJ79DLDlqOYKEr8qx+rOASldWbD/ryB9hwj+0iaN9to2vc/NKj4Kb9bF/6dYpTPePO6Ct8DiKJf/79bONsh/Rhq7CFsLVtR4BEe2NPAL49KNYizADyxHbgubBkwgnYPh6TEfbDs/EMfbx6X5mfTSNjQQmDNBsDgHIV+qrmGF89qVWmQknp/mMks8U+/qNnBn9f/T63Nllcsv6WsNJX8GgjVsQR8odnV2/XRwSmFBAU8TUVhxonTjTI49hjd4ARt5LF1ZGth72YwUBJ63AIlPGoJuL3Vqfx0oSmpestr44ulFbaSUw4YAeqQg4ZQ8sHlvhyXYAkfAXYQXHNFIQADZhQp4CmNaWwed41dIqOYAQAodPdI2M4hPerxlCI4GsATQlagY+oCGv7WuXx8Gtp04uMMDOAd9OOGAk7qHRL8HU8q0bYDnB9xd2tRkzmFKQ0OA1YUOyCtCsraEg0NZNLVzp0WgGjosuq5BygNvT8d42FaAuhfVjPaIeLcTK7Rd3tZqyaC3QwZgVUniPWQdoK2oCkPP7dLt8CaBciHV+b8FeJ5EZBJvL5WgGhiKLsPh03duq5eSZXuNXwiGoamsXmYXkdNYCmvK12voAonnSbXNyeb6Jl1GAVQ2+uDW0NVfQ3IhYzDQTvoY4GXSuGeuJmJBgI5DNyGpAW4lyIuYcpobprUZ780KY9qph4vML6hIset14zVRZhsCIXIFNV07G01AKYiUcnmMgAE1xR8xwOeDEsFm/0CyLwI8vgZnOOIwnMoTwOv7q8UPYiB2tuAiBA0/O2CkFCQ+Y2ZLAAJqVtRTkJKLj/2LLaQPSpdC6hdiH29eAEY4/U6YUyc0IGTBlcqG8guigBHeqvresk6bskkCgAG1FxwFjD7zPGN3zTdicF2Af7pokbNb5sFmvWl5tgsocRDgv+pUgpDN+MBw2agqyBAIJaArcUhBrs74UW0fUzykzQUp8TZtjwDgXlpMbMcPIVesMNUCndv5YNAVXAoEFNEVuKQjDBPwSMeRasOqCM4VFJXDz9jPDCFBXmOif08x+hK8B1I1n+5SCBBfPweLQbnKmtmbgxOfh+P/S79vgC1IRWTwQHQy63WfOIw9/GEuXVMlq/Bi4xTGDwij78JRa1l4MtIaOlWrEVziyFcTjzzVKOTa3nI9g4vTxSEhBWBAGjHXY82TGlEL54S9PmqIV1LESDsbn6MKbYFQ2US0JwCIsFOA2EX/zhV3yt3fvMquNPTeTjy0UFGQH9urmej0Fc6xggvM5VIC2YmfkSq5C/s9fnJDbPviiPIMwXNiwyjsBwV1YYv/Ik43G4uGdWa9mqwRCCWgKm7yaM4zPInTAez+6EytjEEmfy7zcUnRq/Pf7EUjGK+K+2/16Pisk4NHDWVG/tCvB2CAtWPZvuLTXimYA+mmEGGAUH6UbaYt9wgoIPaC5u9QC2JtXYyMg18ifoCNDsEU/87tmDCATcZMJ6yt9sA8JhB7QQ+DS162YIqVYpuW6SADU5MCRTtkJk59Og/tATRZnGZdAMxPVfjofFYI338LYH14JnHk7w3RhZ9jCFOLWeRV9MVyjuX8kjfqCFx47IS7xDN+DvBR/lcFyOP5J1cU31IDmrlKLEWR8JUIdOEbOp6BJNxCl6KGtZ4yAeWqi06hOHvXlwpqZyzGgiXw/ny/mkjnJ604gs3fE578AcaNOAHgYe8SSNL7hOCfA5zBIqxlgm0pxAisH8Q4jufkcxhQvLc4fKZFeB1UV+dKEmV+6+KbiWxNqQDNK0Q3w1ajEZIlryDHQjYMHO+Q57GpFp6V0Ek2FnHGPB8yFIIn2MB+GTo4dhLK7ubsWj8zFTo69Pio/MhShzgSJLbEAKGLYNXuiBHucUOMxMU8x3liGVkVvmAwAFeANxTryb1JZntkXhWHGeH4yqVo0sZSqynzjS85TdOiaDNeB2PrxO82mLKsY9eA2eXww/hmrUyV2/LKJVijOG9i6spzKykL5/k+PyR0IGWfBb/P7OYYW0BRoKdxKb1mfgG5AqFvgtdcAHw7Sk1QSn8XQXnXw+JuOhQflWNPIxE4sAtgY4cl2Kp2fyrHy5vz1XGilgpEfAcFXjfWThDTvryDA0A4+w4KE+7HY8ggagpTXmGjVIYijX2USZkxtOGvmYVmFBHAkezQ+YPQLDuZ1HxUDAZZjb7ZZIK9RKtmet0dbsP0efzTXYzLFfDRZsRqpEvKy7Ym/PdH3iGQT5QrgddKNBXPL5a2LSTegbpwS+mYYs4Jc3hUvV6fsTueolZn+cNN0uRux+qZPK5IiaCibjBaK0fwESb6f3bNsAeeLsmcigOJjeY3H+MrHouGCa+eLGfkUm3/kZPRD/DV4JI5JYlvMLwiH6BslleeEFtCkGwwVVsHV4jDJOSZomzcOdprgNKlYNxh0shLa9pMfmCsf+8s5UkZNTIDH9/kFoHCpj2MlA37S/iCjYDU/wljAUlaQTz/6qBMB0tub++QE9lFn9lRSKAFN/HAwsmnttMiv3k0yyLPlt01wGe1Nim6wfHr3LcWus/fetVA2YL2iScmEBnarU5DOW63KOpOmWNDaNnBAgR94nwkLPDASML0RezGeburFbgj9JmLWMUTNYnhhrh5qQF80ANTk76mkUAKakeTrZ5fKau7ZDeA5JnTGIIKAP/wErBuOGZxPkivTpPQhbJL5qdvnmkUC5hnJFOJcdHadtWCNBao9FwXqIGTBYOxdiP7KjUjPIq51G0DKbSc4JjnT1GdAS/CehNZtw4wtt7VgkE6uvufgmWGK+TZl4u8hEmwowuVTEUgoAc3JlBuws20tl2VBgI4JPHf/Gx3yAsLx+tmG12hlRNSvR3DIu/56nrz/3bMkh9ILola2wDRHtIEUgH9sJLGFYx+WuHWDAjD4Ol0HOglYgJXak4sgmqFlj8C0dgrrOzuwIp/7qnBbC+4KQICa7SmoS1CsVdw0w5nP5hw/cwtk5PEcZfK6/xRKQPN1dTMA7al6kedpTHU3Nfea0LxeImMHcfB3K6Kcfh0UYwEiOZlNS/q97pqgawDLeQTFfWaV0A4GxOzGj7MTmpK7BpwGQKlFm6JHArUB3zs7BwHgXrMSiOMFbnvRT8AS+NEUeVwEqNY8yEFdYSxPtpnH4Rg6QFMzzMb6whWL4bvhQTdo3Xh6x9mEIu7Da5VmsU99sF4+g79J3MmLmx5NRIoHK0HDc0yGBkRe39zqoo2vfwCWmwCdxUTFYex6wH3EG6Fhz+J4vLEHWhZbX2AwRg3LvVv4ZjMKOkoBWDZBGsFmBLScSMnmbStCB2jyuuuWT5FpNaAbboBGD51BwJoXXmvFolrnwUeEYgwgqE2FbP7EfGOWM8BxK9NcTPE/C0r7biaCRqqFz9x1Cb+hITy7HTtT9eBIrsoB1OlGgLQF2hVA5cKGpiiAub6S2rcT4CZP5SDWmhgjr/2Y1z+qzdf/+Vk/W6EU2zOBt4UK0NQujIh024baGEA4SBda5hm4ilJrOfFndjy79L231MnnP3KZLF4EikHT3/k3rUOhHqdYmAWr/WwHW9SGeJUTpL3Q/O3gqow7wgFWKzRoMwB6ihYBaFly1CPYSYvWAbq5cgMhbsdBmzurZqqH//h74GvfHPlcJNrD+Rf2FCpAE4izZhTLSuMqarrXuf+Qj74bzB9vf+a+fZzuveP9c7BZ6Dwp4OwhBki+EgHDP+ImBmHD4J8d2BuQ27ARgATpYQCzESBtAHipaY+e7DH0gNetZmVdOAXN/QBNeSwa1UEQs8jvg98B2Iivt68ahj5TuAANTUe6MRMc2tUZCWqrAXbP7VghzlesTRGKMSRXzi+Xez+zUDbZQSU0Z8LEYjDIPHq00wRr54i/EYOpIwDpGWhXmrBaoHn5mSYrApXclQMsA1bcT5CafzzwO/6L0AAUbX4hCWuhGdgNYZECAUlte9tG0A0a5QdcBm7wraAj0lETsBHIQeJAktr6z945U776iQWR/bgJZA8lPyK3qFb+ySOn5HP37jX21l5oZJZHOyvrRTwa+2oUrEQsn8z6KlhHJJmRD6EBNDXdDPhRrFrmPZlCJ/+HscUxt+8lp6S2rKstkr/7izn4u1RK4czj27YMOtIG+nDPvx+Q+3901HBceuxZsEZgm5F+0kJ8SiA8gMbAiH7PM7xi3JFuYMbqKUQvpTmKI/9lCErz7bsXyZpV1bCKQJ36pRgA8+uIN33H5t1mazpq21S99Xz2lWbzIYHQAJrT0bfAupFLzza32UFc2wa6cRgB1MlT3//Hs+Qf/36+TKeJj1YMPwnPIZX44c+Pg2LsN5sTGZ9eP/dqnjGXQCgATb5aV1si66lloandEjeI/9ljp4yP8eZPLpS/AqCLuBuAxz2jyoJWpllt831vyLf/+4gZ2CmYR0lowr+EAtC0w66EI9KlDIDuBk5o1mOIW8cR2i+/s0LWriD4QTHc8sd2DUkxHOmfwpZz//it/bBhNxsN72TDjr1NP4+/BEIBaE4iGN8NgFbc/CswaCyDNv7m566QqRg8+h74kWLg3u/+zxG5+xv75RRmGAsBbmJcU/ZJIPCApnWDq0Q2rpziPaCDMubSJqNa/Qz82FcA7pnTPQDyPvkBwooNQKOb9XrZ149ao6gEAg9ogmw5llldUofJFHBkz8TLxjDsmcvYjRngccdLLXLHV3YbuzXX6l0MU8cJJJP1lwMPaE5+3LAGfLgAgzs4m6edMPEyCPPdNx44IF/7jwPG/1cHfmlLddwKCDSg6UVGGsEt24xLWbpiw+LVw4c7ZPO/vSk/+PkJ4/fLMAGagiOBQAOa1o0VS6pl3pxJiemGV59gUCmYGNm6rVE+vvl17LfSbsIB5PO8pkBJINCAZuSK6xFIJp+2ZLfJlETdAQ3c1T0gD/zgqNHMdIhXipFIaNl7PbCAhnEDUXkKZMNq0o0Eg0En+VP5gmLs2XtOPgunIu5Sy8TBn6bgSiCwgCbdWHxlpVyOrdySBjTt1UiPPH5a7vzqHrOxPf0wOB2uKdgSCCygOdlx03XTpJRr/JKhG9DAXEN3LywY9z540Kz6UNtysEEcW/tAApp0g/sL3kgnfL90g9oXWvj38JD7zD175NcYAHK6L9WAJrFC1M/ZI4FAApp0Yxn8npcgcpEvXwxSDFgsfoTZvs/9yz4sJu0yXFkpRvYAMVM1CSSgOZnyDtCNIjrjJ6Ib0MrNWAL1lfvflPt/eATBUwbVipEp9GRhOYEDNOlGGYDMuM+edCNKMV7Z1SYf//Lr2BCo2UxdK8XIQhRmsEqBAzTpxtVXVMhCbATkuhAWkyR02fj+/x2Vf7jvTWx13KVaOYOgyeaiAgdoWjduXge6QeuGk+8GPOROIkTAlwHk7//suIm1phMl2QzBzNYtUICm1mU0fJrrTOirWFlwPgQmuWcR3uuur+8zG24yXoU64ccKKfyfAwVohrJdfFm5LKwvH82fQTG4DOt7/3sUVoy9Jn6bauXwg9ephYECtJlMWVcj5bFR+eHHQQ+5L33rDfnRwycRFHRYp6+devoiORcYQJNukEKsXxWNlh/1kHt062m5+1/3y4u7Ws0eg+qEf5Eg16WZgQE0oxstgN/GUlg4mLoQjPvBnxyXL3xzP7Yy6E8Y49ml/Xo6ZBIIDKCH4M2/DusGp84qlWNvtMsnNu+Rn285HVl9Dc2tSSVACeQUFRXhZZ7diXSDYZx/9sByE7rr7n/eK7v2txs/DJ2+zu6+G+/aBUJDcwuEmVOLZSv2E/zuj4+ZTWnUb3m8oRKM5wVCQ1OUjB3HFd4MW8DdWDWpBJwkEBjySTBHqIeC2akj9VxEAoEBNKurfFlhm0gCgQJ0osbodZWAAloxECoJKKBD1Z3aGAW0YiBUElBAh6o7tTEKaMVAqCSggA5Vd2pjFNCKgVBJQAEdqu7UxiigFQOhkoACOlTdqY1RQCsGQiUBBXSoulMbo4BWDIRKAgroUHWnNkYBrRgIlQTyBwczsLdfqESijQmyBLieKetXfQdZwFr38ZWAUo7xlbc+bYwloIAeYwFr8eMrAQX0+MpbnzbGElBAj7GAtfjxlcD/A2loZrwcb+wLAAAAAElFTkSuQmCC">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:title" content="Scalensy \u2014 Syst\xE8mes de prospection B2B">
  <meta property="og:description" content="Scalensy construit les syst\xE8mes de prospection B2B : ciblage, data, enrichissement, infrastructure et automatisation pour vos \xE9quipes commerciales.">
  <meta property="og:url" content="https://scalensy.com/">
  <meta property="og:image" content="https://scalensy.com/assets/og-scalensy-v2.jpg">
  <meta property="og:image:width" content="1600">
  <meta property="og:image:height" content="900">
  <meta property="og:image:alt" content="Scalensy \u2014 Prospection B2B done-for-you">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="https://scalensy.com/assets/og-scalensy-v2.jpg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&amp;family=Sora:wght@600..800&amp;display=swap" rel="stylesheet">
  <script>document.documentElement.classList.add('js');<\/script>
  <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Scalensy",
  "url": "https://scalensy.com/",
  "logo": "https://scalensy.com/assets/scalensy-logo.png",
  "description": "Scalensy construit les syst\xE8mes de prospection B2B : ciblage, data, infrastructure et automatisation."
}
  <\/script>
  <style>
    :root {
      --ink: #071722;
      --ink-soft: #102633;
      --paper: #f6f8f2;
      --paper-2: #edf2eb;
      --white: #ffffff;
      --muted: #5c6b72;
      --line: #d9e0da;
      --yellow: #ffd84a;
      --yellow-dark: #c89400;
      --sky: #bfeaff;
      --green: #76d9a2;
      --orange: #ff9b71;
      --radius-sm: 10px;
      --radius: 18px;
      --radius-lg: 30px;
      --shadow: 0 22px 70px rgba(7, 23, 34, .13);
      --container: 1180px;
    }

    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    section[id] { scroll-margin-top: 88px; }
    body {
      margin: 0;
      background: var(--paper);
      color: var(--ink);
      font-family: "Manrope", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 16px;
      line-height: 1.65;
      text-rendering: optimizeLegibility;
    }
    h1, h2, h3, .brand, .button, .kicker { font-family: "Sora", "Manrope", sans-serif; }
    a { color: inherit; }
    img { display: block; max-width: 100%; }
    button, a { -webkit-tap-highlight-color: transparent; }
    :focus-visible { outline: 3px solid var(--yellow); outline-offset: 4px; }
    .skip-link {
      position: fixed;
      top: 12px;
      left: 12px;
      z-index: 1000;
      transform: translateY(-150%);
      padding: 10px 14px;
      border-radius: 8px;
      background: var(--white);
      font-weight: 800;
    }
    .skip-link:focus { transform: translateY(0); }
    .container { width: min(calc(100% - 40px), var(--container)); margin: 0 auto; }
    .section { position: relative; padding: 112px 0; }
    .section.compact { padding: 70px 0; }
    .kicker {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin: 0 0 18px;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: .14em;
      text-transform: uppercase;
    }
    .kicker::before {
      content: "";
      width: 24px;
      height: 3px;
      border-radius: 99px;
      background: var(--yellow);
    }
    .section-title {
      max-width: 850px;
      margin: 0;
      font-size: clamp(36px, 5.2vw, 64px);
      line-height: 1.02;
      letter-spacing: -.055em;
    }
    .section-lead {
      max-width: 720px;
      margin: 24px 0 0;
      color: var(--muted);
      font-size: clamp(17px, 2vw, 20px);
    }
    .button {
      min-height: 54px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 0 22px;
      border: 1px solid transparent;
      border-radius: 999px;
      background: var(--yellow);
      color: var(--ink);
      font-size: 14px;
      font-weight: 800;
      text-decoration: none;
      box-shadow: 0 8px 22px rgba(255, 216, 74, .22);
      transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
    }
    .button:hover { transform: translateY(-2px); background: #ffe270; box-shadow: 0 12px 28px rgba(255, 216, 74, .3); }
    .button.dark { background: var(--ink); color: var(--white); box-shadow: none; }
    .button.dark:hover { background: #163140; }
    .button.ghost { border-color: rgba(255,255,255,.24); background: rgba(255,255,255,.06); color: var(--white); box-shadow: none; }

    .nav {
      position: fixed;
      inset: 0 0 auto;
      z-index: 100;
      padding: 14px 0;
      background: rgba(7, 23, 34, .9);
      border-bottom: 1px solid rgba(255,255,255,.08);
      backdrop-filter: blur(16px);
      transition: transform .28s cubic-bezier(.2,.7,.2,1), background .2s ease;
    }
    .nav.is-hidden { transform: translateY(-110%); }
    .nav-inner { min-height: 54px; display: flex; align-items: center; justify-content: space-between; gap: 28px; }
    .brand { display: inline-flex; align-items: center; gap: 11px; color: var(--white); text-decoration: none; font-size: 20px; font-weight: 800; letter-spacing: -.04em; }
    .brand img { width: 32px; height: 32px; object-fit: contain; mix-blend-mode: screen; }
    .nav-links { display: flex; align-items: center; gap: 28px; margin-left: auto; }
    .nav-links a { color: #c8d3d8; font-size: 13px; font-weight: 700; text-decoration: none; }
    .nav-links a:hover { color: var(--white); }
    .nav .button { min-height: 44px; padding: 0 18px; font-size: 13px; }
    .nav-toggle { display: none; }
    .hero {
      position: relative;
      overflow: hidden;
      padding: 132px 0 96px;
      background: var(--ink);
      color: var(--white);
    }
    .hero::before {
      content: "";
      position: absolute;
      pointer-events: none;
      width: 640px;
      height: 640px;
      top: -300px;
      right: -160px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(191,234,255,.26), rgba(191,234,255,0) 68%);
    }
    .hero::after {
      content: "";
      position: absolute;
      pointer-events: none;
      inset: 0;
      opacity: .12;
      background-image: linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px);
      background-size: 64px 64px;
      mask-image: linear-gradient(to bottom, #000, transparent 82%);
    }
    .hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: 1.08fr .92fr; gap: 76px; align-items: center; }
    .hero h1 { max-width: 810px; margin: 0; font-family: "Sora", sans-serif; font-size: clamp(48px, 6.2vw, 80px); font-weight: 700; line-height: 1; letter-spacing: -.06em; text-wrap: balance; }
    .hero-title-line { display: block; color: var(--white); font-size: .7em; font-weight: 600; line-height: 1.12; letter-spacing: -.045em; }
    .hero-title-emphasis { position: relative; display: block; width: fit-content; margin-top: 12px; color: var(--yellow); font-weight: 700; letter-spacing: -.065em; }
    .hero-title-emphasis::after { content: ""; position: absolute; right: 2%; bottom: 1px; left: 2%; z-index: -1; height: 10px; border-radius: 99px; background: rgba(255,216,74,.13); }
    .hero-copy { max-width: 690px; margin: 28px 0 0; color: #c4d0d5; font-size: clamp(17px, 2vw, 20px); }
    .hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 34px; }
    .cta-note { margin: 9px 0 0; color: #71838a; font-size: 10px; font-weight: 800; letter-spacing: .035em; text-align: center; }
    .hero .cta-note { max-width: 330px; color: #91a4ad; text-align: left; }
    .hero-proof { margin: 13px 0 0; color: #9fb0b8; font-size: 12px; font-weight: 700; letter-spacing: .01em; }
    .tools-marquee { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 16px; margin-top: 24px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,.09); }
    .tools-label { color: #78909a; font-size: 11px; font-weight: 800; letter-spacing: .13em; text-transform: uppercase; white-space: nowrap; }
    .tools-window { overflow: hidden; min-width: 0; -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); }
    .tools-track { width: max-content; display: flex; will-change: transform; animation: tools-scroll 34s linear infinite; }
    .tools-window:hover .tools-track { animation-play-state: paused; }
    .tools-group { display: flex; gap: 9px; padding-right: 9px; }
    .tool-logo { flex: 0 0 auto; min-width: 124px; height: 40px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 8px 14px; border: 1px solid rgba(255,255,255,.12); border-radius: 11px; background: rgba(255,255,255,.94); box-shadow: 0 7px 20px rgba(0,0,0,.09); }
    .tool-logo img { width: auto; max-width: 98px; object-fit: contain; }
    .tool-logo--lemlist img { height: 18px; }
    .tool-logo--heyreach, .tool-logo--clay { border-color: rgba(255,255,255,.16); background: var(--white); }
    .tool-logo--heyreach img { display: none; }
    .tool-logo--heyreach::before { content: ""; width: 25px; height: 20px; background: url("data:image/png;base64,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") left center / 105px auto no-repeat; }
    .tool-logo--heyreach::after { content: "heyreach"; color: var(--ink); font-family: "Sora", sans-serif; font-size: 15px; font-weight: 700; letter-spacing: -.055em; }
    .tool-logo--clay img { height: 18px; }
    .tool-logo--salesnav { min-width: 166px; color: var(--ink); font-family: "Sora", sans-serif; font-size: 11px; font-weight: 700; }
    .tool-logo--salesnav img { width: 18px; height: 18px; }
    @keyframes tools-scroll { to { transform: translateX(-50%); } }

    .engine { position: relative; overflow: hidden; padding: 0; border: 1px solid rgba(255,216,74,.34); border-radius: 25px; background: #0c202c; box-shadow: 0 38px 110px rgba(0,0,0,.4); }
    .engine::before { content: ""; display: block; height: 5px; background: linear-gradient(90deg, var(--yellow), var(--sky), var(--green)); }
    .engine-stage { margin: 14px; padding: 18px; border: 1px solid rgba(255,255,255,.08); border-radius: 16px; background: #081922; }
    .engine-stage + .engine-stage { margin-top: 0; }
    .engine-title { color: #94a9b3; font-size: 10px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
    .signal-row { display: grid; grid-template-columns: 1fr auto; gap: 10px; align-items: center; margin-top: 12px; padding: 12px 13px; border-left: 3px solid rgba(191,234,255,.72); border-radius: 10px; background: #102832; }
    .signal-row:nth-child(3) { border-left-color: rgba(118,217,162,.78); }
    .signal-row strong { font-size: 12px; }
    .signal-row span { padding: 3px 7px; border-radius: 99px; color: var(--ink); background: var(--sky); font-size: 11px; font-weight: 800; text-transform: uppercase; }
    .engine-flow { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 12px; }
    .engine-flow div { min-height: 74px; display: grid; place-items: center; padding: 9px; border-radius: 12px; color: #d5e0e4; background: #102832; font-size: 11px; font-weight: 800; text-align: center; }
    .engine-flow div:last-child { color: var(--ink); background: var(--yellow); }
    .engine-handoff { display: flex; align-items: center; gap: 9px; margin: 0 14px 14px; padding: 12px 13px; border: 1px solid rgba(118,217,162,.17); border-radius: 12px; background: rgba(118,217,162,.055); color: #adc1c8; font-size: 10px; font-weight: 700; }
    .engine-handoff::before { content: "\u2192"; color: var(--green); font-size: 14px; }

    .ownership { position: relative; z-index: 4; padding: 0 0 28px; background: linear-gradient(to bottom, var(--ink) 0 34px, var(--paper) 34px); }
    .ownership-grid { position: relative; display: grid; grid-template-columns: 1.2fr repeat(3, .8fr); gap: 10px; align-items: stretch; transform: translateY(-24px); padding: 18px; border: 1px solid rgba(7,23,34,.1); border-radius: 22px; background: linear-gradient(135deg, #ffe98e 0%, #ffdd61 62%, #ffd54b 100%); box-shadow: 0 20px 46px rgba(7,23,34,.14); }
    .ownership strong { align-self: center; padding: 5px 14px 5px 8px; font-size: clamp(18px, 2.1vw, 24px); line-height: 1.18; letter-spacing: -.035em; }
    .ownership strong span { display: block; margin-top: 5px; color: #675719; font-size: .62em; letter-spacing: -.01em; }
    .ownership-item { display: flex; flex-direction: column; justify-content: center; min-height: 72px; padding: 13px 14px; border: 1px solid rgba(7,23,34,.09); border-radius: 14px; background: rgba(255,255,255,.38); }
    .ownership-item b { display: block; margin-bottom: 5px; font-size: 12px; line-height: 1.25; }
    .ownership-item span { display: block; color: #65531a; font-size: 10px; font-weight: 700; line-height: 1.4; }

    .client-strip { padding: 0 0 42px; background: var(--paper); }
    .client-strip-inner { display: grid; grid-template-columns: auto auto minmax(0, 1fr); gap: 24px; align-items: center; padding: 22px 24px; overflow: hidden; border: 1px solid rgba(255,216,74,.22); border-radius: 22px; background: var(--ink); box-shadow: 0 20px 52px rgba(7,23,34,.13); }
    .client-strip-label { min-width: 150px; }
    .client-strip-label strong { display: block; color: var(--white); font-family: "Sora", sans-serif; font-size: 14px; letter-spacing: -.02em; }
    .client-strip-label span { display: block; margin-top: 3px; color: var(--yellow); font-size: 11px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
    .client-strip-label a { display: inline-block; margin-top: 7px; color: #b7c6cc; font-size: 10px; font-weight: 800; text-underline-offset: 3px; }
    .proof-stats { display: grid; grid-template-columns: repeat(3, minmax(72px, 1fr)); gap: 7px; }
    .proof-stat { min-height: 58px; display: flex; flex-direction: column; justify-content: center; padding: 8px 10px; border: 1px solid rgba(255,255,255,.1); border-radius: 11px; background: rgba(255,255,255,.055); }
    .proof-stat strong { color: var(--yellow); font-family: "Sora", sans-serif; font-size: 18px; line-height: 1; }
    .proof-stat span { margin-top: 5px; color: #aebdc3; font-size: 10px; font-weight: 800; line-height: 1.25; text-transform: uppercase; }
    .client-list { min-width: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
    .client-logo { min-width: 0; height: 62px; display: flex; align-items: center; justify-content: center; gap: 11px; padding: 13px 24px; border: 1px solid rgba(255,255,255,.88); border-radius: 13px; background: #ffffff; box-shadow: 0 7px 18px rgba(0,0,0,.11); transition: transform .28s cubic-bezier(.22,1,.36,1), box-shadow .28s ease; }
    .client-logo img { width: auto; max-width: 158px; max-height: 27px; object-fit: contain; }
    .client-logo--othello img { width: 36px; height: 36px; max-height: none; border-radius: 50%; }

    .funnel-section { padding: 58px 0 78px; background: var(--paper); }
    .funnel-head { display: flex; align-items: end; justify-content: space-between; gap: 44px; margin-bottom: 32px; }
    .funnel-head h2 { max-width: 680px; margin: 0; font-size: clamp(31px, 4.2vw, 50px); line-height: 1.04; letter-spacing: -.05em; }
    .funnel-head p { max-width: 420px; margin: 0; color: var(--muted); font-size: 14px; }
    .funnel-flow { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
    .funnel-step { position: relative; min-height: 180px; display: flex; flex-direction: column; gap: 14px; padding: 18px; border: 1px solid rgba(7,23,34,.09); border-top: 4px solid var(--sky); border-radius: 18px; background: var(--white); box-shadow: 0 10px 28px rgba(7,23,34,.045); }
    .funnel-step:not(:last-child)::after { content: "\u2192"; position: absolute; top: 50%; right: -15px; z-index: 2; width: 20px; height: 20px; display: grid; place-items: center; border: 1px solid var(--line); border-radius: 50%; background: var(--white); color: var(--ink); font-size: 10px; font-weight: 800; transform: translateY(-50%); }
    .funnel-step-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .funnel-step-index { color: #84949a; font-size: 10px; font-weight: 800; letter-spacing: .12em; }
    .funnel-owner { padding: 5px 7px; border-radius: 99px; background: #edf4f7; color: #526a74; font-size: 10px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; }
    .funnel-step strong { font-family: "Sora", sans-serif; font-size: 16px; line-height: 1.25; letter-spacing: -.025em; }
    .funnel-step small { margin-top: auto; color: #63767e; font-size: 11px; font-weight: 700; line-height: 1.45; }
    .funnel-step.client-step { border-color: #d5ad13; border-top-color: var(--ink); background: var(--yellow); box-shadow: 0 14px 34px rgba(255,216,74,.2); }
    .funnel-step.client-step .funnel-step-index, .funnel-step.client-step small { color: #675719; }
    .funnel-step.client-step .funnel-owner { background: var(--ink); color: var(--white); }

    .problem-grid { display: grid; grid-template-columns: .9fr 1.1fr; gap: 72px; align-items: start; }
    .problem-statement { position: sticky; top: 118px; }
    .problem-title-lead, .problem-title-outcome { display: block; }
    .problem-title-lead { color: #66777e; font-size: .72em; line-height: 1.12; letter-spacing: -.04em; }
    .problem-title-outcome { width: fit-content; margin-top: 10px; color: var(--ink); }
    .problem-title-outcome::after { content: ""; display: block; width: 42%; height: 6px; margin-top: 13px; border-radius: 99px; background: var(--yellow); }
    .problem-list { display: grid; gap: 12px; }
    .problem-section { background: linear-gradient(180deg, var(--paper) 0%, #ffffff 100%); }
    .problem-card { display: grid; grid-template-columns: 42px 1fr; gap: 18px; padding: 24px; border: 1px solid var(--line); border-radius: var(--radius); background: rgba(255,255,255,.72); box-shadow: 0 10px 32px rgba(7,23,34,.045); transition: transform .34s cubic-bezier(.22,1,.36,1), border-color .3s ease, box-shadow .34s ease; }
    .problem-card .icon { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 12px; background: var(--ink); color: var(--yellow); font-weight: 800; }
    .problem-card h3 { margin: 1px 0 5px; font-size: 18px; letter-spacing: -.025em; }
    .problem-card p { margin: 0; color: var(--muted); font-size: 14px; }

    .system-section { position: relative; overflow: hidden; background: var(--ink); color: var(--white); }
    .system-section .section-lead { color: #aebdc3; }
    .deliverable-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 44px; }
    .deliverable { position: relative; overflow: hidden; min-height: 228px; display: flex; flex-direction: column; padding: 24px; border: 1px solid rgba(255,255,255,.1); border-radius: var(--radius); background: rgba(255,255,255,.045); transition: transform .28s cubic-bezier(.22,1,.36,1), border-color .25s ease, background .25s ease; }
    .deliverable::after { content: ""; position: absolute; right: -52px; bottom: -62px; width: 120px; height: 120px; border-radius: 50%; background: rgba(255,216,74,.055); }
    .deliverable .number { color: var(--yellow); font-size: 11px; font-weight: 800; letter-spacing: .14em; }
    .deliverable h3 { margin: auto 0 8px; font-size: 22px; line-height: 1.1; letter-spacing: -.04em; }
    .deliverable p { margin: 0; color: #9fb0b8; font-size: 13px; }

    .method-section { background: #ffffff; }
    .method-head { display: grid; grid-template-columns: 1fr .7fr; gap: 50px; align-items: end; }
    .method-head .section-lead { margin: 0; }
    .method-title-first { display: block; color: #67777e; font-size: .72em; line-height: 1.1; letter-spacing: -.04em; }
    .method-title-outcome { position: relative; display: block; width: fit-content; margin-top: 9px; color: var(--ink); }
    .method-title-outcome::after { content: ""; display: block; width: 56%; height: 6px; margin-top: 12px; border-radius: 99px; background: linear-gradient(90deg, var(--yellow), var(--green)); }
    .roadmap { position: relative; margin-top: 62px; padding: 18px; border: 1px solid var(--line); border-radius: 28px; background: #f3f6f1; box-shadow: 0 22px 62px rgba(7,23,34,.08); }
    .roadmap-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 3px 4px 16px; color: #687a82; font-size: 11px; font-weight: 800; }
    .roadmap-head strong { display: inline-flex; align-items: center; gap: 8px; padding: 7px 11px; border-radius: 999px; background: var(--ink); color: var(--white); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; }
    .roadmap-head strong::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--yellow); box-shadow: 0 0 0 4px rgba(255,216,74,.15); }
    .steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
    .step { position: relative; min-height: 245px; display: flex; flex-direction: column; padding: 22px; overflow: visible; border: 1px solid rgba(7,23,34,.08); border-radius: 18px; background: var(--white); box-shadow: 0 10px 24px rgba(7,23,34,.045); transition: transform .34s cubic-bezier(.22,1,.36,1), box-shadow .34s ease; }
    .step::before { content: ""; position: absolute; inset: 0 0 auto; height: 5px; border-radius: 18px 18px 0 0; background: var(--yellow); }
    .step:nth-child(2)::before { background: var(--sky); }
    .step:nth-child(3)::before { background: var(--green); }
    .step:nth-child(4)::before { background: var(--orange); }
    .step:not(:last-child)::after { content: "\u2192"; position: absolute; top: 50%; right: -15px; z-index: 2; width: 20px; height: 20px; display: grid; place-items: center; border: 1px solid var(--line); border-radius: 50%; background: var(--white); color: var(--ink); font-size: 10px; font-weight: 800; box-shadow: 0 4px 10px rgba(7,23,34,.1); transform: translateY(-50%); }
    .step-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .step-index { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 10px; background: var(--ink); color: var(--yellow); font-family: "Sora", sans-serif; font-size: 11px; font-weight: 800; transition: transform .34s cubic-bezier(.22,1,.36,1); }
    .step-period { padding: 5px 8px; border-radius: 999px; background: #edf2eb; color: #66787f; font-size: 11px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; }
    .step h3 { margin: auto 0 8px; padding-top: 34px; font-size: 22px; letter-spacing: -.04em; }
    .step p { margin: 0; color: var(--muted); font-size: 12px; }

    .case-section { overflow: hidden; background: linear-gradient(180deg, #f2f5ef 0%, #ffffff 100%); }
    .case-head { display: grid; grid-template-columns: 1fr .72fr; gap: 54px; align-items: end; margin-bottom: 42px; }
    .case-head .section-lead { margin: 0; }
    .case-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
    .case-card { position: relative; overflow: hidden; display: flex; flex-direction: column; padding: 28px; border: 1px solid var(--line); border-radius: 24px; background: rgba(255,255,255,.92); box-shadow: 0 18px 46px rgba(7,23,34,.07); transition: transform .36s cubic-bezier(.16,1,.3,1), box-shadow .36s ease, border-color .3s ease; }
    .case-card::before { content: ""; position: absolute; inset: 0 0 auto; height: 5px; background: linear-gradient(90deg, var(--yellow), var(--sky)); }
    .case-card-head { display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 70px; }
    .case-logo { min-width: 144px; height: 54px; display: inline-flex; align-items: center; justify-content: center; padding: 11px 17px; border: 1px solid var(--line); border-radius: 13px; background: var(--white); }
    .case-logo img { width: auto; max-width: 150px; max-height: 28px; object-fit: contain; }
    .case-logo--othello { min-width: 74px; width: 74px; }
    .case-logo--othello img { width: 40px; height: 40px; max-height: none; border-radius: 50%; }
    .case-badges { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 6px; }
    .case-badge { padding: 6px 8px; border-radius: 99px; background: #edf2eb; color: #64777f; font-size: 10px; font-weight: 800; letter-spacing: .07em; text-transform: uppercase; }
    .case-badge--verified { background: #dff4e7; color: #256443; }
    .case-badge--saas { background: #dff1f8; color: #245e73; }
    .case-card h3 { min-height: 68px; margin: 24px 0 9px; font-size: clamp(23px, 2.4vw, 31px); line-height: 1.08; letter-spacing: -.045em; }
    .case-summary { min-height: 86px; margin: 0; color: var(--muted); font-size: 13px; }
    .case-profile { min-height: 78px; display: grid; grid-template-columns: .8fr 1.2fr; gap: 7px; margin-top: 18px; }
    .case-profile span { display: flex; flex-direction: column; justify-content: center; padding: 10px 11px; border: 1px solid var(--line); border-radius: 11px; background: #fbfcfa; color: #435860; font-size: 10px; font-weight: 800; line-height: 1.35; }
    .case-profile small { display: block; margin-bottom: 4px; color: #829198; font-size: 10px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
    .case-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 25px 0 20px; }
    .case-metric { height: 122px; display: flex; flex-direction: column; justify-content: center; padding: 13px 11px; border: 1px solid var(--line); border-radius: 14px; background: #f5f8f3; }
    .case-metric strong { display: block; font-family: "Sora", sans-serif; font-size: clamp(21px, 2.35vw, 29px); line-height: 1; letter-spacing: -.045em; white-space: nowrap; }
    .case-metric-value--compact { font-size: clamp(19px, 1.8vw, 24px) !important; }
    .case-metric span { display: block; margin-top: 7px; color: #71838a; font-size: 11px; font-weight: 800; line-height: 1.35; text-transform: uppercase; }
    .case-route { min-height: 64px; display: grid; place-items: center; padding: 13px 15px; border-radius: 12px; background: var(--ink); color: var(--white); font-size: 11px; font-weight: 800; line-height: 1.55; text-align: center; }
    .case-details { margin-top: auto; padding-top: 18px; border-top: 0; border-bottom: 0; }
    .case-details::before { content: ""; display: block; height: 1px; background: var(--line); }
    .case-details summary { padding: 18px 40px 0 0; color: var(--ink); font-size: 13px; }
    .case-details summary::after { top: 12px; right: 0; background: #edf2eb; color: var(--ink); }
    .case-detail-grid { display: grid; gap: 14px; padding-top: 19px; }
    .case-detail-block { padding: 16px; border-radius: 14px; background: #f5f7f3; }
    .case-detail-block > strong { display: block; margin-bottom: 7px; color: var(--ink); font-size: 10px; letter-spacing: .1em; text-transform: uppercase; }
    .case-detail-block p { margin: 0; color: var(--muted); font-size: 12px; line-height: 1.6; }
    .case-disclaimer { max-width: 920px; margin: 18px 0 0; color: #77888f; font-size: 10px; line-height: 1.55; }

    .existing-outbound { padding: 0 0 34px; background: #ffffff; }
    .existing-outbound-card {
      position: relative;
      overflow: hidden;
      display: grid;
      grid-template-columns: 1.08fr .92fr;
      gap: 54px;
      align-items: center;
      padding: 46px;
      border: 1px solid rgba(7,23,34,.1);
      border-radius: 28px;
      background: var(--ink);
      color: var(--white);
      box-shadow: 0 22px 60px rgba(7,23,34,.13);
    }
    .existing-outbound-card::after {
      content: "";
      position: absolute;
      width: 360px;
      height: 360px;
      right: -190px;
      bottom: -240px;
      border-radius: 50%;
      background: var(--yellow);
      opacity: .15;
    }
    .existing-outbound-copy { position: relative; z-index: 1; }
    .existing-outbound .kicker { margin-bottom: 14px; color: var(--yellow); }
    .existing-outbound h2 { max-width: 660px; margin: 0; font-size: clamp(30px, 4vw, 48px); line-height: 1.06; letter-spacing: -.05em; }
    .existing-outbound-copy > p:last-child { max-width: 650px; margin: 19px 0 0; color: #afbdc3; font-size: 15px; }
    .existing-outbound-focus { position: relative; z-index: 1; padding: 24px; border: 1px solid rgba(255,255,255,.1); border-radius: 20px; background: rgba(255,255,255,.055); }
    .existing-outbound-question { margin: 0 0 15px; color: #dbe4e7; font-family: "Sora", sans-serif; font-size: 13px; font-weight: 700; }
    .blocker-list { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
    .blocker-list span { padding: 7px 11px; border: 1px solid rgba(255,255,255,.11); border-radius: 999px; background: rgba(255,255,255,.06); color: #c8d5da; font-size: 11px; font-weight: 800; }
    .blocker-list span:first-child { border-color: rgba(255,216,74,.34); background: rgba(255,216,74,.1); color: var(--yellow); }
    .existing-outbound-focus .button { width: 100%; min-height: 48px; }

    .handoff { padding: 34px; border-radius: var(--radius-lg); background: var(--paper-2); }
    .handoff-grid { display: grid; grid-template-columns: .9fr 1.1fr; gap: 56px; align-items: center; }
    .handoff h2 { margin: 0; font-size: clamp(36px, 4.6vw, 58px); line-height: 1.02; letter-spacing: -.055em; }
    .handoff p { color: var(--muted); }
    .offer-price { margin: 22px 0 4px; color: var(--ink); font-size: clamp(28px, 4vw, 46px); font-weight: 800; letter-spacing: -.05em; }
    .offer-note { color: var(--muted); font-size: 12px; }
    .asset-list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
    .asset-item { display: flex; align-items: center; gap: 10px; min-height: 54px; padding: 11px 14px; border: 1px solid var(--line); border-radius: 12px; background: rgba(255,255,255,.7); font-size: 13px; font-weight: 700; }
    .asset-item::before { content: "\u2713"; display: grid; place-items: center; flex: 0 0 24px; width: 24px; height: 24px; border-radius: 50%; background: #dff4e7; color: #26754a; font-size: 11px; }

    .offers { overflow: hidden; background: linear-gradient(180deg, #eef3ec 0%, var(--paper) 100%); }
    .offers::before { content: ""; position: absolute; top: 90px; right: -180px; width: 480px; height: 480px; border-radius: 50%; background: radial-gradient(circle, rgba(191,234,255,.48), rgba(191,234,255,0) 68%); }
    .offers-head { position: relative; z-index: 1; display: grid; grid-template-columns: 1fr .72fr; gap: 54px; align-items: end; }
    .offers-head .section-lead { margin: 0; }
    .offer-grid { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; align-items: stretch; margin-top: 48px; }
    .offer-card { position: relative; display: flex; flex-direction: column; min-height: 600px; padding: 30px; border: 1px solid var(--line); border-radius: 24px; background: rgba(255,255,255,.88); box-shadow: 0 16px 44px rgba(7,23,34,.07); transition: transform .36s cubic-bezier(.22,1,.36,1), box-shadow .36s ease, border-color .3s ease; }
    .offer-card.featured { transform: translateY(-14px); border-color: rgba(255,216,74,.72); background: var(--ink); color: var(--white); box-shadow: 0 28px 70px rgba(7,23,34,.22); }
    .offer-badge { position: absolute; top: -14px; right: 24px; padding: 7px 11px; border-radius: 999px; background: var(--yellow); color: var(--ink); font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; box-shadow: 0 8px 18px rgba(255,216,74,.24); }
    .calling-badge { width: fit-content; margin-top: 13px; padding: 7px 10px; border-radius: 999px; background: var(--yellow); color: var(--ink); font-size: 11px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
    .offer-model { color: #6c7d84; font-size: 10px; font-weight: 800; letter-spacing: .13em; text-transform: uppercase; }
    .featured .offer-model { color: var(--yellow); }
    .offer-card h3 { margin: 18px 0 10px; font-size: clamp(25px, 2.5vw, 33px); line-height: 1.05; letter-spacing: -.045em; }
    .offer-summary { min-height: 78px; margin: 0; color: var(--muted); font-size: 14px; }
    .featured .offer-summary, .featured .offer-list li, .featured .offer-footnote { color: #adbdc4; }
    .offer-card .offer-price { margin: 24px 0 0; font-size: 31px; }
    .featured .offer-price { color: var(--white); }
    .offer-price small { color: #7c8d94; font-family: "Manrope", sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0; }
    .featured .offer-price small { color: #8ea2ab; }
    .offer-commitment { width: fit-content; margin-top: 10px; padding: 6px 9px; border: 1px solid rgba(118,217,162,.24); border-radius: 999px; background: rgba(118,217,162,.08); color: #bce9cf; font-size: 11px; font-weight: 800; letter-spacing: .04em; }
    .offer-list { display: grid; gap: 12px; margin: 26px 0 28px; padding: 22px 0 0; border-top: 1px solid var(--line); list-style: none; }
    .featured .offer-list { border-color: rgba(255,255,255,.12); }
    .offer-list li { display: grid; grid-template-columns: 18px 1fr; gap: 8px; color: #52656d; font-size: 12px; }
    .offer-list li::before { content: "\u2713"; color: #28744c; font-weight: 800; }
    .featured .offer-list li::before { color: var(--green); }
    .offer-footnote { margin: auto 0 22px; color: #65767d; font-size: 11px; line-height: 1.55; }
    .managed-response { margin: -10px 0 18px; padding: 12px 13px; border: 1px solid rgba(118,217,162,.18); border-radius: 12px; background: rgba(118,217,162,.06); color: #b9c9cf; font-size: 11px; line-height: 1.5; }
    .managed-response strong { display: block; margin-bottom: 3px; color: #dce8e3; font-size: 11px; }
    .managed-addon { margin: 0 0 20px; padding: 14px; border: 1px solid rgba(255,216,74,.28); border-radius: 14px; background: rgba(255,216,74,.08); }
    .managed-addon-label { display: block; color: var(--yellow); font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }
    .managed-addon strong { display: block; margin-top: 5px; color: var(--white); font-size: 13px; }
    .managed-addon p { margin: 5px 0 0; color: #aebec5; font-size: 10px; line-height: 1.5; }
    .offer-card .button { width: 100%; min-height: 48px; padding-inline: 14px; font-size: 11px; }
    .offer-card:not(.featured) .button { border-color: var(--line); background: transparent; box-shadow: none; }
    .featured .cta-note { color: #91a4ad; }
    .price-prefix { display: block; margin-bottom: 2px; color: #74868d; font-size: 10px !important; font-weight: 800 !important; letter-spacing: .08em !important; text-transform: uppercase; }
    .featured .price-prefix { color: #9fb0b8; }
    .premium-map { display: grid; gap: 7px; margin: 16px 0 25px; padding: 13px; border: 1px solid var(--line); border-radius: 15px; background: #f7f9f5; }
    .premium-map-source, .premium-map-outcome { min-height: 34px; display: grid; place-items: center; padding: 7px 9px; border-radius: 9px; background: var(--ink); color: var(--white); font-size: 11px; font-weight: 800; text-align: center; }
    .premium-map-outcome { background: #dff4e7; color: #245f40; }
    .premium-map-arrow { height: 12px; display: grid; place-items: center; color: #829399; font-size: 11px; line-height: 1; }
    .premium-channels { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
    .premium-channels span, .premium-channels strong { min-height: 34px; display: grid; place-items: center; padding: 6px; border: 1px solid #dce4de; border-radius: 9px; background: var(--white); color: #496069; font-size: 11px; font-weight: 800; text-align: center; }
    .premium-channels strong { grid-column: 1 / -1; min-height: 43px; border-color: #e7bc19; background: var(--yellow); color: var(--ink); font-family: "Sora", sans-serif; font-size: 12px; letter-spacing: .04em; text-transform: uppercase; box-shadow: 0 8px 20px rgba(255,216,74,.23); }

    .fit { background: #dff1f8; }
    .fit-grid { display: grid; grid-template-columns: .8fr 1.2fr; gap: 72px; align-items: start; }
    .fit-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .fit-card { padding: 28px; border: 1px solid rgba(7,23,34,.06); border-radius: var(--radius); background: rgba(255,255,255,.76); box-shadow: 0 12px 34px rgba(7,23,34,.045); transition: transform .34s cubic-bezier(.22,1,.36,1), box-shadow .34s ease; }
    .fit-card.not { background: rgba(7,23,34,.92); color: var(--white); }
    .fit-card h3 { margin: 0 0 18px; font-size: 20px; }
    .fit-card ul { display: grid; gap: 13px; margin: 0; padding: 0; list-style: none; }
    .fit-card li { display: grid; grid-template-columns: 20px 1fr; gap: 9px; color: #51656e; font-size: 13px; }
    .fit-card.not li { color: #b8c6cc; }
    .fit-card li::before { content: "\u2713"; color: #28744c; font-weight: 800; }
    .fit-card.not li::before { content: "\xD7"; color: var(--orange); }
    .founder-section { background: linear-gradient(135deg, #ffffff 0%, #f0f4ee 100%); }
    .founder-grid { max-width: 980px; display: grid; grid-template-columns: 250px 1fr; gap: 64px; align-items: center; }
    .founder-photo-wrap { position: relative; width: 220px; margin: 0 auto; }
    .founder-photo-wrap::before { content: ""; position: absolute; inset: 24px -20px -20px 24px; border-radius: var(--radius-lg); background: var(--yellow); }
    .founder-photo { position: relative; width: 100%; aspect-ratio: 1; border-radius: var(--radius-lg); object-fit: cover; box-shadow: var(--shadow); }
    .founder-statement { margin: 26px 0; font-size: clamp(22px, 3.1vw, 35px); line-height: 1.25; letter-spacing: -.04em; }
    .founder-name { font-size: 13px; font-weight: 800; }
    .founder-role { color: var(--muted); font-size: 12px; }
    .founder-link { display: inline-block; margin-top: 18px; font-size: 13px; font-weight: 800; text-underline-offset: 4px; }

    .faq-grid { display: grid; grid-template-columns: .75fr 1.25fr; gap: 72px; }
    .faq-list { border-top: 1px solid var(--line); }
    .faq-section { background: #f1f4ed; }
    details { border-bottom: 1px solid var(--line); transition: background .2s ease; }
    summary { position: relative; padding: 22px 46px 22px 0; cursor: pointer; list-style: none; font-size: 16px; font-weight: 800; }
    summary::-webkit-details-marker { display: none; }
    summary::after { content: "+"; position: absolute; top: 19px; right: 4px; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--paper-2); font-size: 18px; }
    details[open] summary::after { content: "\u2212"; }
    details p { max-width: 720px; margin: -5px 44px 24px 0; color: var(--muted); font-size: 14px; }
    .faq-tool-list { display: grid; gap: 10px; max-width: 760px; margin: -2px 44px 24px 0; padding: 0; list-style: none; }
    .faq-tool-list li { display: grid; grid-template-columns: 132px 1fr; gap: 13px; color: var(--muted); font-size: 13px; line-height: 1.55; }
    .faq-tool-list strong { color: var(--ink); font-size: 12px; }
    .faq-tool-note { max-width: 760px; margin: -5px 44px 24px 0; padding: 12px 14px; border-left: 3px solid var(--yellow); border-radius: 0 10px 10px 0; background: rgba(255,255,255,.55); color: #53666e; font-size: 12px; }

    .js [data-reveal] { opacity: 0; translate: 0 24px; transition: opacity .72s cubic-bezier(.16,1,.3,1), translate .82s cubic-bezier(.16,1,.3,1); }
    .js [data-reveal].is-visible { opacity: 1; translate: 0 0; }
    .js [data-reveal-item] { opacity: 0; translate: 0 16px; scale: .985; transition: opacity .6s cubic-bezier(.16,1,.3,1), translate .74s cubic-bezier(.16,1,.3,1), scale .74s cubic-bezier(.16,1,.3,1); transition-delay: var(--item-delay, 70ms); }
    .js [data-reveal].is-visible [data-reveal-item] { opacity: 1; translate: 0 0; scale: 1; }
    .js .hero .kicker, .js .hero h1, .js .hero-copy, .js .hero-actions, .js .hero .cta-note, .js .hero-engine { opacity: 0; animation: hero-enter .82s cubic-bezier(.16,1,.3,1) forwards; }
    .js .hero h1 { animation-delay: .03s; }
    .js .hero-copy { animation-delay: .14s; }
    .js .hero-actions { animation-delay: .24s; }
    .js .hero .cta-note { animation-delay: .34s; }
    .js .hero-engine { animation-delay: .12s; }
    .js .engine-stage, .js .engine-handoff { opacity: 0; animation: engine-item-enter .64s cubic-bezier(.16,1,.3,1) forwards; }
    .js .engine-stage:nth-child(1) { animation-delay: .34s; }
    .js .engine-stage:nth-child(2) { animation-delay: .45s; }
    .js .engine-handoff { animation-delay: .56s; }
    @keyframes hero-enter { from { opacity: 0; transform: translateY(20px) scale(.99); } to { opacity: 1; transform: translateY(0) scale(1); } }
    @keyframes engine-item-enter { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

    @media (hover: hover) {
      .problem-card:hover { transform: translateY(-3px); border-color: #c8d2cb; box-shadow: 0 18px 42px rgba(7,23,34,.08); }
      .deliverable:hover { transform: translateY(-3px); border-color: rgba(255,216,74,.34); background: rgba(255,255,255,.07); }
      .offer-card:hover { transform: translateY(-4px); border-color: #c8d4cc; box-shadow: 0 24px 58px rgba(7,23,34,.11); }
      .offer-card.featured:hover { transform: translateY(-17px); border-color: var(--yellow); box-shadow: 0 34px 80px rgba(7,23,34,.27); }
      .offer-card:not(.featured) .button:hover { border-color: var(--ink); background: var(--ink); color: var(--white); }
      .fit-card:hover { transform: translateY(-4px); box-shadow: 0 20px 45px rgba(7,23,34,.08); }
      details:hover { background: rgba(255,255,255,.34); }
      .case-card:hover { transform: translateY(-4px); border-color: #c8d4cc; box-shadow: 0 26px 60px rgba(7,23,34,.11); }
      .case-details:hover { background: transparent; }
      .step:hover .step-index { transform: translateY(-3px); }
      .client-logo:hover { transform: translateY(-2px); box-shadow: 0 11px 24px rgba(0,0,0,.15); }
    }

    .booking { padding: 0 0 36px; background: var(--paper); }
    .booking-box { position: relative; overflow: hidden; padding: 50px; border-radius: 34px; background: var(--ink); color: var(--white); }
    .booking-box::after { content: ""; position: absolute; width: 420px; height: 420px; left: -180px; top: -280px; border-radius: 50%; background: var(--yellow); opacity: .13; filter: blur(5px); }
    .booking-copy { position: relative; z-index: 1; max-width: 760px; margin: 0 auto 28px; text-align: center; }
    .booking-copy h2 { margin: 0; font-size: clamp(34px, 4.5vw, 54px); line-height: 1.04; letter-spacing: -.05em; }
    .booking-copy > p { max-width: 580px; margin: 13px auto 0; color: #afbdc3; font-size: 14px; }
    .booking-meta { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 8px 18px; margin-top: 18px; color: #e6edef; font-size: 12px; font-weight: 800; }
    .booking-meta span { display: inline-flex; align-items: center; gap: 7px; }
    .booking-meta span::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--yellow); }
    .booking-person { max-width: 520px; display: grid; grid-template-columns: 62px 1fr; gap: 14px; align-items: center; margin: 22px auto 0; padding: 12px 15px; border: 1px solid rgba(255,255,255,.11); border-radius: 16px; background: rgba(255,255,255,.055); text-align: left; }
    .booking-person img { width: 62px; height: 62px; border-radius: 14px; object-fit: cover; object-position: center top; }
    .booking-person strong, .booking-person span { display: block; }
    .booking-person strong { font-family: "Sora", sans-serif; font-size: 14px; }
    .booking-person span { margin-top: 2px; color: #9eb0b8; font-size: 10px; font-weight: 700; }
    .booking-person-links { display: flex; flex-wrap: wrap; gap: 7px 13px; margin-top: 7px; }
    .booking-person-links a { color: var(--white); font-size: 10px; font-weight: 800; text-underline-offset: 3px; }
    .calendar { position: relative; z-index: 1; overflow: hidden; width: 100%; min-height: 720px; border: 1px solid rgba(7,23,34,.08); border-radius: 22px; background: var(--white); box-shadow: 0 18px 48px rgba(0,0,0,.16); }
    .calendar iframe { width: 100%; height: 720px; display: block; border: 0; background: var(--white); }
    .calendar-fallback { position: relative; z-index: 1; margin: 13px 0 0; color: #8ea1aa; font-size: 11px; text-align: center; }
    .calendar-fallback a { color: var(--white); font-weight: 800; }

    footer { padding: 34px 0; background: var(--ink); color: #8fa1aa; }
    .footer-inner { display: flex; align-items: center; justify-content: space-between; gap: 28px; }
    .footer-brand { display: flex; align-items: center; gap: 10px; color: var(--white); font-weight: 800; }
    .footer-brand img { width: 26px; height: 26px; object-fit: contain; mix-blend-mode: screen; }
    .footer-meta { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px 22px; font-size: 11px; }
    .footer-meta a { text-underline-offset: 4px; }

    @media (max-width: 980px) {
      .nav-inner > .button { display: none; }
      .hero-grid, .problem-grid, .handoff-grid, .fit-grid, .founder-grid, .faq-grid, .booking-box { grid-template-columns: 1fr; }
      .hero-grid { gap: 56px; }
      .engine { max-width: 660px; }
      .problem-statement { position: static; }
      .deliverable-grid { grid-template-columns: repeat(2, 1fr); }
      .funnel-head { align-items: flex-start; flex-direction: column; gap: 18px; }
      .funnel-flow { grid-template-columns: repeat(3, 1fr); }
      .funnel-step:nth-child(3)::after { display: none; }
      .method-head, .offers-head { grid-template-columns: 1fr; }
      .case-head { grid-template-columns: 1fr; gap: 18px; }
      .case-grid { grid-template-columns: 1fr; }
      .method-head .section-lead { margin-top: -24px; }
      .offers-head .section-lead { margin-top: -24px; }
      .offer-grid { grid-template-columns: 1fr; max-width: 720px; margin-inline: auto; }
      .offer-card { min-height: auto; }
      .offer-card.featured { transform: none; order: -1; }
      .steps { grid-template-columns: repeat(2, 1fr); }
      .step:nth-child(2)::after { display: none; }
      .existing-outbound-card { grid-template-columns: 1fr; gap: 30px; }
      .founder-grid { max-width: 740px; }
      .founder-photo-wrap { width: 210px; }
      .booking-box { padding: 50px; }
    }

    @media (max-width: 760px) {
      .container { width: min(calc(100% - 28px), var(--container)); }
      .section { padding: 72px 0; }
      section[id] { scroll-margin-top: 84px; }
      .nav { padding: 9px 0; }
      .nav-inner { position: relative; display: grid; grid-template-columns: 1fr auto; gap: 0 12px; }
      .nav-inner > .button { display: none; }
      .nav-toggle { min-height: 38px; display: inline-flex; align-items: center; justify-content: center; padding: 0 13px; border: 1px solid rgba(255,255,255,.14); border-radius: 999px; background: rgba(255,255,255,.06); color: var(--white); font: 700 11px "Manrope", sans-serif; cursor: pointer; }
      .nav-links {
        position: absolute;
        top: calc(100% + 9px);
        right: 0;
        left: 0;
        display: grid;
        gap: 5px;
        margin: 0;
        padding: 10px;
        border: 1px solid rgba(255,255,255,.1);
        border-radius: 16px;
        background: rgba(7,23,34,.98);
        box-shadow: 0 18px 44px rgba(0,0,0,.28);
        opacity: 0;
        visibility: hidden;
        transform: translateY(-6px);
        transition: opacity .2s ease, visibility .2s ease, transform .2s ease;
      }
      .nav-links.is-open { opacity: 1; visibility: visible; transform: translateY(0); }
      .nav-links a { padding: 10px 12px; border-radius: 10px; font-size: 12px; }
      .nav-links a:hover, .nav-links a:focus-visible { background: rgba(255,255,255,.07); }
      .hero { padding: 96px 0 70px; }
      .hero h1 { font-size: clamp(42px, 13vw, 60px); }
      .hero-actions, .hero-actions .button { width: 100%; }
      .tools-marquee { grid-template-columns: 1fr; gap: 8px; }
      .tools-window { overflow-x: auto; -webkit-mask-image: none; mask-image: none; scrollbar-width: none; }
      .tools-window::-webkit-scrollbar { display: none; }
      .tools-track { animation: none; }
      .tools-group:last-child { display: none; }
      .engine { padding: 0; border-radius: 22px; }
      .engine-stage { margin: 12px; padding: 15px; }
      .engine-flow { grid-template-columns: 1fr; }
      .engine-handoff { margin: 0 12px 12px; }
      .ownership { padding-bottom: 8px; }
      .ownership-grid { grid-template-columns: 1fr; gap: 8px; padding: 14px; }
      .ownership strong { padding: 8px 7px 12px; }
      .ownership-item { min-height: 62px; padding: 12px 14px; }
      .client-strip { padding: 0 0 36px; }
      .client-strip-inner { grid-template-columns: 1fr; gap: 13px; padding: 17px; }
      .client-strip-label { min-width: 0; }
      .proof-stats { grid-template-columns: repeat(3, 1fr); }
      .client-list { display: flex; gap: 9px; overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none; }
      .client-list::-webkit-scrollbar { display: none; }
      .client-logo { flex: 0 0 178px; height: 58px; padding-inline: 18px; scroll-snap-align: start; }
      .funnel-section { padding: 42px 0 64px; }
      .funnel-flow { grid-template-columns: 1fr; }
      .funnel-step { min-height: 132px; }
      .funnel-step:not(:last-child)::after { content: "\u2193"; top: auto; right: 50%; bottom: -15px; display: grid; transform: translateX(50%); }
      .deliverable-grid, .fit-cards { grid-template-columns: 1fr; }
      .deliverable { min-height: 210px; }
      .roadmap { padding: 12px; border-radius: 22px; }
      .roadmap-head { align-items: flex-start; flex-direction: column; padding: 3px 3px 13px; }
      .steps { grid-template-columns: 1fr; gap: 9px; }
      .step { min-height: 210px; }
      .step:not(:last-child)::after { content: "\u2193"; top: auto; right: 50%; bottom: -15px; transform: translateX(50%); }
      .step:nth-child(2)::after { display: grid; }
      .case-grid { grid-template-columns: 1fr; }
      .case-card { grid-column: auto; padding: 22px 18px; }
      .case-card-head { align-items: flex-start; flex-direction: column; }
      .case-badges { justify-content: flex-start; }
      .case-metrics { grid-template-columns: 1fr; }
      .case-metric { height: 92px; }
      .case-profile { grid-template-columns: 1fr; }
      .existing-outbound { padding-bottom: 20px; }
      .existing-outbound-card { gap: 25px; padding: 30px 20px; border-radius: 22px; }
      .existing-outbound-focus { padding: 18px; }
      .handoff { padding: 28px 22px; }
      .asset-list { grid-template-columns: 1fr; }
      .founder-photo-wrap { width: 178px; max-width: calc(100% - 16px); }
      .founder-photo-wrap::before { inset: 16px -14px -14px 16px; }
      .booking-box { padding: 34px 12px 18px; border-radius: 24px; }
      .booking-copy { margin-bottom: 21px; padding-inline: 8px; }
      .booking-copy h2 { font-size: clamp(34px, 11vw, 46px); }
      .booking-copy > p { font-size: 13px; }
      .booking-meta { gap: 7px 12px; font-size: 11px; }
      .calendar { min-height: 700px; border-radius: 17px; }
      .calendar iframe { height: 700px; }
      .faq-tool-list { gap: 12px; margin-right: 0; }
      .faq-tool-list li { grid-template-columns: 1fr; gap: 2px; }
      .faq-tool-note { margin-right: 0; }
      .footer-inner { align-items: flex-start; flex-direction: column; }
      .footer-meta { justify-content: flex-start; }
    }

    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
      *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
      .tools-track { animation: none; }
      .tools-window { overflow-x: auto; -webkit-mask-image: none; mask-image: none; }
      .tools-group:last-child { display: none; }
      .js [data-reveal], .js [data-reveal-item] { opacity: 1; translate: none; scale: 1; }
    }
    .fit-compact, .method-compact, .case-section, .offers-compact { padding: 68px 0; }
    .compact-head { max-width: 850px; margin-bottom: 30px; }
    .compact-head h2, .case-head .section-title { margin: 0; font-size: clamp(29px, 3.2vw, 43px); line-height: 1.17; letter-spacing: -.045em; text-wrap: balance; }
    .fit-scenarios { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
    .fit-scenarios article { padding: 22px; border: 1px solid #c9e0e7; border-radius: 18px; background: rgba(255,255,255,.78); }
    .fit-scenarios h3 { margin: 0 0 10px; font-size: 19px; line-height: 1.25; letter-spacing: -.03em; }
    .fit-scenarios p { margin: 0; font-size: 14px; color: var(--muted); line-height: 1.65; }
    .compact-details { margin-top: 20px; padding: 0; border-top: 1px solid var(--line); border-bottom: 0; }
    .compact-details summary { padding: 18px 42px 18px 0; font-size: 14px; color: var(--ink); }
    .compact-details summary::after { top: 12px; right: 0; }
    .compact-details > p, .compact-details > ul { max-width: 920px; margin: 4px 0 16px; color: var(--muted); font-size: 14px; line-height: 1.75; }
    .compact-details > ul { padding-left: 22px; }
    .compact-details li + li { margin-top: 8px; }
    .fit-conditions { border-color: #bed7df; }
    .method-example-grid { display: grid; grid-template-columns: .9fr 1.1fr; gap: 46px; align-items: center; }
    .method-actions { display: grid; gap: 28px; }
    .method-actions article { display: grid; grid-template-columns: 35px 1fr; gap: 16px; }
    .method-actions article > span { display: grid; place-items: center; width: 35px; height: 35px; border-radius: 10px; background: var(--ink); color: var(--yellow); font-size: 12px; font-weight: 800; }
    .method-actions h3 { margin: 1px 0 8px; font-size: 21px; letter-spacing: -.025em; }
    .method-actions p { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.7; }
    .work-sample { overflow: hidden; padding: 26px; border: 1px solid var(--line); border-radius: 22px; background: #f4f7f0; box-shadow: 0 12px 36px rgba(7,23,34,.055); }
    .sample-heading { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; color: var(--muted); font-size: 12px; font-weight: 750; }
    .sample-label { display: inline-block; color: #346246; font-size: 10px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
    .work-sample h3 { margin: 18px 0; font-size: 27px; letter-spacing: -.04em; }
    .work-sample dl { margin: 0; }
    .work-sample dl > div { display: grid; grid-template-columns: 108px 1fr; gap: 15px; padding: 12px 0; border-top: 1px solid var(--line); }
    .work-sample dt { color: var(--muted); font-size: 12px; font-weight: 650; }
    .work-sample dd { margin: 0; color: var(--ink); font-size: 14px; font-weight: 600; line-height: 1.6; }
    .sample-caption { margin: 17px 0 8px; color: var(--muted); font-size: 12px; }
    .work-sample > a { color: var(--ink); font-size: 13px; font-weight: 750; text-underline-offset: 4px; }
    .pilot-timeline { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 20px; margin: 5px 0 18px; padding: 0; list-style: none; }
    .pilot-timeline strong, .pilot-timeline span { display: block; font-size: 13px; }
    .pilot-timeline span { margin-top: 6px; color: var(--muted); }
    .compact-details .pilot-timeline li { margin: 0; }
    .case-head { gap: 34px; margin-bottom: 30px; }
    .case-head .section-lead { font-size: 16px; }
    .case-card { padding: 24px; }
    .case-card-head { min-height: 54px; gap: 10px; }
    .case-badge--verified { display: none; }
    .case-card h3 { min-height: 58px; margin-top: 20px; font-size: 26px; }
    .case-summary { min-height: 70px; font-size: 14px; }
    .case-metrics { grid-template-columns: repeat(2, minmax(0,1fr)); margin: 20px 0 6px; }
    .case-metric { height: 100px; }
    .case-metric span { font-size: 10px; }
    .case-details { padding-top: 12px; }
    .case-details .case-profile { margin: 0; min-height: auto; }
    .case-details .case-detail-block p { font-size: 13px; }
    .case-disclaimer { font-size: 12px; }
    .metrics-definitions dl { display: grid; grid-template-columns: 1fr 1fr 1.25fr; gap: 24px; margin: 6px 0 18px; }
    .metrics-definitions dt { margin-bottom: 7px; font-weight: 750; font-size: 13px; }
    .metrics-definitions dd { margin: 0; color: var(--muted); font-size: 13px; }
    .offers-compact .offer-grid { margin-top: 36px; }
    .offers-compact .offer-card { min-height: 0; padding: 26px; }
    .offers-compact .offer-summary { min-height: 70px; }
    .offers-compact .offer-card h3 { font-size: 28px; }
    .offers-compact .offer-price { min-height: 61px; margin-top: 20px; display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
    .offers-compact .price-prefix { flex-basis: 100%; margin-bottom: -10px; }
    .offers-compact .offer-list { gap: 12px; margin: 17px 0 22px; padding-top: 20px; }
    .offers-compact .offer-list li { font-size: 13px; }
    .offers-compact .offer-card .button { margin-top: auto; font-size: 13px; }
    .offers-compact .offer-commitment { margin: 0 0 18px; font-size: 10px; }
    .booking-option { position: relative; display: grid; grid-template-columns: 1fr auto; gap: 28px; align-items: center; margin-top: 22px; padding: 24px 26px; border: 1px solid #cadbcf; border-radius: 18px; background: #f4f8f1; }
    .booking-option h3 { margin: 7px 0 9px; font-size: 20px; letter-spacing: -.025em; }
    .booking-option p { max-width: 720px; margin: 0; color: var(--muted); font-size: 13px; line-height: 1.65; }
    .booking-option-price strong, .booking-option-price span { display: block; }
    .booking-option-price strong { margin-bottom: 9px; font-size: 19px; white-space: nowrap; }
    .booking-option-price span { color: var(--muted); font-size: 12px; line-height: 1.65; }
    .comparison-scroll { max-width: 100%; overflow-x: auto; margin-bottom: 18px; }
    .comparison-scroll table { width: 100%; min-width: 680px; border-collapse: collapse; font-size: 13px; }
    .comparison-scroll caption { text-align: left; padding: 4px 0 15px; font-weight: 750; }
    .comparison-scroll th, .comparison-scroll td { padding: 14px; border: 1px solid var(--line); text-align: left; vertical-align: top; }
    .comparison-scroll thead { background: var(--ink); color: var(--white); }
    .comparison-scroll tbody th { width: 30%; background: #f2f6ee; font-weight: 650; }
    .comparison-scroll td { color: var(--muted); background: #ffffff; }
    .offer-budget-note { position: relative; margin: 15px 0 0; color: var(--muted); font-size: 13px; }
    .offer-budget-note a { color: var(--ink); text-underline-offset: 3px; }
    .diagnostic-agenda { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 12px; margin: 23px 0; padding: 0; list-style: none; text-align: left; }
    .diagnostic-agenda li { padding: 16px; border: 1px solid #263e4b; border-radius: 13px; background: rgba(255,255,255,.04); }
    .diagnostic-agenda strong, .diagnostic-agenda span { display: block; }
    .diagnostic-agenda strong { color: var(--yellow); font-size: 13px; }
    .diagnostic-agenda span { margin-top: 5px; color: #b9c8cf; font-size: 12px; line-height: 1.6; }
    @media (max-width: 980px) {
      .fit-scenarios { grid-template-columns: repeat(2,minmax(0,1fr)); }
      .method-example-grid { grid-template-columns: 1fr; gap: 30px; }
      .case-card h3, .case-summary { min-height: auto; }
      .offers-compact .offer-summary { min-height: auto; }
      .offers-compact .offer-grid { max-width: none; gap: 22px; }
      .booking-option { grid-template-columns: 1fr; gap: 18px; }
    }
    @media (max-width: 760px) {
      .fit-compact, .method-compact, .case-section, .offers-compact { padding: 46px 0; }
      .fit-scenarios { gap: 10px; }
      .fit-scenarios article { padding: 17px; }
      .fit-scenarios h3 { font-size: 17px; }
      .fit-scenarios p { font-size: 13px; }
      .compact-head { margin-bottom: 23px; }
      .work-sample { padding: 21px 18px; }
      .work-sample dl > div { grid-template-columns: 92px 1fr; gap: 10px; }
      .pilot-timeline, .metrics-definitions dl { grid-template-columns: 1fr; gap: 16px; }
      .case-card { padding: 22px 18px; }
      .case-card-head { flex-direction: row; align-items: center; }
      .case-badges { justify-content: flex-end; }
      .case-metrics { grid-template-columns: repeat(2,minmax(0,1fr)); }
      .case-metric { height: 92px; }
      .case-head { margin-bottom: 24px; gap: 18px; }
      .offers-compact .offer-card { padding: 23px; }
      .offers-compact .offer-card h3 { font-size: 26px; }
      .booking-option { padding: 22px; }
      .diagnostic-agenda { grid-template-columns: 1fr; gap: 8px; }
      .diagnostic-agenda li { padding: 12px 14px; }
    }
  /* ===================== Composants de la refonte \xAB syst\xE8me \xBB ===================== */

/* Highlight texte */
.hl { color: var(--yellow); }

/* Pipeline vertical (nodes + connecteurs) */
.pipe { list-style: none; margin: 0; padding: 0; }
.pipe li { position: relative; display: flex; align-items: center; gap: 11px; padding: 11px 14px; border: 1px solid var(--line); border-radius: 11px; background: var(--white); font-size: 13px; font-weight: 700; }
.pipe li + li { margin-top: 16px; }
.pipe li:not(:last-child)::after { content: "\u2193"; position: absolute; left: 14px; bottom: -18px; color: var(--muted); font-size: 12px; line-height: 1; }
.pipe .dot { flex: 0 0 8px; width: 8px; height: 8px; border-radius: 50%; background: var(--yellow); }
.pipe li:nth-child(2) .dot { background: var(--sky); }
.pipe li:nth-child(3) .dot { background: var(--green); }
.pipe li:nth-child(4) .dot { background: var(--orange); }
.pipe li:nth-child(5) .dot { background: var(--green); }
.pipe li:nth-child(6) .dot { background: var(--yellow); }
.pipe.dark li { border-color: rgba(255,255,255,.12); background: rgba(255,255,255,.05); color: var(--white); }
.pipe.dark li:not(:last-child)::after { color: #5f7a86; }
.hero-visual { display: flex; align-items: center; padding: 24px; border: 1px solid rgba(255,255,255,.12); border-radius: 20px; background: rgba(255,255,255,.04); }

/* Section probl\xE8me */
.problem-grid2 { display: grid; grid-template-columns: .85fr 1.15fr; gap: 64px; align-items: start; }
.problem-title { margin: 0; font-size: clamp(28px, 3.4vw, 44px); line-height: 1.1; letter-spacing: -.045em; }
.problem-title span { color: #8a5600; }
.problem-cards { display: grid; gap: 12px; }
.problem-card { display: grid; grid-template-columns: 40px 1fr; gap: 16px; padding: 20px; border: 1px solid var(--line); border-radius: var(--radius); background: rgba(255,255,255,.8); }
.problem-card .num { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px; background: var(--ink); color: var(--yellow); font-weight: 800; }
.problem-card h3 { margin: 2px 0 4px; font-size: 17px; letter-spacing: -.02em; }
.problem-card p { margin: 0; color: var(--muted); font-size: 14px; }
.problem-section { background: linear-gradient(180deg, var(--paper) 0%, #ffffff 100%); }

/* Moteur 4 phases */
.engine-section { background: var(--ink); color: var(--white); }
.engine-section .section-lead { color: #aebdc3; }
.engine4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 44px; }
.engine4-item { position: relative; min-height: 158px; display: flex; flex-direction: column; gap: 8px; padding: 22px; border: 1px solid rgba(255,255,255,.12); border-radius: 18px; background: rgba(255,255,255,.05); }
.engine4-item:not(:last-child)::after { content: "\u2192"; position: absolute; top: 50%; right: -15px; z-index: 2; width: 22px; height: 22px; display: grid; place-items: center; border-radius: 50%; background: var(--yellow); color: var(--ink); font-size: 12px; font-weight: 800; transform: translateY(-50%); }
.engine4-item .ph { color: var(--yellow); font-size: 10px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; }
.engine4-item strong { font-family: "Sora", sans-serif; font-size: 20px; letter-spacing: -.03em; }
.engine4-item p { margin: 0; color: #aebdc3; font-size: 12px; line-height: 1.55; }
.engine-note { margin: 14px 0 0; color: #7f949e; font-size: 12px; }

/* Inside the engine : fit + signaux + scoring */
.sig-grid { display: grid; grid-template-columns: 1fr 1fr auto 1fr; gap: 14px; align-items: stretch; margin-top: 30px; }
.sig-col { padding: 18px; border: 1px solid rgba(255,255,255,.14); border-radius: 16px; background: rgba(255,255,255,.06); color: #dbe4e7; }
.sig-col h3 { margin: 0 0 12px; color: var(--white); font-size: 13px; letter-spacing: .02em; }
.sig-col ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; }
.sig-col li { position: relative; padding-left: 16px; color: #aebdc3; font-size: 12px; }
.sig-col li::before { content: ""; position: absolute; left: 0; top: 7px; width: 6px; height: 6px; border-radius: 50%; background: var(--yellow); }
.sig-col p { margin: 0; color: #aebdc3; font-size: 13px; }
.sig-arrow { display: grid; place-items: center; color: #5f7a86; font-size: 20px; font-weight: 800; }
.score-list { display: grid; gap: 10px; margin-top: 18px; }
.score-row { display: grid; grid-template-columns: 1fr auto; gap: 10px; align-items: center; padding: 13px 16px; border: 1px solid rgba(255,255,255,.14); border-radius: 12px; background: rgba(255,255,255,.06); }
.score-row .name { color: var(--white); font-weight: 700; font-size: 14px; }
.score-row .tags { display: flex; gap: 6px; flex-wrap: wrap; }
.score-tag { padding: 4px 8px; border-radius: 99px; font-size: 9px; font-weight: 800; text-transform: uppercase; letter-spacing: .05em; }
.score-tag.fit { background: #dff1f8; color: #245e73; }
.score-tag.sig { background: #fff2c9; color: #7a5d00; }
.score-tag.pri { background: #dff4e7; color: #256443; }
.score-tag.pri.mid { background: #fff2c9; color: #7a5d00; }
.score-tag.pri.low { background: #f3e6e2; color: #8a4b3a; }

/* Before / After */
.ba-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.ba-card { padding: 26px; border-radius: 20px; }
.ba-card.before { border: 1px solid var(--line); background: #f2f4f0; }
.ba-card.after { background: var(--ink); color: var(--white); }
.ba-card h3 { margin: 0 0 6px; font-size: 12px; letter-spacing: .1em; text-transform: uppercase; }
.ba-card.before h3 { color: #8a5600; }
.ba-card.after h3 { color: var(--yellow); }
.ba-card .msg { margin: 0 0 18px; font-size: 15px; font-weight: 700; }
.ba-card.after .msg { color: #dbe4e7; }
.ba-card .pipe li { background: transparent; }
.ba-card.before .pipe li { border-color: #dbe0da; }
.ba-card.after .pipe li { border-color: rgba(255,255,255,.14); background: rgba(255,255,255,.06); color: #dbe4e7; }

/* Fiche compte fictive (output) */
.output-wrap { display: grid; grid-template-columns: 1fr auto; gap: 48px; align-items: center; margin-top: 56px; }
.outcard { max-width: 420px; overflow: hidden; border: 1px solid rgba(255,255,255,.14); border-radius: 18px; background: #0c202c; color: #dbe4e7; box-shadow: 0 30px 80px rgba(0,0,0,.32); }
.outcard-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 16px 18px; border-bottom: 1px solid rgba(255,255,255,.1); }
.outcard-head strong { font-family: "Sora", sans-serif; font-size: 16px; color: var(--white); }
.outcard-fit { font-size: 11px; font-weight: 800; color: var(--ink); background: var(--yellow); padding: 5px 9px; border-radius: 99px; }
.outcard-rows { display: grid; }
.outcard-row { display: grid; grid-template-columns: 1fr auto; gap: 10px; padding: 11px 18px; border-bottom: 1px solid rgba(255,255,255,.06); font-size: 12px; }
.outcard-row .k { color: #7f949e; font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; }
.outcard-row .v { font-weight: 700; text-align: right; }
.outcard-row .v.ok { color: #76d9a2; }
.outcard-priority { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 13px 18px; background: rgba(118,217,162,.1); }
.outcard-priority span { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; color: #9fb0b8; }
.outcard-priority strong { font-family: "Sora", sans-serif; font-size: 14px; color: #76d9a2; letter-spacing: .04em; }

/* Systems we build */
.sys-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
.sys-card { padding: 24px; border: 1px solid var(--line); border-radius: 18px; background: rgba(255,255,255,.85); }
.sys-card h3 { margin: 0 0 14px; font-size: 16px; letter-spacing: -.02em; }
.sys-card .pipe li { font-size: 12px; padding: 9px 12px; }
.tech-note { max-width: 860px; margin: 24px 0 0; color: var(--muted); font-size: 13px; line-height: 1.7; }
.tech-note strong { color: var(--ink); }

/* Funnel de preuve */
.proof-funnel { display: flex; flex-direction: column; align-items: center; gap: 6px; max-width: 400px; margin: 32px 0 0; }
.pf-step { width: 100%; display: flex; align-items: baseline; justify-content: space-between; gap: 14px; padding: 18px 22px; border: 1px solid var(--line); border-radius: 14px; background: var(--white); }
.pf-step strong { font-family: "Sora", sans-serif; font-size: clamp(26px, 3vw, 36px); letter-spacing: -.04em; }
.pf-step span { color: var(--muted); font-size: 13px; font-weight: 700; }
.pf-arrow { color: var(--muted); font-size: 16px; }

/* Diff\xE9renciation Sales + Data + Systems */
.sds-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 40px; }
.sds-item { padding: 24px; border: 1px solid rgba(255,255,255,.12); border-radius: 18px; background: rgba(255,255,255,.05); color: var(--white); }
.sds-item .tag { color: var(--yellow); font-size: 10px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; }
.sds-item h3 { margin: 8px 0 8px; font-size: 18px; }
.sds-item p { margin: 0; color: #aebdc3; font-size: 13px; line-height: 1.6; }
.why-notes { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 26px; }
.why-notes > div { padding: 20px; border: 1px solid rgba(255,255,255,.12); border-radius: 16px; background: rgba(255,255,255,.05); }
.why-notes strong { display: block; color: var(--white); font-size: 14px; margin-bottom: 5px; }
.why-notes span { color: #aebdc3; font-size: 12px; line-height: 1.55; }

/* Responsive des nouveaux composants */
@media (max-width: 980px) {
  .problem-grid2 { grid-template-columns: 1fr; gap: 28px; }
  .engine4 { grid-template-columns: repeat(2, 1fr); }
  .engine4-item:nth-child(2)::after { display: none; }
  .sig-grid { grid-template-columns: 1fr; }
  .sig-arrow { transform: rotate(90deg); }
  .ba-grid { grid-template-columns: 1fr; }
  .output-wrap { grid-template-columns: 1fr; gap: 28px; }
  .sys-grid { grid-template-columns: 1fr; }
  .why-notes { grid-template-columns: 1fr; }
}
@media (max-width: 760px) {
  .engine4 { grid-template-columns: 1fr; }
  .engine4-item:not(:last-child)::after { content: "\u2193"; top: auto; right: 50%; bottom: -16px; transform: translateX(50%); }
  .sds-grid { grid-template-columns: 1fr; }
  .score-row { grid-template-columns: 1fr; gap: 6px; }
  .outcard { max-width: 100%; }
}
  /* ===================== Optimisation finale : hero engine, funnel compact, offres \xE0 4 niveaux ===================== */

/* Hero empil\xE9 : texte puis moteur pleine largeur */
.hero-head { max-width: 900px; }
.hero-head h1 { margin: 0; font-size: clamp(40px, 5.2vw, 62px); line-height: 1.03; letter-spacing: -.055em; }
.hero-head .hero-copy { max-width: 740px; margin: 22px 0 0; color: #c4d0d5; font-size: clamp(17px, 2vw, 20px); }
.hero-head .hero-actions { margin-top: 30px; }
.hero-head .cta-note { margin: 14px 0 0; }

/* Moteur du hero */
.hero-engine { margin-top: 52px; }
.he-flow { display: grid; grid-template-columns: repeat(5, 1fr); gap: 26px; }
.he-node { position: relative; padding: 16px; border: 1px solid rgba(255,255,255,.11); border-radius: 14px; background: rgba(255,255,255,.045); }
.he-node:not(:last-child)::after { content: "\u2192"; position: absolute; top: 50%; right: -24px; z-index: 2; width: 22px; height: 22px; display: grid; place-items: center; border-radius: 50%; background: rgba(255,255,255,.09); color: var(--yellow); font-size: 11px; font-weight: 800; transform: translateY(-50%); }
.he-step { display: block; color: var(--yellow); font-size: 9px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
.he-title { display: block; margin-top: 5px; color: var(--white); font-family: "Sora", sans-serif; font-size: 15px; font-weight: 700; letter-spacing: -.02em; }
.he-status { display: block; margin-top: 7px; color: #9fb0b8; font-size: 11px; line-height: 1.45; }
.he-status .ok { color: var(--green); font-weight: 800; }
.he-status .hi { color: var(--yellow); font-weight: 800; }
.he-status .info { color: var(--sky); }
.he-note { margin: 14px 0 0; color: #5f7a86; font-size: 11px; }

/* cycle discret de l'\xE9tape active */
@keyframes he-cycle {
  0%, 100% { border-color: rgba(255,255,255,.11); box-shadow: none; }
  9%, 17% { border-color: rgba(255,216,74,.45); box-shadow: 0 0 0 1px rgba(255,216,74,.12), 0 0 22px rgba(255,216,74,.07); }
}
.he-node { animation: he-cycle 10s ease-in-out infinite; }
.he-node:nth-child(1) { animation-delay: 0s; }
.he-node:nth-child(2) { animation-delay: 1.5s; }
.he-node:nth-child(3) { animation-delay: 3s; }
.he-node:nth-child(4) { animation-delay: 4.5s; }
.he-node:nth-child(5) { animation-delay: 6s; }

/* Funnel horizontal */
.funnel-h { display: flex; align-items: stretch; gap: 8px; max-width: 760px; margin-top: 28px; }
.fh-step { flex: 1; padding: 18px 20px; border: 1px solid var(--line); border-radius: 14px; background: var(--white); }
.fh-step strong { display: block; font-family: "Sora", sans-serif; font-size: clamp(22px, 2.6vw, 30px); letter-spacing: -.04em; }
.fh-step span { color: var(--muted); font-size: 12px; font-weight: 700; }
.fh-arrow { display: grid; place-items: center; color: var(--muted); font-size: 16px; }

/* Offres \xE0 4 niveaux */
.offer-grid.levels { grid-template-columns: repeat(4, 1fr); gap: 12px; }
.offer-grid.levels .offer-card { min-height: 0; }
.level-tag { display: inline-block; margin-bottom: 12px; padding: 4px 9px; border-radius: 99px; background: #edf2eb; color: #66787f; font-size: 9px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; }
.featured .level-tag { background: rgba(255,216,74,.16); color: var(--yellow); }
.offer-card .offer-price.dev { font-size: 24px; }

/* Fit + Signaux -> Output */
.fitout-grid { display: grid; grid-template-columns: 1fr auto; gap: 44px; align-items: center; margin-top: 36px; }
.fitout-left { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.fit-col { padding: 20px; border: 1px solid var(--line); border-radius: 16px; background: rgba(255,255,255,.88); }
.fit-col h3 { margin: 0 0 12px; font-size: 13px; }
.fit-col ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 9px; }
.fit-col li { position: relative; padding-left: 16px; color: #51656e; font-size: 13px; }
.fit-col li::before { content: ""; position: absolute; left: 0; top: 7px; width: 6px; height: 6px; border-radius: 50%; background: var(--yellow); }

/* Responsive */
@media (max-width: 980px) {
  .he-flow { grid-template-columns: repeat(2, 1fr); gap: 16px; }
  .he-node:nth-child(2)::after { display: none; }
  .offer-grid.levels { grid-template-columns: repeat(2, 1fr); }
  .fitout-grid { grid-template-columns: 1fr; gap: 28px; }
}
@media (max-width: 760px) {
  .he-flow { grid-template-columns: 1fr; }
  .he-node:not(:last-child)::after { content: "\u2193"; top: auto; right: 50%; bottom: -18px; transform: translateX(50%); }
  .funnel-h { flex-direction: column; }
  .fh-arrow { transform: rotate(90deg); }
  .offer-grid.levels { grid-template-columns: 1fr; }
  .fitout-left { grid-template-columns: 1fr; }
}
  /* ===================== Optimisation v6 : engine compact, extensions, connecteurs ===================== */

.engine-steps { display: grid; gap: 12px; margin-top: 36px; }
.engine-steps > div { display: grid; grid-template-columns: 130px 1fr; gap: 20px; align-items: baseline; padding: 16px 20px; border: 1px solid rgba(255,255,255,.1); border-radius: 12px; background: rgba(255,255,255,.04); }
.engine-steps strong { color: var(--yellow); font-family: "Sora", sans-serif; font-size: 15px; letter-spacing: -.02em; }
.engine-steps span { color: #aebdc3; font-size: 13px; line-height: 1.55; }

.fitout-left { display: grid; grid-template-columns: 1fr auto 1fr; gap: 12px; align-items: stretch; }
.fit-op { display: grid; place-items: center; font-weight: 800; color: var(--muted); font-size: 20px; }
.fitout-grid { grid-template-columns: 1fr auto auto; gap: 20px; }

.offer-pos { margin: 14px 0 6px; font-weight: 800; font-size: 15px; letter-spacing: -.01em; }
.offer-desc { margin: 0; color: var(--muted); font-size: 13px; min-height: 60px; }
.featured .offer-pos { color: var(--white); }
.featured .offer-desc { color: #adbdc4; }

.extensions { margin-top: 30px; }
.ext-label { margin: 0 0 14px; color: var(--muted); font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }
.ext-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.extension-card { padding: 20px 22px; border: 1px solid var(--line); border-radius: 16px; background: rgba(255,255,255,.88); }
.extension-card h4 { margin: 0 0 6px; font-size: 16px; letter-spacing: -.02em; }
.extension-card p { margin: 0 0 10px; color: var(--muted); font-size: 13px; }
.ext-price { display: inline-block; padding: 6px 10px; border-radius: 99px; background: #edf2eb; color: #52656d; font-size: 11px; font-weight: 800; }

@media (max-width: 760px) {
  .engine-steps > div { grid-template-columns: 1fr; gap: 6px; }
  .fitout-left { grid-template-columns: 1fr; }
  .fit-op { transform: rotate(90deg); }
  .fitout-grid { grid-template-columns: 1fr; }
  .ext-grid { grid-template-columns: 1fr; }
}
  
.he-sub { display: block; margin-top: 5px; color: #6f8790; font-size: 10px; }
.fit-note { margin: 10px 0 0; color: var(--muted); font-size: 11px; }
    /* Case-study summaries: existing cards, linked to the detailed systems. */
    #resultats .case-card h3 { min-height: 112px; }
    #resultats .case-card h3 { display: flex; align-items: center; justify-content: center; text-align: center; text-wrap: balance; }
    #resultats .case-name { min-width: 0; padding: 10px 12px; font-size: 13px; font-weight: 800; }
    #resultats .case-summary { min-height: 94px; }
    #resultats .case-route { margin: 20px 0 0; min-height: 48px; }
    #resultats .case-metric { height: auto; min-height: 110px; }
    #resultats .case-metric:last-child { grid-column: 1 / -1; min-height: 82px; }
    #resultats .case-metric { align-items: center; text-align: center; }
    #resultats .case-takeaway { min-height: 0; margin: 14px 0 20px; font-size: 13px; }
    .case-study-link { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: auto; padding: 17px 0 0; border-top: 1px solid var(--line); font-size: 13px; font-weight: 800; text-decoration: none; }
    .case-study-link span { display: grid; place-items: center; flex: 0 0 30px; height: 30px; border-radius: 50%; background: var(--yellow); }
    button.case-study-link { width: 100%; border: 0; background: transparent; color: var(--ink); text-align: left; cursor: pointer; font: inherit; }
    .case-study-link:hover { text-decoration: underline; text-underline-offset: 4px; }
    html.case-dialog-open { scroll-behavior: auto; }
    .case-dialog { width: min(900px, calc(100% - 28px)); max-width: none; max-height: min(86vh, 900px); padding: 0; overflow: auto; overscroll-behavior: contain; border: 1px solid var(--line); border-radius: 24px; background: var(--paper); color: var(--ink); box-shadow: 0 28px 90px rgba(7,23,34,.3); }
    .case-dialog::backdrop { background: rgba(7,23,34,.72); backdrop-filter: blur(4px); }
    .case-dialog-inner { padding: clamp(20px, 4vw, 38px); }
    .case-dialog-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 18px; margin-bottom: 20px; }
    .case-dialog-kicker { margin: 0 0 7px; color: #5a7868; font-size: 10px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
    .case-dialog h2 { margin: 0; font-size: clamp(24px, 4vw, 38px); line-height: 1.15; letter-spacing: -.045em; }
    .case-dialog h3 { margin: 22px 0 10px; font-size: 15px; }
    .case-dialog p { color: var(--muted); font-size: 13px; }
    .case-dialog-close { flex: 0 0 38px; width: 38px; height: 38px; display: grid; place-items: center; border: 1px solid var(--line); border-radius: 50%; background: var(--white); color: var(--ink); font-size: 22px; cursor: pointer; }
    .case-dialog .case-metrics { margin: 18px 0; }
    .case-dialog .case-metric { height: auto; min-height: 94px; }
    .case-dialog-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .case-dialog-card { padding: 16px; border: 1px solid var(--line); border-radius: 14px; background: var(--white); }
    .case-dialog-card strong { display: block; margin-bottom: 5px; font-size: 12px; }
    .case-dialog-card span { color: var(--muted); font-size: 12px; line-height: 1.5; }
    .case-dialog-process { display: flex; flex-wrap: wrap; gap: 7px; margin: 12px 0 18px; padding: 0; list-style: none; }
    .case-dialog-process li { padding: 6px 9px; border-radius: 8px; background: var(--ink); color: var(--white); font-size: 11px; font-weight: 800; }
    .case-dialog-process li:not(:last-child)::after { content: ' \u2192'; color: var(--yellow); }
    .case-dialog-process--single-line { flex-wrap: nowrap; gap: 5px; overflow-x: auto; }
    .case-dialog-process--single-line li { flex: 0 0 auto; padding: 5px 6px; font-size: 10px; white-space: nowrap; }
    .case-dialog-process--two-lines { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); }
    .case-dialog-process--two-lines li { min-width: 0; padding: 6px; font-size: 10px; line-height: 1.35; }
    .case-dialog-process--two-lines li:nth-child(5)::after { content: ' \u2199'; }
    .case-dialog details { margin-top: 12px; padding: 0 14px 10px; border: 1px solid var(--line); border-radius: 12px; background: var(--white); }
    .case-dialog details summary { padding: 12px 0 4px; }
    .case-dialog details p:last-child { margin-bottom: 2px; }
    .case-dialog-note { margin: 16px 0 0; font-size: 11px !important; }
    @media (max-width: 980px) {
      #resultats .case-card h3, #resultats .case-summary { min-height: 0; }
    }
    #resultats .case-head { grid-template-columns: 1fr; gap: 14px; justify-items: center; margin-bottom: 30px; text-align: center; }
    #resultats .case-head > div { max-width: 820px; }
    #resultats .case-head .section-lead { max-width: 820px; margin: 0 auto; }
    @media (max-width: 600px) {
      .case-dialog { width: calc(100% - 20px); max-height: 90vh; border-radius: 18px; }
      .case-dialog-grid { grid-template-columns: 1fr; }
      .case-dialog .case-metrics { grid-template-columns: 1fr; }
      .case-dialog .case-metric { min-height: 72px; }
      .case-dialog-process--two-lines { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .case-dialog-process--two-lines li:nth-child(3)::after,
      .case-dialog-process--two-lines li:nth-child(6)::after { content: ' \u2199'; }
    }
    /* Visual refinement: readable copy, compact case cards and aligned offers. */
    .offers-compact .offer-desc { font-size: 15px; line-height: 1.6; }
    .offers-compact .offer-list li { font-size: 14px; line-height: 1.55; }
    .offers-compact .offer-price small { font-size: 12px; }
    .offers-compact .offer-commitment { font-size: 11px; letter-spacing: 0; }
    #resultats .case-card h3 { min-height: 86px; margin: 16px 0 14px; }
    #resultats .case-card .case-summary { min-height: 94px; font-size: 15px; line-height: 1.55; }
    #resultats .case-card .case-route { min-height: 40px; margin-top: 14px; padding: 9px 10px; font-size: 12px; }
    #resultats .case-card .case-metrics { margin: 14px 0 0; }
    #resultats .case-metric span { color: #52656d; font-size: 12px; font-weight: 700; text-transform: none; }
    #resultats .case-card .case-takeaway { min-height: 0; margin: 12px 0 14px; font-size: 14px; }
    #resultats .case-metric:last-child { min-height: 36px; height: auto; flex-direction: row; flex-wrap: wrap; gap: 6px 10px; padding: 7px 0; border: 0; background: transparent; }
    #resultats .case-metric:last-child strong { font-size: 18px; letter-spacing: -.02em; }
    #resultats .case-metric:last-child span { margin: 0; }
    .case-dialog p { font-size: 15px; line-height: 1.65; }
    .case-dialog h3 { font-size: 17px; }
    .case-dialog-card strong { font-size: 14px; }
    .case-dialog-card span { font-size: 14px; line-height: 1.6; }
    .case-dialog .case-dialog-kicker { font-size: 11px; }
    .case-dialog .case-dialog-note { font-size: 12px !important; }
    .case-dialog-process li, .case-dialog-process--two-lines li { padding: 8px; font-size: 12px; line-height: 1.45; }
    @media (min-width: 981px) {
      .offers-compact .offer-grid { grid-template-rows: repeat(8, auto); row-gap: 0; }
      .offers-compact .offer-card { display: grid; grid-row: span 8; grid-template-rows: subgrid; }
      .offers-compact .offer-card .level-tag { grid-row: 1; }
      .offers-compact .offer-card h3 { grid-row: 2; }
      .offers-compact .offer-pos { grid-row: 3; }
      .offers-compact .offer-desc { grid-row: 4; min-height: 0; }
      .offers-compact .offer-price { grid-row: 5; }
      .offers-compact .offer-list { grid-row: 6; align-content: start; }
      .offers-compact .offer-commitment { grid-row: 7; justify-self: start; }
      .offers-compact .offer-card .button { grid-row: 8; }
      .offers-compact .offer-card.featured { transform: none; }
    }
    @media (min-width: 981px) and (hover: hover) {
      .offers-compact .offer-card.featured:hover { transform: translateY(-4px); }
    }
    @media (max-width: 980px) {
      #resultats .case-card h3, #resultats .case-card .case-summary { min-height: 0; }
    }
    @media (max-width: 600px) {
      .case-dialog-process--two-lines li:nth-child(5)::after { content: ' \u2192'; }
    }
  </style>
</head>
<body>
  <a class="skip-link" href="#contenu">Aller au contenu</a>

  <header class="nav" aria-label="Navigation principale">
    <div class="container nav-inner">
      <a class="brand" href="#top" aria-label="Scalensy \u2014 accueil">
        <img src="data:image/png;base64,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QILkUaONYQFsYX6ObdqA0RHFKC/burpgokMsum//7IL97LUWGxwcDcTIo2qrKiIgAiLghIAEyQnGpWfCYAz5uTn28J01tm17Bf7Isb1Y4PoVROd+HkLUBI+6EYiUTHRLZ60cREAE/CQgQfKoXcIQoRuvLbOSghz7JUToP/3tMXv7/U7rRvifbHjcSYw8aixVRQREwDkBCZJzpIvLkOa60qIc231zlX3pG2fsn75zxt450GWj8PrOgUODkgiIgAikO4GscDhM5y6lJBPg6GcHNuK76+ZKe+aFi4ETA3wcNCpKcruoeBEQgcQRkCAljvWsJTHuXAW2m8jKyrY2rDUa40LXWb+hD0VABEQgvQhIkDxqz/FgqJAijVk9ahVVRQREIFEENIeUKNLzKIfzSEoiIAIikKkEGBdaSQREQAREQASSTkCClPQmUAVEQAREQARIQIKk+0AEREAERMALAhIkL5pBlRABERABEZAg6R4QAREQARHwgoAEyYtmUCVEQAREQAQkSLoHREAEREAEvCAgQfKiGVQJERABERABCZLuAREQAREQAS8ISJC8aAZVQgREQAREQIKke0AEREAERMALAhIkL5pBlRABERABEZAg6R4QAREQARHwgoAEyYtmUCVEQAREQAQkSLoHREAEREAEvCAgQfKiGVQJERABERABCZLuAREQAREQAS8ISJC8aAZVQgREQAREQIKke0AEREAERMALAhIkL5pBlRABERABEZAg6R4QAREQARHwgoAEyYtmUCVEQAREQAQkSLoHREAEREAEvCAgQfKiGVQJERABERABCZLuAREQAREQAS8ISJC8aAZVQgREQAREQIKke0AEREAERMALAhIkL5pBlRABERABEZAg6R4QAREQARHwgoAEyYtmUCVEQAREQAQkSLoHREAEREAEvCAgQfKiGVQJERABERABCZLuAREQAREQAS8ISJC8aAZVQgREQAREQIKke0AEREAERMALAhIkL5pBlRABERABEZAg6R4QAREQARHwgoAEyYtmUCVEQAREQAQkSLoHREAEREAEvCAgQfKiGVQJERABERABCZLuAREQAREQAS8ISJC8aAZVQgREQAREQIKke0AEREAERMALAv8/BRE8s2MsQ2YAAAAASUVORK5CYII=" alt="">
        <span>scalensy</span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links">Menu</button>
            <nav class="nav-links" id="nav-links" aria-label="Sections du site">
        <a href="#services">Services</a>
        <a href="#methode">M\xE9thode</a>
        <a href="#resultats">R\xE9sultats</a>
      </nav>
      <a class="button" href="#reservation" data-track="cta_diagnostic" data-location="navigation">Parlons de votre projet <span aria-hidden="true">\u2192</span></a>
    </div>
  </header>

  <main id="contenu">
    <section class="hero" id="top">
      <div class="container">
        <div class="hero-head">
          <p class="kicker">Syst\xE8mes de prospection pour \xE9quipes B2B</p>
          <h1>Les <span class="hl">bons comptes</span>, pr\xEAts pour votre \xE9quipe commerciale.</h1>
          <p class="hero-copy">Scalensy recherche, qualifie et enrichit vos comptes cibles, puis construit le syst\xE8me pour les activer par email et LinkedIn.</p>
          <div class="hero-actions">
            <a class="button" href="#reservation" data-track="cta_diagnostic" data-location="hero">Parlons de votre projet <span aria-hidden="true">\u2192</span></a>
            <a class="button ghost" href="#services" data-track="cta_offers" data-location="hero">Voir les offres</a>
          </div>
          <p class="cta-note">30 min \xB7 Sans engagement \xB7 \xC9change sur demande</p>
        </div>

        <div class="hero-engine" aria-label="D\xE9monstration du moteur Scalensy : de l'ICP au compte pr\xEAt \xE0 prospecter">
          <div class="he-flow">
            <div class="he-node">
              <span class="he-step">ICP</span>
              <span class="he-title">Profil cible</span>
              <span class="he-status"><span class="ok">\u2713</span> D\xE9fini</span>
            </div>
            <div class="he-node">
              <span class="he-step">1 \xB7 Cibler</span>
              <span class="he-title">Comptes</span>
              <span class="he-status"><span class="info">124 comptes</span> trouv\xE9s</span>
            </div>
            <div class="he-node">
              <span class="he-step">2 \xB7 Qualifier</span>
              <span class="he-title">Fit &amp; priorit\xE9</span>
              <span class="he-status">Fit <span class="hi">92</span> \xB7 Priorit\xE9 <span class="hi">haute</span></span>
              <span class="he-sub">Signal d\xE9tect\xE9 : recrutement</span>
            </div>
            <div class="he-node">
              <span class="he-step">3 \xB7 Enrichir</span>
              <span class="he-title">D\xE9cideurs</span>
              <span class="he-status">D\xE9cideur <span class="ok">\u2713</span> \xB7 Email <span class="ok">\u2713</span> \xB7 T\xE9l <span class="ok">\u2713</span></span>
            </div>
            <div class="he-node">
              <span class="he-step">4 \xB7 Activer</span>
              <span class="he-title">CRM / Prospection</span>
              <span class="he-status">Compte <span class="ok">pr\xEAt \u2713</span></span>
            </div>
          </div>
          <p class="he-note">D\xE9monstration \xB7 donn\xE9es fictives</p>
        </div>
      </div>
    </section>

    <section class="section problem-section" id="probleme" aria-labelledby="problem-title">
      <div class="container">
        <p class="kicker">Le probl\xE8me</p>
        <div class="problem-grid2">
          <div>
            <h2 class="problem-title" id="problem-title">Votre probl\xE8me n'est pas le <span>volume de prospects.</span> C'est la qualit\xE9 du syst\xE8me derri\xE8re.</h2>
            <p class="section-lead" style="margin-top:20px">Plus de comptes ne veut pas dire plus d'opportunit\xE9s. L'enjeu est d'identifier ceux qui correspondent r\xE9ellement \xE0 votre march\xE9 et de donner \xE0 vos commerciaux les donn\xE9es pour les travailler.</p>
          </div>
          <div class="problem-cards">
            <article class="problem-card"><span class="num">1</span><div><h3>Des listes mal cibl\xE9es</h3><p>Des comptes qui ne correspondent pas \xE0 ce que votre \xE9quipe vend r\xE9ellement.</p></div></article>
            <article class="problem-card"><span class="num">2</span><div><h3>Des donn\xE9es incompl\xE8tes ou obsol\xE8tes</h3><p>Des contacts \xE0 re-v\xE9rifier avant chaque prise de contact.</p></div></article>
            <article class="problem-card"><span class="num">3</span><div><h3>Du temps perdu \xE0 chercher</h3><p>Des commerciaux qui recherchent des comptes au lieu de vendre.</p></div></article>
            <article class="problem-card"><span class="num">4</span><div><h3>Des outils d\xE9connect\xE9s</h3><p>Une prospection difficile \xE0 industrialiser proprement.</p></div></article>
          </div>
        </div>
      </div>
    </section>

    <section class="section engine-section" id="methode" aria-labelledby="engine-title">
      <div class="container">
        <div class="compact-head">
          <p class="kicker">Le Scalensy Engine</p>
          <h2 class="section-title" id="engine-title">De votre ICP aux comptes pr\xEAts \xE0 prospecter.</h2>
          <p class="section-lead">Du ciblage \xE0 l'activation, Scalensy construit le syst\xE8me. Vous choisissez ensuite jusqu'o\xF9 nous l'op\xE9rons.</p>
        </div>
        <div class="engine-steps">
          <div><strong>Cibler</strong><span>Identifier les entreprises correspondant \xE0 votre ICP.</span></div>
          <div><strong>Qualifier</strong><span>\xC9valuer leur fit et \xE9tablir les comptes \xE0 travailler en priorit\xE9.</span></div>
          <div><strong>Enrichir</strong><span>Identifier les d\xE9cideurs et r\xE9cup\xE9rer / v\xE9rifier les donn\xE9es utiles.</span></div>
          <div><strong>Activer</strong><span>Transmettre les comptes prioritaires vers le CRM et les canaux de prospection.</span></div>
        </div>
      </div>
    </section>

    <section class="section" id="output" aria-labelledby="out-title">
      <div class="container">
        <div class="compact-head">
          <p class="kicker">De l'ICP au compte prioritaire</p>
          <h2 class="section-title" id="out-title">Du fit aux comptes prioritaires.</h2>
          <p class="section-lead">Scalensy combine les crit\xE8res de votre ICP avec les donn\xE9es et signaux pertinents pour faire remonter les comptes \xE0 travailler en priorit\xE9. D\xE9monstration ci-contre, donn\xE9es fictives.</p>
        </div>
        <div class="fitout-grid">
          <div class="fitout-left">
            <div class="fit-col"><h3>ICP Fit</h3><ul><li>Industrie</li><li>Taille d'entreprise</li><li>Zone g\xE9ographique</li><li>Mod\xE8le \xE9conomique</li><li>Offre</li></ul></div>
            <div class="fit-op" aria-hidden="true">+</div>
            <div class="fit-col"><h3>Donn\xE9es &amp; signaux</h3><ul><li>Recrutement</li><li>Croissance</li><li>Expansion</li><li>Changements commerciaux</li></ul><p class="fit-note">Selon les donn\xE9es disponibles.</p></div>
          </div>
          <div class="fit-op" aria-hidden="true">\u2192</div>
          <div class="outcard" role="img" aria-label="Exemple fictif de fiche compte produite par le syst\xE8me Scalensy">
            <div class="outcard-head"><strong>Northstar Systems</strong><span class="outcard-fit">ICP Fit 92/100</span></div>
            <div class="outcard-rows">
              <div class="outcard-row"><span class="k">Employ\xE9s</span><span class="v">34</span></div>
              <div class="outcard-row"><span class="k">Persona cible</span><span class="v">Head of Sales</span></div>
              <div class="outcard-row"><span class="k">Signal</span><span class="v">Recrute des Account Executives</span></div>
              <div class="outcard-row"><span class="k">Contact</span><span class="v">Alex Martin</span></div>
              <div class="outcard-row"><span class="k">Email</span><span class="v ok">V\xE9rifi\xE9</span></div>
              <div class="outcard-row"><span class="k">T\xE9l\xE9phone</span><span class="v ok">Disponible</span></div>
              <div class="outcard-row"><span class="k">Confiance data</span><span class="v ok">\xC9lev\xE9e</span></div>
            </div>
            <div class="outcard-priority"><span>Priorit\xE9 outbound</span><strong>HAUTE</strong></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section offers offers-compact" id="services" aria-labelledby="services-title">
      <div class="container">
        <div class="compact-head"><p class="kicker">Les offres</p><h2 class="section-title" id="services-title">Vous choisissez jusqu'o\xF9 d\xE9l\xE9guer.</h2><p class="section-lead">Un m\xEAme moteur, trois niveaux de d\xE9l\xE9gation.</p></div>
        <div class="offer-grid">
          <article class="offer-card">
            <span class="level-tag">Niveau 1 \xB7 Data</span><h3>Data cibl\xE9e</h3>
            <p class="offer-pos">Vous prospectez. Nous pr\xE9parons les comptes.</p>
            <p class="offer-desc">Des comptes cibl\xE9s, qualifi\xE9s, enrichis et prioris\xE9s, pr\xEAts \xE0 \xEAtre travaill\xE9s par votre \xE9quipe.</p>
            <div class="offer-price">Sur devis</div>
            <ul class="offer-list"><li>Traduction de l'ICP en crit\xE8res.</li><li>Recherche des comptes et des d\xE9cideurs.</li><li>Qualification, enrichissement et v\xE9rification.</li><li>Priorisation.</li></ul>
            <a class="button" href="#reservation" data-track="cta_diagnostic" data-offer="data">Discuter de vos besoins <span aria-hidden="true">\u2192</span></a>
          </article>
          <article class="offer-card">
            <span class="level-tag">Niveau 2 \xB7 Setup</span><h3>Outbound Setup</h3>
            <p class="offer-pos">Nous construisons le syst\xE8me. Vous l'op\xE9rez.</p>
            <p class="offer-desc">Scalensy construit et lance votre dispositif de prospection, puis le transmet \xE0 votre \xE9quipe.</p>
            <div class="offer-price">990 \u20AC HT <small>+ outils</small></div>
            <ul class="offer-list"><li>Ciblage, infrastructure et s\xE9quences.</li><li>Lancement des premi\xE8res campagnes.</li><li>Documentation et transfert \xE0 votre \xE9quipe.</li></ul>
            <a class="button" href="#reservation" data-track="cta_diagnostic" data-offer="setup">Construire mon syst\xE8me <span aria-hidden="true">\u2192</span></a>
          </article>
          <article class="offer-card featured">
            <span class="level-tag">Niveau 3 \xB7 Managed</span><span class="offer-badge">Offre principale</span><h3>Managed Outbound</h3>
            <p class="offer-pos">Nous construisons le syst\xE8me. Nous l'op\xE9rons.</p>
            <p class="offer-desc">Scalensy construit, op\xE8re et optimise votre syst\xE8me de prospection email et LinkedIn pendant 8 semaines.</p>
            <div class="offer-price">1 990 \u20AC HT <small>+ outils</small></div>
            <ul class="offer-list"><li>Ciblage, listes et infrastructure inclus.</li><li>Campagnes et optimisation pendant le pilote.</li><li>Tri des r\xE9ponses et transmission du contexte.</li></ul>
            <div class="offer-commitment">Aucun renouvellement automatique</div>
            <a class="button" href="#reservation" data-track="cta_diagnostic" data-offer="managed">Discuter de cette offre <span aria-hidden="true">\u2192</span></a>
          </article>
        </div>
        <details class="compact-details offer-comparison"><summary>Comparer le p\xE9rim\xE8tre des offres</summary>
          <div class="comparison-scroll" role="region" aria-label="Comparatif des offres" tabindex="0">
            <table><caption>Ce que Scalensy prend en charge</caption><thead><tr><th scope="col">P\xE9rim\xE8tre</th><th scope="col">Data</th><th scope="col">Setup</th><th scope="col">Managed</th></tr></thead>
              <tbody><tr><th scope="row">Ciblage et listes de comptes</th><td>Inclus</td><td>Inclus</td><td>Inclus</td></tr>
              <tr><th scope="row">Qualification, enrichissement et d\xE9cideurs</th><td>Inclus</td><td>Inclus</td><td>Inclus</td></tr>
              <tr><th scope="row">Infrastructure et s\xE9quences</th><td>\u2014</td><td>Inclus</td><td>Inclus</td></tr>
              <tr><th scope="row">Lancement des campagnes</th><td>\u2014</td><td>Inclus</td><td>Inclus</td></tr>
              <tr><th scope="row">Op\xE9ration et optimisation</th><td>\u2014</td><td>Reprise par votre \xE9quipe</td><td>Par Scalensy</td></tr>
              <tr><th scope="row">Tri et transmission des r\xE9ponses</th><td>\u2014</td><td>Par votre \xE9quipe</td><td>Inclus</td></tr>
              <tr><th scope="row">Outils, donn\xE9es et acc\xE8s</th><td>Vous les conservez</td><td>Vous les conservez</td><td>Vous les conservez</td></tr></tbody>
            </table>
          </div>
          <p class="offer-budget-note" style="margin-top:12px">Outils et infrastructure factur\xE9s s\xE9par\xE9ment pour Setup et Managed.</p>
        </details>
      </div>
    </section>

    <section class="section case-section" id="resultats" aria-labelledby="results-title">
      <div class="container">
        <div class="case-head">
          <div><p class="kicker">R\xE9sultats document\xE9s</p><h2 class="section-title" id="results-title">Trois march\xE9s.<br>Trois syst\xE8mes de prospection.</h2></div>
          <p class="section-lead">Cartographier, enrichir, \xE9valuer, segmenter, activer, apprendre. Chaque \xE9tude pr\xE9sente le syst\xE8me construit, ses r\xE9sultats et ce qui reste \xE0 l\u2019\xE9quipe cliente.</p>
        </div>

        <div class="case-grid" style="margin-top:28px">
          <article class="case-card" id="cas-technologie">
            <div class="case-card-head">
              <div class="case-logo"><img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTU0IiBoZWlnaHQ9IjE1IiB2aWV3Qm94PSIwIDAgMTU0IDE1IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8ZyBjbGlwLXBhdGg9InVybCgjY2xpcDBfMTA2OF8yOTMyNikiPgo8cGF0aCBkPSJNNC45ODE5NSAxMy43Nzg5QzMuNDE0OSAxMy4yMDQzIDIuMTkyNyAxMi40MDI2IDEuMzE1NjkgMTEuMzc0MkMwLjQzODMzNSAxMC4zNDYyIDAgOS4xNjYwOSAwIDcuODM0OTlDMCA2LjUwMzkgMC40Mjk0MzEgNS4zMTUyNSAxLjI4ODY0IDQuMjY4MzlDMi4xNDc1IDMuMjIxODYgMy4zNTEyMSAyLjQwMjA0IDQuOTAwNDQgMS44MDkyNkM2LjQ0OTM0IDEuMjE2NDggOC4yMjc2OCAwLjkxOTkyMiAxMC4yMzY1IDAuOTE5OTIyQzExLjMyNTUgMC45MTk5MjIgMTIuMzM4OCAxLjAwNzkzIDEzLjI3NjQgMS4xODMyN0MxNC4yMTQgMS4zNTg5NCAxNS4xNDI4IDEuNTk3NjMgMTYuMDYyMiAxLjkwMDAxTDE2LjMzNDUgNC44NDAyOEMxNS40NzUzIDQuNDA0NjggMTQuNTA0MSA0LjA3Nzk5IDEzLjQyMTMgMy44NjAxOUMxMi4zMzgxIDMuNjQyMzkgMTEuMjU4NCAzLjUzMzQ5IDEwLjE4MTcgMy41MzM0OUM4LjcyOTcxIDMuNTMzNDkgNy40ODkzNiAzLjcyNzMyIDYuNDYwOTkgNC4xMTQyOUM1LjQzMjI3IDQuNTAxNiA0LjY2MTA3IDUuMDI0ODYgNC4xNDY3MSA1LjY4NDA3QzMuNjMyMzYgNi4zNDM2MyAzLjM3NTUyIDcuMDc4ODcgMy4zNzU1MiA3Ljg4OTFDMy4zNzU1MiA4LjY3NTcxIDMuNjQ0NjggOS4zODY2MyA0LjE4MzAxIDEwLjAyMTlDNC43MjEzNCAxMC42NTcxIDUuNTEwNjkgMTEuMTU5MSA2LjU1MTczIDExLjUyODNDNy41OTI0NCAxMS44OTc1IDguODM4NjEgMTIuMDgxNyAxMC4yOTA2IDEyLjA4MTdDMTEuMDI4MiAxMi4wODE3IDExLjczMzMgMTIuMDI3MyAxMi40MDQ5IDExLjkxODRDMTMuMDc2NCAxMS44MDk1IDEzLjg5NTkgMTEuNjI4IDE0Ljg2NDMgMTEuMzczOUwxMy4yMzA5IDEyLjc4OTVWOS4xOTU4OUg5LjA5MjcxVjYuNzQ1NjZIMTYuMTcxMVYxMy42MDYzQzE1LjY5OTIgMTMuODYwNCAxNC45MjE1IDE0LjA5NjMgMTMuODM4NyAxNC4zMTQxQzEyLjc1NTUgMTQuNTMxOSAxMS41OTA5IDE0LjY0MDggMTAuMzQ0NyAxNC42NDA4QzguMzM1ODkgMTQuNjQwOCA2LjU0ODMxIDE0LjM1MzUgNC45ODEyNiAxMy43Nzg1TDQuOTgxOTUgMTMuNzc4OVoiIGZpbGw9ImJsYWNrIi8+CjxwYXRoIGQ9Ik0yMS44ODgxIDEuMTkxNDFIMzUuMDEwNFYzLjY5NjA4SDI0Ljk5MTdWNi40NzNIMzIuOTQxM1Y4Ljk3NzY3SDI0Ljk5MTdWMTEuODYzNUgzNS4wMTA0VjE0LjM2ODJIMjEuODg4MVYxLjE5MTQxWiIgZmlsbD0iYmxhY2siLz4KPHBhdGggZD0iTTM5Ljk0NzQgMS4xOTE0MUg0Mi43Nzg4TDQ5LjMxMjcgOC44MTQzMkg0OC40NDE1TDU0Ljg2NjUgMS4xOTE0MUg1Ny42OTc5VjE0LjM2ODJINTQuNzAzMlYzLjY5NjA4TDU1LjYyODggNC4zNDk0N0w0OC44NzcxIDEyLjM1MzVMNDIuMDcwOSA0LjQwMzkyTDQyLjk0MjEgMy42OTYwOFYxNC4zNjgySDM5Ljk0NzRWMS4xOTE0MVoiIGZpbGw9ImJsYWNrIi8+CjxwYXRoIGQ9Ik02Ny4xMDgyIDE0LjQxNDFDNjYuMjQzMSAxNC4yNjMxIDY1LjQzNTMgMTQuMDQ4NCA2NC42ODUzIDEzLjc3QzYzLjkzNSAxMy40OTE5IDYzLjMyNDEgMTMuMTY0OSA2Mi44NTIyIDEyLjc4OTlMNjIuNTggOS44NDk2MkM2My4xNjA3IDEwLjI2MDkgNjMuODQ3NCAxMC42MzkgNjQuNjM5OCAxMC45ODM4QzY1LjQzMjIgMTEuMzI4NyA2Ni4yNzYgMTEuNjA3MSA2Ny4xNzE5IDExLjgxODdDNjguMDY3NCAxMi4wMzAzIDY4LjkzMjQgMTIuMTM2MiA2OS43NjczIDEyLjEzNjJDNzAuNDkzMyAxMi4xMzYyIDcxLjEzNzQgMTIuMDU3NyA3MS43MDA0IDExLjkwMDJDNzIuMjYzIDExLjc0MyA3Mi42OTg2IDExLjUzMTQgNzMuMDA3MiAxMS4yNjVDNzMuMzE1NyAxMC45OTg5IDczLjQ3MDIgMTAuNzA4NSA3My40NzAyIDEwLjM5MzhDNzMuNDcwMiAxMC4wNzkxIDczLjMwOTYgOS44MjgzOSA3Mi45ODk0IDkuNjQwMzlDNzIuNjY4NSA5LjQ1MzA3IDcyLjA5MDggOS4yNjg0OSA3MS4yNTU5IDkuMDg2OTlDNzAuNDgxMyA4LjkyOTggNjkuNjk1IDguNzg0NjEgNjguODk2NCA4LjY1MTM5QzY3LjYyNTkgOC40MzM2IDY2LjUzMzkgOC4xNjc1MSA2NS42MjA2IDcuODUyOEM2NC43MDY5IDcuNTM4NDMgNjMuOTgwOSA3LjEzNTcxIDYzLjQ0MjYgNi42NDYwMUM2Mi45MDM5IDYuMTU1OTcgNjIuNjM0NyA1LjU1NDI4IDYyLjYzNDcgNC44Mzk5NEM2Mi42MzQ3IDQuMDc3NjQgNjIuOTI3OSAzLjM5NzIgNjMuNTE1MiAyLjc5ODI1QzY0LjEwMTggMi4xOTkzMSA2NC45MDYyIDEuNzM2MzIgNjUuOTI5MSAxLjQwOTk3QzY2Ljk1MTMgMS4wODMyNyA2OC4xMDQgMC45MTk5MjIgNjkuMzg2OCAwLjkxOTkyMkM3MC41NzI0IDAuOTE5OTIyIDcxLjc3MDMgMS4wNTAwNSA3Mi45ODA1IDEuMzEwMzFDNzQuMTkwMyAxLjU3MDU3IDc1LjE3MDQgMS45MTIzNCA3NS45MjA3IDIuMzM1NjFMNzYuMTM4NSA1LjA1ODA4Qzc1LjA2MTUgNC41Mzc5IDczLjk1MTcgNC4xMzU1MiA3Mi44MDc5IDMuODUxMjlDNzEuNjY0NCAzLjU2NzA1IDcwLjU0MTkgMy40MjQ1OSA2OS40NDA5IDMuNDI0NTlDNjguNzk5NSAzLjQyNDU5IDY4LjIwOTUgMy40NzYzIDY3LjY3MTUgMy41NzkwNEM2Ny4xMzMyIDMuNjgxNzcgNjYuNzAzNCAzLjgzNjIyIDY2LjM4MjkgNC4wNDE2OUM2Ni4wNjIgNC4yNDc4NCA2NS45MDE3IDQuNDk1NDMgNjUuOTAxNyA0Ljc4NTgzQzY1LjkwMTcgNS4wNjQyNCA2Ni4wODYzIDUuMjk0MDIgNjYuNDU1NSA1LjQ3NTUyQzY2LjgyNDMgNS42NTcwMiA2Ny40NjI2IDUuODM4NTIgNjguMzcwMSA2LjAyMDAxQzY4LjY4NDUgNi4wODA2MyA2OS4wMjY2IDYuMTQ0MzIgNjkuMzk1NyA2LjIxMDQyQzY5Ljc2NDUgNi4yNzcxOSA3MC4xNjA3IDYuMzQ2NzEgNzAuNTg0NyA2LjQxOTMxQzcxLjk4ODEgNi42NjE0MiA3My4xMjI2IDYuOTI0NzcgNzMuOTg4IDcuMjA4NjZDNzQuODUyNiA3LjQ5MzIzIDc1LjUyNzYgNy44ODAyIDc2LjAxMTUgOC4zNzAyNEM3Ni40OTU0IDguODYwMjkgNzYuNzM3NSA5LjQ5ODYxIDc2LjczNzUgMTAuMjg1MkM3Ni43Mzc1IDExLjIyOSA3Ni4zOTg1IDEyLjAzMDcgNzUuNzIxMSAxMi42ODk5Qzc1LjA0MzQgMTMuMzQ5NSA3NC4xNjAyIDEzLjgzOTUgNzMuMDcxMiAxNC4xNkM3MS45ODIyIDE0LjQ4MDYgNzAuODI2NSAxNC42NDA4IDY5LjYwNDYgMTQuNjQwOEM2OC44MDYgMTQuNjQwOCA2Ny45NzM5IDE0LjU2NTEgNjcuMTA4OCAxNC40MTM4TDY3LjEwODIgMTQuNDE0MVoiIGZpbGw9ImJsYWNrIi8+CjxwYXRoIGQ9Ik04NS42NjY1IDMuNzUwNTNINzkuNzg2VjEuMTkxNDFIOTQuNjUwN1YzLjc1MDUzSDg4Ljc3MDJWMTQuMzY4Mkg4NS42NjY1VjMuNzUwNTNaIiBmaWxsPSJibGFjayIvPgo8cGF0aCBkPSJNMTAxLjU3NCAxMy43NjA3QzEwMC4xMjggMTMuMTc0MSA5OC45NzkgMTIuMzU3IDk4LjEyNTkgMTEuMzEwNUM5Ny4yNzI5IDEwLjI2NCA5Ni44NDY2IDkuMDg3MzMgOTYuODQ2NiA3Ljc4MDU1Qzk2Ljg0NjYgNi40NzM3NiA5Ny4yNzMyIDUuMjk3MSA5OC4xMjU5IDQuMjUwMjRDOTguOTc5IDMuMjAzNzEgMTAwLjEyOSAyLjM4Njk3IDEwMS41NzQgMS44MDAwMkMxMDMuMDIgMS4yMTM0IDEwNC42MDIgMC45MTk5MjIgMTA2LjMyIDAuOTE5OTIyQzEwOC4wMzggMC45MTk5MjIgMTA5LjYyMSAxLjIxMzQgMTExLjA2NiAxLjgwMDAyQzExMi41MTIgMi4zODY5NyAxMTMuNjYyIDMuMjAzNzEgMTE0LjUxNSA0LjI1MDI0QzExNS4zNjggNS4yOTcxIDExNS43OTQgNi40NzM0MiAxMTUuNzk0IDcuNzgwNTVDMTE1Ljc5NCA5LjA4NzY3IDExNS4zNjggMTAuMjY0IDExNC41MTUgMTEuMzEwNUMxMTMuNjYyIDEyLjM1NzQgMTEyLjUxMiAxMy4xNzQxIDExMS4wNjYgMTMuNzYwN0MxMDkuNjIgMTQuMzQ3NyAxMDguMDM4IDE0LjY0MDggMTA2LjMyIDE0LjY0MDhDMTA0LjYwMyAxNC42NDA4IDEwMy4wMiAxNC4zNDc3IDEwMS41NzQgMTMuNzYwN1pNMTA5LjUzMyAxMS41MDA5QzExMC40NTMgMTEuMTEzOSAxMTEuMTY0IDEwLjU5MzQgMTExLjY2NiA5Ljk0MDAzQzExMi4xNjggOS4yODY2NCAxMTIuNDE5IDguNTY2ODEgMTEyLjQxOSA3Ljc4MDJDMTEyLjQxOSA2Ljk5MzYgMTEyLjE2OCA2LjI3Mzc3IDExMS42NjYgNS42MjAzOEMxMTEuMTY0IDQuOTY2OTggMTEwLjQ1MyA0LjQ0NjggMTA5LjUzMyA0LjA1OTQ5QzEwOC42MTMgMy42NzI1MyAxMDcuNTQzIDMuNDc4NyAxMDYuMzIxIDMuNDc4N0MxMDUuMDk5IDMuNDc4NyAxMDQuMDI4IDMuNjcyMTggMTAzLjEwOCA0LjA1OTQ5QzEwMi4xODggNC40NDY4IDEwMS40NzcgNC45NjY5OCAxMDAuOTc1IDUuNjIwMzhDMTAwLjQ3MyA2LjI3Mzc3IDEwMC4yMjIgNi45OTM5NCAxMDAuMjIyIDcuNzgwMkMxMDAuMjIyIDguNTY2NDcgMTAwLjQ3MyA5LjI4NjY0IDEwMC45NzUgOS45NDAwM0MxMDEuNDc3IDEwLjU5MzQgMTAyLjE4OCAxMS4xMTM5IDEwMy4xMDggMTEuNTAwOUMxMDQuMDI4IDExLjg4ODIgMTA1LjA5OSAxMi4wODE3IDEwNi4zMjEgMTIuMDgxN0MxMDcuNTQzIDEyLjA4MTcgMTA4LjYxMyAxMS44ODg2IDEwOS41MzMgMTEuNTAwOVoiIGZpbGw9ImJsYWNrIi8+CjxwYXRoIGQ9Ik0xMTkuNzE1IDEuMTkxNDFIMTIyLjQzOEwxMzIuNzgzIDExLjEwMTJMMTMyLjA3NSAxMS4yMTAxVjEuMTkxNDFIMTM1LjE3OVYxNC4zNjgySDEzMi40NTZMMTIxLjg5MyA0LjI0MDU3SDEyMi44MTlWMTQuMzY4MkgxMTkuNzE1VjEuMTkxNDFaIiBmaWxsPSJibGFjayIvPgo8cGF0aCBkPSJNMTQwLjg3NyAxLjE5MTQxSDE1NFYzLjY5NjA4SDE0My45ODFWNi40NzNIMTUxLjkzMVY4Ljk3NzY3SDE0My45ODFWMTEuODYzNUgxNTRWMTQuMzY4MkgxNDAuODc3VjEuMTkxNDFaIiBmaWxsPSJibGFjayIvPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzEwNjhfMjkzMjYiPgo8cmVjdCB3aWR0aD0iMTU0IiBoZWlnaHQ9IjEzLjcyMTIiIGZpbGw9IndoaXRlIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIDAuOTE5OTIyKSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo=" alt="" width="154" height="15" aria-hidden="true"></div>
              <div class="case-badges"><span class="case-badge case-badge--saas">B2B technologique</span><span class="case-badge case-badge--verified">Cas document\xE9</span></div>
            </div>
            <h3>Construire le moteur, puis le transmettre.</h3>
            <p class="case-summary">Royaume-Uni. Partir de z\xE9ro, structurer la prospection, puis donner \xE0 l'\xE9quipe interne les moyens de continuer.</p>
            <p class="case-route">Construire \u2192 Op\xE9rer \u2192 Transmettre</p>
            <div class="case-metrics" aria-label="R\xE9sultats du cas services technologiques">
              <div class="case-metric"><strong>+2 000</strong><span>Prospects cartographi\xE9s et qualifi\xE9s</span></div>
              <div class="case-metric"><strong>+5 / sem.</strong><span>Rendez-vous g\xE9n\xE9r\xE9s</span></div>
              <div class="case-metric"><strong>6 mois</strong><span>D'optimisation continue</span></div>
            </div>
            <p class="case-summary case-takeaway">\xC0 la passation : listes qualifi\xE9es, campagnes actives, documentation et m\xE9thode.</p>
            <button class="case-study-link" type="button" data-open-case="case-technologie" aria-haspopup="dialog">Explorer l\u2019\xE9tude <span aria-hidden="true">\u2197</span></button>
          </article>

          <article class="case-card" id="cas-ia-sales">
            <div class="case-card-head">
              <div class="case-logo case-logo--othello"><img src="data:image/jpeg;base64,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" alt="" width="200" height="200" aria-hidden="true"></div>
              <div class="case-badges"><span class="case-badge case-badge--saas">Logiciel B2B</span></div>
            </div>
            <h3>Tester le march\xE9. Trouver ce qui convertit.</h3>
            <p class="case-summary">Logiciel de coaching commercial par IA \xB7 France. D\xE9partager les profils de clients, les d\xE9cideurs et les messages gr\xE2ce \xE0 des tests structur\xE9s.</p>
            <p class="case-route">Tester \u2192 Apprendre \u2192 Scale</p>
            <div class="case-metrics" aria-label="R\xE9sultats du cas de coaching commercial par intelligence artificielle">
              <div class="case-metric"><strong>+4 000</strong><span>Prospects cartographi\xE9s et enrichis</span></div>
              <div class="case-metric"><strong>25 / mois</strong><span>Rendez-vous qualifi\xE9s en moyenne</span></div>
              <div class="case-metric"><strong>4 mois</strong><span>D'ex\xE9cution et d'optimisation</span></div>
            </div>
            <p class="case-summary case-takeaway">\xC0 l\u2019issue : un profil de client id\xE9al plus clair, un guide et un syst\xE8me de prospection op\xE9rationnel.</p>
            <button class="case-study-link" type="button" data-open-case="case-ia-sales" aria-haspopup="dialog">Explorer l\u2019\xE9tude <span aria-hidden="true">\u2197</span></button>
          </article>

          <article class="case-card" id="cas-plateforme">
            <div class="case-card-head">
              <div class="case-logo"><img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTMzIiBoZWlnaHQ9IjI1IiB2aWV3Qm94PSIwIDAgMTMzIDI1IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgoJPHBhdGggZD0iTTMyLjU5MTEgMS43OTg5OUwzMi4xNzI3IDEuNDIyNDZDMzguMTU1NCAxLjk2NjM0IDQyLjU5MDEgNi43MzU3NyA0Mi41OTAxIDEyLjcxODVDNDIuNTkwMSAxOS4yNDUgMzcuNjUzMyAyNC4zNDkyIDMxLjA4NDkgMjQuMzQ5MkMyNC41MTY1IDI0LjM0OTIgMTkuNTc5NyAxOS4yNDUgMTkuNTc5NyAxMi43MTg1QzE5LjU3OTcgNi44MTk0NCAyMy44NDcxIDIuMTMzNjkgMjkuNzA0MyAxLjQ2NDNWMEwzMy41MTE1IDMuNjM5ODJMMjkuNjYyNSA3LjMyMTQ4VjUuMzU1MTRDMjYuMzU3MyA2LjAyNDU0IDIzLjg0NzEgOC45NTMxMyAyMy44NDcxIDEyLjcxODVDMjMuODQ3MSAxNy4xNTMyIDI3LjA2ODYgMjAuNTAwMiAzMS4wODQ5IDIwLjUwMDJDMzUuMTAxMyAyMC41MDAyIDM4LjMyMjcgMTcuMTExNCAzOC4zMjI3IDEyLjY3NjZDMzguMzIyNyA4Ljk5NDk3IDM1LjkzOCA2LjEwODIxIDMyLjcxNjYgNS4zNTUxNEwzNC41MTU2IDMuNjM5ODJMMzIuNTkxMSAxLjc5ODk5WiIgZmlsbD0iI0M2MUE0RSIvPgoJPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yLjA1MDAyIDUuMjI5NjRIMFYxLjc1NzE2SDEwLjE2NjRDMTQuMzUwMSAxLjc1NzE2IDE3LjIzNjkgNC42ODU3NiAxNy4yMzY5IDguOTk0OTdDMTcuMjM2OSAxMy4zMDQyIDE0LjM1MDEgMTYuMzE2NSAxMC4xNjY0IDE2LjMxNjVINi4xMDgyMVYyMy45NzI2SDIuMDUwMDJWNS4yMjk2NFpNOS40MTMzNCAxMi44MDIxQzExLjcxNDQgMTIuODAyMSAxMy4wNTMyIDExLjI5NiAxMy4wNTMyIDguOTk0OTdDMTMuMDUzMiA2LjY5MzkzIDExLjc1NjIgNS4yMjk2NCA5LjQ5NzAxIDUuMjI5NjRINi4xNTAwNVYxMi44MDIxSDkuNDEzMzRaIiBmaWxsPSIjQzYxQTRFIi8+Cgk8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTQ1Ljg1MzQgNS4yMjk2NEg0My44MDM0VjEuNzU3MTZINTMuNzYwNkM1Ny44MTg4IDEuNzU3MTYgNjAuNjYzNyA0LjI2NzM5IDYwLjY2MzcgOC40NTEwOUM2MC42NjM3IDEyLjQ2NzQgNTcuOTAyNSAxNC4wOTkxIDU2Ljk4MjEgMTQuMzA4M1YxNC4zNTAxQzU2Ljk4MjEgMTQuMzUwMSA1Ny42NTE1IDE0LjY0MyA1OC4wNjk4IDE1LjQ3OTdMNjAuMjQ1NCAxOS43NDcxQzYwLjU4MDEgMjAuNDE2NSA2MS4xMjM5IDIwLjQ1ODMgNjEuNzkzMyAyMC40NTgzSDYzLjkyN1YyMy45MzA4SDYwLjAzNjJDNTguMzYyNyAyMy45MzA4IDU3LjY1MTUgMjMuNjc5OCA1Ni45NDAyIDIyLjI1NzNMNTQuMDk1MyAxNi43MzQ4QzUzLjYzNTEgMTUuODU2MiA1My4xNzQ5IDE1LjY4ODkgNTIuMDAzNSAxNS42ODg5SDQ5Ljk1MzVWMjMuOTcyNkg0NS44NTM0VjUuMjI5NjRaTTUzLjIxNjcgMTIuMTc0NkM1NS4yNjY4IDEyLjE3NDYgNTYuNTIxOSAxMC44Nzc2IDU2LjUyMTkgOC42NjAyOEM1Ni41MjE5IDYuNDg0NzUgNTUuMzA4NiA1LjIyOTY0IDUzLjMwMDQgNS4yMjk2NEg0OS45OTUzVjEyLjE3NDZINTMuMjE2N1oiIGZpbGw9IiNDNjFBNEUiLz4KCTxwYXRoIGQ9Ik02My41NTA1IDUuMjI5NjRINjkuMTk4NVYyMy45NzI2SDczLjI5ODVWNS4yMjk2NEg3OS4wNzIxTDc5LjAzMDIgMS43NTcxNkg2My41NTA1VjUuMjI5NjRaIiBmaWxsPSIjQzYxQTRFIi8+Cgk8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTc4LjYxMTggMjAuNTAwMkg3OS4wNzJDNzkuNjE1OSAyMC41MDAyIDc5Ljg2NjkgMjAuMzc0NyA4MC4wMzQzIDE5LjgzMDhMODYuNjQ0NSAxLjc1NzE2SDkwLjkxMTlMOTcuNDgwMyAxOS44MzA4Qzk3LjY0NzcgMjAuMzc0NyA5Ny44OTg3IDIwLjUwMDIgOTguNDQyNiAyMC41MDAySDk4Ljk0NDZWMjMuOTcyNkg5Ni41MTgxQzk0Ljk3MDEgMjMuOTcyNiA5NC4zODQ0IDIzLjU1NDMgOTMuODgyMyAyMi4xNzM2TDkyLjUwMTcgMTguMjgyOEg4NC45NzExTDgzLjY3NDEgMjIuMTczNkM4My4xNzIxIDIzLjU5NjEgODIuNjI4MiAyMy45NzI2IDgxLjA4MDIgMjMuOTcyNkg3OC42MTE4VjIwLjUwMDJaTTkxLjYyMzEgMTQuODk0TDg5LjY5ODYgOS4zMjk2N0M4OS4yODAzIDguMTE2MzkgODguODIwMSA2LjAyNDU0IDg4LjgyMDEgNi4wMjQ1NEg4OC43NzgyQzg4Ljc3ODIgNi4wMjQ1NCA4OC4zMTggOC4xMTYzOSA4Ny44OTk3IDkuMzI5NjdMODUuOTc1MSAxNC44OTRIOTEuNjIzMVoiIGZpbGw9IiNDNjFBNEUiLz4KCTxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMTAwLjM2NyA1LjIyOTY0SDEwMi40NTlWMjEuODM4OUMxMDIuNDU5IDIzLjM0NTEgMTAzLjEyOCAyMy45NzI2IDEwNC41OTMgMjMuOTcyNkgxMTAuMTE1QzExNC4yMTUgMjMuOTcyNiAxMTcuNzcxIDIxLjk2NDUgMTE3Ljc3MSAxNy41Mjk3QzExNy43NzEgMTUuMjcwNSAxMTYuNjQyIDEzLjAxMTMgMTE0LjIxNSAxMi4zMDAxVjEyLjI1ODNDMTE1LjU1NCAxMS41NDcgMTE2Ljg5MyA5Ljk1NzIyIDExNi44OTMgNy40ODg4NEMxMTYuODkzIDMuODA3MTggMTE0LjAwNiAxLjc1NzE2IDEwOS45OSAxLjc1NzE2SDEwMC4zNjdWNS4yMjk2NFpNMTEyLjY2NyA3Ljk5MDg4QzExMi42NjcgOS41ODA2OSAxMTEuNzA1IDEwLjgzNTggMTA5Ljk5IDEwLjgzNThIMTA2LjQ3NVY1LjIyOTY0SDEwOS45MDZDMTExLjc0NyA1LjIyOTY0IDExMi42NjcgNi40MDEwOCAxMTIuNjY3IDcuOTkwODhaTTExMC4zNjYgMjAuNTAwMkgxMDcuMTg3QzEwNi43NjggMjAuNTAwMiAxMDYuNTE3IDIwLjI0OTEgMTA2LjQ3NSAxOS44MzA4VjE0LjA5OTFIMTEwLjM2NkMxMTIuMzMzIDE0LjA5OTEgMTEzLjUwNCAxNS40Mzc5IDExMy41MDQgMTcuMjc4N0MxMTMuNTA0IDE5LjE2MTQgMTEyLjM3NCAyMC41MDAyIDExMC4zNjYgMjAuNTAwMloiIGZpbGw9IiNDNjFBNEUiLz4KCTxwYXRoIGQ9Ik0xMjIuMTIyIDUuOTQwODdDMTIyLjEyMiA1LjUyMjUgMTIxLjg3MSA1LjI3MTQ3IDEyMS40NTMgNS4yNzE0N0gxMjAuMDcyVjEuNzU3MTZIMTI0LjA4OUMxMjUuNTk1IDEuNzU3MTYgMTI2LjIyMiAyLjQyNjU1IDEyNi4yMjIgMy44OTA4NVYxOS44MzA4QzEyNi4yMjIgMjAuMjQ5MSAxMjYuNDczIDIwLjUwMDIgMTI2Ljg5MiAyMC41MDAySDEzM1YyMy45NzI2SDEyNC4yMTRDMTIyLjcwOCAyMy45NzI2IDEyMi4wODEgMjMuMzQ1MSAxMjIuMDgxIDIxLjgzODlMMTIyLjEyMiA1Ljk0MDg3WiIgZmlsbD0iI0M2MUE0RSIvPgo8L3N2Zz4K" alt="" width="133" height="25" aria-hidden="true"></div>
              <div class="case-badges"><span class="case-badge case-badge--saas">Logiciel B2B</span></div>
            </div>
            <h3>Transformer un march\xE9 fragment\xE9 en base activable.</h3>
            <p class="case-summary">Plateforme logicielle \xB7 France et Royaume-Uni. Unifier le march\xE9, hi\xE9rarchiser les comptes et engager les bons d\xE9cideurs.</p>
            <p class="case-route">Cartographier \u2192 Prioriser \u2192 Activer</p>
            <div class="case-metrics" aria-label="R\xE9sultats du cas plateforme logicielle B2B">
              <div class="case-metric"><strong>+6 000</strong><span>Comptes cartographi\xE9s et structur\xE9s</span></div>
              <div class="case-metric"><strong>+6 / sem.</strong><span>Rendez-vous g\xE9n\xE9r\xE9s</span></div>
              <div class="case-metric"><strong>3 mois</strong><span>De mission</span></div>
            </div>
            <p class="case-summary case-takeaway">\xC0 l\u2019issue : un march\xE9 cible (TAM) cartographi\xE9, des d\xE9cideurs enrichis et des campagnes valid\xE9es.</p>
            <button class="case-study-link" type="button" data-open-case="case-plateforme" aria-haspopup="dialog">Explorer l\u2019\xE9tude <span aria-hidden="true">\u2197</span></button>
          </article>
        </div>
        <details class="compact-details metrics-definitions"><summary>Comprendre les indicateurs</summary>
          <dl><div><dt>Prospects et comptes cartographi\xE9s</dt><dd>P\xE9rim\xE8tre identifi\xE9 et structur\xE9. Il ne correspond pas n\xE9cessairement au nombre de contacts activ\xE9s.</dd></div><div><dt>Rendez-vous g\xE9n\xE9r\xE9s</dt><dd>Rendez-vous issus des campagnes. La qualification est pr\xE9cis\xE9e lorsqu'elle figure dans les donn\xE9es du cas.</dd></div><div><dt>R\xE9sultats pass\xE9s</dt><dd>Les rythmes hebdomadaires et mensuels d\xE9crivent les missions pr\xE9sent\xE9es, sans garantir de r\xE9sultats futurs ni permettre d'en d\xE9duire un total.</dd></div></dl>
        </details>

        <dialog class="case-dialog" id="case-technologie" aria-labelledby="case-technologie-title">
          <div class="case-dialog-inner">
            <div class="case-dialog-head"><div><p class="case-dialog-kicker">Services technologiques \xB7 Construire \u2192 Op\xE9rer \u2192 Transmettre</p><h2 id="case-technologie-title">Construire le moteur, puis le transmettre.</h2></div><button class="case-dialog-close" type="button" aria-label="Fermer">\xD7</button></div>
            <p>Sans processus de prospection structur\xE9 et avec trop peu d\u2019opportunit\xE9s, Scalensy a b\xE2ti le moteur de z\xE9ro, l\u2019a optimis\xE9 pendant six mois, puis l\u2019a transmis \xE0 l\u2019\xE9quipe interne.</p>
            <div class="case-metrics" aria-label="R\xE9sultats du cas services technologiques"><div class="case-metric"><strong>+2 000</strong><span>Prospects cartographi\xE9s et qualifi\xE9s</span></div><div class="case-metric"><strong>+5 / sem.</strong><span>Rendez-vous g\xE9n\xE9r\xE9s</span></div><div class="case-metric"><strong>6 mois</strong><span>D'optimisation continue</span></div></div>
            <h3>Un syst\xE8me de ciblage, pas une liste brute</h3><p>PME et entreprises mid-market au Royaume-Uni, de 50 \xE0 500 employ\xE9s, ciblant principalement les directeurs techniques, DSI et responsables IT.</p>
            <ol class="case-dialog-process case-dialog-process--two-lines"><li>Identifier les comptes</li><li>D\xE9dupliquer et normaliser</li><li>V\xE9rifier les entreprises</li><li>Analyser les sites</li><li>Qualifier l\u2019ICP</li><li>Enrichir les d\xE9cideurs</li><li>Noter / scorer</li><li>Segmenter</li><li>Activer par email + LinkedIn</li></ol>
            <div class="case-dialog-grid"><div class="case-dialog-card"><strong>Ad\xE9quation de l\u2019entreprise</strong><span>Pays, taille, secteur, technologies web / cloud / data, \xE9quipe tech et d\xE9cideurs identifi\xE9s.</span></div><div class="case-dialog-card"><strong>Signaux de changement</strong><span>Recrutements tech, nouveaux d\xE9cideurs ou produits, croissance, lev\xE9e ou expansion.</span></div><div class="case-dialog-card"><strong>Messages segment\xE9s</strong><span>Capacit\xE9 de d\xE9veloppement, modernisation des syst\xE8mes ou lancement d'un produit num\xE9rique.</span></div><div class="case-dialog-card"><strong>Optimisation hebdomadaire</strong><span>Analyser, r\xE9duire les segments faibles, tester des variantes et concentrer le volume sur les approches qui fonctionnent.</span></div></div>
            <details><summary>Voir les crit\xE8res de score et les tests</summary><p><b>Ad\xE9quation :</b> entreprise au Royaume-Uni (+10), 50\u2013500 employ\xE9s (+20), secteur compatible (+10), technologies modernes (+10), d\xE9cideur identifi\xE9 (+10), \xE9quipe tech / digitale (+10).</p><p><b>Signaux de changement :</b> recrutement tech (+20), nouveau directeur technique (+15), nouveau produit num\xE9rique (+15), croissance / lev\xE9e / expansion (+10).</p><p>Tests : objet, angle, appel \xE0 l\u2019action, probl\xE8me cibl\xE9, longueur et s\xE9quence.</p></details>
            <h3>Une m\xE9thode transmise \xE0 l'\xE9quipe</h3><p>Listes qualifi\xE9es, processus document\xE9, apprentissages, campagnes actives et m\xE9thode pour poursuivre la prospection en interne.</p>
            <p class="case-dialog-note">Les chiffres d\xE9crivent cette mission et ne garantissent pas de r\xE9sultats futurs.</p>
          </div>
        </dialog>

        <dialog class="case-dialog" id="case-ia-sales" aria-labelledby="case-ia-sales-title">
          <div class="case-dialog-inner">
            <div class="case-dialog-head"><div><p class="case-dialog-kicker">Logiciel de coaching commercial par IA \xB7 Tester \u2192 Apprendre \u2192 Scale</p><h2 id="case-ia-sales-title">La prospection comme syst\xE8me d'apprentissage commercial.</h2></div><button class="case-dialog-close" type="button" aria-label="Fermer">\xD7</button></div>
            <p>Pour un logiciel B2B qui accompagne les commerciaux pendant leurs appels, il fallait d\xE9partager plusieurs profils de clients, d\xE9cideurs, probl\xE8mes et messages.</p>
            <div class="case-metrics" aria-label="R\xE9sultats du cas de coaching commercial par intelligence artificielle"><div class="case-metric"><strong>+4 000</strong><span>Prospects cartographi\xE9s et enrichis</span></div><div class="case-metric"><strong>25 / mois</strong><span>Rendez-vous qualifi\xE9s en moyenne</span></div><div class="case-metric"><strong>4 mois</strong><span>D'ex\xE9cution et d'optimisation</span></div></div>
            <p>March\xE9 fran\xE7ais, entreprises de 200+ employ\xE9s dans le logiciel et la tech, avec une \xE9quipe commerciale structur\xE9e.<br>D\xE9cideurs cibl\xE9s : Head of Sales, VP Sales, CRO.</p>
            <ol class="case-dialog-process"><li>Cartographier le march\xE9</li><li>Qualifier les comptes</li><li>Enrichir les d\xE9cideurs</li><li>\xC9valuer le fit + les signaux</li><li>Segmenter</li><li>Activer par email + LinkedIn</li><li>Prioriser les appels cibl\xE9s</li><li>Analyser et apprendre</li></ol>
            <div class="case-dialog-grid"><div class="case-dialog-card"><strong>Ad\xE9quation du profil</strong><span>Secteur, taille, \xE9quipe commerciale de 10+, organisation structur\xE9e, vente complexe et d\xE9cideur identifi\xE9.</span></div><div class="case-dialog-card"><strong>Signaux d\u2019activit\xE9 et d\u2019intention</strong><span>Recrutements, nouvelle direction commerciale, croissance, formation, expansion, lev\xE9e et r\xE9actions aux campagnes.</span></div></div>
            <p class="case-dialog-note"><b>Score final : 60 % ad\xE9quation + 40 % signaux d\u2019activit\xE9 et d\u2019intention.</b> Les comptes les mieux not\xE9s sont prioritaires pour les s\xE9quences et les appels cibl\xE9s.</p>
            <details><summary>Voir des exemples de segments et de tests</summary><p><b>\xC9quipe commerciale en croissance :</b> acc\xE9l\xE9rer l\u2019onboarding des nouveaux commerciaux et harmoniser les bonnes pratiques.</p><p><b>Organisation commerciale mature :</b> am\xE9liorer la qualit\xE9 des discovery et des d\xE9mos, mieux g\xE9rer les objections et augmenter la conversion.</p><p><b>Cycles de vente complexes :</b> mieux structurer la d\xE9couverte, la qualification, la gestion des diff\xE9rents interlocuteurs et les prochaines \xE9tapes.</p><p><b>Les campagnes testent diff\xE9rents secteurs, personas, probl\xE9matiques, angles, CTA, offres, objets, longueurs de message et s\xE9quences. Les segments les moins performants sont \xE9cart\xE9s, tandis que les meilleurs sont approfondis et test\xE9s \xE0 nouveau.</b></p></details>
            <h3>Ce qui reste</h3><p>Une base enrichie, un profil de client id\xE9al clarifi\xE9, une segmentation, une m\xE9thode de prospection, des campagnes et un syst\xE8me op\xE9rationnel.</p>
            <p class="case-dialog-note">25 rendez-vous qualifi\xE9s par mois en moyenne sur la mission. Les r\xE9sultats pass\xE9s ne garantissent pas les r\xE9sultats futurs.</p>
          </div>
        </dialog>

        <dialog class="case-dialog" id="case-plateforme" aria-labelledby="case-plateforme-title">
          <div class="case-dialog-inner">
            <div class="case-dialog-head"><div><p class="case-dialog-kicker">Plateforme logicielle B2B \xB7 Cartographier \u2192 Prioriser \u2192 Activer</p><h2 id="case-plateforme-title">Transformer un march\xE9 fragment\xE9 en march\xE9 cible activable.</h2></div><button class="case-dialog-close" type="button" aria-label="Fermer">\xD7</button></div>
            <p>Pour cette plateforme de logiciel B2B, les march\xE9s fran\xE7ais et britannique ont \xE9t\xE9 r\xE9unis dans une base commerciale structur\xE9e et hi\xE9rarchis\xE9e.</p>
            <div class="case-metrics" aria-label="R\xE9sultats du cas plateforme logicielle B2B"><div class="case-metric"><strong>+6 000</strong><span>Comptes cartographi\xE9s et structur\xE9s</span></div><div class="case-metric"><strong>+6 / sem.</strong><span>Rendez-vous g\xE9n\xE9r\xE9s</span></div><div class="case-metric"><strong>3 mois</strong><span>De mission</span></div></div>
            <p><strong>SaaS B2B \xB7 France &amp; Royaume-Uni</strong><br>Cartographier le march\xE9, prioriser les bons comptes et engager les d\xE9cideurs cl\xE9s.</p>
            <ol class="case-dialog-process"><li>Croiser plusieurs sources</li><li>Centraliser les donn\xE9es</li><li>D\xE9dupliquer</li><li>Normaliser</li><li>V\xE9rifier les entreprises</li><li>Filtrer selon l\u2019ICP</li><li>Enrichir les d\xE9cideurs</li><li>Structurer la TAM</li></ol>
            <div class="case-dialog-grid"><div class="case-dialog-card"><strong>Nettoyer et enrichir</strong><span>\xC9liminer les doublons, uniformiser les soci\xE9t\xE9s, v\xE9rifier les sites, exclure les entreprises hors cible et enrichir les d\xE9cideurs.</span></div><div class="case-dialog-card"><strong>Prioriser</strong><span><b>Segmenter les comptes par taille d\u2019entreprise \u2014 PME (50\u2013249), mid-market (250\u2013999) et grands comptes (1 000+) \u2014 puis affiner selon le secteur, la taille de la workforce flexible et les d\xE9cideurs cibl\xE9s.</b></span></div></div>
            <details><summary>Voir les approches par secteur</summary><p><b>Logistique \xB7 Royaume-Uni :</b> direction des op\xE9rations ; entreprises avec 100+ travailleurs ind\xE9pendants. Mieux g\xE9rer des effectifs variables et all\xE9ger la charge op\xE9rationnelle.</p><p><b>Int\xE9rim et recrutement \xB7 Royaume-Uni :</b> responsables des op\xE9rations ou des ressources humaines ; simplifier la gestion des travailleurs temporaires et ind\xE9pendants.</p><p><b>Grands comptes :</b> direction des ressources humaines ; am\xE9liorer la visibilit\xE9 et l\u2019harmonisation de la gestion des travailleurs ind\xE9pendants.</p></details>
            <h3>Activer et transmettre</h3><p><strong>Comptes qualifi\xE9s \u2192 d\xE9cideurs enrichis \u2192 campagnes segment\xE9es \u2192 email + LinkedIn \u2192 engagement \u2192 rendez-vous</strong></p><p>\xC0 l\u2019issue de la mission, le client dispose d\u2019une <strong>TAM propre et structur\xE9e</strong>, de comptes prioris\xE9s, de d\xE9cideurs enrichis et de campagnes valid\xE9es.</p><p><strong>Ce cas repose uniquement sur l\u2019email et LinkedIn, sans calling.</strong></p>
            <p class="case-dialog-note">Plus de 6 000 comptes sont cartographi\xE9s et structur\xE9s ; ce n'est pas le volume de contacts activ\xE9s. Les r\xE9sultats pass\xE9s ne garantissent pas les r\xE9sultats futurs.</p>
          </div>
        </dialog>
      </div>
    </section>

    <section class="section system-section" id="pourquoi" aria-labelledby="why-title">
      <div class="container">
        <div class="compact-head">
          <p class="kicker">Pourquoi Scalensy</p>
          <h2 class="section-title" id="why-title">La data seule ne fait pas un syst\xE8me de prospection.</h2>
          <p class="section-lead">Scalensy combine data, logique commerciale et automatisation pour construire un workflow r\xE9ellement utilisable par votre \xE9quipe.</p>
        </div>
        <div class="sds-grid">
          <div class="sds-item"><span class="tag">Data</span><h3>La bonne information</h3><p>Rechercher, enrichir, nettoyer et structurer les donn\xE9es n\xE9cessaires \xE0 la prospection.</p></div>
          <div class="sds-item"><span class="tag">Sales</span><h3>L'usage commercial</h3><p>Penser aux donn\xE9es comme les commerciaux vont r\xE9ellement les utiliser.</p></div>
          <div class="sds-item"><span class="tag">Systems</span><h3>L'assemblage</h3><p>Connecter les \xE9tapes pour r\xE9duire le travail manuel et industrialiser la prospection.</p></div>
        </div>
        <div class="why-notes">
          <div><strong>Automatisez le r\xE9p\xE9titif.</strong><span>Gardez le jugement humain l\xE0 o\xF9 il compte : r\xE8gles, exceptions, d\xE9cisions importantes.</span></div>
          <div><strong>Construit pour votre \xE9quipe. Pas une bo\xEEte noire.</strong><span>Workflows document\xE9s, donn\xE9es accessibles, infrastructure utilisable et reprise possible en interne.</span></div>
        </div>
      </div>
    </section>

    <section class="section fit fit-compact" id="pour-qui" aria-labelledby="fit-title">
      <div class="container">
        <div class="compact-head"><p class="kicker">Pour qui</p><h2 id="fit-title">Construit pour les \xE9quipes B2B.</h2></div>
        <div class="fit-scenarios">
          <article><h3>ESN sp\xE9cialis\xE9es</h3><p>Structurer une prospection cibl\xE9e sur des expertises pr\xE9cises.</p></article>
          <article><h3>Agences de d\xE9veloppement</h3><p>Ouvrir un canal outbound coh\xE9rent.</p></article>
          <article><h3>SaaS B2B</h3><p>\xC9prouver un march\xE9 avant de recruter.</p></article>
          <article><h3>Entreprises B2B structur\xE9es</h3><p>Am\xE9liorer un dispositif existant.</p></article>
        </div>
        <details class="compact-details fit-conditions"><summary>Les conditions pour que l'accompagnement soit pertinent</summary>
          <p>Votre offre et votre positionnement sont suffisamment d\xE9finis, la valeur d'un client justifie une prospection cibl\xE9e et votre \xE9quipe peut traiter les r\xE9ponses int\xE9ress\xE9es. Un mod\xE8le \xE0 tr\xE8s faible panier ou une offre trop floue demandent d'abord un autre travail. Le pilote permet d'\xE9valuer un canal ; aucun nombre de rendez-vous n'est garanti.</p>
        </details>
      </div>
    </section>

    <section class="section faq-section" id="faq">
      <div class="container faq-grid">
        <div><p class="kicker">Questions fr\xE9quentes</p><h2 class="section-title">Avant de r\xE9server.</h2></div>
        <div class="faq-list">
          <details>
            <summary>Est-ce que Scalensy remplace nos SDR ?</summary>
            <p>Non. Scalensy construit et op\xE8re le syst\xE8me en amont : ciblage, donn\xE9es, listes, campagnes. Votre \xE9quipe commerciale continue de qualifier, vendre et conclure.</p>
          </details>
          <details>
            <summary>Pouvez-vous travailler avec notre CRM actuel ?</summary>
            <p>Oui, lorsque c'est pertinent. Le syst\xE8me peut \xEAtre construit autour de votre stack existant et s'y connecter. Les donn\xE9es et acc\xE8s restent d\xE9tenus par votre entreprise.</p>
          </details>
          <details>
            <summary>Utilisez-vous uniquement l'email ?</summary>
            <p>Non. Selon le syst\xE8me \xE0 construire, nous combinons cold email et LinkedIn.</p>
          </details>
          <details>
            <summary>\xC0 qui appartient l'infrastructure ?</summary>
            <p>\xC0 votre entreprise. Domaines, bo\xEEtes email et comptes outils sont cr\xE9\xE9s ou configur\xE9s en votre nom. Vous en conservez la propri\xE9t\xE9 et l'acc\xE8s, et pouvez reprendre le syst\xE8me en interne selon la prestation.</p>
          </details>
          <details>
            <summary>Quelle diff\xE9rence avec Clay, Apollo ou un autre outil de prospection ?</summary>
            <p>Les outils fournissent des capacit\xE9s. Scalensy construit le syst\xE8me autour de votre processus commercial : logique de ciblage, workflows de recherche, qualification, architecture data, scoring et automatisation. L'outil est un moyen, pas le r\xE9sultat.</p>
          </details>
          <details>
            <summary>Est-ce adapt\xE9 \xE0 une petite \xE9quipe commerciale ?</summary>
            <p>Oui, si l'offre est suffisamment d\xE9finie et que la valeur d'un client justifie une prospection cibl\xE9e. Le pilote de 8 semaines permet d'\xE9valuer le canal avant d'investir davantage.</p>
          </details>
          <details>
            <summary>Peut-on uniquement acheter la data ?</summary>
            <p>Oui. L'offre Data cibl\xE9e fournit des comptes enrichis, qualifi\xE9s et prioris\xE9s, pr\xEAts \xE0 \xEAtre travaill\xE9s par votre \xE9quipe. Pour un besoin sp\xE9cifique, parlez-en lors de l'\xE9change.</p>
          </details>
        </div>
      </div>
    </section>

    <section class="booking" id="reservation">
      <div class="container booking-box">
        <div class="booking-copy">
          <p class="kicker">Parlons de votre projet</p>
          <h2>Votre \xE9quipe commerciale devrait vendre, pas passer ses journ\xE9es \xE0 chercher des donn\xE9es.</h2>
          <p>Voyons o\xF9 votre syst\xE8me de prospection perd du temps et ce qui peut \xEAtre am\xE9lior\xE9.</p>
          <ul class="diagnostic-agenda"><li><strong>Votre cible</strong><span>Les comptes et d\xE9cideurs \xE0 privil\xE9gier.</span></li><li><strong>Vos freins</strong><span>Ce qui limite votre prospection aujourd'hui.</span></li><li><strong>La suite</strong><span>Les prochaines actions et le p\xE9rim\xE8tre utile.</span></li></ul>
          <div class="booking-meta" aria-label="Informations sur le rendez-vous">
            <span>30 minutes</span>
            <span>Sans engagement</span>
          </div>
          <p class="booking-paused" role="status">La prise de rendez-vous en ligne est temporairement suspendue.</p>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container footer-inner">
      <div class="footer-brand"><img src="data:image/png;base64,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QILkUaONYQFsYX6ObdqA0RHFKC/burpgokMsum//7IL97LUWGxwcDcTIo2qrKiIgAiLghIAEyQnGpWfCYAz5uTn28J01tm17Bf7Isb1Y4PoVROd+HkLUBI+6EYiUTHRLZ60cREAE/CQgQfKoXcIQoRuvLbOSghz7JUToP/3tMXv7/U7rRvifbHjcSYw8aixVRQREwDkBCZJzpIvLkOa60qIc231zlX3pG2fsn75zxt450GWj8PrOgUODkgiIgAikO4GscDhM5y6lJBPg6GcHNuK76+ZKe+aFi4ETA3wcNCpKcruoeBEQgcQRkCAljvWsJTHuXAW2m8jKyrY2rDUa40LXWb+hD0VABEQgvQhIkDxqz/FgqJAijVk9ahVVRQREIFEENIeUKNLzKIfzSEoiIAIikKkEGBdaSQREQAREQASSTkCClPQmUAVEQAREQARIQIKk+0AEREAERMALAhIkL5pBlRABERABEZAg6R4QAREQARHwgoAEyYtmUCVEQAREQAQkSLoHREAEREAEvCAgQfKiGVQJERABERABCZLuAREQAREQAS8ISJC8aAZVQgREQAREQIKke0AEREAERMALAhIkL5pBlRABERABEZAg6R4QAREQARHwgoAEyYtmUCVEQAREQAQkSLoHREAEREAEvCAgQfKiGVQJERABERABCZLuAREQAREQAS8ISJC8aAZVQgREQAREQIKke0AEREAERMALAhIkL5pBlRABERABEZAg6R4QAREQARHwgoAEyYtmUCVEQAREQAQkSLoHREAEREAEvCAgQfKiGVQJERABERABCZLuAREQAREQAS8ISJC8aAZVQgREQAREQIKke0AEREAERMALAhIkL5pBlRABERABEZAg6R4QAREQARHwgoAEyYtmUCVEQAREQAQkSLoHREAEREAEvCAgQfKiGVQJERABERABCZLuAREQAREQAS8ISJC8aAZVQgREQAREQIKke0AEREAERMALAhIkL5pBlRABERABEZAg6R4QAREQARHwgoAEyYtmUCVEQAREQAQkSLoHREAEREAEvCAgQfKiGVQJERABERABCZLuAREQAREQAS8ISJC8aAZVQgREQAREQIKke0AEREAERMALAv8/BRE8s2MsQ2YAAAAASUVORK5CYII=" alt=""><span>scalensy</span></div>
      <div class="footer-meta"><span>\xA9 2026 Scalensy</span><span>Syst\xE8mes de prospection B2B \u2022 Data \u2022 Setup \u2022 Managed</span><a href="/mentions-legales">Mentions l\xE9gales</a><a href="/confidentialite">Confidentialit\xE9</a><button type="button" class="audience-settings" data-consent-open>G\xE9rer les cookies</button></div>
    </div>
  </footer>

  <section id="audience-consent" class="audience-consent" role="region" aria-label="Choix des cookies de mesure d\u2019audience" hidden>
    <div><strong>Mesure d\u2019audience</strong><p>Avec votre accord, Google Analytics nous aide \xE0 comprendre les visites du site. Vous pouvez refuser ou changer d\u2019avis \xE0 tout moment. <a href="/confidentialite">En savoir plus</a></p></div>
    <div class="audience-consent-actions"><button type="button" data-consent-value="denied">Refuser</button><button type="button" data-consent-value="granted">Accepter</button></div>
  </section>

  <script>
    const sendEvent = (name, properties = {}) => {
      const payload = JSON.stringify({
        name,
        properties,
        path: window.location.pathname,
        timestamp: new Date().toISOString()
      });

      if (navigator.sendBeacon) {
        navigator.sendBeacon('/__events', new Blob([payload], { type: 'application/json' }));
      } else {
        fetch('/__events', { method: 'POST', headers: { 'content-type': 'application/json' }, body: payload, keepalive: true }).catch(() => {});
      }
    };

    document.querySelectorAll('[data-track]').forEach((element) => {
      element.addEventListener('click', () => {
        sendEvent(element.dataset.track, {
          location: element.dataset.location || '',
          offer: element.dataset.offer || ''
        });
      });
    });
    sendEvent('page_view');
    document.querySelectorAll('.budget-jump').forEach((link) => {
      link.addEventListener('click', () => { document.querySelector('#budget-outils').open = true; });
    });

    let lockedPageScrollY = 0;
    let savedBodyStyles = null;
    const lockPageScroll = () => {
      if (savedBodyStyles) return;
      lockedPageScrollY = window.scrollY;
      const bodyStyle = document.body.style;
      savedBodyStyles = {
        position: bodyStyle.position,
        top: bodyStyle.top,
        left: bodyStyle.left,
        right: bodyStyle.right,
        width: bodyStyle.width,
        paddingRight: bodyStyle.paddingRight
      };
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.classList.add('case-dialog-open');
      bodyStyle.position = 'fixed';
      bodyStyle.top = \`-\${lockedPageScrollY}px\`;
      bodyStyle.left = '0';
      bodyStyle.right = '0';
      bodyStyle.width = '100%';
      if (scrollbarWidth) bodyStyle.paddingRight = \`\${scrollbarWidth}px\`;
    };
    const unlockPageScroll = () => {
      if (!savedBodyStyles) return;
      Object.assign(document.body.style, savedBodyStyles);
      requestAnimationFrame(() => {
        window.scrollTo(0, lockedPageScrollY);
        document.documentElement.classList.remove('case-dialog-open');
        savedBodyStyles = null;
      });
    };

    document.querySelectorAll('[data-open-case]').forEach((button) => {
      const dialog = document.getElementById(button.dataset.openCase);
      const closeButton = dialog.querySelector('.case-dialog-close');
      button.addEventListener('click', () => {
        lockPageScroll();
        dialog.showModal();
      });
      closeButton.addEventListener('click', () => dialog.close());
      dialog.addEventListener('close', unlockPageScroll);
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
      });
    });

    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('#nav-links');
    const closeNavigation = () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const willOpen = !navLinks.classList.contains('is-open');
      navLinks.classList.toggle('is-open', willOpen);
      navToggle.setAttribute('aria-expanded', String(willOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNavigation));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNavigation();
    });

    const revealTargets = document.querySelectorAll('main > section:not(.hero) > .container');
    const revealItemSelector = '.problem-card, .engine-steps > div, .fit-col, .outcard, .offer-card, .extension-card, .case-card, .sds-item, .why-notes > div, .fit-scenarios article, .faq-list > details';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    revealTargets.forEach((target) => {
      target.dataset.reveal = '';
      target.querySelectorAll(revealItemSelector).forEach((item, itemIndex) => {
        item.dataset.revealItem = '';
        item.style.setProperty('--item-delay', \`\${Math.min(65 + itemIndex * 50, 315)}ms\`);
      });
    });

    if (!reducedMotion && 'IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: .08, rootMargin: '0px 0px -6% 0px' });

      revealTargets.forEach((target) => revealObserver.observe(target));
    } else {
      revealTargets.forEach((target) => target.classList.add('is-visible'));
    }

    const siteNav = document.querySelector('.nav');
    let lastScrollPosition = window.scrollY;
    let navFrame = null;

    if (!reducedMotion) {
      window.addEventListener('scroll', () => {
        if (navFrame) return;
        navFrame = requestAnimationFrame(() => {
          const currentScrollPosition = window.scrollY;
          const scrollDelta = currentScrollPosition - lastScrollPosition;

          if (navLinks.classList.contains('is-open')) {
            siteNav.classList.remove('is-hidden');
          } else if (currentScrollPosition < 80) {
            siteNav.classList.remove('is-hidden');
          } else if (scrollDelta > 8 && currentScrollPosition > 140) {
            siteNav.classList.add('is-hidden');
          } else if (scrollDelta < -8) {
            siteNav.classList.remove('is-hidden');
          }

          if (Math.abs(scrollDelta) > 8) lastScrollPosition = currentScrollPosition;
          navFrame = null;
        });
      }, { passive: true });

      siteNav.addEventListener('focusin', () => siteNav.classList.remove('is-hidden'));
    }
  <\/script>
</body>
</html>
`;
var ROBOTS = "User-agent: *\nAllow: /\nSitemap: https://scalensy.com/sitemap.xml\n";
var SITEMAP = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://scalensy.com/</loc><lastmod>2026-09-21</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url></urlset>';
var worker_default = { async fetch(request) {
  const url = new URL(request.url);
  if (url.pathname === "/__events") {
    if (request.method !== "POST") return new Response(null, { status: 405, headers: { allow: "POST" } });
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > 4096) return new Response(null, { status: 413 });
    try {
      const event = await request.json();
      if (!ALLOWED_EVENTS.has(event.name)) return new Response(null, { status: 400 });
      console.log(JSON.stringify({ source: "scalensy_conversion", event: event.name, path: String(event.path || "").slice(0, 160), location: String(event.properties?.location || "").slice(0, 80), offer: String(event.properties?.offer || "").slice(0, 80), timestamp: String(event.timestamp || "").slice(0, 40) }));
      return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
    } catch {
      return new Response(null, { status: 400 });
    }
  }
  if (url.pathname === "/robots.txt") return new Response(ROBOTS, { headers: { "content-type": "text/plain; charset=utf-8" } });
  if (url.pathname === "/sitemap.xml") return new Response(SITEMAP, { headers: { "content-type": "application/xml; charset=utf-8" } });
  return new Response(HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate" } });
} };
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map
