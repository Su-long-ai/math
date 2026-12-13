# High divisor footprints with doubled ninth fibres

**Partial structural exclusion for supplied cuts, not a scalar \(T_8\) bound.**
Use the smooth rational four-score threefold \(X_H\), its Fermat cubic
surface at infinity, the four Fermat curves \(E_i=\{t=X_i=0\}\cap X_H\),
and the notation \(d,d_i,b_i,v_i\) of
[the bounded-divisor reduction](original-bounded-four-head-surface-divisor.md).
Assume all six raw coordinate pairs on the supplied geometrically
integral \(W_H\) are algebraically independent, and
\(d_i\in\{3,6,9\}\), with \(b_i\le4,2,2\) respectively. The genus-zero
quadratic-base arithmetic refers to the genuine rich ninth-fibre
stock at critical height, not to arbitrary rational points.

## 1. Seventh stratum: all mixed footprints and an exact residual top

The relation \(3(d-v_i)=b_i d_i\) and \(\sum_i v_i\le d\) gives at
least three double ninth heads at \(d=7\). If exactly three, the other
has movable class four (a double sextic or four planes) or three
(a single ninth or a triple plane). In the first case the infinity section is
\((\prod X_i)X_j^2 L\) with \(L\) linear; in the second it is
\(c(\prod X_i)X_j^3\), where \(j\) is the exceptional head.
Choose a double ninth head \(i\) with its first \(X_i\)-normal
coefficient nonzero; one exists since a nonzero linear \(L\)
cannot vanish on all three corresponding \(E_i\)'s. Its first
normal equation on the pencil blowup is
\(x_i A_i+C_i=0\), where, in the remaining slots,
\[
 A_i=X_j^3X_kX_\ell L|_{E_i}
       \quad\text{or}\quad
 A_i=cX_j^4X_kX_\ell .
\]
The three zero sets of the three coordinate functions on \(E_i\)
are disjoint reduced triples. In the first case nine odd
multiplicities cannot all be repaired by the degree-three
restriction of \(L\); in the second six odd multiplicities remain.
If \(-C_i/A_i\) were constant, the common fixed boundary of the
two conjugate cubic factors would make the divisor of \(A_i\)
even, a contradiction. Thus the first normal equation is a
nonconstant graph, smooth in the strict transform at its generic
point because the first derivative in \(x_i\) is \(A_i\ne0\).
It gives a dominant rational map from the fixed Fermat elliptic
curve \(E_i\) to the quadratic Stein base \(B_i\), over \(\mathbb Q\).
The argument for the fifth stratum
[there](original-three-five-divisor-and-double-plane-payment.md#2-all-d5-surfaces)
now applies: genus one gives rank zero and uniformly bounded
rational anchors; genus zero is the quadratic cover arithmetic.
The latter has more than enough richness: a ninth component
supplies at most \(L M^{1/9}\) true words, so a level with
\(\ge R/L\) hits has at least \(R/(L M^{1/9})\) distinct anchors,
at least \(n^{7/9+\delta-o(1)}\) in the critical transfer.
The same quadratic arithmetic that needs sextic anchor richness
there needs no extra input here. Points common to two conjugate
fibres cost \(O(n)\) at each \(H\), so actual good anchors are
rational on the base.

If instead all four heads are double ninth, \(v_i=1\) for all
and \(P_\infty=(\prod X_i)L_3\) with \(L_3\) cubic. To avoid the
same Fermat-curve payment, for every \(i\) the restriction
\(L_3|_{E_i}\) is zero or proportional to
\(\prod_{j\ne i}X_j\). Indeed the alternative first coefficient
\(A_i=(\prod_{j\ne i}X_j)L_3|_{E_i}\) must have an even divisor;
the second factor has just enough degree to meet the nine
prescribed simple zeros and can have no additional zeros.
Subtract the sum of the four indicated square-free cubic
monomials. The difference vanishes on all four \(E_i\)'s and
has degree three; since their union has class four hyperplanes,
the difference is zero as a section of the Fermat surface.
Thus the surviving \(L_3\) is fully square-free modulo the
ambient cubic. This is only an exact residual top condition.

## 2. Eighth stratum: a parity gate at infinity

For \(d=8\) the footprint is necessarily four doubled ninth
heads and \(v_i=2\) for all. Scale \(P_\infty=(\prod X_i)^2\).
Among the four quadratic bases \(B_j\to\mathbb P^1_{x_j}\),
**at most one can ramify over infinity**. Otherwise choose a
different head and take a geometrically integral ninth component
of its geometric generic fibre. Its normalization has infinity
divisor of total degree nine. At a branch at infinity, at most
one of its remaining three raw homogeneous coordinates vanishes
on the Fermat curve. Hence at least one of the two infinity-
ramified head coordinates has the full pole order given by
this branch's infinity multiplicity. The map of the normalized
ninth component to its Stein base is nonconstant (pair
independence), and every pole of that raw coordinate has even
order by ramification of the base. Therefore every infinity
multiplicity is even, contradicting their degree nine.

## 3. Normal forms at an unramified higher-genus eighth head

Work over \(\mathbb C\) and fix a head \(i\) of genus at least
two, unramified over infinity, with \(x=x_i\). Its base has
function field \(\mathbb C(x)(\sqrt{\Delta(x)})\) for square-free
\(\Delta\) of even degree at least six. Write \(Y\) for the
other three coordinates. The two degree-nine components are
cut by cubic sections, by the generic specialization argument
at the good rational levels. On \(E_i\) their boundary sections
define a morphism \(B_i\to\mathbb P H^0(E_i,O(3))\). The product
over the involution descends to the boundary degree-two normal
pencil on the \(x\)-line (degree at most two after cancelling
a common scalar). Multiplication has pullback \(O(1,1)\), so the
boundary map has degree at most two. At genus at least two that
map is constant or factors through the hyperelliptic map: a
nonconstant degree-two complete linear series is the unique
hyperelliptic pencil, and a degree-one map is impossible.
Thus there are two types:
* **Moving invariant boundary.** The normalized top cubic
  is a primitive pencil \(\ell(x)=x\prod Y+B(Y)\) modulo the
  ternary score cubic at infinity. Its norm scalar is constant.
  Write \(\lambda=1\).
* **Constant boundary.** The normalized top cubic is
  \(\prod Y\), with norm scalar \(\lambda(x)\) quadratic of
  nonzero leading coefficient. This follows since the
  coefficient of \(x^2\) in the normal pencil is \((\prod Y)^2\).

Normalize the factors at the true affine ternary score surface
using one fixed pure-cube gauge. Their product modulo score is
\(P=\lambda Q Q^\sigma\). For completeness, at each finite DVR
place of \(B_i\), let \(v(Q)\) be the minimum on the normal
monomial coefficients. The score equation is monic in the
removed pure cube and its reduction is integral: the leading
smooth ternary Fermat form is irreducible. Thus this valuation
is multiplicative. Both \(v(Q),v(Q^\sigma)\le0\) from their
primitive common boundary top, so \(v(Q)\ge-v(\lambda)\).
Consequently \(\lambda Q=G+\sqrt\Delta L\) with \(G,L\)
polynomial in all affine variables: the finite-place valuation
test gives integrality in the quadratic normalization, and a
denominator on the multiplier of \(\sqrt\Delta\) would have a
pole even at a ramified place. At infinity set \(Y=x\widetilde Y\).
The common leading cubic coefficients supply growth at least
\(x^4\) for each moving factor and at least \(x^3\) for each
constant-boundary factor. Multiplicativity after normalization
at infinity uses the integral scaled cubic with initial
\(\sum\widetilde Y^3+1\). The degree-eight norm bound then gives
both growth bounds exactly. In the original ring this proves
\[
 \lambda P=G^2-\Delta L^2,\quad
 \deg G\le 4+\tfrac12\deg\lambda,\qquad
 \deg L+\tfrac12\deg\Delta\le 4+\tfrac12\deg\lambda .                    \tag{1}
\]
These are total degree bounds; no per-slot estimate on the raw
anchors was substituted.

The top anti part in (1) actually **cannot** reach its allowed
total degree \(8+\deg\lambda\). Otherwise, on the Fermat surface
at infinity, the left side is a scalar times
\(X_i^{\deg\lambda}(\prod X_j)^2\), whereas the right factors as
\[
       (\bar G-c X_i^{(\deg\Delta)/2}\bar L)
       (\bar G+c X_i^{(\deg\Delta)/2}\bar L).
\]
Each factor is a coordinate monomial up to scalar because its
zero divisor is supported on the four irreducible \(E_j\)'s;
a divisor with given exponents determines that section up to
scalar. The two exponents on \(X_i\) must both be
\(1+\deg\lambda/2\), since their sum is \(2+\deg\lambda\) and
their difference of monomials is divisible by \(X_i^3\).
After dividing by this common \(X_i\) power, their restrictions
to \(E_i\) must agree. The other coordinate-zero sets on \(E_i\)
are disjoint reduced triples, so their three remaining exponents
and scalar factors agree. Their difference is identically zero,
contrary to the anti top assumption.

Hence at a moving head necessarily \(\deg\Delta=6\) and \(L\)
is a nonzero constant. At a constant head either \(\deg\Delta=6\),
\(\deg L\le1\), or \(\deg\Delta=8\) and \(L\) is a nonzero
constant (larger even degrees would reach the excluded top or
exceed the initial bound). Up to the sign of \(G\), with
\(F_i=G/\sqrt{\lambda}\) expanded at infinity, all cases have
the same leading degree-four term \(\Pi=\prod X_j\).

## 4. Two such heads are impossible

Suppose two infinity-unramified higher-genus heads \(i,j\)
survive. Work at \(t=0\) in the homogeneous affine cone ring
localized by \(X_iX_j\) and complete in \(t\). A constant-head
\(\sqrt{\lambda}\) has initial \(cX_i/t\) and its binomial
expansion uses no denominators except powers of \(X_i\).
Moving \(\lambda=1\) needs no expansion. Thus after the indicated
powers of \(t\) all leading identities take place in the
localized Fermat ring, and one can restrict them to \(E_k\)
for either \(k\notin\{i,j\}\) at \(X_iX_j\ne0\). With
\(A_i=\Delta_i L_i^2/\lambda_i\),
\[
                  (F_i+F_j)(F_i-F_j)=A_i-A_j .                         \tag{2}
\]
Here \(F_i+F_j\) has initial \(2\Pi\) of degree four, and
\(A_i,A_j\) have growth degree at most six. Use the coefficient
of total growth six in (2); on \(E_k\) it is zero on the left.
The respective degree-six terms on the right are zero, or
squares of one of \(c_i X_i^3\) and \(X_i^2\ell_i\), with
\(\ell_i\) linear. Equality of squares on the integral \(E_k\)
forces the square roots to agree up to sign. The zeros of \(X_i\)
and \(X_j\) there are disjoint reduced triples. A nonzero linear
section of \(E_k\) cannot supply twice a reduced triple to its
vanishing divisor of degree three. Consequently both square
roots vanish identically on \(E_k\). The two choices of \(k\)
force both degree-six terms to be absent: the linear form could
not be proportional to two different raw coordinates. This
also excludes the moving and degree-eight-discriminant forms.

The only remaining case has constant boundary, degree-six
\(\Delta\), and a nonzero constant \(L\) on both heads. Now the
right of (2) has degree-four top \(c_i X_i^4-c_j X_j^4\).
Again use the degree of the left and restrict to either
\(E_k\) to see that this same top would have to vanish there.
It cannot, since \(X_i:X_j\) is nonconstant on that Fermat
curve. This proves the structural exclusion.

Together with the parity gate, an eighth-stratum surface has
at most two genus-at-least-two heads. Genus-zero doubled bases
are already paid by the quadratic arithmetic; genus-one moving
non-invariant boundary maps and other elliptic configurations
are **not** excluded here. These geometric arguments need no
finite calibration, make no code changes, and do not supply
a cut or prove avoidance of every eighth-stratum surface.
