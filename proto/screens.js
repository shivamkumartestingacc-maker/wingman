/* Single source of truth for every app screen + flow.
   The deck (index.html) and prototype mode (proto/index.html) both render from here,
   so an edit in this file shows up in both places. */
{
const sb = `<div class="stb"><span>9:41</span><i><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor"/><rect x="10" y="2.5" width="3" height="9.5" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg><svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor"/><rect x="23" y="4" width="1.5" height="4" rx=".7" fill="currentColor" opacity=".4"/></svg></i></div>`;

const envImg = 'data:image/jpeg;base64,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';
const advImg = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwMDAgQDAwMEBAQFBgoGBgUFBgwICQcKDgwPDg4MDQ0PERYTDxAVEQ0NExoTFRcYGRkZDxIbHRsYHRYYGRj/2wBDAQQEBAYFBgsGBgsYEA0QGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBj/wAARCADwAPADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwC7JjnFQEVYkBqEg15RzjRRRRjiixQw/epp6cU8+vemkGhARNljSqD604gemKQ9KdyhppppSRmk68UmgGnp71GWAJHenSyJDGWdgPrVFryJGxh2J7jj+dNAWjOEIwDg9advGd3qKoJdo8uVlyT/AAtj8qsROssuc8KaY7WLG4heRinb+ODUL3EcYMjMqjtk1Et7Ac5mH4c4pCsy5ux7mnDjiq8EyyEkMrVPkZzQ0A8DNOC8UimngjFIBMAcYoAzTqKQAKUCkxThxTsAYxTsegoHNPXg0WECjinbaXFPBosMaqfnTwpopwHFFhMGBPpULcVK3Wo2AwaZBCTzR1FLQelBRGRzSE048mmYxQA1s0w571LUbD/aoKI84P3ckDoKq3uoW9lbNLM+B6DnPt9ag1LUo7GAkuoIz1PA968H8d/ERry9kstNkMhXIMhOQPXaO31p2vsaQhzM7rxB8QrS0zmUhweIwf09zXHn4janeXG2COOKP+HcuP1ry3zpJ7jfMTI5984re0yzEpy6Lgcgt0/AVagdcKMUegN4xu7aENI8ZJ7LyPzqpZ/FmWzu5VuI/MGDg5546ZrltXu3tbUIsgZcbSu3AqC08PtfeFtQ1OWWGFItpBbgsT2HrT5V1LdOL6G+/wAV9RluyyQqSx/jckAewFdVonjq+ulBubf5evy9K8H2Mk/ySEnOSTXS6RqeqWq4yJYh+dEoJbCjGO1j6GsPFdhM6pdfJ23EdK6eFxIgaGQMp5DZyDXz2l9JPbkJK4OM4x8wPr71qeGfH15od8tpftmFmwH7Y96zcWjKrh+sT3uNiThhg1KDmsnTdSh1K1W4hk3AjJAPT/GtRTyc0jjZKBmnY4pB0oHSgBaUCmg04UAOUVIAKjBOakBoAevTpTqYM08UAKKevOM00DmngYoExpqNwM8VKRUTckiixJEetMPWpCMGoyM0DEJph6049cUh5oGMA71R1C5WC3fD7cDlvSrU0nlLwMk8AeteN/Ffxo1lA2h6fJ+/kG2Z1P3Qew+tMuEOZ2OP+I3juXUNQk0vTrphAp2u4Od3tXm/LHdhz6kUtw0cWWbBck/hTLd3kbmByo7jitoxsjvjFRVieEuh/wBW5XPXFdPZw6iloJdKRd2MkscmsiJoYlQh5Yn9HHBrYsdWgwUa32nP3ozj9KTaNUircHUri4Vb90BzyykmvTf7OgvfhQzxlS8WE3qASBXnk8Mclws0YwM5JOefqK77wks9xprae0RMEoOF/hyO5HrWU2jaETxS9jEN4wUbgDjcO9a+hTTLcpg5XPKkVreIfC1+urTJHGDknG0YrAtIHsL4CUywsp55xWvNdGTg0z0F3iktd0caZxyuMMv0NcfqbuJn55J6N39/rXRrcwz2wGRMdvyuBhl/xrA1IF5jHId2BkMRg/SpQSOk8C+PpdBvUs7yTfaE4BzzH/iK+hdK1CHUbJLiGVWVhwQa+OXwqbMfOpyG9vQ16d8LfHzadfLo1/L+4lO1HY/dbtSlG2qOStSuuZbn0WDkDNP7VXt5d8Y59+asioOMQA5qRaaB3qRcUAOApcDOaB0pcUAL2pw6UmOKVRxQJijpTgTTelSKKBA3DYqJuBkU9utRmncCM1GTzUpqNhzRYCMk5oNKeaYxwD7Uh2Oc8Xa3HomhzXrY3g7YwT1J4FfK2r3stxqVxezSmWeRz8xOQK9N+K/iX7brP9mQEmGDlsd2PSvKr62eKzEpOSfmIFVBanfh4csbmS06pIXdd7+rUr6lPMAn3V7bRUMsZRFdjlm5rT0XSGvbpd2dpPNdL5Yq7LjGUnZFjSdMvNQmSOCN2J+pGa9e8L/DK9liRruB3JxwBW94A8J2kKxytCoI6M3X8q+gPD2mWsUC4jXpycV59WvrZHrUcMkrs8p0z4WMuN1ouDx8w3ce9d9oPwxtbO2O+NCQMqmOnvxXpllYwYBRFye9dHYWMSxr8uWz3FZx5pGs5RifPWv/AAw23Sy20IEn3gfQ+/tXk3iv4aSz+bMtph0J3KByK+5brS4WiOYwc8H8a5nV/B1rfIzBAkvTcB1+taJNbE88ZaM/PK40y80K+VXRjE/Cydvx9Ki1SIyWvnwgHn5l719K/Eb4cFRIWt1UnPQYVq+cNcsLnS7t7eUOI1OAR/D/APWrWnPm3OatR5dVscnJGWJAU8elQq5hkWaNj8rZ64xTrlwZSGznPUUxcvkdc9TXRbSxxn0v8LvGKeIPDi208gN3bAKwJ529jXpSncoIr5D8B+IX8O+M7e5LMLeRvLmA7qe/4da+sNMuFmtEIcOCMqfUdqxkrHBXp8srovDgVIopo4NPXmpMRRTwBim45xipB0oAT2pQDRjnNSKDTsJiBTipFFIOuKevpRYlkBGaYRUpqJvSkJMZkHtUbdc048U0kd6ZaI2+vHrWZrd8LLR5pSduEJLH+EY61qHGSD0ry74u69/Z3hC4hikAmuT5K/7vfH8qRUFd2PB9V1GTUNaurktuMshb3xmoWZZIdkpJB6+tZksxhKnHUce3vV5t11pQmhPzhTkfStuU9NW2RWFgbnUYYFUn19q9R8NeG0gSOTbyMHpXEaAA9zFOwJYjBPpXtHhyFZbdQAOlY15taHbhaaep2GhRmCKNlyw7knpXpuh3LGJOcZrh9IsGCBMAV3WkWrIRxkVwtNs9JNJWO502XcEdTwRXS2koB5OK5nTodqIR+VdNBCNoJPat6aZy1Wrl5ZMyDPSi5iO3cnSlt4gX5NXngBXj8q3SMG0jgtes7fULZ4bqENkEcivnf4h/DOKd3mggyMdu9fU+qWAYnA5rlb/SEmjZJYwc9c1yzUou6OunJNWZ+dXizwpeaLeMJo2aA8rJjp7GuT3tHJtYkD2r7V+IfgG3vLaYCIMjjDDHI96+PvEukT6J4in024XO1vlI7jsa68PVU9GcWKo8msSrE3GMnI5HFfS/wq8QNqvg6COZ91zbHY47kdj+VfMUMm2VUfv3r074U68NP8VmxdiqXQAXB6MK0mjzqy5on00vKjFSLx1qrbS5Qbu4zkVZDDPWs0eeSd6UdaQAnmnAUWGOxmnrTQCakUcUyWGKcowc0oFKBzQSV6RvumnEd6YzfLUgiJgc81GRxTmJPOahZ8nbtPHU0FFW+uRFC4HJx+NfOnxi1V7nxHFZb8pCg+UHoa9y1++FrDPcSHEUCmRh64Gcfyr5T8S6g+qeIbm7mmyzvnCj8quCuzpw8dbmFqEoaYjGMD9Kdp9+1uvrg5FQX3DbTwe9VYzjArqUdDfmtI7Wy1CFZYzCNpbt/SvU/DvifTNH0oXmoXKxIP4erH6CvArS5aO5i5JAOMV6R4b8O2urxrd6xOWH8MWcACuWvTS1Z34WpJ/Ce0aT8YvCBcI960WTgMyEAfjXrfhjxhoWpxq1tqNvKpAPyuM/lXzTJ8OfD89qZLGYxN1HrWFLper+HNQWW2viADw68VzWi9mdv72OrPvG01C3GCjrg981vW+oK0Qwwr5F8EePdQjRYbu98zP9417noXiVbq2XbMGY++azc3F2Zp7K6uenxal5YJ3CpG8W2FmALuZI8+rAVwWo6m62DFXPTt3rxjxxqM+oO0H2yVexweg9KpVifYXPbfFXxo8G6RE5bUUllHAii+ZmPpXnh/aH0aW4502YJnryTj8BxXjul6F4Zivkn1Vw5U8K79frXqmgat4ItF8mysrEEjBIAJqZV49So4WSOztfEPh3xrprXGlXcUrAfvIujpn1FfKP7RHh0abrFrqkUeFZjEx/UV9E3ej6LeXP9p6GVstRjG9JYuN3+yQOorgvjto7a18JZdSaErJb4kYDsR1qqE0ppojEQfI4s+SXYIFc+vUVe0zUGsdVhuYyweKQSBgazwPMHlMcfj+VOlwuE+VV/vAHmvTcbni3Ps/wnq0ereGba5XkOowc5rowFZewPtXjnwM1cXvhVrQN88D7Sc17FGMHFc1rOx581Z2JFU9DUgHNNp4PFBItOWkxxSjigljx6U5etRjNSpgjNAiu1RScCpWqM89aVgKzYHJ55qpc3AiiZs5P0rQdQQQBiuY8SaitppUjhx5jOUQY6ep/DmixSPOvin4n+w+HHsI3Tz7g/OM8hc5/wr5zmmfzy6k56811/jvWmvtXkUbtoPyktkkdia4ssgYffxj+L1ropR6s7orljoRzCRv3jK2CeM0wLtTPf0p5b+6M5qR0Cqiknfn7tbitdj9PhL3atjIBrr21iWysQI5Np6Y9Kk8HaGl5eRrIOGPNdTqvw9aZv9GVnjDZZgOlcVWpFysz1MPSlGPumFa+NJ9LskvDpst6pON88hCt+ArrbDxb4Y8XWcVl/Yl1aX7RtI0unPJL5QH/AD0RhgjvkZ/CtPTvCuh3Ggf2XqNiXU4A2NsKn1zXo/w28J+FvCVzLc6NpUz3c6eU880u9gp6heMCsnKlbzN1SxF99DxyS1vdKmWTKyQk5S5hOUkHr7H2Ne5fC64l1HZE5zj3q9qvw/0m10i5ey0xbdrli7Izlsk98dBVn4baUdO8Q+WqcADPtXNUanodkE0ei63pc0WmEqDjbnH4V4N4pga0jmurmTyI843t/Ie9fWmr2Uc9tB8owyY/GvMfGfgNr+0WeWwivYl+6oyGQ1nycsh06t0fJzfFKHwt4lFjDoEMCZBe7vYPObGM52dTnjv3rYh8Wa/4j8LTeKdS8LadcWTTsm+xT7PLEBjBUdxz612/iDwR4c1TU4m13wxLJLCNokWRkLD0OK7bSvD2lXfhm10Oxs3t7OH7sEQGPx7/AI11OdJRtbUw9lW5+bm0OE+HWt3OrNst/tLqjYHmKQQPT3r07xzov2n4R6xBKv3rVyBjPbNdn4f8G6dp1jGRbKjgdduCaTxrbx/8IXqUQXg2zjH/AAE1zJK90a1ZOS5WfmpNbMNQjiXPzsFyeKo3JK3Lxls7GK9c9K7Oz0me/wBWMcEEknlF5Hx/Ci5JJ/KuHky075I6k17NN3Pn6kbHt/7Pt2Y9Yu4N/wB+MHb+Jr6QQngjmvmD4COF8T3Yxz5A/wDQq+m4WLRqcdRWE/iOKsveLOeKevPXpUa+9Sr1qTIf2oooAyaCWh4AApwGBSBT607bQIrkZ70wg5oLHBqMuc9aVwCQ4UmvMPiBdOZBbbl2hGJx79f616TNJ8hFeOfEW8CTXL5KsYWGB3BzQjWnqz5+1SY6jrcsoYIHY4BH3V7foKoTW6hxt3c9gOamnSZiZCyqpHHIBpkIMR3dTz+Fdaeh226DrW1QXBeQHbENxA5/CqIlMl95jnOWzWwhEdlI5Iy69fw4rBHyynnkGqjqKWjR7B4FK5U5GccV9AeC7WxuU8u5jB9c818z+CL8JLEWPHQ19GeELqHMbhsA4PWvKxEXdn0WEkpQVj0qLwDoVwwl+w27E85K81v2Xhuz06ICCOOMD+4oFRaNep5SgNmt15laInIAx1rnSN5JpnLa3LHFCcnIX1qp4NhVtYa46b2rG8Yau8OoLZwoZHc5wK0fBmog3QDLtINEe4pLSyPbrtxLp9uB0WorcLJmJwCp6ioYHMtir87ccEiq4uzb3a71wCeDmt5S2ZxxjpZF2TwzZTSb3gRwOcMgNWI9Is4EylrGmPRQKvWWoRSxgd/SmahcxhCAe3rW1ly3uQnK9mYtwUEmBjg9q4nx/dLbeDr9ycZhYD8Rj+tdRPcJvyD09a81+J2oRyaItmzHbNIqNj06n+VculzqcdDwW78Mf8If8FfE2vOsSXF1GttGxHPznoPwzXzXNaEzl0T5SMc9iK98+M3jb+0L3TPCVtJiztVEssK8fMeF3f7WM8e9eXXMMAiXagxuYA9+3+Fd9CTSuzy8TaUrLodH8Gla18bbXJXzISPQZz0r6csX3Wyk5zXzr8OkgXxRbyBidmQAfQgH+dfQ9gQYyMEZY8Ghu7PLxKs0X1GTUoGDUSjmnA+tI5SXOactRqeakHAoEx4PNSLUS8mpVxQIzWaoXfaelWHQZNV3XigCvOSYmOSMjtXjPxPRFivEIY/IMEY/D6V7VKny5NeT/ErTS7SODtEvQn+LA4H5ikjaivePna5tDFeyI4IXd+dMiiYh8j7rfpWvqtvu1OU543dR0zgVSUsFkjbhlXdn2roi7o9C1iO5UGwMYGTgEH2rCmz5mT1IrdVfMhIVsOvIHrWRcIAxJwCe2a1gZ1e5v+GLgpgZ6GvbPCOvBBGjOePevBfDzkXLR575FegaZdSQSqyk1x146s9LB1uVI+pvD2uqyIC9djHqqmA5I/E189+HdYumiGxjxXaWniCRtiu/HSvOlFrY9fnUtWc/498ZNoHxAW4uVb7O8R8t8ZAauc0H40Wp14xr5kTFuPMTAP0Nekaxolh4j0/y7q3WTI7jNcGfgM2o6kG0+WSAj5htrSm4ONpGNTmveJ7Zp/xstxoSq0Tuqpk7Vyfw9TXT+B/Fdz4/09p7fT57VYm+Y3CbT9K5n4V/DS3sLWSPWo/tUsZwHkHSvZ7e0tNKs/JsreOFB2RcUKN9ehEpxWi3MA3dxpd0Y5DxnikuNc8xPvfrVfxKHuLZ3i++oyK8/XU7tiUZHDA4IrNyktEbU0pLmOwutVVcsW5rwf46+OZvDemWMsEYkuLh3EQbopAGG/DNekwG7vJvn3BQe9fNv7TF553jbS9KR/ltrUuyg9GZv8BWuHhzS1McXUcY6Hi1zqV1favLe3U7STytveQnkmtC2vGkheMsSeOfxrHRdpwy4PtVi3OMk5+lemzx79T0v4dtJN4kUqcFBtIr6SshmNT2xmvn34Q2XmazNcN82NuPxr6FtOI9mBxXO9zjxL1RcVjT/vHFRoR0NSAgHimcY9Rg1IOe9MRsingc0CZIuM4FSAYNQjINSAmgRTcHkVGRmpWYVCW4oBEMmAhJ4INcN8QrLz9DEwBJjOQB/n3rt5yNv17VzviPbJpkkcij+6B74PNJlwfvJnyvqrRx3UiOuT1wvbtWHcXJ3Fw2Gxj8PSt3xEptdfngYKuJGHqPeuUuozDKwJyc9e1dFJaHpyelyRboiQlQR/Sq8zhnYnn1qNSwamsc1ulYxburF3SZhb6rGS3ynjNekWnzxKy9a8oBKMGU4IOa9E8N6mlxbJlucYNc+Ijszpwk76M9X8KX0SJ5cq4OMUut69c6JKbm0s5LqDOSEGSv4VlaQ64BBIPrXQQwiU5wDkc5rz5aM9ZNuNjFg+Od7GVittH2Ff4nDE/lW7YfHLVI5xN9oktpB2EOFP1yKzruGSy/eW0EYIOcla3fD3inT0Pl6rpto7MefPTI/MU7QeyO3DRUla+puQfHXX8Lcaffn3RIM7j7gCtnTP2k9ZF0ttrXh64lQ8ebFEyk/hiqsXibQ7eUra6dZuc5VUUgD8M10mjz3OpzC6nhijUcqoUcVLajub1qMLXsjpdP8bP4iIJ0u8s4SfvXKbC34VoXFtaKN0aDcevFUGQkK/JbualE3zZY9BXOpczucTVlZCyGG1tmbhcDJzXxF8TNcg8SfEzXNTjcNEkvkxk88Jxx+NfRPxm+IkPhTwXciCYfbrlTDAg9SOW/AV8aQ3kpiuFd9xfkk9SetejhaTtzHm4yqrqJpHZNLEqgEnAOO9N2bJsDOAcdKg0uT97ExGTu4rXkg2tyOd46+9dEtHY5Y6q57J8G7XYsrOBkc9Pavao12ba8i+Ea7Y5lznaFBFev56GsEcGJ1mPzzTwc81GCCelSDHamcxKpPpUwPGcc1CpxT93FAmSg85qVcVApB61OvIoEUG6EVGQKc7AE5NRFySdooBDJmCrknvXJeLrgR2kcxJSMMeT1bj09K6mb5l2dya4T4h3Cx6GEJ2uXIGO5/wD1UFwWp86+MSp11GXB8zLk57k965q/ywBYlscZPp0q7rt213rk0pxtJ2qFPRe36VnyMzx/MeCOa6YKx3raxS74OB7miQEZX0OKkK7mGBgYpsgypY+ta3M2iDFX9K1F9Puw4yUJ+YVQJzxRTaurMSk4u6PZNA15JI0beCD716Lol3DcOuOv1r5s0nUZbOQbDlO616LoHioRSIRIQB1Brzq1G2x69DEJrU+i9P8AD1rqKgsgOa3bf4RaNfkecmAe2a4Hwh44tiIw8i7uwJr17SPF1o6ArMoPoa4WmmejFqSuhln8FdDtXE0MbEjuW5ro4fDlrpsOyNDhRViy8VQSEp5iKKz9c8V2lvER5ynHvSkkxXk9xb0W9vb9cE+9cVrXiFbO3kWANJNglUTqcVhat4zudY1D+z9JBlbOCw6L9a3tJ8LlLB5rhjLPIvzuw/Qe1TflWo99D4p8ceJ9T8WeLrq61FmwjFIoieIwD0+tcohKye3Q11nxE0p9B+JesaaykL9oMiHGODyK5R8BiRXvUmuVW2PnqyfO7mjpZxOoBHDA811V1GDGSo53A81xthJsuM5+8OK6s3QlslK8ggZ9jWVRam1J3Vj2r4Ty/wCh3DMwGWA6V66hJIz6V4F8L9VCXz2ZkCu4+UHo3tXuVhc7rdPMGCR1rDqcGJVpl4daeCM4xTVwfmHSpQo9KZzD1pTTVNSdqBMFbFTKfmBqJQKlHAoJZQYBjnuKidioORg04tjINRO5PB9aBkTyKikFuTXkXxWvS1tAv3UjDyZJ5zjGa9Vu3KDYGC7+p9q8O+LV8ZdQ8iFcRrANxzgdaDehG8jxCX/npnknrT1hEi5yNqgnP0qWdB/Z2QvPWprdGbTjGEAJPJ+orpTsjuauzPhty8hA5GcCobldq44B6Vv29uEjM20ZUcLjgVg3RbcCT1qo6siSsUycmkpTSVqYk9u2DWlDIV5Vtp9ayEfa1XIpeKyqRub0paHR2Wu3trjbIeO4NdXp/wAT9VskVTIGA7sOa85VycYq3bWktzKEA4Nc0qcep2QqyXwnqMXxk1+WQJBuz04FdBpWpeJ/FUqrdTvHC33sE81y/hLwiskqPJGCODk17x4Y0KGBECoMj0FclVxj8KO6mptXkzb8FeF4rSND5QzxzjrXompXmk+HvDc+qatdxWlpAm6SWQ4H0+p7CuU1vxl4Z+H2g/2jr94kWR+6tk5lmb0Uf16Cvkz4o/FzW/iTrH+kMbPSYG/0bT42yq/7T/3m9+3asqOHlVd3sTVxEaei3KHxR8Uad42+IFzrGm2X2e2A8qNm+9Io/iPpn0rzW5ULOQvI9K05J+kadfX0rNn+aQtnjNexTjyqx5FWXNqyOJvLlVhnAroLW7zBsVsoxzn3rn1XOfWrFvO0EhAHynqKc43FTlY7rQL+XTdVhvYSQueq/wAJr6Y8Laxa6ro0M8MqsSOhPIPevkrTdQiWbdvCh/lZWPBr17wJrUkcq/2fLHv6vBIcLJ7r6GuSSsx14KcbnvkeMds1IWKkCsPSddt72PD7opl6xuMEf41siRXXdwT6DtQec1YkVuamVgepquhGamQZGaCCXbg8VIFO2o1btUoNAmZbEGoZCMetDnk1GwyMetAzG1u5Ftp810w+WNcKo6mvD/G8EsiXt1Of3phLsM8K3YD8K9r1sJIiW5AYMwyD7V4v8T7tLTzLQNzKSCR39SaS3OrD7nlDkyafgLg7cH61cs5YzCiOFy3A9zVGJiJHjGNrYIH9KRz5V6m0gAEYFdXkdr01NrJS1cNg5jzj3rmJ/nldNmCvbPSunlZWELrjDpg4+lczPiO+cdmPOadPcmoimww5FMNSyqA2RnBqI9a2OZhT0Yoc0wdadSY07G3YJb3JCCVFY9mOK7bQdFBnQlkAz3YCvL8txjtUqzzD+JqxnR5tmdNPEcu6Pq7QIdLs4Ea51GzhUDnfMq/1qr4p+OeieGrR7DwusWo3uNpuG5hjP/sx9hXy6Z5n4LcUgPdmz+NYLBx3bN541tWirG9rniTVvE+sy6nq99LdXEnWSQ9B6Adh7Cs0yhFIT86qhi7YXgdzUqDfLwPlFdSSS0OXmb1ZISUiGT8zdagZP3IPTngVK+WbHrwKkZcum0ZXHNMLXKjR7VDD8qmt1jdNxB49DT0T90UbHynJJ9DUMTmGQ7SCwNJglZks0ezLRrgdeTWho2tT2F2rxykAcgZ6VC2DGr4yr8H2NZ06mOU/SotzaMu9j6J8I/EW3vFS1u7dpWUAbkfeT74PNeq6frthOiopZPZxg18RR3U0DB45HRuxVsEfjXXeHfiHrulOluL4JDnJZl3MPxrN0WtjmnTUtj7IFxFsDbgPY1LHcqziNQc15D4S1nUNbhSWDzpEI4kmZsE+oUda9MsGdLdVMqlu5A5rI5HCxtBvmx3qZG4FVI2XHv3qwpFBDMtsHvUbYxUbSComYbsk0rgUNUiUmKQE5DYGPzr5o+Ik1ze6/eMwYiA4x6ZNfSOpuBbs44A5+teJa3pAul19pB84mEhIHUbeP1qo7nTQdjyFptpSTuDiny/vQJFGCpyR7U2+tJIpXDKRtOCPSqxkeJ/lOAQOa61Z6o6nK25uW8wmtMHO5PuimaharcW/2lAN4PzAcVRtrgE7guCeDirAupLeQkEkY4PqPSs7NM0TTRky5yoJ4UAEVCclsYrUuFSdSUAAPQY6Gs4rhsd62T0OeS1EUZBHcUhBB70/BwHHUdRU6xiVQy/jTbDlKwY54p28+mKc0DEZAOR2oR/4WouFmNySKfHE0jYHSnKm9tqjjuassUhiwOp6e9TcpR7jGCwx+WnLtxT0URxYz04zTY0JfLHLn9KeQGbYAcDr/hQWNyoXeeM9PYU+24Rg5yW5I9KQxlzgjvyKkEeOAST60mNDJEeGZSSWRhg1BJGwlyB8p5FXQVb5W6flVC43JPsJzjpmhailoXoX37Y2XOQDx9ar3Cs8jJjoeD/Sn2JKSeYx9lFGC8pJJPOcdqS0Y90UpUAb5VwOlCcYOORV0xiRSOBimJAHUZxke1XcnlO08C+MV0GQxXSTyxMcrskI2/gDXv8A4X+IPhrVUijGoxW8548ud9pz+PWvlKKNkc4cj2q7HcttCvj04rCVO5M6KkfbsEocB1IYNyCDkGriPk89K+QfDXjvxL4bnUWGoTGAdbeZt8Z/A9Pwr3rwH8T7PxZcDTbu3FlqGMqgfKSY9D6+1ZODRyVKEo6nUN1xTNhPNSFSOe1cD48+JNl4WVrGzCXWplf9X/DF7t/hStfYzjFydkaHjbxTpHhTQWuNTk3vJlYoEI3yH29vevCdQ+KMclzcNp2k+WtwnluJ33fjxXM+INY1PX9Vk1DV7qS4mfjLHhR6AdhXOzxlH5Hf1rohSXU6lS5Vdmz9sW/Ek0gXc5OR0GazvKUtyeAcYqGCQhioIANTBytyQ/IPfFVy8r0N+a6QqxeTeGMn5SRz0xV5iiEqcEY5qpcSCSUOeCOCPWmGQndtbK7Rzim02hppaEzoEXA5GetVZVVudoye/pVmOTMBBXIx1qN1PmHIwfSlHTQGrkERCyYcdeDnvU/lGKXcn3W7DtTfLUtggcinqrKow5HseaoSROFUuGAHNRS28TngEH2p6s47KfoaN/YqV+hzQOwxEWMAKpJ/SkEeG3EZbt7U9iSflU4/2j/hShCT8xwP9mgBMhBgdT3pyoxwD8oHPuakRVVcqMe9L0BpFCBVAwoFKFz3xQDQffpQNDHCqpPpWcWJmyegOK0Jz+6Jqgi5LUIiW5ZYgDIOCo49zRExKEE8jqaiYcYp8A3DONpbke4pj8i2ihImJ70qRhUUNRlVdR1PYE05v9aSTk+5qRiHYATwAO9Jbguxlfp2qGQ72EY53HJNTA/KMfdFMC0smW5NbGjalcaZqlvf2rlJoHDofcViIMqGq3C+G9PepsFj/9k=';

const ico = {
  menu:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2a1a5e" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>`,
  bell:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2a1a5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>`,
  video:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="3"/><path d="m16 10 6-3v10l-6-3z"/></svg>`,
  mail:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg>`,
  quiz:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5v.01"/></svg>`,
  heart:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`,
  home:c=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></svg>`,
  user:c=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>`,
  wave:c=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V3.5a1.5 1.5 0 0 1 3 0V10M14 10V5a1.5 1.5 0 0 1 3 0v8M17 9a1.5 1.5 0 0 1 3 0v5a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-2.5-4a1.5 1.5 0 0 1 2.4-1.8L8 14"/></svg>`,
  play:`<svg width="10" height="12" viewBox="0 0 10 12"><path d="M1 1l8 5-8 5z" fill="#3b2283"/></svg>`
};
const wave = [6,10,14,8,16,12,18,9,13,7,15,11,17,8,12,6,10,14,9,5,11,8].map(h=>`<i style="height:${h}px"></i>`).join('');

/* Current Wingmann Home, recreated from the live app screenshot.
   data-pin numbers line up with the annotations on deck slide 7. */
const homeNow = `
${sb}
<div class="body">
  <div class="top"><span class="ic">${ico.menu}</span><b>Wingmann</b><span class="ic">${ico.bell}</span></div>
  <div class="hi">Good afternoon, Shivam</div>
  <div class="steps" data-pin="8"><h4>Before your first match</h4>
    <div class="srow">
      <div class="st on"><u>${ico.video('#fff')}</u>Know Yourself</div>
      <div class="st"><u>${ico.mail('#9a93ad')}</u>Letter</div>
      <div class="st"><u>${ico.quiz('#9a93ad')}</u>Quiz &amp; vibe</div>
      <div class="st"><u>${ico.heart('#9a93ad')}</u>First picks</div>
    </div>
  </div>
  <div class="hcard">
    <small data-pin="8">Step 1 of 4</small>
    <h3><span data-pin="1">Know Yourself</span></h3>
    <p><span data-pin="3">We'd love to meet you first.</span></p>
    <p style="margin-top:6px"><span data-pin="4">Start with a 30-minute video session</span> with your <span data-pin="2">Wingmate</span>.</p>
    <div class="aud" data-pin="5">
      <span class="av"><img src="${advImg}" alt="" style="width:100%;height:100%;object-fit:cover;display:block"></span>
      <div class="apill"><span class="pl">${ico.play}</span><div><em>Hear from them</em></div><div class="wave">${wave}</div><time>0:46</time></div>
    </div>
    <div class="pay"><b data-pin="6" class="pl-l">₹299</b><button>Choose a time</button></div>
  </div>
  <a class="lnk"><span data-pin="7">What is a Know Yourself Session?</span></a>
  <nav class="nav">
    <span class="on">${ico.home('#4b2fa6')}Home</span>
    <span>${ico.heart('#9a93ad')}Matches</span>
    <span class="mid"><u>${ico.mail('#fff')}</u></span>
    <span>${ico.wave('#9a93ad')}My Waves</span>
    <span>${ico.user('#9a93ad')}Profile</span>
  </nav>
</div>`;


const dots = [0,1,2,3].map(i=>`<span class="hn-st${i===0?' on':''}"><i></i><i></i><i></i><i></i><i></i><i></i>${i===0?'':''}</span>`).join('');
const tick = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5b3cc4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>`;
const shield = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2f7a52" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>`;
/* ---------- Proposed flow screens (designed) ---------- */
const back = `<span class="ic">${'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2a1a5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>'}</span>`;
const lock = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#a39cb5" stroke-width="2.6" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;
const cup = `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#7a4a10" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3"/></svg>`;
const tile = svg => `<span class="pg-t">${svg}</span>`;
const prog = (cur=0) => {
  const ic=[null,'ic-letter.png','ic-match.png','ic-date.png'],lb=['Onboarding','Letter drafting','Matching','Date'],at=1+Math.min(2,Math.max(0,cur-1));
  const ob='<svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true"><rect x="6" y="5" width="20" height="24" rx="4" fill="#eef6fb" stroke="#7e9fc0" stroke-width="1.6"/><rect x="11" y="2.5" width="10" height="6" rx="2.4" fill="#a9c6e2"/><path d="M10.5 15h11M10.5 19.5h6" stroke="#bcd4ea" stroke-width="2" stroke-linecap="round"/><circle cx="23" cy="24" r="6" fill="#86a8cc"/><path d="M20 24l2.2 2.2 4-4.2" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return `<div class="hn-card sp pgb">
    <b class="pgb-t">You are just a few steps away from your date</b>
    <div class="pgb-trk"><i class="pgb-f" style="width:${(at+.5)*25+8}%"></i>${lb.map((l,n)=>`<span class="pgb-n ${n<at?'done':n===at?'cur':'todo'}">${ic[n]?`<img src="${AP}${ic[n]}" alt="">`:ob}</span>`).join('')}</div>
    <div class="pgb-l">${lb.map((l,n)=>`<small class="${n===at?'cur':n<at?'done':''}">${l}</small>`).join('')}</div>
  </div>`};


const progOld = (cur=0) => {
  const st=[['ic-letter.png','Letter drafting'],['ic-match.png','Matching'],['ic-date.png','Date']],at=Math.min(2,Math.max(0,cur-1));
  return `<div class="hn-card sp sp3">
    <div class="sp-h"><b>You are just a few steps away from your date</b></div>
    <div class="sp-g">${st.map(([i,l],n)=>`<div class="sp-c${n===at?' next':''}"><span class="sp-i"><img src="${AP}${i}" alt=""></span><b>${l}</b></div>`).join('')}</div>
  </div>`};

const progFirst = (cur=0) => {
  const st=[[`<img src="${advImg}" alt="">`,'Your call'],[`<img src="${envImg}" alt="" class="ct">`,'Letter'],[ico.heart('#8a7fb0').replace(/16/g,'22'),'Match'],[cup.replace(/30/g,'24'),'First date']];
  return `<div class="hn-card sp">
    <div class="sp-h"><b>A few steps to your first date</b></div>
    <div class="sp-g">${st.map(([i,l],n)=>`<div class="sp-c${n===cur?' on':''}${n===3?' gold':''}"><span class="sp-i">${i}</span><b>${l}</b></div>`).join('')}</div>
  </div>`};

const onb = `
${sb}
<div class="body">
  <div class="ob-top">${back}<div class="ob-bar"><i class="on"></i><i></i><i></i><i></i></div><small>1/4</small></div>
  <h2 class="xl">What are you looking for?</h2>
  <p class="sub">Your Wingmate reads this before your call.</p>
  <div class="ob-opts">
    <span class="sel"><b>A long-term partner</b>${tick}</span>
    <span><b>Marriage, in a year or two</b></span>
    <span><b>Someone to grow with</b></span>
    <span><b>Not sure yet</b></span>
  </div>
  <div class="foot"><button class="hbtn">Continue</button></div>
</div>`;

/* ---------- Onboarding ---------- */
const owBack=`<span class="ic">${back}</span>`;
const owTop=(n)=>`<div class="ob-top">${back}<div class="ob-bar">${[1,2,3,4].map(i=>`<i${i<=n?' class="on"':''}></i>`).join('')}</div><small>${n}/4</small></div>`;
const heartP=(c='#7a52e0')=>`<svg viewBox="0 0 24 24"><defs><linearGradient id="lhg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a7bf0"/><stop offset="1" stop-color="#5b3cc4"/></linearGradient></defs><path d="M12 21s-8-5.2-8-11.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8C20 15.8 12 21 12 21z" fill="${c==='g'?'url(#lhg)':c}"/></svg>`;
const lcard=(cls,who,sty='')=>`<div class="lc ${cls}" style="${sty}"><b>${who}</b><i></i><i></i><i></i><i></i></div>`;
const owWelcome=`${sb}
<div class="wl">
  <div class="wl-st">
    ${lcard('s1 ck','About Karan')}${lcard('s2 cm','About Meera')}${lcard('s3 ck','Dear you,')}
    ${lcard('pl ck','About Karan')}${lcard('pr cm','About Meera')}
    <div class="lh">${heartP('g')}</div>
    <span class="lw a">${heartP()}love</span><span class="lw b">${heartP()}love</span><span class="lw c">${heartP()}love</span>
  </div>
  <div class="wl-lg">Wingmann</div>
  <div class="wl-tx"><h2>Meet through a letter, not a photo</h2><p>A relationship expert helps you write it. Then you meet in real life.</p></div>
  <div class="wl-bt"><button class="ow-go">Continue with phone number</button><div class="alt"><button><svg viewBox="0 0 24 24"><path d="M21.6 12.2c0-.7-.1-1.3-.2-1.9H12v3.7h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" fill="#4285F4"/><path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 .9-3.4.9-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z" fill="#34A853"/><path d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3.1a10 10 0 0 0 0 9z" fill="#FBBC05"/><path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.8 9.400 6 12 6z" fill="#EA4335"/></svg>Google</button><button><svg viewBox="0 0 24 24"><path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.600-2.800-1.800-3.400-1.800-1.400-.1-2.800.9-3.500.9s-1.900-.8-3.100-.8c-1.600 0-3.100.9-3.900 2.400-1.700 2.900-.4 7.200 1.200 9.600.8 1.200 1.700 2.500 3 2.400 1.200 0 1.700-.8 3.100-.8s1.800.8 3.100.8 2.100-1.200 2.900-2.300c.9-1.300 1.300-2.600 1.300-2.700 0 0-2.500-1-2.500-3.800zM14.100 5.600c.6-.8 1.100-1.900.9-3-.9 0-2.100.6-2.700 1.400-.6.700-1.100 1.800-1 2.900 1.100.1 2.200-.6 2.800-1.300z" fill="#000"/></svg>Apple</button></div><p class="ow-t">By continuing you accept the <u>Terms</u> and <u>Privacy Policy</u></p></div>
</div>`;
const owWelcome2=`${sb}
<div class="wd"><div class="wd-g" style="background:radial-gradient(closest-side,#7a52e0,#4b2c9e 55%,transparent);animation-delay:-0.2s"></div><div class="wd-g" style="background:radial-gradient(closest-side,#d0468f,#6a2bb8 55%,transparent);animation-delay:3.0s"></div><div class="wd-g" style="background:radial-gradient(closest-side,#3d6af0,#5b3cc4 55%,transparent);animation-delay:6.2s"></div><div class="wd-g" style="background:radial-gradient(closest-side,#e0794a,#b2467d 55%,transparent);animation-delay:9.4s"></div><div class="wd-g" style="background:radial-gradient(closest-side,#34a6a0,#4b2c9e 55%,transparent);animation-delay:12.6s"></div><div class="wd-dots"><i style="--d:0.0s"></i><i style="--d:3.2s"></i><i style="--d:6.4s"></i><i style="--d:9.600000000000001s"></i><i style="--d:12.8s"></i></div><div class="wd-t"><span><span class="w" style="animation-delay:0.00s">Dating</span> <span class="w" style="animation-delay:0.07s">apps</span> <span class="w" style="animation-delay:0.14s">made</span> <span class="w" style="animation-delay:0.21s">us</span> <span class="w" style="animation-delay:0.28s">judge</span> <span class="w" style="animation-delay:0.35s">people</span> <span class="w" style="animation-delay:0.42s">by</span> <span class="w" style="animation-delay:0.49s">their</span> <b class="w" style="animation-delay:0.56s">📸</b> <b class="w" style="animation-delay:0.63s">photos</b> </span><span><span class="w" style="animation-delay:3.20s">Wingmann</span> <span class="w" style="animation-delay:3.27s">is</span> <span class="w" style="animation-delay:3.34s">different.</span> <span class="w" style="animation-delay:3.41s">It</span> <span class="w" style="animation-delay:3.48s">starts</span> <span class="w" style="animation-delay:3.55s">with</span> <span class="w" style="animation-delay:3.62s">a</span> <b class="w" style="animation-delay:3.69s">📞</b> <b class="w" style="animation-delay:3.76s">30</b> <b class="w" style="animation-delay:3.83s">minute</b> <b class="w" style="animation-delay:3.90s">call</b> <span class="w" style="animation-delay:3.97s">with</span> <span class="w" style="animation-delay:4.04s">a</span> <b class="w" style="animation-delay:4.11s">Wingmate.</b> </span><span><span class="w" style="animation-delay:6.40s">Your</span> <span class="w" style="animation-delay:6.47s">Wingmate</span> <span class="w" style="animation-delay:6.54s">helps</span> <span class="w" style="animation-delay:6.61s">you</span> <span class="w" style="animation-delay:6.68s">write</span> <span class="w" style="animation-delay:6.75s">a</span> <b class="w" style="animation-delay:6.82s">✉️</b> <b class="w" style="animation-delay:6.89s">letter</b> <span class="w" style="animation-delay:6.96s">in</span> <span class="w" style="animation-delay:7.03s">your</span> <span class="w" style="animation-delay:7.10s">own</span> <span class="w" style="animation-delay:7.17s">words.</span> <b class="w" style="animation-delay:7.24s">That</b> <b class="w" style="animation-delay:7.31s">is</b> <b class="w" style="animation-delay:7.38s">your</b> <b class="w" style="animation-delay:7.45s">profile.</b> </span><span><span class="w" style="animation-delay:9.60s">Matches</span> <span class="w" style="animation-delay:9.67s">arrive</span> <b class="w" style="animation-delay:9.74s">letter</b> <b class="w" style="animation-delay:9.81s">to</b> <b class="w" style="animation-delay:9.88s">letter</b> <span class="w" style="animation-delay:9.95s">at</span> <b class="w" style="animation-delay:10.02s">🕛</b> <b class="w" style="animation-delay:10.09s">12:00</b> <b class="w" style="animation-delay:10.16s">PM.</b> <span class="w" style="animation-delay:10.23s">No</span> <span class="w" style="animation-delay:10.30s">swiping.</span> </span><span><span class="w" style="animation-delay:12.80s">Chat</span> <span class="w" style="animation-delay:12.87s">for</span> <b class="w" style="animation-delay:12.94s">2</b> <b class="w" style="animation-delay:13.01s">days</b> <span class="w" style="animation-delay:13.08s">and</span> <span class="w" style="animation-delay:13.15s">then</span> <span class="w" style="animation-delay:13.22s">meet</span> <span class="w" style="animation-delay:13.29s">for</span> <span class="w" style="animation-delay:13.36s">a</span> <b class="w" style="animation-delay:13.43s">☕</b> <b class="w" style="animation-delay:13.50s">real</b> <b class="w" style="animation-delay:13.57s">date.</b> </span></div><button class="wd-n">Next</button></div>`;
const owPhone=`${sb}${owTop(1)}
<div class="ow-b"><h2 class="ow-h">What is your number?</h2><p class="ow-s">We will send a one-time code. Nothing else, ever.</p>
<div class="ow-f on" style="margin-top:28px"><span class="cc">+91</span><div><small>Phone number</small><b>98765 43210<i class="cr"></i></b></div></div>
<p class="ow-note">Your number is never shown to anyone you match with.</p>
<button class="ow-go">Send code</button></div><div class="ow-kp"><span>1</span><span>2<small>ABC</small></span><span>3<small>DEF</small></span><span>4<small>GHI</small></span><span>5<small>JKL</small></span><span>6<small>MNO</small></span><span>7<small>PQRS</small></span><span>8<small>TUV</small></span><span>9<small>WXYZ</small></span><span></span><span>0</span><span>⌫</span></div>`;
const owOtp=`${sb}${owTop(1)}
<div class="ow-b"><h2 class="ow-h">Enter the code</h2><p class="ow-s">Sent to +91 98765 43210. <b style="color:#5b3cc4;font-weight:600">Change</b></p>
<div class="ow-otp"><span>4</span><span>8</span><span>2</span><span>9</span><span class="on"><i class="cr" style="display:inline-block;width:2px;height:24px;background:#5b3cc4;animation:owCr 1s steps(1) infinite"></i></span><span></span></div>
<div class="ow-rs"><span>Resend code in 0:24</span><u>Use a call instead</u></div>
<button class="ow-go">Verify</button></div><div class="ow-kp"><span>1</span><span>2<small>ABC</small></span><span>3<small>DEF</small></span><span>4<small>GHI</small></span><span>5<small>JKL</small></span><span>6<small>MNO</small></span><span>7<small>PQRS</small></span><span>8<small>TUV</small></span><span>9<small>WXYZ</small></span><span></span><span>0</span><span>⌫</span></div>`;
const owAbout=`${sb}${owTop(2)}
<div class="ow-b"><h2 class="ow-h">Tell us about you</h2><p class="ow-s">Your Wingmate will use this to prepare for your call.</p>
<div class="ow-stack">
<div class="ow-f"><div><small>First name</small><b>Shivam</b></div></div>
<div><div class="ow-dob"><div class="ow-f"><div><small>Day</small><b>14</b></div></div><div class="ow-f"><div><small>Month</small><b>03</b></div></div><div class="ow-f"><div><small>Year</small><b>1996</b></div></div></div><p class="ow-note" style="margin-top:8px">You must be 18 or older.</p></div>
<div class="ow-f"><div style="flex:1"><small>City</small><b>Pune</b></div><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b3cc4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg></div>
<p class="ow-note" style="margin-top:-2px">We match people who can meet in person.</p>
</div>
<button class="ow-go">Continue</button></div>`;
const owIntent=`${sb}${owTop(3)}
<div class="ow-b"><h2 class="ow-h">What are you looking for?</h2><p class="ow-s">Your Wingmate reads this before your call.</p>
<div class="ob-opts" style="padding:24px 0 0"><span class="sel"><b>A long-term partner</b>${tick}</span><span><b>Marriage, in a year or two</b></span><span><b>Someone to grow with</b></span><span><b>Not sure yet</b></span></div>
<button class="ow-go">Continue</button></div>`;
const owSelfie=`${sb}${owTop(4)}
<div class="ow-b"><h2 class="ow-h">One quick selfie</h2><p class="ow-s">Only to confirm you are real. No one will ever see it. Wingmann is about who you are, not how you look.</p>
<div class="ow-ring"><svg width="120" height="130" viewBox="0 0 120 130" fill="none" stroke="#8d72e8" stroke-width="3" stroke-linecap="round"><circle cx="60" cy="46" r="26"/><path d="M14 126c4-30 24-40 46-40s42 10 46 40"/></svg><em>Face the light, look straight</em></div>
<button class="ow-go">Take selfie</button></div>`;

const story = `
${sb}
<div class="body">
  <div class="sy-seg"><i class="d"></i><i class="on"></i><i></i><i></i></div>
  <div class="sy-who"><span class="sy-av">M<span>K</span></span><div><b>Meera &amp; Karan</b><small>Pune · Illustrative</small></div><span class="sy-x">✕</span></div>
  <div class="sy-ltr">
    <img src="${envImg}" alt="">
    <small>From Meera's letter</small>
    <p>Warm, direct, slow to trust. Wants someone who stays calm in a disagreement.</p>
  </div>
  <h2 class="sy-q">"Karan read it and said, that's exactly me."</h2>
  <div class="sy-chips"><span>Matched in 9 days</span><span>Together 8 months</span></div>
  <div class="foot"><small class="sy-tap">Tap to see how they met</small><button class="hbtn lt">Get my letter</button></div>
</div>`;

const AP=(typeof location!=='undefined'&&location.pathname.includes('/proto/'))?'lt/':'proto/lt/';
const STO=[
 {a:'Meera',q:'Met my soulmate here!',b:'Karan',c:'Pune',cap:'Matched on the first letter',t1:'Meera is warm and direct, and slow to trust. She plans Sundays around family and wants someone who stays calm in a disagreement.',t2:'Karan is steady and funny. He says what he means, cooks on Sundays and wants a home that feels easy.',end:'Together 8 months.'},
 {a:'Aditi',q:'I got best person & best relationship till date!',b:'Rohan',c:'Bengaluru',cap:'From a letter to coffee',t1:'Aditi is curious and driven. She needs someone who cheers for her work and is happy to travel without a plan.',t2:'Rohan is patient and ambitious. He likes slow mornings, long walks and a partner with big plans.',end:'Together 5 months.'},
 {a:'Neha',q:'We both wanted family first. It just worked.',b:'Vikram',c:'Jaipur',cap:'Same values, first try',t1:'Neha values stability. She wants a family soon and a partner who shows up, every time.',t2:'Vikram is calm and dependable. He is ready to settle down and wants someone who knows what she wants.',end:'Together 10 months.'}];
const lt=(n,k,t,tags)=>`<div class="lt-c"><div class="lt-w"><span class="lt-a">${n[0]}</span><div><b>${n}'s letter</b><small>${k}</small></div></div><p>${t}</p><div class="lt-t">${tags.map(x=>`<span>${x}</span>`).join('')}</div></div>`;
const letters = `
${sb}
<div class="body">
  <div class="pg-top">${back}<b>Sample letters</b><span></span></div>
  <p class="sub c" style="margin-top:6px">What your Wingmate writes after the call.<br><em class="lt-il">Illustrative samples</em></p>
  <div class="lt-row">
    ${lt('Meera','Pune · 29','Warm, direct, slow to trust. She wants someone who stays calm in a disagreement and still laughs at 11 PM.',['Calm','Direct','Family-minded'])}
    ${lt('Karan','Mumbai · 31','Steady and funny. He says what he means, cooks on Sundays and wants a home that feels easy.',['Steady','Funny','Homebody'])}
    ${lt('Aditi','Delhi · 28','Curious and ambitious. She needs someone who cheers for her work and travels without a plan.',['Curious','Driven','Spontaneous'])}
  </div>
  <div class="lt-dots"><i class="on"></i><i></i><i></i></div>
  <div class="foot"><button class="hbtn">Write mine · ₹299</button></div>
</div>`;

const DATE=['dinner.jpg'];
const stamp=(f,k=0)=>`<div class="stp" style="--k:${k}"><img src="${AP}${f}" alt=""></div>`;
const jStory=(x,i)=>`<div class="jr">
  <div class="jr-who"><div class="jx-dots">${[0,1,2].map(n=>`<i${n===i?' class="on"':''}></i>`).join('')}</div><b>${x.a} &amp; ${x.b}</b><small>${x.c} · illustrative</small></div>
  <div class="jr-in">
    <div class="jl jl1"><div class="jp"><small>A LETTER</small><h4>About ${x.a}</h4><p>${x.t1}</p><em>Her Wingmate</em><i class="jst">♥</i></div></div>
    <div class="jn jn1"><svg viewBox="0 0 60 40" width="54" height="36"><path d="M4 6c14 2 30 10 40 26" fill="none" stroke="#ffd9a8" stroke-width="2" stroke-linecap="round"/><path d="M36 30l9 4 1-10" fill="none" stroke="#ffd9a8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Her Wingmate wrote this after one 30-min call</span></div>
    <div class="jn jn2"><span>Matched with his letter at 12:00 PM</span><svg viewBox="0 0 60 40" width="54" height="36"><path d="M56 6C42 8 26 16 16 32" fill="none" stroke="#ffd9a8" stroke-width="2" stroke-linecap="round"/><path d="M24 30l-9 4-1-10" fill="none" stroke="#ffd9a8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <div class="jl jl2"><div class="jp"><small>A LETTER</small><h4>About ${x.b}</h4><p>${x.t2}</p><em>His Wingmate</em><i class="jst">♥</i></div></div>
    <h3 class="jt">They started chatting.</h3>
    ${stamp('phones.jpg')}
    <h3 class="jt">Two days later, a date was fixed.</h3>
    <div class="jdates">${DATE.map((f,k)=>stamp(f,k)).join('')}</div>
    <h3 class="jt big">${x.end}</h3>
  </div>
</div>`;
const ENV_G=`<defs><linearGradient id="ev1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4eddb"/><stop offset="1" stop-color="#e5dac0"/></linearGradient><linearGradient id="ev2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a99d7d"/><stop offset="1" stop-color="#8d8265"/></linearGradient></defs>`;
const ENV_B=`<rect y="90" width="360" height="210" rx="8" fill="url(#ev2)"/><path class="fo" d="M0 90Q0 86 6 83L174 6q6-3 12 0L354 83q6 3 6 7z" fill="#e8dec5" stroke="#d6caa9" stroke-width="1.5"/>`;
const ENV_F=`<path d="M0 90L180 196L360 90V292Q360 300 352 300H8Q0 300 0 292Z" fill="url(#ev1)"/><path d="M0 300L130 190M360 300L230 190" stroke="#d6caa9" stroke-width="2" fill="none"/><path class="fc" d="M0 90H360L194 198Q180 206 166 198Z" fill="#f7f1e1" stroke="#dcd1b4" stroke-width="1.5" stroke-linejoin="round"/>`;
const envSvg=(mid='')=>`<svg viewBox="0 0 360 300" aria-hidden="true">${ENV_G}${ENV_B}${mid}${ENV_F}</svg>`;
const envBack=`<svg class="jx-back" viewBox="0 0 360 300" aria-hidden="true">${ENV_G}${ENV_B}</svg>`;
const envFront=`<div class="jx-env"><svg viewBox="0 0 360 300" aria-hidden="true">${ENV_G}${ENV_F}</svg><button class="hbtn jx-b2" data-go="wingmate">Get my letter drafted</button></div>`;
const journeyOv = `
<div class="body jx">
  <span class="jx-bk" data-go="home-new">‹</span><span class="jx-x" data-go="home-new">✕</span>
  ${envBack}
  <div class="jx-row">${STO.map(jStory).join('')}</div>
  ${envFront}
</div>`;

const wingmate = `
${sb}
<div class="body">
  <div class="wm-dim">${prog(0)}</div>
  <div class="sheet">
    <i class="grab"></i>
    <div class="wm-hd"><img src="${advImg}" alt=""><div><b>Your Wingmate</b><small>Relationship expert · human behaviour &amp; emotion</small></div></div>
    <ol class="wm-steps">
      <li><i>1</i><div><b>You talk, they listen</b><small>30 min · on video · no wrong answers</small></div></li>
      <li><i>2</i><div><b>They write your letter</b><small>In your words, not a bio</small></div></li>
      <li><i>3</i><div><b>Matches arrive at 12:00 PM</b><small>Each one sent with your letter</small></div></li>
    </ol>
    <p class="wm-fit">Not the right fit yet? You get personal pointers and can reapply in 90 days.</p>
    <button class="hbtn">Pick a time</button>
  </div>
</div>`;

const days = [['Today','12'],['Fri','13'],['Sat','14'],['Sun','15'],['Mon','16']];
const slot = `
${sb}
<div class="body">
  <div class="pg-top">${back}<b>Pick a time</b><span></span></div>
  <div class="sl-days">${days.map(([d,n],i)=>`<span class="${i===2?'on':''}${i===0?' off':''}"><small>${d}</small><b>${n}</b></span>`).join('')}</div>
  <div class="sl-g"><small>Morning</small><div><span>10:00</span><span class="off">11:30</span><span>12:00</span></div></div>
  <div class="sl-g"><small>Evening</small><div><span>5:00</span><span class="on">6:30</span><span>8:00</span></div></div>
  <div class="sl-note">${tick}<span>Nothing is charged yet</span></div>
  <div class="foot"><button class="hbtn">Hold Sat, 6:30 PM</button></div>
</div>`;

const pay = `
${sb}
<div class="body">
  <div class="pg-top">${back}<b>Confirm</b><span></span></div>
  <div class="hn-card py-s">
    <img src="${advImg}" alt="">
    <div><b>Your call with your Wingmate</b><small>Sat, 14 Dec · 6:30 PM · 30 min</small></div>
  </div>
  <div class="hn-card py-i">
    <small>Included</small>
    <ul class="hn-get">
      <li>${tick}<span>Your letter</span></li>
      <li>${tick}<span>Matches at 12:00 PM</span></li>
      <li>${tick}<span>Lifetime access</span></li>
    </ul>
    <div class="py-t"><span>One time</span><b>₹299</b></div>
  </div>
  <div class="hn-ref py-r">${shield} Call doesn't happen? Full refund.</div>
  <div class="foot"><small class="py-h">Slot held for 10:00</small><button class="hbtn">Pay ₹299 with UPI</button></div>
</div>`;

const booked = `
${sb}
<div class="body">
  <div class="bk-ok"><span><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg></span></div>
  <h2 class="xl c">You're booked.</h2>
  <p class="sub c">See you Saturday.</p>
  <div class="hn-card bk-d"><img src="${advImg}" alt=""><div><b>Sat, 14 Dec · 6:30 PM</b><small>30 min video · link sent on WhatsApp</small></div></div>
  ${prog(1)}
  <div class="bk-n"><b>Before the call</b><span>Find a quiet spot</span><span>Come as you are</span></div>
  <div class="foot"><button class="hbtn">Add to calendar</button><a class="lk">Back to home</a></div>
</div>`;

const cal = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b2640a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>`;
const homeNew = `
${sb}
<div class="body hm">
  <div class="top" data-pin="8"><span class="ic">${ico.menu}</span><b>Wingmann</b><span class="ic">${ico.bell}</span></div>
  <div class="hm-sc">
    <div class="hm-hi">Good afternoon, Shivam</div>
    <div data-pin="5"><!--pg-->${prog(0)}<!--/pg--></div>
    <div class="hm-d gc">
      <div class="gc-bg"><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>
      <h2 class="gc-t" data-pin="9">Get your<br>letter<br>ready!</h2>
      <!--hero--><img class="gc-ltr" data-pin="1" src="${AP}letter.png" alt=""><img class="gc-pen" src="${AP}pen.png" alt=""><!--/hero-->
      <div class="gc-bt" data-pin="3">
        <div class="gc-p"><b>₹299 <s>₹500</s></b><small>1 time payment</small></div>
        <ul class="gc-l"><li data-pin="2"><svg width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#fff"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#5b3cc4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>30 min video call with expert</li><li data-pin="4"><svg width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#fff"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#5b3cc4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Personalized letter crafted</li><li><svg width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#fff"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#5b3cc4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Compatible matches search</li></ul>
        <button class="gc-go" data-pin="6" data-go="wingmate" aria-label="Get your letter ready"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button>
      </div>
    </div>
    <div class="hm-lt">
      <h3 class="hm-sh">see letters for yourself</h3>
      <div class="hm-row" data-pin="7">${STO.map(x=>`<div class="hm-e" data-go="journey"><div class="hm-env"><svg viewBox="0 0 360 372" aria-hidden="true">${ENV_G}${ENV_B.replace('<path class="fo"','<path class="fo" ')}<path d="M0 292H360V364Q360 372 352 372H8Q0 372 0 364Z" fill="#e5dac0"/>${ENV_F}<defs><filter id="cbl" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="14"/></filter></defs><ellipse cx="180" cy="262" rx="132" ry="46" fill="#f4ecd8" filter="url(#cbl)"/></svg><p class="hm-q">“${x.q}”</p><small class="hm-n">${x.a} &amp; ${x.b}</small></div></div>`).join('')}</div>
    </div>
  </div>
  <nav class="nav">
    <span class="on">${ico.home('#4b2fa6')}Home</span>
    <span>${ico.heart('#9a93ad')}Matches</span>
    <span class="mid"><u>${ico.mail('#fff')}</u>Letter</span>
    <span>${ico.wave('#9a93ad')}My Waves</span>
    <span>${ico.user('#9a93ad')}Profile</span>
  </nav>
</div>`;


const journey = homeNew + journeyOv;
const hv=(hero)=>homeNew.replace(/<!--hero-->[\s\S]*?<!--\/hero-->/,hero).replace(/ data-pin="\d"/g,'');
const homeV2=homeNew.replace('class="hm-d gc"','class="hm-d gc gcv2"').replace('Get your<br>letter<br>ready!','Get your letter ready!').replace(/ data-pin="\d"/g,'');
const homeV3=homeNew.replace(/<!--pg-->[\s\S]*?<!--\/pg-->/,progFirst(0)).replace(/<div class="hm-env"><svg[\s\S]*?<\/svg>/g,`<div class="hm-env hm-img3"><img src="${AP}letter.png" alt="">`).replace(/ data-pin="\d"/g,'');
const homeV4=hv(`<div class="hm-img v4">${shield.replace(/14/g,'34')}<b>Money back if the call doesn't happen</b></div>`);

/* Placeholder: screen name, one-line intent, and the content blocks it must carry. */
const ghost = (tag,title,intent,blocks,cta) => `
${sb}
<div class="body">
  <span class="tag">${tag}</span>
  <h3>${title}</h3>
  <p>${intent}</p>
  <ol>${blocks.map(([k,v])=>`<li><b>${k}</b>${v}</li>`).join('')}</ol>
  ${cta?`<div class="hbtnb">${cta}</div>`:''}
</div>`;

window.W = {
  env:{G:ENV_G,B:ENV_B,F:ENV_F},
  screens:{
    'home-now':{name:'Home · current',kind:'now',html:homeNow,
      note:'Recreated from the live app. This is where 9 in 10 people stop.'},
    'ow-welcome':{name:'Welcome · V1 letters rise',kind:'hn',html:owWelcome,note:'Letters rise out of the wordmark. Two meet and a heart appears.'},
    'ow-welcome2':{name:'Welcome · V2 words on black',kind:'hn owd',html:owWelcome2,note:'Word by word. Each Next adds one step of how Wingmann works.'},
    'ow-phone':{name:'Phone number',kind:'hn',html:owPhone,note:'Step 1 of 4.'},
    'ow-otp':{name:'Verify code',kind:'hn',html:owOtp,note:'Step 1 of 4.'},
    'ow-about':{name:'About you',kind:'hn',html:owAbout,note:'Step 2 of 4. Name, age, city.'},
    'ow-intent':{name:'What you are looking for',kind:'hn',html:owIntent,note:'Step 3 of 4. Briefs the Wingmate.'},
    'ow-selfie':{name:'Selfie, verification only',kind:'hn',html:owSelfie,note:'Step 4 of 4. Never shown to matches.'},
    'onb':{name:'Onboarding · 4 taps',kind:'hn',html:onb,note:'One question per screen. Answers brief the Wingmate.'},
    'home-new':{name:'Home · proposed',kind:'hn',html:homeNew,
      note:'P0. Progress toward a date, a named expert, price and refund up front, letters as proof.'},
    'home-v1':{name:'Home · V1 steps first',kind:'hn',html:`<img src="${AP}home-v1.png" alt="" style="width:100%;height:100%;object-fit:cover;display:block">`,note:'Not chosen. Avatar steps, Draft your letter card, price box.'},
    'home-v2':{name:'Home · V2 letter behind gradient',kind:'hn',html:homeV2,note:'Not chosen. Taller card, letter behind the gradient.'},
    'home-v3':{name:'Home · V3 letter image first',kind:'hn',html:homeV3,note:'Not chosen. Letter image leads, quotes below.'},
    'home-v4':{name:'Home · V4 guarantee-first',kind:'hn',html:homeV4,note:'Not chosen. Kept as a line by the price.'},
    'story':{name:'Story · tap-through',kind:'hn sy',html:story,note:'Illustrative story. Replace with real, consented stories.'},
    'letters':{name:'Sample letters',kind:'hn',html:letters,note:'Proof before price. Three illustrative letters, swipeable.'},
    'journey':{name:'Letter opens · scroll',kind:'hn jxk',html:journey,note:'Letter opens, matches a second letter, vibes in common, 2 days of chat, coffee. Illustrative.'},
    'wingmate':{name:'Wingmate · sheet',kind:'hn',html:wingmate,note:'Who, how the call goes, and the not-approved case, before any payment.'},
    'slot':{name:'Pick a time',kind:'hn',html:slot,note:'Commitment before cost.'},
    'pay':{name:'Confirm · ₹299',kind:'hn',html:pay,note:'Risk reversal next to the button.'},
    'booked':{name:'Booked',kind:'hn',html:booked,note:'Peak moment.'}
  },
  flows:{
    current:{name:'Current flow',steps:['home-now']},
    proposed:{name:'Proposed flow',steps:['home-new','journey','wingmate']}
  },
  /* Phone shell around any screen markup. */
  frame:inner=>`<div class="shell"><i class="btn b1"></i><i class="btn b2"></i><i class="btn b3"></i><i class="btn b4"></i><div class="bz"><div class="vp"><div class="isl"></div>${inner}</div></div></div>`,
  /* Render one screen into a .dev element. opts: {ann:true} adds pins. */
  render(el,id,opts={}){
    const s=this.screens[id]; if(!s) return;
    el.innerHTML=this.frame(`<div class="ph ${s.kind}${opts.ann?' ann':''}">${s.html}</div>`);
  },
  mount(root=document){
    root.querySelectorAll('.dev[data-screen]').forEach(el=>this.render(el,el.dataset.screen,{ann:el.hasAttribute('data-ann')}));
  }
};

/* Edits made in prototype mode (stored in this browser) override the placeholder screens, in the deck too. */
try{const e=JSON.parse(localStorage.getItem('wm-edits')||'{}');for(const k in e)if(W.screens[k]&&W.screens[k].kind==='ghost')W.screens[k].html=e[k]}catch(_){}
}
