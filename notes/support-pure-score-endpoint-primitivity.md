# Fully primitive pure half-arcs over the actual switched score

**Scope.** This is a local upgrade on the licensed genuine pure B04/A05
cycle pack, with native \(p\mid t\ne0\), the independently marked
\(q\mid a_e-a_f\ne0\), \(q\nmid t\), and the original four pads.
It keeps the common variable \(S\) equal to the **absolute switched
score**, not \(W\), \(W^3\), or a replacement colour. It gives
complete projected endpoint degree and the exact possible intersection
of the two geometric normal closures. It does not bound the population
of distinct profile pairs, or replace any global weighted supplier.

## 1. A paid leading field Gram

On a true oriented block \((X,Y,A,B)\) use
\[
h=Y-X,\quad m=A-B,\quad H=m-h,\quad
C=(A-X)^2-(B-X)^2-h^2,\quad
D=(A-X)^3-(B-X)^3-h^3 .
\]
The physical switch shape is \(\alpha=m/h,\ L_0=(B-X)/h\);
then \(\sigma=H/h=\alpha-1,\ A_1=C/h^2,\ A_2=D/h^3\).
In addition to the two own branch classes
\(\Theta=C^2-HD\) and \(\Pi\) in the
[original-scale square Gram](support-pure-rational-first-branch-square-gram.md),
one can test the exact class
\[
  \mathcal I=3I,\qquad I=3C^2-4HD .
\]
The two nonunit multipliers at physical infinity are the roots
of
\[
 A_2T^2+(-2A_2+3A_1)T+A_2-3A_1+3\sigma .
\]
Its discriminant is \(3I/h^4\); the factor of \(3\) is part of the
actual leading quadratic field.

At fixed front \((X,Y,A)\), put \(v=A-Y,\ z=B-(X+v)\).
The monic front polynomial \(-I\) equals
\[
             z^4+12vhz^2-12vh(h-v)z-12v^2h^2 .
\]
Its cubic coefficient recovers the centre \(X+v\), its next two
coefficients recover \(vh\ne0\) and \(h-v\), and their quadratic
recovers \(h,v\) in at most two ways. Thus its exact coefficient
fibres are bounded. Every product of a subset of the three monic
front polynomials \(T_3=\Theta/(A-Y)\), \(T_4=\Pi/16\), and \(-I\)
is squarefree away from a fixed nonzero polynomial gate in the
front: at \((X,Y,A)=(1,3,5)\) the respective factors are
\[
 (B-5)(B^2-10B+5),\quad (B^2+3)(B^2-2B+13),\quad
 (B-3)^4+48(B-3)^2-192 .
\]
Their degree-eleven product is coprime to its derivative modulo
101 (exact regression below). A bounded assignment of the roots
of the total product to the factors and the inverse for any
one nonempty factor show bounded coefficient fibres for all
these products. The fixed exact front exceptions cost
\(O(n^{5+o(1)})\) raw: there are \(O(n^2)\) bad fronts,
\(n\) true fourth-root choices, and at most \(n^{2+o(1)}\)
opposite completions at the same nonzero level. The zero class
after good fronts is handled by a bounded number of fourth
roots per front.

Consequently the same signed one-sided test and the same
front/back CRT Gram apply to all six classes
\((\Theta_e,\Pi_e,\mathcal I_e,\Theta_f,\Pi_f,\mathcal I_f)\)
on the **same two original actual four-root blocks**, with no
new roots. In a fixed power excess
\(T\ge n^{5+\delta}\) the sector with a nontrivial relation
among these six classes modulo the span of the actual nonzero
\(t,u,p,q\) costs \(T n^{-\delta/6+o(1)}\), with the same
divisor-indexed original labels as in the prior Gram. This is
a statement about exact rational square classes, **not**
independent splitting at divisor-selected \(q\). If only the
two original p-pads are needed, take the same assertion with
\(q,u\) omitted and use the same raw-to-p-only transfer. Thus,
on a fixed bounded edge-disjoint pack inside a licensed good
native cell, an exact class collision between any two fixed
opposite cycle slots can also be removed: each such pair
determines its two cycles and has only \(O_k(1)\) possible
marked-position choices, and the marked q attaches to the
nonzero switched difference of the marked blocks, not to the
two other slots. Use the p-only rare-pair mask and the q row
upper pads, not a new q-label on those other slots. No
within-cycle field independence is inferred.

## 2. Full endpoint degree over the original score

Write \(r=(U-W)/W\) for the first edge of a stored oriented
arc, \(P(W)=W^3\), and \(S=W^3-U^3\). Then
\[
 W^3=\frac{t}{rQ(r)},\qquad
 S=-t\,\frac{G(r)}{Q(r)},\qquad
 Q=A_2r^2+3A_1r+3\sigma,\quad G=r^2+3r+3 .
\]
Retain the old sources/shape/leading gates, including simple
nonzero multipliers in both directions; in this form \(Q,G\)
are coprime since a common root is a forbidden nonunit
multiplier which is a cube root of unity. The first map to
\(S\) consequently has degree six. Let \(W_0=W\), \(W_1=U\),
and \(W_L\) be the last physical coordinate of a bounded arc.
Assume its actual geometric field over \(k(W_0)\) has the
full degree \(3^L\) supplied by the native innovation
conditions. Over \(k(S)\) its degree is then
\[
                          d_L=6\,3^{L-1}.
\]

