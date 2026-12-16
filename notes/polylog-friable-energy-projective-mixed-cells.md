# Nonparallel smooth projective cells past linear height

2026-12-16 UTC. **Local improvement for genuine primitive pairs,
including a translated congruence in a narrower band.** This extends
the actual two-coordinate projection bound in the
[balanced plane note](polylog-friable-energy-balanced-plane-height.md#2-a-uniform-true-cap-through-the-origin-even-at-bn).
The global fourth-moment problem remains open.

Use the fixed cutoff and the [mixed-cell estimates](polylog-friable-energy-mixed-cell-ap.md).
All positive smooth coordinates below can be restricted to arbitrary
substocks. The constants implicit in \(X^{o(1)}\) are uniform for
fixed polynomial ranges and margins. For hard signs one first fixes
the signs and changes the coefficients accordingly.

## 1. A projective congruence and a simultaneous real window

Let \(P\ge Q\ge1\), \(V=PQ\) polynomial in \(X\).
Take primitive pairs \((x,y_1)\) of smooth integers in
\([P,2P]\times[Q,2Q]\), each coordinate a unit modulo an integer
\(m\ge1\). Fix a unit \(a\bmod m\), a real \(r\), \(W\ge1\),
and require
\[
        x\equiv a y_1\pmod m,\qquad
        |x/y_1-r|\le C P/(QW).
\]
Put \(R=mW,\ J=V/R\). Suppose
\(0<\omega_-\le\omega=\log_V R\le\omega_+<1/(1+3\theta)\),
where \(\theta<1/3\) is a valid uniform exponent for the
[nonzero smooth gap](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts)
at the polynomial subheights in use. The count \(M\) satisfies
\[
                       M\ll X^{o(1)}J^{1/3}V^{-c}               \tag{1}
\]
for some \(c>0\). For the part near and above \(\omega=1/2\),
only a nonzero-gap exponent on heights at least \(V^{1/4}\) is
needed to specify the upper endpoint. The lower subranges may
use their own weaker fixed exponent.

Choose \(t>0\) sufficiently small, with
\[
 \begin{split}
 t&<\min(1/8,1-\omega_+),\\
 (\theta+2/3)t&<1/3-(\theta+1/3)\omega_+,\\
 (\theta+1/3)t&<(1/3-\theta)\omega_- .
 \end{split}
\]
If \(R\le Q V^{-t}\), Theorem 1 of the mixed-cell note applies
on both sides: each real bin of width \(P/W\) links to a bounded
number of bins of width \(Q/W\), and conversely. Indeed when \(W\)
is large a nonempty window forces \(r\asymp P/Q\); for bounded
\(W\) the real condition can be dropped at constant cost.
Both residue degrees are one. This gives (1).

Otherwise \(L=J V^{-t}\le P\). Choose **one** true smooth
\(l\mid x\) in \([L,yL]\), where \(y\) is the prime cutoff,
and write \(x=l u\). Distinct pairs with the same \(l\) have
\[
        0\ne \Delta=u y'_1-u' y_1\equiv0\pmod m,\qquad
        |\Delta|\ll V/(LW)=m V^t .
\]
The nonzero condition follows from positive primitive pairs,
not a probabilistic assertion. The two products in the determinant
are smooth at height \(O(V/L)=O(R V^t)\). Thus there are at most
\(X^{o(1)} V^t(RV^t)^\theta\) possible ordered product pairs by the
nonzero-gap bound; factoring the two actual products costs only
divisor-many choices. Recover \(l\) using the unit residue
\(l\equiv a y_1/u\bmod m\) and the real window
\(|lu/y_1-r|\le C P/(QW)\). This leaves an actual interval of
length \(O(yL/W)\) and hence
\(X^{o(1)}(1+L/R)^{1/3}\) possible smooth \(l\)'s by the ordinary
AP cap. This last factor, rather than an integer count of all
possible lifts, matters in unbalanced boxes.

Cauchy across the \(O(X^{o(1)}L^{1/3})\) actual labels gives
\[
 M^2\ll X^{o(1)} L^{1/3}
    \left\{M+V^t(RV^t)^\theta(1+L/R)^{1/3}\right\}.          \tag{2}
\]
After absorption the linear term saves \(V^{t/3}\) against
\(J^{1/3}\). The other term divided by \(J^{2/3}\)
has exponent at most
\[
 \begin{cases}
  (\theta+1/3)\omega-1/3+(\theta+2/3)t,&L\le R,\\
  (\theta-1/3)\omega+(\theta+1/3)t,&L>R.
 \end{cases}
\]
Both are strictly negative. This proves (1).

For \(xy_1\equiv a\bmod m\) with a **product** window of width
\(O(V/W)\), the corresponding conclusion follows even more
directly by applying the single-address theorem to \(xy_1\) and
using the divisor bound. It does not follow for a ratio window
combined with a product congruence by interchanging these
different determinant identities.

## 2. Balanced primitive points with a genuine projective modulus

Fix \(0<\kappa\) and let \(S\) be polynomial in \(X\).
For some \(\delta,c>0\) the following holds uniformly in an
arbitrary index-\(B\) lattice \(\Lambda\subset\mathbb Z^2\)
with
\[
                        S^\kappa\le B\le S^{1+\delta}.
\]
**Provided its reduced projective modulus \(m\) below is at least
\(S^{\kappa'}\) for a fixed \(\kappa'>0\)**, the number of primitive
smooth pairs in \(\Lambda\cap [S,2S]^2\) is at most
\[
                     X^{o(1)}(S^2/B)^{1/3}S^{-c}.             \tag{3}
\]
More generally one can take any closed upper exponent below
\(2/(1+3\theta)>1\), with \(\theta\) given on the appropriate
fixed ranges. There is no arbitrary translated lattice in (3).

To see this, if there is a primitive pair, complete it to a basis
of \(\mathbb Z^2\). The quotient by \(\Lambda\) is cyclic of order
\(B\), so the lattice is given by
\(A x+C y_1\equiv0\bmod B\), \((A,C,B)=1\).
Let \(g_x=(C,B)\), \(g_y=(A,B)\); they are coprime and
\(g_x\mid x,\ g_y\mid y_1\). Set
\[
   m=B/(g_x g_y),\qquad x=g_x x_0,\quad y_1=g_y y_0.
\]
The coefficients \(A/g_y,C/g_x\) are units modulo \(m\);
consequently \(x_0,y_0\) also are, by primitivity.
The reduced box area is \(V=S^2/(g_x g_y)\) and
\(V/m=S^2/B=J\).
For \(m\ge S^{\kappa'}\) with any small fixed \(\kappa'>0\),
(1) applies with \(W=1\), after ordering the coordinates:
\[
          \log_V m
          =\frac{\log B-\log(g_x g_y)}{2\log S-\log(g_x g_y)}
          \le \frac{\log B}{2\log S}.
\]
A bounded factor in a reduced side length smaller than one may
be absorbed by using the dyad containing its actual integer value.
For **small \(m\)** the plain lattice assertion (3) alone need
not be true: the lattice \(x\equiv0\bmod B\), at smooth
\(B\asymp S\), has the whole primitive line \(x=B\).
Thus (3) requires \(m\ge S^{\kappa'}\) as just specified, **or**
the genuine extra-coordinate condition in the next paragraph.
No gain is taken from the size of \(B\) alone for this case.

For a plane \(W_0\subset\mathbb R^4\) in the
[balanced factorization](polylog-friable-energy-balanced-plane-height.md),
project to the two coordinates of the largest primitive minor.
Assume the physical point has all four coordinate gcds pairwise
one and \(W_0^\perp\) contains a point with all four coordinates
nonzero. Then (3) **does** hold without a lower bound on \(m\).
Indeed if \(m<S^{\kappa'}\), write \(P\ge Q\) for the two reduced
heights, so \(P\ge J^{1/2}\) is polynomial. Fix the smaller
reduced coordinate at cost \(X^{o(1)} Q^{1/3}\) (or \(O(1)\)
when \(Q\) is bounded). At least one of the two remaining physical
coordinates depends nontrivially on the larger reduced coordinate:
otherwise the plane contains that coordinate axis, impossible by
the assumption on its orthogonal complement. If this dependence
is proportional, primitivity of the larger projected coordinate
and the extra coordinate determines their values up to sign by
their fixed reduced ratio. Otherwise these two smooth numbers
satisfy a genuine affine equation with fixed nonzero right side
and polynomial-height coefficients, the smaller coordinate having
been fixed. The
[fixed affine estimate](polylog-friable-energy-smooth-gap-pairs.md#fixed-affine-readings-with-a-genuinely-shorter-root)
gives \(X^{o(1)} P^{1/3-\epsilon}\) possibilities. Here
\(P\le S\) and the other physical height is \(S\).
Taking \(\kappa'\) sufficiently small absorbs
\(m^{1/3}\) in \((PQ)^{1/3}=(mJ)^{1/3}\). This verifies the
small-\(m\) claim for the actual plane sector.

## 3. A translated near-linear band and a true four-coordinate fibre

For some fixed \(b,c>0\), let \(S^{1-b}\le m\le S^{1+b}\).
For arbitrary unit \(a\bmod m\), arbitrary translation \(d\),
count primitive smooth \(x,y_1\in[S,2S]\) with \(x\) a unit and
\[
                          x\equiv a y_1+d\bmod m.
\]
Then the count is \(\ll X^{o(1)}(S^2/m)^{1/3}S^{-c}\).
Here is an explicit choice. Let \(\theta=1/3-\epsilon_0\)
in (1) of the mixed-cell note on the heights from \(S\) to
\(S^{3/2}\), take \(0<b<\min(1/20,\epsilon_0/10)\), and
put \(L=(S^2/m)S^{-2b}\). Thus \(S^{1-3b}\le L\le S^{1-b}\)
and \(L\le m\). Mark \(x=l u\) at \([L,yL]\) as before;
\(u\le 2 S^{3b}\). For a pair of distinct inputs with the same
mark, the nonzero difference \(\Delta=u y'_1-u'y_1\) satisfies
\[
                     a\Delta\equiv d(u'-u)\pmod m.
\]
Fix \(u,u'\) in \(\ll S^{2b}X^{o(1)}\) smooth choices.
There are \(O(S^{4b})\) possible \(\Delta\)'s in that
class since \(|\Delta|\ll S^{1+3b}\).
For each nonzero one the two actual products cost
\(X^{o(1)}S^{(1+3b)\theta}\) by (1) of the mixed-cell note.
The mark is recovered modulo \(m\) from \(l u\equiv a y_1+d\),
so there are at most \(O(y+1)\) lifts. The entire offdiagonal
is therefore at most \(X^{o(1)}S^{\theta+7b}\).
Its exponent is strictly below \((1-b)/3\), so Cauchy as in (2)
gives the claimed saving. Notice that one must retain \(u,u'\)
until the translated residue is known.

In particular fix four nonzero coefficients of comparable
absolute sizes \(\asymp S\), the first two units modulo the
fourth. The number of actual smooth solutions in comparable
dyads of size \(S\) to \(\sum_{i=1}^4 a_i x_i=0\), with
\((x_1,x_2)=1\) and \(x_1\) a unit modulo \(a_4\), is
\(\ll X^{o(1)}S^{2/3-c}\): fix \(x_3\), use the translated
congruence modulo \(|a_4|\), then recover \(x_4\) exactly.
This is a **per-fibre** improvement, including rank three.
There can be \(S^{4/3+o(1)}\) coefficient vectors. Summing this
bound alone does not give a total below \(S^{3/2}\).

[Finite determinant and inverse checks](../experiments/polylog_friable_projective_cells.py)
are small regressions, not a verification of the analytic inputs.
