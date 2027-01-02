/* Fun Study - alphabet: warm the browser cache so a letter page opens with its pictures and voices already there.
   Runs quietly in the background: this page's own pictures and voices first, then the following letters.
   Pictures are warmed with an Image; voices are fetched whole, so the complete response sits in the HTTP
   cache (a media element asks with a Range header and that reply is not reused from one page to the next).
   Nothing here is needed for the page to work - if this file is missing the page still plays normally. */
(function () {
  var PAGES = {
    a: {
      img: ["assets/a-apple.png", "assets/a-alligator.png", "assets/a-ant.png", "assets/a-ax.png", "assets/a-andy.png", "assets/b-bee.png", "assets/e-elf.png", "assets/h-ham.png", "assets/l-lake.png", "assets/o-odd.png"],
      aud: ["audio/a-letter.wav", "audio/a-apple.wav", "audio/a-alligator.wav", "audio/a-ant.wav", "audio/a-ax.wav", "audio/a-andy.wav", "audio/a-sound.wav"],
      nb: ["assets/b-boat.png", "assets/b-bird.png", "assets/b-bear.png", "assets/b-bug.png", "assets/c-cake.png", "assets/c-cat.png", "assets/c-cap.png", "assets/c-cup.png", "assets/c-cub.png"]
    },
    b: {
      img: ["assets/b-bee.png", "assets/b-bear.png", "assets/b-boat.png", "assets/b-bug.png", "assets/b-bird.png", "assets/f-five.png", "assets/j-jack.png", "assets/m-mouse.png", "assets/p-puppy.png", "assets/t-tea.png"],
      aud: ["audio/b-letter.wav", "audio/b-bee.wav", "audio/b-bear.wav", "audio/b-boat.wav", "audio/b-bug.wav", "audio/b-bird.wav", "audio/b-sound.wav"],
      nb: ["assets/a-ant.png", "assets/a-apple.png", "assets/a-andy.png", "assets/a-alligator.png", "assets/a-ax.png", "assets/c-cake.png", "assets/c-cat.png", "assets/c-cap.png", "assets/c-cup.png", "assets/c-cub.png", "assets/d-duck.png", "assets/d-dog.png", "assets/d-doll.png", "assets/d-dig.png", "assets/d-door.png"]
    },
    c: {
      img: ["assets/c-cat.png", "assets/c-cup.png", "assets/c-cake.png", "assets/c-cub.png", "assets/c-cap.png", "assets/k-key.png", "assets/n-net.png", "assets/r-run.png", "assets/u-underwear.png", "assets/x-six.png"],
      aud: ["audio/c-letter.wav", "audio/c-cat.wav", "audio/c-cup.wav", "audio/c-cake.wav", "audio/c-cub.wav", "audio/c-cap.wav", "audio/c-sound.wav"],
      nb: ["assets/a-ant.png", "assets/a-apple.png", "assets/a-andy.png", "assets/a-alligator.png", "assets/a-ax.png", "assets/b-boat.png", "assets/b-bee.png", "assets/b-bird.png", "assets/b-bear.png", "assets/b-bug.png", "assets/d-duck.png", "assets/d-dog.png", "assets/d-doll.png", "assets/d-dig.png", "assets/d-door.png", "assets/e-elf.png", "assets/e-elephant.png", "assets/e-egg.png", "assets/e-elk.png", "assets/e-elm.png"]
    },
    d: {
      img: ["assets/d-dog.png", "assets/d-dig.png", "assets/d-duck.png", "assets/d-door.png", "assets/d-doll.png", "assets/o-ostrich.png", "assets/x-socks.png", "assets/v-vampire.png", "assets/z-zoo.png", "assets/c-cake.png"],
      aud: ["audio/d-letter.wav", "audio/d-dog.wav", "audio/d-dig.wav", "audio/d-duck.wav", "audio/d-door.wav", "audio/d-doll.wav", "audio/d-sound.wav"],
      nb: ["assets/b-boat.png", "assets/b-bee.png", "assets/b-bird.png", "assets/b-bear.png", "assets/b-bug.png", "assets/c-cat.png", "assets/c-cap.png", "assets/c-cup.png", "assets/c-cub.png", "assets/e-elf.png", "assets/e-elephant.png", "assets/e-egg.png", "assets/e-elk.png", "assets/e-elm.png", "assets/f-fan.png", "assets/f-fat.png", "assets/f-fax.png", "assets/f-farm.png", "assets/f-five.png"]
    },
    e: {
      img: ["assets/e-elephant.png", "assets/e-elk.png", "assets/e-elf.png", "assets/e-elm.png", "assets/e-egg.png", "assets/t-tiger.png", "assets/w-worm.png", "assets/a-alligator.png", "assets/d-door.png", "assets/i-igloo.png"],
      aud: ["audio/e-letter.wav", "audio/e-elephant.wav", "audio/e-elk.wav", "audio/e-elf.wav", "audio/e-elm.wav", "audio/e-egg.wav", "audio/e-sound.wav"],
      nb: ["assets/c-cake.png", "assets/c-cat.png", "assets/c-cap.png", "assets/c-cup.png", "assets/c-cub.png", "assets/d-duck.png", "assets/d-dog.png", "assets/d-doll.png", "assets/d-dig.png", "assets/f-fan.png", "assets/f-fat.png", "assets/f-fax.png", "assets/f-farm.png", "assets/f-five.png", "assets/g-give.png", "assets/g-goat.png", "assets/g-gas.png", "assets/g-gift.png", "assets/g-gun.png"]
    },
    f: {
      img: ["assets/f-fat.png", "assets/f-farm.png", "assets/f-fan.png", "assets/f-five.png", "assets/f-fax.png", "assets/y-yoyo.png", "assets/b-bug.png", "assets/g-goat.png", "assets/j-juice.png", "assets/m-mud.png"],
      aud: ["audio/f-letter.wav", "audio/f-fat.wav", "audio/f-farm.wav", "audio/f-fan.wav", "audio/f-five.wav", "audio/f-fax.wav", "audio/f-sound.wav"],
      nb: ["assets/d-duck.png", "assets/d-dog.png", "assets/d-doll.png", "assets/d-dig.png", "assets/d-door.png", "assets/e-elf.png", "assets/e-elephant.png", "assets/e-egg.png", "assets/e-elk.png", "assets/e-elm.png", "assets/g-give.png", "assets/g-gas.png", "assets/g-gift.png", "assets/g-gun.png", "assets/h-horse.png", "assets/h-hat.png", "assets/h-ham.png", "assets/h-head.png", "assets/h-hog.png"]
    },
    g: {
      img: ["assets/g-goat.png", "assets/g-gift.png", "assets/g-give.png", "assets/g-gun.png", "assets/g-gas.png", "assets/c-cub.png", "assets/h-hat.png", "assets/k-kite.png", "assets/n-nurse.png", "assets/r-rabbit.png"],
      aud: ["audio/g-letter.wav", "audio/g-goat.wav", "audio/g-gift.wav", "audio/g-give.wav", "audio/g-gun.wav", "audio/g-gas.wav", "audio/g-sound.wav"],
      nb: ["assets/e-elf.png", "assets/e-elephant.png", "assets/e-egg.png", "assets/e-elk.png", "assets/e-elm.png", "assets/f-fan.png", "assets/f-fat.png", "assets/f-fax.png", "assets/f-farm.png", "assets/f-five.png", "assets/h-horse.png", "assets/h-ham.png", "assets/h-head.png", "assets/h-hog.png", "assets/i-insects.png", "assets/i-igloo.png", "assets/i-ink.png", "assets/i-iguana.png", "assets/i-infant.png"]
    },
    h: {
      img: ["assets/h-hat.png", "assets/h-head.png", "assets/h-horse.png", "assets/h-hog.png", "assets/h-ham.png", "assets/i-iguana.png", "assets/l-lollipop.png", "assets/p-pen.png", "assets/s-seven.png", "assets/v-vet.png"],
      aud: ["audio/h-letter.wav", "audio/h-hat.wav", "audio/h-head.wav", "audio/h-horse.wav", "audio/h-hog.wav", "audio/h-ham.wav", "audio/h-sound.wav"],
      nb: ["assets/f-fan.png", "assets/f-fat.png", "assets/f-fax.png", "assets/f-farm.png", "assets/f-five.png", "assets/g-give.png", "assets/g-goat.png", "assets/g-gas.png", "assets/g-gift.png", "assets/g-gun.png", "assets/i-insects.png", "assets/i-igloo.png", "assets/i-ink.png", "assets/i-infant.png", "assets/j-juice.png", "assets/j-jack.png", "assets/j-jeans.png", "assets/j-jump.png", "assets/j-jam.png"]
    },
    i: {
      img: ["assets/i-igloo.png", "assets/i-iguana.png", "assets/i-insects.png", "assets/i-infant.png", "assets/i-ink.png", "assets/m-mud.png", "assets/q-quail.png", "assets/j-jam.png", "assets/x-ox.png", "assets/a-ant.png"],
      aud: ["audio/i-letter.wav", "audio/i-igloo.wav", "audio/i-iguana.wav", "audio/i-insects.wav", "audio/i-infant.wav", "audio/i-ink.wav", "audio/i-sound.wav"],
      nb: ["assets/g-give.png", "assets/g-goat.png", "assets/g-gas.png", "assets/g-gift.png", "assets/g-gun.png", "assets/h-horse.png", "assets/h-hat.png", "assets/h-ham.png", "assets/h-head.png", "assets/h-hog.png", "assets/j-juice.png", "assets/j-jack.png", "assets/j-jeans.png", "assets/j-jump.png", "assets/k-kite.png", "assets/k-king.png", "assets/k-kiss.png", "assets/k-key.png", "assets/k-kid.png"]
    },
    j: {
      img: ["assets/j-jack.png", "assets/j-jump.png", "assets/j-juice.png", "assets/j-jam.png", "assets/j-jeans.png", "assets/r-rain.png", "assets/u-rub.png", "assets/y-yoyo.png", "assets/b-bug.png", "assets/f-fat.png"],
      aud: ["audio/j-letter.wav", "audio/j-jack.wav", "audio/j-jump.wav", "audio/j-juice.wav", "audio/j-jam.wav", "audio/j-jeans.wav", "audio/j-sound.wav"],
      nb: ["assets/h-horse.png", "assets/h-hat.png", "assets/h-ham.png", "assets/h-head.png", "assets/h-hog.png", "assets/i-insects.png", "assets/i-igloo.png", "assets/i-ink.png", "assets/i-iguana.png", "assets/i-infant.png", "assets/k-kite.png", "assets/k-king.png", "assets/k-kiss.png", "assets/k-key.png", "assets/k-kid.png", "assets/l-lick.png", "assets/l-lion.png", "assets/l-lie.png", "assets/l-lake.png", "assets/l-lollipop.png"]
    },
    k: {
      img: ["assets/k-king.png", "assets/k-key.png", "assets/k-kite.png", "assets/k-kid.png", "assets/k-kiss.png", "assets/w-wolf.png", "assets/z-zigzag.png", "assets/c-cap.png", "assets/g-gift.png", "assets/j-jam.png"],
      aud: ["audio/k-letter.wav", "audio/k-king.wav", "audio/k-key.wav", "audio/k-kite.wav", "audio/k-kid.wav", "audio/k-kiss.wav", "audio/k-sound.wav"],
      nb: ["assets/i-insects.png", "assets/i-igloo.png", "assets/i-ink.png", "assets/i-iguana.png", "assets/i-infant.png", "assets/j-juice.png", "assets/j-jack.png", "assets/j-jeans.png", "assets/j-jump.png", "assets/l-lick.png", "assets/l-lion.png", "assets/l-lie.png", "assets/l-lake.png", "assets/l-lollipop.png", "assets/m-mouse.png", "assets/m-monkey.png", "assets/m-mud.png", "assets/m-moon.png", "assets/m-mad.png"]
    },
    l: {
      img: ["assets/l-lion.png", "assets/l-lake.png", "assets/l-lick.png", "assets/l-lollipop.png", "assets/l-lie.png", "assets/a-ax.png", "assets/e-elephant.png", "assets/h-horse.png", "assets/k-kiss.png", "assets/p-pond.png"],
      aud: ["audio/l-letter.wav", "audio/l-lion.wav", "audio/l-lake.wav", "audio/l-lick.wav", "audio/l-lollipop.wav", "audio/l-lie.wav", "audio/l-sound.wav"],
      nb: ["assets/j-juice.png", "assets/j-jack.png", "assets/j-jeans.png", "assets/j-jump.png", "assets/j-jam.png", "assets/k-kite.png", "assets/k-king.png", "assets/k-key.png", "assets/k-kid.png", "assets/m-mouse.png", "assets/m-monkey.png", "assets/m-mud.png", "assets/m-moon.png", "assets/m-mad.png", "assets/n-nest.png", "assets/n-noisy.png", "assets/n-nurse.png", "assets/n-nose.png", "assets/n-net.png"]
    },
    m: {
      img: ["assets/m-monkey.png", "assets/m-moon.png", "assets/m-mouse.png", "assets/m-mad.png", "assets/m-mud.png", "assets/f-farm.png", "assets/i-infant.png", "assets/n-noisy.png", "assets/q-quilt.png", "assets/t-tom.png"],
      aud: ["audio/m-letter.wav", "audio/m-monkey.wav", "audio/m-moon.wav", "audio/m-mouse.wav", "audio/m-mad.wav", "audio/m-mud.wav", "audio/m-sound.wav"],
      nb: ["assets/k-kite.png", "assets/k-king.png", "assets/k-kiss.png", "assets/k-key.png", "assets/k-kid.png", "assets/l-lick.png", "assets/l-lion.png", "assets/l-lie.png", "assets/l-lake.png", "assets/l-lollipop.png", "assets/n-nest.png", "assets/n-nurse.png", "assets/n-nose.png", "assets/n-net.png", "assets/o-ox.png", "assets/o-otter.png", "assets/o-ostrich.png", "assets/o-olive.png", "assets/o-odd.png"]
    },
    n: {
      img: ["assets/n-noisy.png", "assets/n-nose.png", "assets/n-nest.png", "assets/n-net.png", "assets/n-nurse.png", "assets/j-jeans.png", "assets/o-olive.png", "assets/r-robot.png", "assets/v-violin.png", "assets/y-yam.png"],
      aud: ["audio/n-letter.wav", "audio/n-noisy.wav", "audio/n-nose.wav", "audio/n-nest.wav", "audio/n-net.wav", "audio/n-nurse.wav", "audio/n-sound.wav"],
      nb: ["assets/l-lick.png", "assets/l-lion.png", "assets/l-lie.png", "assets/l-lake.png", "assets/l-lollipop.png", "assets/m-mouse.png", "assets/m-monkey.png", "assets/m-mud.png", "assets/m-moon.png", "assets/m-mad.png", "assets/o-ox.png", "assets/o-otter.png", "assets/o-ostrich.png", "assets/o-odd.png", "assets/p-panda.png", "assets/p-pen.png", "assets/p-puppy.png", "assets/p-pond.png", "assets/p-pizza.png"]
    },
    o: {
      img: ["assets/o-otter.png", "assets/o-olive.png", "assets/o-ox.png", "assets/o-odd.png", "assets/o-ostrich.png", "assets/p-puppy.png", "assets/t-tea.png", "assets/w-wig.png", "assets/a-alligator.png", "assets/d-door.png"],
      aud: ["audio/o-letter.wav", "audio/o-otter.wav", "audio/o-olive.wav", "audio/o-ox.wav", "audio/o-odd.wav", "audio/o-ostrich.wav", "audio/o-sound.wav"],
      nb: ["assets/m-mouse.png", "assets/m-monkey.png", "assets/m-mud.png", "assets/m-moon.png", "assets/m-mad.png", "assets/n-nest.png", "assets/n-noisy.png", "assets/n-nurse.png", "assets/n-nose.png", "assets/n-net.png", "assets/p-panda.png", "assets/p-pen.png", "assets/p-pond.png", "assets/p-pizza.png", "assets/q-quilt.png", "assets/q-quack.png", "assets/q-quiz.png", "assets/q-quail.png", "assets/q-queen.png"]
    },
    p: {
      img: ["assets/p-pen.png", "assets/p-pond.png", "assets/p-panda.png", "assets/p-pizza.png", "assets/p-puppy.png", "assets/u-up.png", "assets/x-box.png", "assets/a-andy.png", "assets/e-elk.png", "assets/h-hog.png"],
      aud: ["audio/p-letter.wav", "audio/p-pen.wav", "audio/p-pond.wav", "audio/p-panda.wav", "audio/p-pizza.wav", "audio/p-puppy.wav", "audio/p-sound.wav"],
      nb: ["assets/n-nest.png", "assets/n-noisy.png", "assets/n-nurse.png", "assets/n-nose.png", "assets/n-net.png", "assets/o-ox.png", "assets/o-otter.png", "assets/o-ostrich.png", "assets/o-olive.png", "assets/o-odd.png", "assets/q-quilt.png", "assets/q-quack.png", "assets/q-quiz.png", "assets/q-quail.png", "assets/q-queen.png", "assets/r-rain.png", "assets/r-run.png", "assets/r-rock.png", "assets/r-rabbit.png", "assets/r-robot.png"]
    },
    q: {
      img: ["assets/q-quack.png", "assets/q-quail.png", "assets/q-quilt.png", "assets/q-queen.png", "assets/q-quiz.png", "assets/y-yarn.png", "assets/c-cat.png", "assets/f-fan.png", "assets/i-ink.png", "assets/m-moon.png"],
      aud: ["audio/q-letter.wav", "audio/q-quack.wav", "audio/q-quail.wav", "audio/q-quilt.wav", "audio/q-queen.wav", "audio/q-quiz.wav", "audio/q-sound.wav"],
      nb: ["assets/o-ox.png", "assets/o-otter.png", "assets/o-ostrich.png", "assets/o-olive.png", "assets/o-odd.png", "assets/p-panda.png", "assets/p-pen.png", "assets/p-puppy.png", "assets/p-pond.png", "assets/p-pizza.png", "assets/r-rain.png", "assets/r-run.png", "assets/r-rock.png", "assets/r-rabbit.png", "assets/r-robot.png", "assets/s-seven.png", "assets/s-see.png", "assets/s-sing.png", "assets/s-socks.png", "assets/s-seal.png"]
    },
    r: {
      img: ["assets/r-run.png", "assets/r-rabbit.png", "assets/r-rain.png", "assets/r-robot.png", "assets/r-rock.png", "assets/d-doll.png", "assets/h-head.png", "assets/k-kid.png", "assets/o-otter.png", "assets/s-seven.png"],
      aud: ["audio/r-letter.wav", "audio/r-run.wav", "audio/r-rabbit.wav", "audio/r-rain.wav", "audio/r-robot.wav", "audio/r-rock.wav", "audio/r-sound.wav"],
      nb: ["assets/p-panda.png", "assets/p-pen.png", "assets/p-puppy.png", "assets/p-pond.png", "assets/p-pizza.png", "assets/q-quilt.png", "assets/q-quack.png", "assets/q-quiz.png", "assets/q-quail.png", "assets/q-queen.png", "assets/s-see.png", "assets/s-sing.png", "assets/s-socks.png", "assets/s-seal.png", "assets/t-tiger.png", "assets/t-ten.png", "assets/t-tom.png", "assets/t-tea.png", "assets/t-turtle.png"]
    },
    s: {
      img: ["assets/s-see.png", "assets/s-socks.png", "assets/s-seven.png", "assets/s-seal.png", "assets/s-sing.png", "assets/j-jack.png", "assets/m-mouse.png", "assets/p-puppy.png", "assets/u-upset.png", "assets/y-yellow.png"],
      aud: ["audio/s-letter.wav", "audio/s-see.wav", "audio/s-socks.wav", "audio/s-seven.wav", "audio/s-seal.wav", "audio/s-sing.wav", "audio/s-sound.wav"],
      nb: ["assets/q-quilt.png", "assets/q-quack.png", "assets/q-quiz.png", "assets/q-quail.png", "assets/q-queen.png", "assets/r-rain.png", "assets/r-run.png", "assets/r-rock.png", "assets/r-rabbit.png", "assets/r-robot.png", "assets/t-tiger.png", "assets/t-ten.png", "assets/t-tom.png", "assets/t-tea.png", "assets/t-turtle.png", "assets/u-underwear.png", "assets/u-up.png", "assets/u-rub.png", "assets/u-unhappy.png"]
    },
    t: {
      img: ["assets/t-ten.png", "assets/t-tea.png", "assets/t-tiger.png", "assets/t-turtle.png", "assets/t-tom.png", "assets/m-mouse.png", "assets/p-puppy.png", "assets/u-upset.png", "assets/x-fix.png", "assets/b-bee.png"],
      aud: ["audio/t-letter.wav", "audio/t-ten.wav", "audio/t-tea.wav", "audio/t-tiger.wav", "audio/t-turtle.wav", "audio/t-tom.wav", "audio/t-sound.wav"],
      nb: ["assets/r-rain.png", "assets/r-run.png", "assets/r-rock.png", "assets/r-rabbit.png", "assets/r-robot.png", "assets/s-seven.png", "assets/s-see.png", "assets/s-sing.png", "assets/s-socks.png", "assets/s-seal.png", "assets/u-underwear.png", "assets/u-up.png", "assets/u-rub.png", "assets/u-unhappy.png", "assets/v-van.png", "assets/v-violin.png", "assets/v-vet.png", "assets/v-violet.png", "assets/v-vampire.png"]
    },
    u: {
      img: ["assets/u-up.png", "assets/u-upset.png", "assets/u-underwear.png", "assets/u-unhappy.png", "assets/u-rub.png", "assets/r-run.png", "assets/v-van.png", "assets/y-yell.png", "assets/c-cup.png", "assets/f-five.png"],
      aud: ["audio/u-letter.wav", "audio/u-up.wav", "audio/u-upset.wav", "audio/u-underwear.wav", "audio/u-unhappy.wav", "audio/u-rub.wav", "audio/u-sound.wav"],
      nb: ["assets/s-seven.png", "assets/s-see.png", "assets/s-sing.png", "assets/s-socks.png", "assets/s-seal.png", "assets/t-tiger.png", "assets/t-ten.png", "assets/t-tom.png", "assets/t-tea.png", "assets/t-turtle.png", "assets/v-violin.png", "assets/v-vet.png", "assets/v-violet.png", "assets/v-vampire.png", "assets/w-witch.png", "assets/w-wolf.png", "assets/w-worm.png", "assets/w-window.png", "assets/w-wig.png"]
    },
    v: {
      img: ["assets/v-violin.png", "assets/v-violet.png", "assets/v-van.png", "assets/v-vampire.png", "assets/v-vet.png", "assets/w-wig.png", "assets/a-apple.png", "assets/d-duck.png", "assets/g-gas.png", "assets/k-key.png"],
      aud: ["audio/v-letter.wav", "audio/v-violin.wav", "audio/v-violet.wav", "audio/v-van.wav", "audio/v-vampire.wav", "audio/v-vet.wav", "audio/v-sound.wav"],
      nb: ["assets/t-tiger.png", "assets/t-ten.png", "assets/t-tom.png", "assets/t-tea.png", "assets/t-turtle.png", "assets/u-underwear.png", "assets/u-up.png", "assets/u-rub.png", "assets/u-upset.png", "assets/u-unhappy.png", "assets/w-witch.png", "assets/w-wolf.png", "assets/w-worm.png", "assets/w-window.png", "assets/x-box.png", "assets/x-ox.png", "assets/x-six.png", "assets/x-socks.png", "assets/x-fix.png"]
    },
    w: {
      img: ["assets/w-wolf.png", "assets/w-window.png", "assets/w-witch.png", "assets/w-wig.png", "assets/w-worm.png", "assets/b-bear.png", "assets/e-elm.png", "assets/i-igloo.png", "assets/l-lick.png", "assets/o-ostrich.png"],
      aud: ["audio/w-letter.wav", "audio/w-wolf.wav", "audio/w-window.wav", "audio/w-witch.wav", "audio/w-wig.wav", "audio/w-worm.wav", "audio/w-sound.wav"],
      nb: ["assets/u-underwear.png", "assets/u-up.png", "assets/u-rub.png", "assets/u-upset.png", "assets/u-unhappy.png", "assets/v-van.png", "assets/v-violin.png", "assets/v-vet.png", "assets/v-violet.png", "assets/v-vampire.png", "assets/x-box.png", "assets/x-ox.png", "assets/x-six.png", "assets/x-socks.png", "assets/x-fix.png", "assets/y-yam.png", "assets/y-yellow.png", "assets/y-yell.png", "assets/y-yoyo.png", "assets/y-yarn.png"]
    },
    x: {
      img: ["assets/x-ox.png", "assets/x-socks.png", "assets/x-box.png", "assets/x-fix.png", "assets/x-six.png", "assets/h-horse.png", "assets/k-kiss.png", "assets/o-olive.png", "assets/r-rock.png", "assets/v-van.png"],
      aud: ["audio/x-letter.wav", "audio/x-ox.wav", "audio/x-socks.wav", "audio/x-box.wav", "audio/x-fix.wav", "audio/x-six.wav", "audio/x-sound.wav"],
      nb: ["assets/v-violin.png", "assets/v-vet.png", "assets/v-violet.png", "assets/v-vampire.png", "assets/w-witch.png", "assets/w-wolf.png", "assets/w-worm.png", "assets/w-window.png", "assets/w-wig.png", "assets/y-yam.png", "assets/y-yellow.png", "assets/y-yell.png", "assets/y-yoyo.png", "assets/y-yarn.png", "assets/z-zigzag.png", "assets/z-zoo.png", "assets/z-zipper.png", "assets/z-zebra.png", "assets/z-zip.png"]
    },
    y: {
      img: ["assets/y-yellow.png", "assets/y-yoyo.png", "assets/y-yam.png", "assets/y-yarn.png", "assets/y-yell.png", "assets/k-kite.png", "assets/n-nurse.png", "assets/r-rabbit.png", "assets/u-unhappy.png", "assets/z-zoo.png"],
      aud: ["audio/y-letter.wav", "audio/y-yellow.wav", "audio/y-yoyo.wav", "audio/y-yam.wav", "audio/y-yarn.wav", "audio/y-yell.wav", "audio/y-sound.wav"],
      nb: ["assets/w-witch.png", "assets/w-wolf.png", "assets/w-worm.png", "assets/w-window.png", "assets/w-wig.png", "assets/x-box.png", "assets/x-ox.png", "assets/x-six.png", "assets/x-socks.png", "assets/x-fix.png", "assets/z-zigzag.png", "assets/z-zipper.png", "assets/z-zebra.png", "assets/z-zip.png"]
    },
    z: {
      img: ["assets/z-zoo.png", "assets/z-zebra.png", "assets/z-zigzag.png", "assets/z-zip.png", "assets/z-zipper.png", "assets/p-pen.png", "assets/s-seven.png", "assets/v-vet.png", "assets/a-alligator.png", "assets/d-door.png"],
      aud: ["audio/z-letter.wav", "audio/z-zoo.wav", "audio/z-zebra.wav", "audio/z-zigzag.wav", "audio/z-zip.wav", "audio/z-zipper.wav", "audio/z-sound.wav"],
      nb: ["assets/x-box.png", "assets/x-ox.png", "assets/x-six.png", "assets/x-socks.png", "assets/x-fix.png", "assets/y-yam.png", "assets/y-yellow.png", "assets/y-yell.png", "assets/y-yoyo.png", "assets/y-yarn.png"]
    },
  };

  var ORDER = 'abcdefghijklmnopqrstuvwxyz';
  var here = (location.pathname.match(/letter_([a-z])\.html/i) || [])[1];
  if (!here || !PAGES[here]) return;

  var state = window.__fsWarm = { done: 0, total: 0, letter: null, skipped: false };
  var KEY = 'fs-alphabet-warm';

  function recentlyWarm(letter) {
    try {
      var m = JSON.parse(sessionStorage.getItem(KEY) || '{}');
      return !!m[letter] && (Date.now() - m[letter] < 60 * 60 * 1000);
    } catch (e) { return false; }
  }
  function markWarm(letter) {
    try {
      var m = JSON.parse(sessionStorage.getItem(KEY) || '{}');
      m[letter] = Date.now();
      sessionStorage.setItem(KEY, JSON.stringify(m));
    } catch (e) {}
  }

  var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  var stingy = !!(conn && (conn.saveData || /^(slow-)?2g$/.test(conn.effectiveType || '')));

  // this page's own pictures and voices first (plus the Part 5 distractors taken from the
  // neighbouring letters); then the pictures of every other letter page, so whichever page
  // opens next already has its pictures, plus the voices of the next three letters
  var queue = [];
  function pushLetter(L, withVoices, withNeighbours) {
    var p = PAGES[L];
    p.img.forEach(function (u) { queue.push({ u: u, k: 'i', L: L }); });
    if (withNeighbours && p.nb) p.nb.forEach(function (u) { queue.push({ u: u, k: 'i', L: L }); });
    if (withVoices) p.aud.forEach(function (u) { queue.push({ u: u, k: 'a', L: L }); });
  }
  var from = ORDER.indexOf(here);
  pushLetter(here, true, true);
  if (!stingy) {
    for (var i = 1; i < ORDER.length; i++) {
      var L = ORDER[(from + i) % ORDER.length];
      if (!PAGES[L] || recentlyWarm(L)) continue;
      pushLetter(L, i <= 3, false);
    }
  }
  state.total = queue.length;
  if (!queue.length) return;

  var KEEP = [];   // keeps warmed media elements alive so their download is not cancelled

  function warmAudio(u, done) {
    var finished = false;
    var fin = function () { if (!finished) { finished = true; done(); } };
    var timer = setTimeout(fin, 9000);
    var ok = function () { clearTimeout(timer); fin(); };
    var viaElement = function () {
      try {
        var a = new Audio();
        a.preload = 'auto';
        a.addEventListener('loadeddata', ok);
        a.addEventListener('error', ok);
        a.src = u;
        if (a.load) a.load();
        if (KEEP.length > 60) KEEP.shift();
        KEEP.push(a);
      } catch (e) { ok(); }
    };
    try {
      if (!window.fetch) { viaElement(); return; }
      // fetch the whole file: a complete 200 response lands in the HTTP cache, so any later page
      // can play it without downloading again. (A media element asks with a Range header and the
      // 206 reply it gets is not reused from one page to the next - that is why voices were slow.)
      fetch(u).then(function (r) { return r.arrayBuffer(); }).then(ok, viaElement);
    } catch (e) { viaElement(); }
  }

  function warm(item, next) {
    var finished = false;
    var done = function () { if (!finished) { finished = true; state.done++; next(); } };
    if (item.k === 'a') { warmAudio(item.u, done); return; }
    var timer = setTimeout(done, 9000);
    var ok = function () { clearTimeout(timer); done(); };
    try {
      var im = new Image();
      im.onload = ok; im.onerror = ok;
      im.src = item.u;
    } catch (e) { clearTimeout(timer); done(); }
  }

  var running = 0, paused = false, lastLetter = null;
  function pump() {
    if (paused) return;
    while (running < 2 && queue.length) {
      var item = queue.shift();
      if (item.L !== lastLetter) { lastLetter = item.L; state.letter = item.L; markWarm(item.L); }
      running++;
      (function (it) {
        setTimeout(function () {
          warm(it, function () { running--; setTimeout(pump, 90); });
        }, 0);
      })(item);
    }
  }

  function start() { setTimeout(pump, 350); }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);

  document.addEventListener('visibilitychange', function () {
    paused = document.hidden;
    if (!paused) pump();
  });
})();
