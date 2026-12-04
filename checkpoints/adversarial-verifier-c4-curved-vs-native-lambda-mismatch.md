# Adversarial verifier — curved Kummer bridge reads the re-paired lambda ratio, not the native B09 transition ratio

**Audited branch:** `research/c4-l2-positive-closure-20261204`, commit
`0c970ba684b500b6b5bc26d178cd695528216280`
("Bridge curved C4 transition labels to native B09 lambda ratios").

**Status:** exact representation mismatch / counterexample.

The characteristic-zero Kummer identity
[
(D,A,C)Longrightarrow {Lambda,Lambda^{-1}}
]
is correct for the **two chords on which (A,C) are defined**.

But the curved-gap refinement defines those labels on the **re-paired chords**
[
(a_0,x_0),qquad (a_1,x_1),
]
whereas the native B09 side ratio in the C4 parallel-transition carrier is
[
rac{lambda(x_0,x_1)}{lambda(a_0,a_1)}
]
on the original source/target chords.

The two transition pairs have the same exact increment (D), but their
lambda ratios are not invariant under the endpoint re-pairing.

A clean real cubic fixture already separates them.

---

## 1. Two different fixed-(D) transitions on the same four roots

Let
[
P(x)=x^3
]
and take four distinct integer roots
[
oxed{
(a_0,a_1,x_0,x_1)=(0,1,2,4).
}
	ag{1}
]

The original/native transition is
[
c=(a_0,a_1)=(0,1),
qquad
e=(x_0,x_1)=(2,4).
]

Using
[
d(x,y)=P(y)-P(x),
]
we have
[
d(c)=1,
qquad
d(e)=64-8=56.
]

Hence
[
oxed{
D=d(e)-d(c)=55.
}
	ag{2}
]

Now apply the block-offset endpoint re-pairing:
[
widetilde c=(a_0,x_0)=(0,2),
qquad
widetilde e=(a_1,x_1)=(1,4).
]

Their scores are
[
d(widetilde c)=8,
qquad
d(widetilde e)=64-1=63,
]
so
[
oxed{
d(widetilde e)-d(widetilde c)=55=D.
}
	ag{3}
]

Thus both are honest fixed-(D) transitions on the same four physical roots.

---

## 2. Work at a clean native prime

Take
[
oxed{p=5.}
	ag{4}
]

Then
[
pmid D.
]

All four chord scores are nonzero modulo (5):
[
d(c)equiv d(e)equiv1,
]
[
d(widetilde c)equiv d(widetilde e)equiv3.
]

All four ordinary gaps are also nonzero modulo (5).

For a chord (q=(x,y)), use the branch's invariant
[
j_q=x-y,
]
[
Q_q=x^2+xy+y^2,
]
[
lambda(q)=Q_q/j_q
quad	ext{in }mathbf F_5.
	ag{5}
]

So the entire fixture lies on the clean nonzero-score/nonzero-gap chart.

---

## 3. Native lambda ratio

For
[
c=(0,1),
]
[
j_c=-1equiv4,
qquad
Q_c=1,
]
hence
[
oxed{lambda(c)=4.}
	ag{6}
]

For
[
e=(2,4),
]
[
j_e=-2equiv3,
qquad
Q_e=4+8+16=28equiv3,
]
so
[
oxed{lambda(e)=1.}
	ag{7}
]

Therefore the native B09 side-transition ratio is
[
oxed{
Lambda_{m nat}
=
rac{lambda(e)}{lambda(c)}
=
4
quad(mod 5).
}
	ag{8}
]

In particular
[
Lambda_{m nat}
e1.
]

---

## 4. Re-paired lambda ratio

For
[
widetilde c=(0,2),
]
[
j_{widetilde c}=-2equiv3,
qquad
Q_{widetilde c}=4,
]
hence
[
oxed{lambda(widetilde c)=3.}
	ag{9}
]

For
[
widetilde e=(1,4),
]
[
j_{widetilde e}=-3equiv2,
qquad
Q_{widetilde e}=1+4+16=21equiv1,
]
so
[
oxed{lambda(widetilde e)=3.}
	ag{10}
]

Therefore
[
oxed{
Lambda_{m rep}
=
rac{lambda(widetilde e)}
     {lambda(widetilde c)}
=
1.
}
	ag{11}
]

So
[
oxed{
Lambda_{m rep}=1
quad	ext{but}quad
Lambda_{m nat}=4.
}
	ag{12}
]

Even allowing inversion does not repair the mismatch:
[
{1,1^{-1}}={1},
qquad
{4,4^{-1}}={4}
]
in (mathbf F_5^	imes).

---

## 5. This hits exactly the claimed collision routing

The curved-gap branch attaches
[
L(a_0,x_0),
qquad
L(a_1,x_1)
]
to the two re-paired chords.

Its transition defects
[
A, C
]
are therefore functions of
[
(widetilde c,widetilde e).
]

