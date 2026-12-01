# A05 — logarithmic matching entropy is the exact coloring parameter

**Status.** This weakens the fixed-level input required by the A05 coloring bridge.  A pointwise bound on the number of records per scalar level is unnecessary.  It suffices to control the total number of endpoint-disjoint matchings of logarithmic order.

Let (Usubset[1,M]), (|U|=N).  For an integer (Lge1), define
[
mathfrak M_L(U)
=
sum_{t
e0}
#left{
(r_1,ldots,r_L):
egin{array}{l}
r_i	ext{ are genuine four-distinct records at level }t,\
V(r_i)cap V(r_j)=arnothingquad(i
e j)
end{array}
ight}.
	ag{1}
]
Ordered matchings are used only for convenience.

## 1. Coloring from the matching enumerator

Color every root independently with one of (q) colors.  A fixed (L)-matching uses exactly (4L) physical roots, so the probability it is monochromatic is
[
q^{1-4L}.
]
Therefore
[
mathbb E,#{	ext{monochromatic common-level (L)-matchings}}
=
q^{1-4L}mathfrak M_L(U). 	ag{2}
]
Whenever
[
oxed{
q^{4L-1}>mathfrak M_L(U),
} 	ag{3}
]
there is a coloring with no monochromatic (L)-matching.

Every color class then has
[
sup_{t
e0}
u_t<L.
]
By the A05 matching-number theorem, all color classes are hereditary weighted-(Lambda(8)) good, with only the polylogarithmic loss (L^2) if (L=O(log M)).

This finite coloring can again be derandomized by conditional expectation.

Thus the effective number of required good colors is
[
oxed{
qasymp
mathfrak M_L(U)^{1/(4L-1)}.
} 	ag{4}
]

## 2. Matching entropy exponent

Take
[
L=lceil Clog(2M)ceil
]
and define the logarithmic matching entropy exponent
[
Gamma_L(U)
=
rac{log mathfrak M_L(U)}{Llog N}. 	ag{5}
]
Polynomial prefactors in (M) contribute only (o(1)) to (Gamma_L).

If
[
mathfrak M_L(U)le N^{(gamma+o(1))L}, 	ag{6}
]
then (4) gives a deterministic partition into
[
oxed{
N^{gamma/4+o(1)}
}
	ag{7}
]
hereditary weighted-good classes.

The previous pointwise theorem (c_tle B=N^{eta+o(1)}) implies (gammaleeta), but (6) can be strictly weaker: a few large fixed-level families are allowed provided they do not generate too many logarithmic endpoint-disjoint matchings.

## 3. Fixed-ratio high-branch threshold

Let the fixed-ratio (N^{5+delta}) high branch supply the near-linear high-fold core
[
C_0,qquad
|C_0|ge N^{1-arepsilon},
qquad
|4P(C_0)|le N^{3-delta/2+o(1)}.
]
Using the coloring from (7), some good class meets (C_0) in
[
|D|ge
N^{1-arepsilon-gamma/4-o(1)}. 	ag{8}
]
Hereditary goodness gives
[
|4P(D)|
gg M^{-eta}|D|^4
ge
N^{4-gamma-4arepsilon-2eta-o(1)}. 	ag{9}
]
Since (Dsubset C_0), comparison with the high-fold upper is impossible if
[
4-gamma-4arepsilon-2eta
>
3-delta/2.
]
Thus, after taking (arepsilon,eta) arbitrarily small,
[
oxed{
gamma<1+delta/2
quadLongrightarrowquad
	ext{the fixed-ratio high branch is impossible.}
} 	ag{10}
]

This is the sharp A05 interface for the current high-fold theorem.

## 4. Current unconditional matching-entropy bound

The standard fixed-level completion estimate gives
[
mathfrak M_L(U)
ll
N^4igl(M^eta N^2igr)^{L-1}
=
M^{eta L}N^{2L+2}. 	ag{11}
]
At critical height this corresponds to
[
gammale2+o(1),
]
and therefore only the old square-root coloring scale.

So the exact quantitative successor is:

> save almost one power per added endpoint-disjoint record in a common-level logarithmic matching, enough to push the entropy exponent from (2) below (1+delta/2).

This is weaker than proving the pointwise linear fixed-level theorem and is compatible with known linear-sized fixed-level families.

## 5. Cross-workstream relevance

A07's latest bad-level normal form says that a genuinely superlinear level produces quadratically many eight-root-distinct, widely separated generic pairs after all local deletions.  A04/A09 then provide actual-root rectangle and mixed-resultant expansion.

Those results are naturally suited to bounding (mathfrak M_L): one may penalize repeated generic pair patterns across many disjoint records without needing to bound the original level cardinality one record at a time.

A05 should therefore request a **matching entropy saving**, not necessarily a full pointwise (c_tll N^{1+o(1)}) theorem.
