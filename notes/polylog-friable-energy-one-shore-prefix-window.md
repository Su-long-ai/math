# One-shore prefix windows in the true nonzero difference count

18 December 2026 UTC. **A paid subregion relative to the
frozen energy envelope.** Only one shore's two genuine
factor marks are restricted. The other shore retains the
whole real smooth inventory. Neither the original words
nor the surviving large differences are replaced by
congruence-only comparisons.

Fix the original cutoff \(y\le C_0(\log V)^{3/2}\), and
take \(H\) at a fixed polynomial height in \(V\).
Write \(r_H(k)\) for the true ordered difference count
and \(E(H)=\sum_k r_H(k)^2\). Consider actual words
\[
                  x-z=x'-z',\qquad k=x-x'=z-z'\ne0.
\]
The estimate also bounds positive subsets such as the
[cross-coprime words](polylog-friable-energy-cross-coprime-reduction.md).
On one shore write \(x=a u,\ x'=a' u'\), with actual
smooth \(a\asymp A,\ a'\asymp B\), and actual smooth
cofactors \(u\le H/a,\ u'\le H/a'\).
The marks may be canonical prime-factor prefixes; a
positive cover by real factorizations also suffices.
Ranges or upper endpoints changed by factors \(H^{o(1)}\)
can be covered with the usual subpower loss.

For each actual \(a\), specify an interval \(I(a)\) of
length at most \(L\), and restrict \(a'\) to this interval.
The center may depend arbitrarily on \(a\), but the menu
must be specified independently of \(u,u',k\) and of
the other shore. With these hypotheses the count is at most
\[
          H^{1/3+o(1)}\sqrt{E(H)}\,
          (1+L)^{1/3}\left(\frac{A}{B}
                                    +\frac{H}{B^2}\right)^{1/6}.
                                                               \tag{1}
\]

## 1. A genuine single-shore gap inventory

Let \(s(k)\) count the marked first-shore pairs in the
stated window with their literal nonzero difference \(k\).
For fixed \(k\ne0\), choose \(g=\gcd(a,a')\) among the
actual divisors of \(|k|\). There are \(H^{o(1)}\) choices,
and \(g\) is smooth and at most \(O(\min(A,B))\).
The actual \(a/g\)'s cost \((A/g)^{1/3}H^{o(1)}\).
For fixed \(a\), the actual \(a'/g\) lie in a
translated interval of length \(L/g\), costing
\((1+L/g)^{1/3}H^{o(1)}\) by the true smooth
short-interval cap. For fixed \(a,a'\) the equation
\[
               (a/g)u-(a'/g)u'=k/g
\]
fixes one residue for the actual \(u'\bmod a/g\).
This only uses \(\gcd(a/g,a'/g)=1\); the resulting residue
need not be a unit. Its genuine interval of height \(H/B\)
has \(O(1+Hg/(AB))\) consecutive progression indices.
Apply the [true smooth AP cap](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved),
which includes the nonunit case by dividing the fixed
gcd of residue and modulus. The other cofactor is forced
and checked in the actual inventory.

The cube of the product of the three elementary counts
satisfies
\[
       (A/g)(1+L/g)(1+Hg/(AB))
                       \le A(1+L)(1+H/(AB)).
\]
In particular no short-progression saturation term is
dropped when \(AB>H\) or \(g>L\). Consequently
\[
  \sup_{k\ne0}s(k)\ll H^{o(1)}
                  [A(1+L)(1+H/(AB))]^{1/3}.                \tag{2}
\]
For the first mass instead choose \(a\), then the actual
\(a'\) in \(I(a)\), then both true cofactors. This gives
\[
     \sum_{k\ne0}s(k)\ll H^{2/3+o(1)}
                                ((1+L)/B)^{1/3}.           \tag{3}
\]
The independence of the prescribed \(I(a)\) from the
hidden difference is needed here. Combining (2) and (3)
bounds the squared norm of this positive one-shore
inventory. The original count is at most the real sum
\(\sum_{k\ne0}s(k)r_H(k)\); Cauchy gives (1).
The transposition to \(k\) is an exact equality of
the physical differences. In particular it does not
discard the original equality at \(h=x-z=x'-z'\).
If also counting \(k=0\), that original energy diagonal
is the usual \(N_H^2\) (before any artificial mark
multiplicity). No divisor bound at zero has been used.

The same proof allows a preassigned finite list of
at most \(M\) actual \(a'\)'s per \(a\), substituting
\(M\) for \((1+L)^{1/3}\) in (1). Likewise, for a
preassigned genuine arithmetic progression of at most
\(J\) consecutive indices per \(a\), one can use \(J^{1/3}\):
intersect with \(g\mid a'\) and divide by \(g\), leaving
a genuine progression with at most \(J\) indices.
For a union of windows the factors \((1+L_i)^{1/3}\)
must be summed. Arbitrarily covering the entire \(a'\)
range does not retain the one-window bound.

## 2. Strict envelope margins, including unequal prefix heights

Use the same frozen \(E(H)\le {\cal K}H^\beta\) with
\({\cal K}\ge1\) and \(\beta<3/4\) close to \(3/4\).
For \(A=H^\alpha,B=H^{\alpha'},1+L=H^{\ell+o(1)}\),
(1) has a fixed power saving relative to
\({\cal K}H^\beta\) if
\[
       \ell+\tfrac12\max(\alpha-\alpha',1-2\alpha')
                       <3\beta/2-1
\]
with fixed slack. Here \(\sqrt{{\cal K}}\le{\cal K}\);
no extremizing assumption on a reduced stock is needed.
At equal scales \(\alpha=\alpha'\ge1/2\), the limiting
width threshold is \(\ell<1/8\), with the entire
opposite shore allowed. At equal \(\alpha<1/2\) it is
\(\ell<\alpha-3/8\).
For example, the unequal actual scales
\(\alpha=.10,\ \alpha'=.90,\ \ell=.50\) give exponent
\(.741666\ldots\) when evaluating at \(\beta=3/4\),
and leave a strict relative margin for nearby smaller
\(\beta\). The allowed window is then narrow relative
to the actual \(B=H^{.90}\) scale, despite its large
absolute width.

At balanced mark heights the result genuinely need not
have a second close direction. An exact finite check is
\(H=8192,y=47\) with
\[
  (x,x',z,z')=(7533,5635,6859,4961),\qquad h=674,\ k=1898 .
\]
The factors are respectively \(3^5\!\cdot31,\ 5\cdot7^2\!\cdot23,\
19^3,\ 11^2\!\cdot41\). The deterministic increasing-prime
prefixes crossing \(\sqrt H\) are \((243,245,361,121)\).
The first-shore distance is 2, the second 240, and the
mixed determinant is \(243\cdot121-245\cdot361=-59042\).
All six pair gcds and the odd [fourth-power common content](polylog-friable-energy-radius-fourth-content.md#3-exact-compatibility-with-the-older-square-content)
are 1. This is neither a two-shore near-mark example
nor a small mixed-determinant example. It verifies a
nonempty subregion, not concentration in any one
predicted family.

Unlike the [two-direction window](polylog-friable-energy-two-factor-directions.md)
and [mutual Farey sector](polylog-friable-energy-mutual-farey-separation.md),
(1) does not need closeness on the other shore or a
small determinant between the two directions. The use
of the actual unrestricted other-shore energy is why
the conclusion is relative. No narrow menu for the
general high-energy words has been deduced.
