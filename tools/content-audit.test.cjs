const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const directory = path.join(__dirname, '../data/comm');
const john = (locale) =>
  JSON.parse(fs.readFileSync(path.join(directory, locale, 'jn.json'), 'utf8')).c['3'];
const source = john('');

// Pin the meaning-bearing clauses that were reversed or dropped, rather than
// freezing the entire translation. The first array element is the verse range.
const checkpoints = {
  en: {
    speaker: /Nicodemus called the Lord.*?the Lord says to him/i,
    warning: /do not suppose that His flesh came down from heaven/i,
    apollinarius: /Apollinarius/,
    son: /He alone is begotten of the Father/i,
    flesh: /His flesh did not come down from heaven/i,
    impassible: /God remained impassible/i,
    passion: /suffered in His own flesh/i,
    life: /not perish but have eternal life/i,
  },
  de: {
    speaker: /Nikodemus den Herrn.*?sagt der Herr zu ihm/i,
    warning: /denke nicht, sein Fleisch sei vom Himmel herabgestiegen/i,
    apollinarius: /Apollinaris/,
    son: /er allein vom Vater gezeugt ist/i,
    flesh: /sein Fleisch nicht vom Himmel herabgestiegen ist/i,
    impassible: /Gott blieb zwar leidensunfähig/i,
    passion: /in seinem eigenen Fleisch gelitten/i,
    life: /nicht verloren geht, sondern das ewige Leben hat/i,
  },
  hy: {
    speaker: /Նիկոդեմոսը Տիրոջը.*?Տերն ասում է նրան/u,
    warning: /մի՛ կարծիր, թե Նրա մարմինը երկնքից իջավ/u,
    apollinarius: /Ապոլինարիոս/u,
    son: /միայն Նա է ծնված Հորից/u,
    flesh: /մարմինը երկնքից չէր իջել/u,
    impassible: /Աստված մնաց անչարչարելի/u,
    passion: /չարչարվեց Իր իսկ մարմնով/u,
    life: /չկորչի, այլ հավիտենական կյանք ունենա/u,
  },
};

for (const [locale, c] of Object.entries(checkpoints)) {
  const chapter = john(locale);
  for (const [verse, clauses] of [
    ['13', [[2, c.speaker], [2, c.warning], [2, c.apollinarius]]],
    ['16', [[2, c.son], [3, c.flesh], [3, c.impassible], [3, c.passion], [4, c.life]]],
  ]) {
    test(`Theophylact in ${locale}: John 3:${verse} retains the audited clauses`, () => {
      const entry = chapter[verse];
      assert.equal(entry[0], source[verse][0]);
      assert.equal(entry.length, source[verse].length);
      for (const [paragraph, expected] of clauses) {
        assert.match(entry[paragraph], expected);
      }
    });
  }
}
