# A08 checkpoint: broad ordinary defect still does not force sublinear active rows

**Status: PROVED stronger obstruction.**

A two-anchor extension of Choudhry's four-cube construction gives
[
x^3-y^3-z^3+w^3=T
]
on one fixed nonzero level with a usable first prime (pmid T), while the
ordinary defect (h_-=x-y-z+w) varies over linearly many exact values.

Take
[
A=k^2+1,quad B=k^2-1,quad C=2k,quad S=2k^2,
]
and any prime (p>3) with (k^4equiv-3pmod p).  Then
[
T=A^3+B^3=2k^2(k^4+3)
]
is divisible by (p).  For positive (u),
[
x=A+3Su^6-3Cu^3,quad
y=-B+3Su^6-3Cu^3,
]
[
z=3Su^4-2Cu,quad w=Cu
]
satisfy the fixed-level identity, with
[
j=x-y=S,qquad
j'=z-w=3Su^4-3Cu,
]
[
oxed{h_-=S-3Su^4+3Cu.}
]

Modulo (p), the generic quantities (j',h_-,q,R,Delta,Omega), the
exceptional-slope polynomial and the active-row residue are all nonzero
bounded-degree polynomials.  Thus only (O(1)) residues are locally bad.
A bounded-degree conflict graph then extracts (cp) parameters with
distinct active rows and globally distinct root cube residues.

After lifting (u=p+ho), the exact (h_-) values are pairwise distinct
because the quartic above is strictly decreasing on positive integers.
For (K) selected records,
[
n=4K,qquad R_p(T)ge K=n/4.
]

So **broad ordinary-defect support + exact gap-pair near-injectivity +
generic first-prime geometry still do not imply a sublinear active-row
bound by local algebra alone.**

Explicit certificate: (p=157,k=5,T=31400), with ten selected records,
40 globally cube-score-injective roots and ten distinct exact (h_-)'s.

Proof:
[notes/a08-broad-defect-four-cube-lift.md](../notes/a08-broad-defect-four-cube-lift.md)

Regression:
[experiments/a08_broad_defect_four_cube_lift.py](../experiments/a08_broad_defect_four_cube_lift.py)

**Limitation:** the present positive lift has polynomial height
(Mll p^8), not the critical (Masymp n^2) geometry.

**NEXT:** either lower the height/degree toward the critical regime, or prove
a height-vs-active-row rigidity theorem explaining why this obstruction
cannot enter the genuine high branch.
