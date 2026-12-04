# Adversarial verifier v3 — a genuine fixed-prime physical product-torus countermodel for secant/B09 mode selection

**Status:** exact finite-field physical countermodel.

The current secant-entropy and spectral branches now live on the same covariance transition space, with the same native product weights, but use different transition observables:

[
Theta_{m sec}
quad	ext{versus}quad
Theta_{m B09}.
]

The exact characteristic-zero rank certificate already proves generic algebraic independence.

This note strengthens that no-go on a genuine native finite-field physical carrier:

> after fixing one nonzero transition increment and imposing full eight-root privacy plus nonzero B09 charts, the pair
> [
> (s,H_{m B09})
> ]
> can fill the complete product
> [
> mathbf F_p	imesmathbf F_p^	imes.
> ]

At (p=11) and (p=13) this is verified exhaustively.

Hence positivity, breadth and small fibres in the two observables do not by themselves force **any** nontrivial one- or two-observable Fourier mode.

---

## 1. Physical fixed-increment transition space

Work with
[
P(x)=x^3
]
over (mathbf F_p).

For a chord
[
c=(x,y),
qquad x
e y,
]
put
[
d(c)=P(x)-P(y).
]

A physical transition is
[
E=(a,b),
]
with
[
a=(x,y),qquad b=(X,Y),
]
and fixed nonzero increment
[
oxed{
d(b)-d(a)=D.
}
	ag{1}
]

Retain only transitions whose four endpoints are distinct.

For the regression below,
[
D=1.
]

---

## 2. Exact moment secant

Associate to a transition the genuine row moments
[
m(E)
=
(X-Y)-(x-y),
]
[
Q(E)
=
(X^2-Y^2)-(x^2-y^2).
]

On
[
m(E)
e0
]
put
[
ho(E)=Q(E)/m(E).
]

For two transitions with
[
m(E)
e m(F),
]
define the projective moment secant
[
oxed{
s(E,F)
=
rac{ho(E)-ho(F)}
     {m(E)-m(F)}.
}
	ag{2}
]

This is the same finite-field moment direction underlying the synchronized secant projectors.

---

## 3. Literal clean B09 holonomy

For two chord states
[
c=(x,y),
qquad
d=(z,w),
]
write
[
Q_2(u,v)=u^2+uv+v^2
]
and
[
phi(c,d)
=
rac{
ig((x-y)Q_2(z,w)-(z-w)Q_2(x,y)ig)
ig(P(z)-P(x)ig)
}{
(z-x)Q_2(w,y)-(w-y)Q_2(z,x)
}.
	ag{3}
]

For
[
E=(a,b),
qquad
F=(c,e),
]
put
[
oxed{
H_{m B09}(E,F)
=
rac{phi(a,b)phi(c,e)}
     {phi(a,c)phi(b,e)}.
}
	ag{4}
]

Retain only pairs for which all four (phi)-factors are finite and nonzero.

Finally require the complete eight endpoints of (E,F) to be pairwise distinct.

So this is a genuinely clean physical pair, not an abstract moment-point fixture.

---

## 4. Exhaustive (p=11) result

At
[
p=11,qquad D=1,
]
there are
[
624
]
clean four-distinct transition states satisfying the moment denominator condition.

Among ordered transition pairs with:

- all eight physical endpoints distinct;
- (m(E)
e m(F));
- all four B09 factors nonzero and finite,

the exhaustive search finds
[
18872
]
clean physical pairs.

Their joint observable image is
[
oxed{
{(s,H_{m B09})}
=
mathbf F_{11}	imesmathbf F_{11}^	imes.
}
	ag{5}
]

The image size is exactly
[
11cdot10=110.
]

More strongly:

- for every
  [
  sinmathbf F_{11},
  ]
  all (10) nonzero B09 values occur;
- for every
  [
  Hinmathbf F_{11}^	imes,
  ]
  all (11) secant values occur.

