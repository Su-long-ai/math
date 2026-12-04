# Rooted squareclass wedge incidence: a characteristic-zero higher-order payment with arbitrary outer continuation

**Branch:** `research/incidence-closure-no-prime-menu`  
**Status:** PROVED higher-order incidence/payment theorem. It does not yet supply the required positive wedge lower. The unrestricted scalar eighth remains **OPEN**.

The pairwise exact-secant incidence problem is saturated: a dense roster may use essentially one thin secant per pair. The new rational squareclass compression from the multi-prime branch changes the first genuinely higher-order object.

Fix three distinct integer projector labels
[
Lambda=(lambda_1,lambda_2,lambda_3)
]
from the unconditional true secant tuple and put
[
P_Lambda(X)=prod_{i=1}^3(X+lambda_i),
qquad
Xi(s)=[P_Lambda(s)]inmathbb Q^	imes/mathbb Q^{	imes2}.
	ag{1}
]
Delete the three exact slopes (s=-lambda_i); globally these cost only (M^{o(1)}n^4) true pairs by the fixed-line receiver.

The uniform rational two-torsion theorem gives (M^{o(1)}) exact rational secants in one realized squareclass, and the exact moment-line receiver gives (M^{o(1)}) true companions for one source row and one exact secant. Combining them gives a **rooted squareclass codegree**:
[
oxed{
deg_Delta(E)
:=
#{F:Xi(s(E,F))=Delta}
le L=M^{o(1)}
}
	ag{2}
]
uniformly over every true source row, every nonzero exact level, every realized squareclass, and every subgraph of the genuine marked secant corpus.

This is already an incidence theorem on a three-record object.

## 1. Positive rooted wedge count

Let (G) be any genuine marked ordered-pair graph on the original true rows, across any collection of exact nonzero levels. Define a rooted ordered wedge
[
(E;F_1,F_2)
]
to be **squareclass coherent** when both edges are in (G) and
[
Xi(s(E,F_1))=Xi(s(E,F_2)).
	ag{3}
]

Then
[
egin{aligned}
W_Xi(G)
&=
sum_Esum_Delta deg_Delta(E)^2\
&le
Lsum_Esum_Deltadeg_Delta(E)\
&=
oxed{L,|G|}.
end{aligned}
	ag{4}
]
If distinct targets are required, replace (deg^2) by (deg(deg-1)), and the same bound holds.

Thus the passage
[
	ext{edge}longmapsto	ext{same-source equal-squareclass wedge}
]
costs only a subpower factor. It does not cost the roster size, the number of exact levels, or the number of occupied prime/secant names.

This is exactly the kind of higher-order reuse unavailable for raw exact secant lines.

## 2. Weighted (ell^2) form

Attach arbitrary complex numbers (a_{EF}) to the genuine edges. For each source and squareclass define
[
A_E(Delta)
=
sum_{substack{F:(E,F)in G\Xi(s(E,F))=Delta}}a_{EF}.
]
By (2) and Cauchy inside each rooted atom,
[
|A_E(Delta)|^2
le
L
sum_{substack{F:(E,F)in G\Xi(s(E,F))=Delta}}
|a_{EF}|^2.
]
Summing gives
[
oxed{
sum_Esum_Delta |A_E(Delta)|^2
le
Lsum_{(E,F)in G}|a_{EF}|^2.
}
	ag{5}
]

The symmetric column version is identical because the exact secant is symmetric in (E,F).

Equation (5) is the positive collision form underlying the rational-Haar row contraction. It needs no choice of a good character and no artificial sign.

## 3. Hilbert-valued continuation

More generally attach vectors
[
v(E,F)inmathsf H
]
in an arbitrary Hilbert space. Original reciprocal-row weights, outer records, projection-order coordinates, full-frequency data, B09/carry phases, or deterministic masks may all be included in (v).

