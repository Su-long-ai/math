# Main integrator — the C4 Cayley self-label does not diagonal-gauge the literal B09 quotient

**Status: PROVED typing no-go for the simplest C4-Cayley -> B09 bridge. Scalar eighth remains OPEN.**

The current private-(C_4) critical reduction uses the one-root Cayley
coordinate
[
zeta(r)=rac{1+cr}{1-cr},
qquad c^2=-3/kappa,
]
and the physical chord self-label
[
Z(x,y)=zeta(x)zeta(y),
]
equivalently the tangent slope
[
ho(x,y)=rac{x+y}{kappa-3xy}
]
through one fixed Möbius transform.

Since (Z) is multiplicative in one-root coordinates, it is tempting to
identify the genuine tangent-Ceva lane with the already-developed literal
B09 multiplicative character.

That identification is false even after allowing arbitrary source and target
diagonal gauges.

---

## 1. What would be needed for a self-label bridge

Let
[
	heta(c,d)=rac{lambda(c,d)}{mu(c,d)}
]
be the actual single-character B09 quotient for a source chord (c) and
target chord (d).

A bridge that reduced the B09 phase to the two Cayley **self-labels** would
have the form
[
oxed{
	heta(c,d)
=
a(c)b(d),Phi(Z(c),Z(d))
}
	ag{1}
]
on the live chart, for some nonzero source gauge (a), target gauge (b),
and two-variable rational function (Phi).

If two distinct source chords (c_1,c_2) have
[
Z(c_1)=Z(c_2),
	ag{2}
]
then (1) forces
[
rac{	heta(c_2,d)}{	heta(c_1,d)}
=
rac{a(c_2)}{a(c_1)}
	ag{3}
]
to be independent of (d).

But the repository already proves in
`notes/c04-single-character-quotient-holonomy.md` and
`notes/integrator-single-character-paired-b09-holonomy.md` that for
**every** two distinct live source chords the ratio in (3) is a nonconstant
rational function of the target chord.

It remains only to exhibit two distinct live source chords with the same
Cayley self-label.

---

## 2. Exact same-Cayley source pair

Take
[
P(X)=X^3+X
qquad(kappa=1)
]
and the two ordered source chords
[
c_1=(-24,-15),
qquad
c_2=(-5,11).
	ag{4}
]

Their tangent slopes are
[
ho(c)
=
rac{x+y}{1-3xy}.
]

Directly,
[
ho(c_1)
=
rac{-39}{1-1080}
=
rac3{83},
]
and
[
ho(c_2)
=
rac6{1+165}
=
rac3{83}.
	ag{5}
]

Therefore the fixed Möbius relation between (ho) and (Z) gives
[
oxed{Z(c_1)=Z(c_2).}
	ag{6}
]

The source gaps and divided cubic scores are live:
[
j_1=-9,qquad Q(c_1)=1162,
]
[
j_2=-16,qquad Q(c_2)=92,
	ag{7}
]
and their exact cubic chord scores are nonzero:
[
P(-24)-P(-15)=-10458,
]
[
P(-5)-P(11)=-1472.
]

So this is not a zero-gap or zero-score degeneration.

---

## 3. Two live targets give different B09 source ratios

Use the two target chords
[
d_1=(-7,2),
qquad
d_2=(1,4).
	ag{8}
]

With the literal B09 definitions
[
lambda(c,d)
=
rac{jQ(d)-kQ(c)}{jQ(c)},
]
and
[
mu(c,d)
=
rac{(z-x)Q(w,y)-(w-y)Q(z,x)}
     {(z-x)Q(z,x)},
]
all denominators and both phases are nonzero in these four source-target
cells.

The exact quotient values are
[
	heta(c_1,d_1)=rac{6749}{5229},
qquad
	heta(c_2,d_1)=rac{2585}{63848},
]
so
[
rac{	heta(c_2,d_1)}{	heta(c_1,d_1)}
=
rac{13516965}{430910152}.
	ag{9}
]

For the second target,
[
	heta(c_1,d_2)=rac{948725}{1302021},
qquad
	heta(c_2,d_2)=rac{627}{114632},
]
hence
[
rac{	heta(c_2,d_2)}{	heta(c_1,d_2)}
=
rac{116623881}{15536320600}.
	ag{10}
]

The two rational numbers (9)--(10) are unequal.

Therefore the source ratio is target-dependent despite (6).

---

## 4. No diagonal-gauge reduction to Cayley self-labels

Equations (6), (9), and (10) contradict (3). Hence

[
oxed{
	heta(c,d)

e
a(c)b(d)Phi(Z(c),Z(d))
}
	ag{11}
]

for every universal choice of source/target gauges and every function
(Phi) of only the two Cayley chord self-labels.

The same statement applies if (Z) is replaced by the tangent slope
(ho), since they are related by one fixed Möbius transformation.

This is stronger than saying the formulas look different.  It excludes the
exact form of identification that would allow the existing B09 Mellin
operator to be inserted into the tangent-Ceva count by diagonal unitary
changes.

---

## 5. What still survives

This no-go does **not** rule out a useful relation between the two structures.

It leaves open:

1. a genuinely joint kernel retaining the full physical source/target chord
   data together with the Cayley product;
2. a four-edge or six-edge identity in which B09 holonomy and Cayley-Ceva
   interact only after forming a closed physical word;
3. an arithmetic inverse saying that strong correlation between the B09
   quotient and the Cayley-Ceva phase forces a paid characteristic-zero
   carrier.

What is ruled out is the shortcut

[
	ext{Cayley self-label}
Longrightarrow
	ext{literal B09 quotient up to vertex gauges}.
]

So the positive (C_4) Cayley lane and the signed B09 lane remain
complementary rather than automatically identical.

**Main scalar theorem remains OPEN.**