There is one new first-edge gate. For the two nonunit
multipliers \(\mu_\pm\) put \(u_\pm=\mu_\pm^3/(1-\mu_\pm^3)\).
Require them distinct modulo roots of unity. Both values lie
in a splitting field of degree at most two, so their ratio is
torsion only if
\[
                     u_+/u_-+u_-/u_+\in\{-2,-1,0,1,2\}.
\]
This is a fixed algebraic exclusion in the rational shape
after clearing denominators, not an assumption about a
contour-dependent multiplicative group. At
\((\alpha,L_0)=(2,2)\) the leading quadratic is
\(55T^2-77T+25\); its two roots are positive, distinct, and
strictly below one, and then the two \(u\)'s have positive
distinct ratio, not torsion. The shape test is therefore a
nonzero polynomial and is payable on the original eight at
\(n^{5+o(1)}\) by the
[native fixed physical polynomial cut](support-native-physical-polynomial-prime-cut.md).
For the exact gate alone, the exact root-grid zero bound
already suffices. Apply the test to the finitely many stored
traversal-role choices.

Over characteristic zero at \(S=\infty\), let the uniformizer
satisfy \(\tau^3=1/S\). The two possible quadratic leading
\(r\)'s are the roots of \(Q\); each gives three simple choices
for the leading coefficient of \(W_0\) over \(k((\tau))\).
Each subsequent step has its three simple Hensel choices.
The final leading **cube** coefficient is
\[
      \lim W_L^3/S
        =u_\pm\prod_{i=2}^{L}\mu_i^3 ,
\]
where the sign comes from the first leading \(r\), and
\(\mu_i\) runs over the three leading roots for its oriented
step. On the free part of the finitely generated group of
all these constants, a real linear functional can separate
the two first seeds and the three choices within each later
step. Selecting each unique maximum makes a unique leading
cube product. Within the three lifts of that one tuple the
leading coefficient of the last **physical** coordinate
differs by a cube root of unity; scaling all physical
coordinates by the same cube root of unity preserves the
literal pure transition equations. Each physical leading
coefficient in that tuple therefore has one embedding
above it. The embedding extension count gives
\[
                     k(S,W_L)=K_{\rm arc}.
\]
Only one unique leading choice was needed; it is not claimed
that all products are different. The argument does not
pretend that torsion tests in a finite field retain this
multiplicative argument.

To retain the projection degree at an actual q, work
instead in the explicit finite algebra over
\(\mathbb Q(S)\): the first quadratic for \(r\), the
pure cubic for \(W_0\), followed by each monic literal
transition cubic, with coefficients in the preceding
algebra. The leading first quadratic and the inverse of
\(rQ(r)\) can be fixed by denominators over \(\mathbb Q(S)\).
Its rank is \(d_L\). In this explicit basis the columns
\(1,W_L,\ldots,W_L^{d_L-1}\) have a nonzero determinant by
the characteristic-zero proof. For fixed arc length its
numerator and the coefficient denominators have bounded
degrees and polynomial height in \(M\).
Preserve one nonzero coefficient of each needed
numerator/denominator under reduction. This loses \(O_k(1)\)
large q per fixed exact arc and preserves the power-basis
rank over \(\mathbb F_q(S)\) and after base-field extension.
With the separately supplied full geometric arc reduction,
the reduced endpoint field is again the whole arc. On a
fixed pack the removed q labels cost \(O_k(En)\) original
pairs: at a fixed q and target a true opposite same-q-colour
edge has at most \(O(n)\) choices on the original whole-q
root-score-clean support. This is a power loss from the
same local raw budget \(E^2\), with the same four pads.

## 3. The exact intersection of the geometric normal closures

Now work at the **actual marked q**, geometrically over
\(k=\overline{\mathbb F_q}\), after good reductions. The
first finite score-branch palette of a pure arc consists of
the two roots of its
[own quadratic score branch polynomial](support-original-score-quadratic-branch-decoder.md)
and the Kummer point
\[
                           S_K=-t/\sigma .
\]
In the first quadratic \(k(r)/k(S)\), any non-infinite place
other than its two critical values is unramified. In the
cubic over \(k(r)\), \(r=0\) is the finite-score Kummer
point; both roots of \(Q\) map to \(S=\infty\), and the zero
at \(r=\infty\) has order three, hence no cubic
ramification. Extra branch values from later steps are all
contained in the original shifted-score delayed palette.
Fixed leading, separability and degree tests for these
palettes are polynomial-height and already within the
per-arc good-q budget.