Thus neither observable even restricts the support of the other at this native prime.

---

## 5. Exhaustive (p=13) result

At
[
p=13,qquad D=1,
]
there are
[
948
]
clean transition states.

The exhaustive clean ordered-pair corpus has
[
41748
]
elements and again
[
oxed{
{(s,H_{m B09})}
=
mathbf F_{13}	imesmathbf F_{13}^	imes.
}
	ag{6}
]

The joint image size is exactly
[
13cdot12=156.
]

For every secant value all (12) nonzero B09 values occur, and for every B09 value all (13) secants occur.

---

## 6. A genuine positive uniform product-torus corpus

Because every cell in (5) is nonempty, choose one actual clean physical transition pair
[
(E_{s,h},F_{s,h})
]
for each
[
(s,h)inmathbf F_{11}	imesmathbf F_{11}^	imes.
]

Give every chosen pair weight (1).

This is a positive physical corpus of exactly (110) clean fixed-(D) pairs whose observable distribution is **uniform on the full product**.

Let
[
psi:mathbf F_{11}	o S^1
]
be any additive character and
[
chi:mathbf F_{11}^	imes	o S^1
]
any multiplicative character.

Then
[
sum_{s,h}psi(s)chi(h)
=
left(sum_spsi(s)ight)
left(sum_hchi(h)ight).
	ag{7}
]

Hence
[
oxed{
sum_{s,h}psi(s)chi(h)=0
}
	ag{8}
]
whenever either character is nontrivial.

In particular:

- every nonzero secant additive mode vanishes;
- every nonprincipal B09 multiplicative mode vanishes;
- every mixed nontrivial product mode vanishes.

Yet the positive physical mass is maximal on the selected (110) cells.

This is a genuine physical version of the abstract product-torus extremizer.

The same construction works from the full image at (p=13).

---

## 7. What this refutes

The following implication is false even on one clean native fixed-increment physical carrier:

[
oxed{
	ext{secant broadness}
+
	ext{B09 broadness}
+
	ext{small local fibres}
Longrightarrow
	ext{a nontrivial secant/B09 Fourier mode}.
}
	ag{9}
]

Likewise false is any purely local same-prime theorem saying:

> once both observables are physically typed on the same pair, positivity must leak a nontrivial character in one of them.

The full product support allows the positive mass to be perfectly Fourier-flat.

---

## 8. Relation to the characteristic-zero rank certificate

The existing exact integer fixture proves
[
operatorname{rank}d(s,H_{m B09})=2
]
on the fixed exact-level physical pair variety.

The present finite-field regressions show the corresponding native modular map is not merely locally rank two: at (p=11,13) it attains the entire product target.

Together they give a strong two-level guardrail:

1. no universal characteristic-zero algebraic relation;
2. no universal same-prime finite-field character relation.

A valid mode transfer must therefore use **additional multi-record structure**, not the unrestricted two-transition pair alone.

---

## 9. Scope

This note does **not** claim that an asymptotic integer counterexample to the scalar eighth contains a uniformly distributed product-torus subcorpus.

The regression is a local/interface countermodel.

It proves that the currently known local physical constraints

- fixed native increment;
- eight-root privacy;
- nonzero moment denominators;
- clean B09 charts;

do not forbid complete two-observable dispersion.

Therefore any global positive-to-signed theorem must explicitly use another property of the actual hard source, such as:

- hollow/grid completion;
- a shared outer record;
- a third original row;
- a transverse prime retained on the same completed edge;
- a primitive multi-record resultant;
- or a global closed-word constraint.

---

## 10. Verifier consequence

The current P0 should not be phrased as “correlate two already broad observables.”

It must be phrased as:

[
oxed{
	ext{find a third same-source physical relation that destroys the product-torus model.}
}
]

That third relation is the actual missing intertwiner.

The unrestricted scalar eighth remains OPEN.
