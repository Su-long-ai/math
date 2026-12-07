# Two score labels and one actual gap ratio form a finite three-dimensional native code

**Unrestricted scalar eighth moment OPEN.** This is a local code
for the [two physical recuts](https://github.com/Su-long-ai/math/commit/03eb30e7331b4921bfb6f5e28f131a409e5a3477)
at the *same* original score. It supplies neither a joint cold
weight estimate nor the second score co-bin on an already
selected one-direction stock. The finite ordinary code does
not apply when the raw residues are already internally matched
and inseparable, as in [the divided matching chart](support-native-matched-normalized-two-projection.md).

Use the actual four roots \(z=(x,y,u,v)\) and
\[
 C=f(x)-f(y)-f(u)+f(v),\quad
 G_1=f(x)-f(y),\quad G_2=f(x)-f(u),\quad
 R_1=(u-v)/(x-y),\quad R_2=(y-v)/(x-u).
\]
For a receiving quartet \(z'\) with the **same** \(C,G_1,G_2\)
at the specified precision, the four score shifts satisfy
\[
             f(z'_i)=f(z_i)+W\quad\text{for every }i              \tag{1}
\]
with one common \(W\). This is a literal linear identity in
the score values, not equality of raw roots. It is also not
available from only one of \(G_1,G_2\).

## 1. One supplied ratio gives a uniformly finite field fibre

Work over a field of characteristic zero or characteristic
\(p>4\), with leading coefficient depressed and monic.
In the nonpure case assume \(p\nmid\kappa\); the case
\(\kappa=0\) is taken separately. The four actual source
scores \(f(z_i)\) must be distinct in this field, which is
an honest ordinary unary screen. Fix either ordinary
nonzero ratio \(R_1\) or \(R_2\).

Over an algebraic closure of the constant field, consider
the four covers \(f(Z_i)=W+f(z_i)\). For pure cubes their
Kummer classes are independent: the four linear polynomials
have four different simple zeros, so their valuation
vectors are independent modulo 3. For nonpure cubics
each degree-three field is irreducible (the cubic map on
\(\mathbb P^1\) has degree three), with splitting group
\(S_3\) since its discriminant has two simple roots.
Its branch pair is obtained from the same two distinct
critical values by translating by \(-f(z_i)\).
The four distinct branch pairs form a forest:
within each orbit of translation by the nonzero difference
of the critical values, the edges are from one line graph
(in positive characteristic a cycle of length \(p>4\)).
Thus the four discriminants have independent squareclasses,
since every nonempty subforest has an endpoint of odd
degree. The four \(S_3\) splitting fields are independent:
an intersection of the next \(S_3\) field with the
previous direct product has a nontrivial normal quotient
only if its quadratic subfield is in the previous
compositum; all such quadratic subfields correspond to
products of the previous discriminants. This contradicts
the forest independence. Induct on the four fields.

A preserved \(R_1\) is the linear relation
\(Z_u-Z_v-R_1(Z_x-Z_y)=0\); the other ratio is analogous.
The relation is nonzero in the generic compositum, since
one can move a single root at one site without moving the
others. The product algebra from the four monic cubics
is free of rank \(3^4=81\) over the polynomial ring in \(W\).
It is a field after passing to the generic fraction field
by the preceding independence. The multiplication matrix
of the linear relation has entries affine in \(W\) in the
standard monomial basis. Its determinant is a nonzero
polynomial in \(W\) of degree at most 81. At any field
solution of this relation its specialization is zero
(the corresponding unital evaluation sends the linear
relation to zero). There are at most 81 choices of \(W\),
and each gives at most \(3^4\) root tuples. Thus
\[
                (C,G_1,G_2,R_i)\text{ has }O(1)
                  \text{ actual residue states for }i=1,2 .
\]
This does not assert simple roots of that determinant or a
uniform mod-\(p^a\) count at its singular specializations.

## 2. One of the two true ratios gives a unique identity lift

Suppose the four raw source residues are distinct modulo
\(p\), all \(f'(z_i)\) are units and
\((R_1,R_2)\ne(1,1)\) modulo \(p\). Study the **identity**
branch \(z'_i\equiv z_i\bmod p\), so that \(W=0\bmod p\).
Hensel lifts each of the four roots uniquely as a power
series in this \(W\); its derivative at zero is
\(g(z_i)=1/f'(z_i)\). The derivatives of the two linear
ratio conditions cannot both be zero. If they were,
\((g(x),g(y),g(u),g(v))\) would lie in the joint kernel
of
\[
       U-V-R_1(X-Y),\qquad Y-V-R_2(X-U).
\]
These are independent linear forms (their last
coefficients agree, so equality would force
\(R_1=R_2=1\)). Their kernel is the span of the constant
vector and the actual source vector. Then \(g(z_i)=a z_i+b\)
for the same \(a,b\) at all four sites, making
\((a z+b)f'(z)-1\) a degree-at-most-three polynomial with
four distinct roots. It cannot vanish identically since
\(f'\) has degree two with leading coefficient 3.
Thus at least one genuine ratio has nonzero derivative.
Prechoose that ratio from the actual source: on this
branch and at every depth \(p^a\), the same corresponding
\(G_1,G_2,C,R_i\) force \(W=0\) and all four raw coordinates
identical modulo \(p^a\). Other field branches are not
included in this identity-lift claim.

There is also a direct full four-tag conclusion without
a derivative: if both ratios agree at depth \(p^a\)
and the four source residues are distinct, the two
linear equations above make \(z'_i=a z_i+b\) throughout
that depth (the rank-two minor and one source gap are
units). The unit Vandermonde on four actual raw sites
and (1) force \(a^3=1,\ b=0,\ \kappa(a-1)=0,\ W=0\)
in the residue ring. In the nonpure unit chart, or for
pure cubes at \(p\equiv2\bmod3\), this is literal raw
equality; otherwise there are at most three root-of-unity
raw scalings.

## 3. The positive billing distinction

These results are actual three-coordinate native
receivers, not simultaneous marginal estimates.
At small \(p\), finitely many finite-field tuples
can still have many physical integer lifts; the weights
in one residue bin can be large. Nor is the second
score co-bin supplied by a unary pruning choice in only
one recut. Even formal completion of two independent
Jacobi kernels would have norm \(O(p)\), so a flat
three-coordinate cap \(p^{-3}\) would give \(p^{-2}\)
at the **two-score** positive baseline, not an automatic
power advantage. The original one-score signed problem
must still obtain a genuine nonprincipal signal or a
separate arithmetic saving.

[Exact executable check](../experiments/support-native-three-tag-shadow.js)
enumerates actual residue quartets in six fields for
\(\kappa=0,5\), verifies all four-tag ties, and explicitly
tests the identity \(p^2\) lifts. The maximum observed
three-tag fibre is 15, not used in the proof. It also
exhibits many real cases where the first ratio is critical
and only the second has a unit derivative; using the first
everywhere would be incorrect.
