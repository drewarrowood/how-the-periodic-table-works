# How the Periodic Table Works

An interactive guide to the periodic table for middle school students (grades 6 to 8). It explains why the table has the shape it does: electron shells, orbitals, blocks, families, and the trends across rows and down columns.

Open `index.html` in a browser. There is no build step and no server code. The live site is [https://drewarrowood.github.io/how-the-periodic-table-works/](https://drewarrowood.github.io/how-the-periodic-table-works/).

GitHub Pages should serve this repository from the root of the `main` branch. An empty `.nojekyll` file is included so Pages does not run Jekyll.

## What you can do

- Tap any of the 118 elements to see its name, symbol, atomic number, standard atomic weight, electron configuration, group, period, block, category, electronegativity, atomic radius, first ionization energy, and discovery year when one is known.
- Build an atom from hydrogen to krypton and watch orbitals fill in Aufbau (Madelung) order, with a Bohr shell picture and orbital boxes.
- Color the table by block, or as a heat map of atomic radius, electronegativity, first ionization energy, melting point, or density.
- Highlight families: alkali metals, alkaline earth metals, halogens, noble gases, transition metals, lanthanides, and actinides.
- Read a short history of Mendeleev’s 1869 table and Moseley’s 1913 atomic numbers.
- Try a five-question quiz.
- Read about Kary Mullis, a scientist born in North Carolina, and jump from the elements in DNA to those boxes on the table.

The page works with a keyboard, follows light or dark mode, and is laid out for a phone.

## Element data

Properties are adapted from [Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON) by Bowserinator. That project compiles data from Wikipedia. In the source file, temperatures are in kelvin; this guide also shows degrees Celsius. Densities are in grams per cubic centimeter. Atomic radii are in picometers.

The color map for atom size uses the **calculated** radius so every element is compared with one method. The element card still lists the empirical radius when the source has one. Helium’s melting point is left blank here, because helium does not freeze at normal air pressure. Values for the heaviest elements are often predictions; the card says so.

The source data, and the adapted file `js/elements.js`, are licensed under [Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0)](https://creativecommons.org/licenses/by-sa/3.0/). The original explanations in this guide are released under the same license.

Discovery years are the usual date of first clear report or isolation. Elements known before modern chemistry are marked “Ancient times.” A few entries describe how the element was known instead of forcing one year. Element 119 from the source file is not included.

Configurations keep the known exceptions from the data set, including chromium (`[Ar] 3d5 4s1`), copper (`[Ar] 3d10 4s1`), and palladium (`[Kr] 4d10`). Build an atom shows the simple Aufbau order on purpose, and it says so when a real atom differs. The element card shows the measured configuration.

The element name aluminum uses the U.S. spelling. The historical name eka-aluminium is kept in the history section.

## Photo

Kary Mullis photograph: Erik Charlton, ["Kary Mullis at TED"](https://commons.wikimedia.org/wiki/File:Kary_Mullis_at_TED_(cropped).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), via Wikimedia Commons. The file in this repository is `img/kary-mullis.jpg` (400 pixels wide).
