## Inside the glass

**The short version:** Three motors move the claw and one electromagnet closes it. How hard it squeezes depends on how much electricity the machine sends to that magnet, and the machine decides that, not you.

### How does a claw machine work?

Above the prizes is a frame called the gantry. It slides front to back on rails. A carriage rides across it from side to side. Between them they can put the claw over any spot on the floor.[^clw-manual]

A third motor in the carriage winds a cord up and down, and the claw hangs from the cord.[^clw-manual][^clw-pat4718]

<figure class="fig"><svg viewBox="0 0 640 420" role="img" aria-label="A claw machine from the front. A gantry runs across the top with a carriage on it. A cord hangs from the carriage to the claw, with the solenoid at the top of the claw. Prizes are on the floor and a light beam crosses the chute."><rect x="60" y="20" width="360" height="380" rx="14" fill="none" stroke="currentColor" stroke-width="5"/><path d="M60 330H420" stroke="currentColor" stroke-width="4"/><path d="M76 62H404" stroke="currentColor" stroke-width="9"/><rect x="212" y="46" width="76" height="34" rx="5" fill="var(--red)"/><path d="M250 80V170" stroke="currentColor" stroke-width="3" stroke-dasharray="7 4"/><rect x="234" y="168" width="32" height="42" rx="5" fill="var(--blue)"/><path d="M250 210L212 234L222 274M250 210L288 234L278 274M250 210V262" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g stroke="currentColor" stroke-width="3" fill="var(--hl)"><circle cx="190" cy="308" r="20"/><circle cx="250" cy="308" r="20"/><circle cx="310" cy="308" r="20"/><circle cx="370" cy="308" r="20"/></g><path d="M76 286V392H146V286" fill="none" stroke="currentColor" stroke-width="4"/><path d="M80 352H142" stroke="var(--red)" stroke-width="4" stroke-dasharray="4 5"/><g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M404 62H452M288 72L452 112M250 146H452M266 189H452M282 250H452M142 352H452"/></g><g><text x="460" y="67">Gantry</text><text x="460" y="117">Carriage</text><text x="460" y="151">Cord</text><text x="460" y="194">Solenoid</text><text x="460" y="255">Claw</text><text x="460" y="357">Light beam</text></g></svg><figcaption>The voltage sent to the blue part is the grip.</figcaption></figure>

### How does the claw close?

With a solenoid, which is a coil of wire that becomes a magnet when current runs through it. The magnet pulls a metal slug up into the coil, the slug pulls on the linkage, and the fingers close.[^clw-pat628]

Cut the current and the claw opens. That's how the prize gets released over the chute.[^clw-pat4718]

### What decides how strong the grip is?

The electricity. The grip of a solenoid claw depends on how much electrical energy goes into the coil. If the prize pushes the fingers apart harder than the magnet holds them, it slips out.[^clw-pat628]

So the control board can make the same claw firm or feeble just by changing the voltage. One manual's factory settings are 38 volts for a strong grip and 10 for a weak one.[^clw-panda]

### How does the machine know the claw has landed?

The cord goes slack. A sensor notices, and the board stops lowering and closes the claw.[^clw-pat658]

### How does it know you won?

A light beam across the prize chute. Anything falling through breaks it, and the board counts one prize paid.[^clw-manual]

That count matters. It's what lets a machine know its own takings and payouts, and act on them.

### What happens in the second after the grab?

On many machines, two different strengths. One manual describes a first setting for the grab at the bottom, usually the highest voltage, and a second for the ride to the chute, usually the lowest.[^clw-funzone]

That's the moment you've seen: the claw closes firmly on the toy, lifts it clear, and then lets it slide out on the way up.
