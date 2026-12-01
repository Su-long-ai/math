# A positive-genus special image forces good elliptic reduction over the original field

Consider a genus-one one-place degree-nine image on a pure score
surface, with its rational normalization origin \(O\) given by
the unique geometric place over infinity. Let the original local
field be \(K\) of residue characteristic \(p>3\), with \(L\)
a unit, so that the cubic score surface has its good projective
model over \(\mathcal O_K\). If any geometric component of the
special image closure has positive normalization genus, the
normalization elliptic curve \(E\) has **good reduction over
\(K\)**, not merely potential good reduction.

In particular, the leading-section drop of the
[stable Fermat boundary theorem](fermat-boundary-stable-leading-reduction.md)
forces good reduction over the original \(K\). Conversely all
bad reduction primes of \(E\) away from the score and a fixed
finite set have only rational reduced image components and
are constrained by that note's fixed finite section menu.
This covers additive potentially-good primes as well as
multiplicative reduction primes.

## 1. Original-field equivariance on the stable pointed source

Choose an extension admitting pointed stable-map reduction,
and enlarge to a finite Galois extension \(K'/K\). We use
ordinary stable maps to the projective score model over the
DVR, with mixed-characteristic properness and proper diagonal
as in [Abramovich–Oort, Theorem 2.8 and §2.5](https://arxiv.org/abs/math/9808074).
The generic normalization map is birational onto its image
and is stable; the sole pole \(O\) is rational and is marked.

For \(\sigma\in\operatorname{Gal}(K'/K)\), the conjugate
stable-map model and the chosen model have a canonical
generic isomorphism, because the generic pointed map and the
target are originally defined over \(K\). The relative Isom
space is proper by the proper diagonal, so this generic
isomorphism extends over the full DVR \(\mathcal O_{K'}\);
separatedness gives uniqueness. Uniqueness supplies the
cocycle condition, and the target morphism and marked
section are preserved by the resulting semilinear action.
After passing to a geometric special fibre, its inertia
subgroup acts as identity on the original target. This is
why good reduction of a target obtained by a possibly
ramified \(\sqrt[3]{L}\) change would not suffice in itself.

By properness the stable special image contains each
component of the actual flat image closure. A special
source component \(E_0\) must therefore dominate the
positive-genus component in question. Its normalization
cannot be rational by Lüroth. The genus formula for a
connected nodal curve of arithmetic genus one now gives
one smooth genus-one component \(E_0\), all other components
rational and a tree dual graph. Forget the map and stabilize
as a one-pointed curve. All rational tree branches contract
(the unique mark cannot stabilize a rational leaf).
The stabilized special fibre is the smooth \(E_0\),
with the projected marked point \(O_0\) as origin.
Thus \(E\) has good reduction over \(K'\). Stabilization
is functorial for the action above, and inertia fixes \(O_0\)
even if the original mark was on a rational tail.

## 2. No nontrivial pointed deck inertia

The map from \(E_0\) to the normalization of its
positive-genus image component is nonconstant. Its target
is a smooth genus-one curve: if necessary factor off
a purely inseparable map and use Riemann–Hurwitz for the
separable part. Normalization genus is unchanged by the
purely inseparable Frobenius twist over the perfect
geometric residue field. In the degree-nine application
inseparability is unnecessary: the image has projective
degree at least three, so the special cover degree is at
most three by the total hyperplane degree. After using
the image of \(O_0\) as origin, the nonconstant map is
an isogeny by the rigidity lemma for elliptic curves.

Inertia preserves this map because it acts trivially on
the target and the action on the source is equivariant.
It fixes \(O_0\). Thus an inertial automorphism \(g\)
of \(E_0\) is an elliptic group automorphism and its
difference \(g-1\) maps into the finite kernel of the
isogeny. A map from the connected elliptic curve to a
finite group scheme is constant on geometric points;
as a morphism from a reduced curve it is then constant.
It fixes zero, so \(g=1\). The argument also works for
an inseparable isogeny: no separable-deck hypothesis
is needed for a pointed commuting automorphism.

Choose \(\ell\ne p\). Over \(K'\) the stabilized smooth
proper elliptic model identifies the generic \(\ell\)-adic
Tate module with that of \(E_0\) by smooth proper base
change (equivalently finite étale torsion specialization).
Equivariance identifies the residual inertia action with
the action just proved trivial. Inertia over \(K'\) is
already trivial by good reduction there, so the whole
inertia over \(K\) acts trivially. The
[Néron–Ogg–Shafarevich criterion, Serre–Tate Theorem 1](https://annals.math.princeton.edu/1968/88-3/p05)
gives good reduction over \(K\).

## 3. A chart-independent polynomial bad-prime witness

For bad reduction at \(p>3\) with \(p\nmid L\), all
geometric special image components are consequently
rational. In a primitive section
\[
      \Phi=\alpha s^3+TQ_2+T^2L_1+dT^3
\]
the leading \(\alpha\) cannot drop, since otherwise the
elliptic Fermat boundary would occur in the special image.
Thus all reduced boundary images lie at the prescribed
Fermat flex. The fixed rational-image inventory in §4 of
the linked boundary note now gives a finite geometric
menu for the **whole reduced section**, outside its
fixed finite bad set. Its proof by spreading a
characteristic-zero finite incidence menu works for this
all-bad-prime case without any separate \(j\) hypothesis.

One arithmetic form of the consequence does not require
chart coefficient denominators. Over a fixed number field
containing a normalized rational-image inventory on the
score-one surface, choose a homogeneous \(G(X,Y,Z,T')\)
vanishing on every curve in that finite inventory, but
not on the entire integral score-one surface. Such a
polynomial exists by multiplying one separating equation
per curve. Allow the finitely many coordinate permutations
needed for the prescribed flex, or take their product in
\(G\). Form the nonzero integer polynomial, after a fixed
denominator clearing,
\[
  \mathcal G(X,Y,Z,L)=
     \operatorname{Norm}\!\left(
         \operatorname{Res}_{u}\big(u^3-L,G(X,Y,Z,u)\big)
                          \right),
\]
where the norm is the product of the coefficient conjugates
of the entire polynomial, not the norm of each coefficient. When restricted to \(L=X^3+Y^3+Z^3\), this is
not identically zero: for every fixed nonzero geometric
level, each factor is the pullback of a proper equation by
one fixed score-one scaling, and the score surface is
integral.

For an actual affine point \(P=(X,Y,Z)\) on a chart,
the normalized point at \(p\nmid L\) is
\([X:Y:Z:\sqrt[3]{L}]\) on the good score-one surface after
an unramified extension. Its special reduction is in the
rational-image inventory at every prime of bad
normalization reduction under discussion. Therefore that
prime divides the integer \(\mathcal G(P,L)\), unless the
point is on the proper fixed exceptional locus
\(\mathcal G(P,L)=0\). This is a polynomial-height
**actual source witness independent of the selected
chart**, for all bad normalization primes (away from the
score and the fixed finite exceptions).
It does not control discriminant depths or freely varying
good-prime neighbors on an arbitrary-height chart.