The Kummer identity in commit `0c970b...` correctly determines
[
Lambda_{m rep}
=
lambda(widetilde e)/lambda(widetilde c)
]
up to inversion.

In the fixture,
[
Lambda_{m rep}=1,
]
so that re-paired transition lies in the equal/reversed-gap lambda-collision lane.

But the actual native B09 transition
[
c	o e
]
used in
`c4-l2-b09-lambda-mu-crossratio.md`
has
[
Lambda_{m nat}=4
e1.
]

Therefore one cannot route the native B09 side to the five-root lambda-collision terminal merely because the **re-paired** Kummer invariant collides.

---

## 6. What remains correct

The following statements survive unchanged.

### Curved Kummer theorem
For the re-paired fixed-(D) transition,
[
(D,A,C)
Longrightarrow
{Lambda_{m rep},Lambda_{m rep}^{-1}}
]
with bounded algebraic ambiguity.

### Native B09 theorem
For the original source/target transition,
[
Lambda_{m nat}
=
lambda(e)/lambda(c)
]
is a bounded-fibre native transition label on a root-injective (p)-carrier.

### Block-offset model
The re-pairing involution and the exact additive block-offset energy are valid.

What is missing is a theorem relating the two lambda ratios:
[
oxed{
Lambda_{m rep}
quad	ext{versus}quad
Lambda_{m nat}.
}
	ag{13}
]

They are different rational functions of the same four roots.

---

## 7. Correct next invariant

A lawful bridge must retain enough four-root data to recover both ratios.

For example, with the original transition
[
(a_0,a_1)	o(x_0,x_1),
]
one may study the pair
[
oxed{
(Lambda_{m nat},Lambda_{m rep})
}
	ag{14}
]
or their symmetric traces
[
Lambda+Lambda^{-1}.
]

A useful theorem would be one of:

1. fixed
   [
   (D,A,C,Lambda_{m nat})
   ]
   has subpower four-root fibre;
2. broad re-paired Kummer coordinates force broad native lambda ratios except on an explicit bounded-degree carrier;
3. the two ratios satisfy a nontrivial characteristic-zero algebraic relation whose exceptional components are already paid.

Without such an additional relation, the curved-label breadth cannot be inserted into the native B09 principal cross-ratio equation as though it were the same coordinate.

---

## 8. Verifier verdict

**PROVED COUNTEREXAMPLE**
[
oxed{
D_{m native}=D_{m rep}

otLongrightarrow
Lambda_{m native}
=
Lambda_{m rep}^{pm1}.
}
]

The explicit clean fixture has
[
P(x)=x^3,quad
p=5,quad
D=55,
]
[
Lambda_{m nat}=4,
qquad
Lambda_{m rep}=1.
]

**SCOPE CORRECTION**

Commit `0c970b...` proves a Kummer bridge to the **re-paired** lambda ratio. It does not yet bridge curved-gap labels to the native B09 side ratio appearing in the C4 principal holonomy cross-ratio.


---

## 9. The mismatch occurs on the repository's genuine twelve-root hollow C4 fixture

The abstract four-root fixture above is not an artefact.

Use the exact pure-cube hollow C4 from
`8832d4d3c9279d16840436b6eedf1ed15b865394`:

[
P(x)=x^3,
qquad
p=113,
qquad
t_0=15255,
qquad
113mid t_0.
]

For the matching-(0) orientation (01|23), the four connector roots are
[
(a_0,a_1,a_2,a_3)=(39,32,27,26),
]
and the four target cross-edge chords are
[
e_{02}=(29,2),
quad
e_{13}=(1,4),
quad
e_{03}=(30,8),
quad
e_{12}=(3,13).
]

For each cross edge (ij), compare

- the **native** transition
  [
  c_{ij}=(a_i,a_j)	o e_{ij};
  ]
- its endpoint **re-pairing**
  [
  (a_i,x_i)	o(a_j,x_j)
  ]
  using the two endpoints (e_{ij}=(x_i,x_j)).

All chord gaps and lambda denominators are nonzero modulo (113).

Direct evaluation gives
[
oxed{
egin{array}{c|c|c}
ij&
Lambda_{m native}&
Lambda_{m rep}\
hline
02&56&77\
13&4&83\
03&30&85\
12&85&36
end{array}
}
	ag{15}
]

The repaired inverses are
[
77^{-1}=91,quad
83^{-1}=64,quad
85^{-1}=4,quad
36^{-1}=22
pmod{113}.
]

None equals the corresponding native ratio.

Therefore the failure
[
Lambda_{m native}
eLambda_{m rep}^{pm1}
]
holds simultaneously on **all four native fixed-(t_0) transitions of one genuine twelve-root hollow C4**.

This directly blocks insertion of the curved re-paired Kummer label into the native B09 cross-ratio on the current target carrier without an additional four-root bridge theorem.