Put
[
V_E(Delta)
=
sum_{substack{F:(E,F)in G\Xi(s(E,F))=Delta}}v(E,F).
]
Again using only the rooted atom size (2),
[
oxed{
sum_Esum_Delta
|V_E(Delta)|_{mathsf H}^2
le
L
sum_{(E,F)in G}|v(E,F)|_{mathsf H}^2.
}
	ag{6}
]
There is no factor depending on (dimmathsf H).

Hence **all unread original continuation may remain attached to the physical edge** while the characteristic-zero squareclass collision is paid.

This addresses a central objection to a secant-incidence closure: the payment does not require projecting away outer records and later trying to recover their multiplicity.

## 4. Global unrooted collision bound

There is also a weaker but useful unrooted statement. A fixed squareclass contains only (L) exact secant slopes. Across all exact levels, one fixed exact slope carries at most
[
Lsum_t U_tle L n^4
]
true edges. Hence, after enlarging (L),
[
e_G(Delta)le L n^4.
	ag{7}
]
Therefore the number of ordered edge pairs anywhere in the corpus with equal squareclass obeys
[
oxed{
sum_Delta e_G(Delta)^2
le
L n^4,|G|.
}
	ag{8}
]
The rooted theorem (4) is much stronger whenever the physical source already shares one row.

## 5. Why this is genuinely beyond pairwise ST

For raw secants, a generic roster can have
[
asymp U^2
]
different lines, each containing only its defining two points. Point-line ST then has a terminal (|mathcal L|) term of the same order as the whole square.

The squareclass theorem does not try to reduce the number of thin secants. Instead it supplies a bounded-codegree **colouring of those thin secants**. Equality of the colour is a characteristic-zero elliptic condition, and one source row has only (L) targets in any colour.

Thus a physical construction which creates (K) squareclass-coherent wedges is paid directly by (4), regardless of how many exact secants or prime vectors occur.

This is the first incidence object in this program for which high secant entropy is an advantage rather than an obstruction.

## 6. Interaction with finite-field / cross-prime inputs

The genuine projector primes still matter for provenance:
for the three chosen directions, the named prime in slot (i) divides the numerator of the true rational factor (s+lambda_i) on its unit chart.

However, one must not infer from this that the named prime occurs to odd valuation in (Xi(s)). Therefore finite-field prime marks do **not** by themselves create equality of the exact squareclasses.

Their legal role is upstream: use same-prime geometry, a cross-prime determinant, a hollow (K_4), or another multi-record relation to force two or more physical secants into the same exact squareclass (or to force a bounded menu of squareclasses). Once that collision is established, (4)--(6) pay it with no prime-menu cost.

Likewise the existing cross-prime rich-carrier theorem remains complementary:
- rich exact geometric carrier reuse is paid by cross-prime incidence;
- thin-carrier but equal-squareclass reuse is paid by the present rooted wedge theorem.

## 7. Exact remaining incidence supplier

A sufficient positive supplier now has a very sharp form.

> On a fixed-power fraction of the original weighted scalar mass, construct genuine rooted triples
> [
> (E;F_1,F_2)
> ]
> on unchanged physical rows such that
> [
> Xi(s(E,F_1))=Xi(s(E,F_2)).
> ]
> The outer records may be arbitrary and remain attached.

If the positive source creates more than (L|G|) such wedges, (4) is an immediate contradiction. In a weighted/operator formulation, compare its genuine lower directly with (6).

A cycle version is equally legal if the physical cycle first produces a rooted squareclass collision. Merely knowing that the secants have large fresh denominators, or that their individual projector primes are distinct, is not enough.

## 8. Current closure map

The incidence line is now reduced to the following exact fork.

1. **rich geometric reuse**  
   (	o) existing separated-bank / cross-prime carrier incidence pays it;

2. **thin geometric carriers but squareclass collision reuse**  
   (	o) (4)--(6) pay it at rooted subpower codegree;

3. **fully diffuse in both senses**  
   no bounded-degree carrier is reused and no physical relation yet forces the exact secant squareclasses to collide.

Only branch 3 remains an incidence obstruction. Producing the physical collision supplier there is now more precise than asking for a generic characteristic-zero / finite-field incidence theorem.

**Main scalar eighth estimate remains OPEN.**