There is a **canonical cyclic cubic** in the geometric
normal closure of every first cover. Set \(A(r)=t/(rQ(r))\).
Multiplying a cube root of \(A(r)\) and one of its
quadratic conjugate gives a cube root of the norm
\(\operatorname{N}_{k(r)/k(S)}A(r)\).
The pole order of the norm is one at \(S_K\) and two at
infinity, apart from the order-three zero pushed down
from \(r=\infty\) (if finite points coincide, add these
orders). Thus its class modulo cubes over the algebraically
closed constant field is \((S-S_K)^{-1}\).
Equivalently the canonical field is
\[
                      k(S)\bigl(\sqrt[3]{S-S_K}\bigr).
\]
This is a subfield of the **normal closure**; it need not
be a subfield of the original non-Galois degree-six
first field.

Use the [same fixed uniform pack](support-uniform-delayed-branch-pack.md)
with the score version of its delay interpolation. Remove
delayed-v-full aliases in both directions, taking as the
full reference the polynomial containing all three first
score branches and its delayed terms. Also remove
quadratic-first-v-full-first in both directions by the
[collective nonrational alias sieve](support-collective-nonrational-branch-alias-sieve.md).
For the last application the tested two branches are the
quadratic score branches, irreducible over \(\mathbb Q\)
after the exact \(\Pi\)-square Gram. The reference includes
its whole first palette, including its rational Kummer
point. The same old q labels specialize the interpolation
resultant; any exact target root gives both conjugate
values. There are at most eight shapes for that pair
by the two-branch score decoder, and boundedly many actual
blocks for a prescribed exact \(a,t\) and shape. The
eight-variable affine Bézout proof bounds the resultant-zero
physical carrier by \(O(n(1+d)^7+d)\) with
\(d=O(n^{1.5\eta})\), as in that sieve. Thus each removal
costs \(O(E^2n^{-\eta})\) on the fixed eligible pack for a
small fixed \(\eta>0\). No hypothetical prime labels are
introduced. Finite old-q reduction losses also fit the
\(O_k(En)\) bound just proved.

Let \(N_e,N_f\) be the full geometric normal closures of
the two true anchored half-arcs over \(k(S)\). After the
above removals, their only possibly common branch points
are \(\infty\), and \(S_K\) if the original mod-q values
of \(\alpha\) agree. In the common-\(S_K\) case no quadratic
or delayed branch of either cover can occur at that point:
it would be an already removed alias with the other
Kummer point. Both normal closures therefore have inertia
order three there, since tame normal-closure inertia is the
least common multiple of the original ramification
indices above the place. For n large \(q\) exceeds the
fixed degrees of the covers, hence their normal closures
are tame (their groups embed in symmetric groups of those
degrees). A nontrivial tame geometric Galois cover of
the projective line cannot branch at only one point.
If branched at two points then it is cyclic and totally
ramified at both: for group order \(D\) and inertia orders
\(e_1,e_2\), Riemann--Hurwitz gives
\(2-2g=D/e_1+D/e_2\le2\), forcing both indices \(D\).
Thus
\[
 N_e\cap N_f=
 \begin{cases}
 k(S), & \alpha_e\ne\alpha_f \pmod q,\\
 k(S)(\sqrt[3]{S-S_K}), & \alpha_e=\alpha_f \pmod q .
 \end{cases}
\]
For the second case, the inertia bound gives degree at
most three and the already identified common canonical
field gives equality.

The exception is real even with different **exact**
ratios. Take blocks \((13,5,18,51),(6,3,4,50)\),
\(t=-124747\), \(p=251\mid t\), and
\(q=269\mid 2072-189\) with \(q\nmid t\).
The exact ratios are \(33/8,46/3\); their cross
determinant is \(-269\). All sixteen signed cubes are
distinct nonzero at each mark. In the actual q score
row \(S=189\), the two covers are unramified there;
their own quadratic polynomials are coprime modulo q,
but their Kummer point is \(64\) for both. The first
cover normal closures alone therefore already have
the same cyclic degree-three subfield. This is a finite
genuine fixture, not a lower bound for many cycles.

## 4. A bounded relative cut, not a supplied forecast

In particular the endpoint primitive fields
\(K_e=k(S,W),K_f=k(S,V)\) over the original score have
degrees \(d_e,d_f\) as above. For each geometric
component of their fibre product,
\([K_eK_f:K_e]\ge d_f/3\) (use the two normal
closures and their intersection); in the distinct-alpha
case use \(d_f\) instead. Consequently no nonzero relation
\(J(S,W,V)\) of degree in \(W\) below \(d_e\) and in \(V\)
below \(d_f/3\) can hold identically there: the coefficient
of some \(V\)-power is a nonzero polynomial in \(W\) over
\(k(S)\), then the \(V\)-degree is below its minimum
degree over \(K_e\). For fixed bounded-degree \(J\), the
retained two half words therefore have only boundedly
many joint lifts satisfying this extra cut with the
shared original \(S\) free, by affine Bézout on the
literal finite transition systems. There is no vertical
positive-dimensional component: the first score fibre
has at most nine finite physical endpoint pairs by the
linked score lemma, and every later monic transition
remains finite. The same holds at
an actual good q, with real-root lifts by the original
whole-q injection. This never estimates the number of
possible half-word pairs nor forces \(J\) on the supplier.
The branch-disjoint bulk may still carry the entire
weighted lower.

[Exact front-polynomial and two-original-mark regression](../experiments/check_support_pure_score_endpoint_primitivity.js).
