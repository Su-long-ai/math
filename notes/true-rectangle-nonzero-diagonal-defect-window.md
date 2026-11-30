# True nonzero diagonal-defect windows at the fourth-bank scale

A new positive subcount in the actual depth-one fourth mean
removes the full nonzero narrow **real** neighborhood of either
diagonal resonance. It applies to either sign of the defect,
and a fixed defect has the same useful upper at its **full true
height**, not just near zero. The result does not assume a
supplied two-length menu or \(R=R'\). No claim is made that the
whole four-distinct alias term has its mass in these neighborhoods.

Use the [actual fourth-bank notation](large-q-row-bank-fourth-benchmark.md)
with \(M\asymp n^2\), \(P=n^a,\ Q=n^b,\ b=1/2+\beta\) and
\(B_4=n^{6+2\delta}/(P^5Q^4)\). The four genuine roots of
one folded square are denoted \(a,b,c,d\) (these letters
in formulas are root roles, not exponents). Set
\[
 u=b-a,\quad v=c-a,\quad w=a+d-b-c,\quad
 B=b+c,\quad A=a+d=B+w,\quad t=b-c,\quad s=d-a .
\]
All roots lie in an actual common nonzero-sign integer
piece in \([-O(M),O(M)]\). The normalized fixed cubic
is \(f(x)=x^3+kx\), injective on the piece; the original
affine normalization can omit its finitely many bad primes.
Keep both **true** matchings
\[
 p\mid u,u+w,\qquad q\mid v,v+w,
\]
where the native \(q\)-derivatives at \(b,c\) are distinct
modulo \(q>3\). In particular \(q\nmid B\); no derivative
condition at \(p\) is needed. The first oriented diagonal
defect and exact score are
\[
 E=s^2-t^2+wB,\qquad D=f(a)+f(d)-f(b)-f(c).
\]
The mirror defect is \(t^2-s^2-wA\), and can be treated by
interchanging the two signed diagonals. These identities
follow exactly:
\[
 \begin{split}
 s-t&=2v+w,\quad s+t=2u+w,\quad pq\mid E,\ w,\\
 s&\equiv t\pmod q,\quad s\equiv-t\pmod p,\\
 4D&=w(w^2+3t^2+4k)+3AE.                      \tag{1}
 \end{split}
\]
Thus \(E=0\) is exactly the earlier diagonal resonance
if \(w\ne0\) (already paid). No center-dependent
comparison of near-resonance widths is needed below.

## 1. A fixed nonzero real defect costs \(O(M^\eta n^2)\)

Fix any actual nonzero integer \(E\), of its full possible
height \(O(M^2)\). The distinct band primes \(p,q\) divide
this **fixed nonzero integer**, so their selection costs
only \(O(M^\eta)\); no free sum over either prime band is
introduced. Expose the actual negative diagonal \(b,c\)
and consider
\[
                         s^2\equiv t^2+E\pmod{|B|}.         \tag{2}
\]
The permitted residues of \(s\) lie in divisor-many classes
of integer pitch \(|B|/\rho\), with \(\rho^2\mid B,t^2+E\).
For completeness, at \(\ell^e\Vert |B|\), if
\(v_\ell(t^2+E)\ge e\) then this pitch is
\(\ell^{\lceil e/2\rceil}\). Otherwise a solution requires
\(v_\ell(t^2+E)=2j<e\); remove \(\ell^{2j}\) and lift the at
most four roots of the remaining unit square. The pitch
is \(\ell^{e-j}\). The case \(t^2+E=0\) has infinite
valuation and belongs to the first alternative. This
defines \(\rho\) from \(B,t^2+E\); in particular
\(1\le \rho\le\sqrt{|B|}\).
Since \(q\nmid B\), the **actual** \(s\equiv t\pmod q\)
multiplies the pitch by \(q\). If \(p\nmid B\), the true
\(s\equiv-t\pmod p\) independently multiplies it by \(p\)
as well, but this improvement is not needed.
Every such \(s\) gives at most one ordered positive
diagonal, since
\[
                  w=(t^2+E-s^2)/B,\qquad A=B+w .
\]

Put \(R=\sqrt{|E|}\), and write \(S\asymp |B|\) for a
dyadic size. Both exposed negative roots have size
\(O(S)\), because they have the same real sign.
Let \(m=\min(n,S)\), changing upper constants as needed.
Apart from at most two actual \(b\)'s with \(4b^2+E=0\),
the divisibility
\[
                         \rho^2\mid 4b^2+E                  \tag{3}
\]
gives divisor-many \(\rho\)'s per \(b\). Indeed
\(t\equiv2b\pmod B\). For each such \(\rho\), the other
actual root \(c\) is in one class modulo \(\rho^2\)
over an interval of length \(O(S)\). For
\(\rho\asymp L\le O(\sqrt S)\) the pair count is therefore
\[
 O_\eta\!\left(M^\eta\min\{m^2,m(1+S/L^2)\}\right).
\]
Summing these pair counts with weight \(L\) costs at most
\(O_\eta(M^\eta m^{3/2}\sqrt S)\): the dyadic weighted
minimum is \(O(\min(m^2L,mS/L))\), split at
\(L=\sqrt{S/m}\). The unweighted count is at most a divisor
factor times \(m^2\).

We need real \(s\)-interval widths, not a full ambient bound
on each small-\(|B|\) bin. From \(AB>0\) and \(|t|\le |B|\)
one has \(s^2=t^2+B^2-AB+E\le2B^2+E\). Thus for
\(S\gtrsim R\) the \(s\)-width is \(O(S)\).
For \(S\lesssim R\) use also
\[
                        s^2=E+O(MS).
\]
If \(E>0\) and \(|E|\) is larger than a sufficiently
large constant times \(MS\), the real \(s\)'s lie in
two intervals of combined width \(O(MS/R)\);
otherwise \(MS/R\gg R\) up to fixed constants and
the total width \(O(R)\) already follows from the
first inequality. If \(E<0\), existence and the first
inequality force \(S\asymp R\) in the present
\(S\lesssim R\) case, which likewise gives
\(O(\min(R,MS/R))\) since \(S\ll M\).
Consequently a valid width bound in the small-\(S\)
case is \(O(\min(R,MS/R))\), using at most two intervals.

Multiplying the weighted pair count by the width divided
by \(SQ\), the contribution for each \(S\) is therefore
\[
 O_\eta\!\left(M^\eta\Big[m^2+
               \frac{m^{3/2}\sqrt M}{Q}\Big]\right).
\]
In the first width case use \(\sqrt S\ll\sqrt M\).
In the second, use the elementary bound
\[
            \sqrt S\,\min(R/S,M/R)\le\sqrt M .
\]
For the discarded \(O(1)\) exceptional values of \(b\),
one has \(E<0\) and \(|B|\ge |b|=R/2\).
The \(s\)-width is \(O(|B|)\), and the count, with
\(\rho\le\sqrt{|B|}\) and at most \(n\) actual \(c\)'s,
is \(O_\eta(M^\eta n(1+\sqrt M/Q))\).
This is smaller than the same aggregate bound.
We obtain, over all actual rectangle records and labels,
\[
                 O_\eta\!\left(M^\eta
                       (n^2+n^{3/2}\sqrt M/Q)\right).       \tag{4}
\]
At the critical height and \(Q\gg\sqrt n\) this is
\(O_\eta(M^\eta n^2)\). Neither \(D\) nor a true length
was pinned in proving (4), and no proximity condition
\(|E|\ll |B|^2\) was imposed.

The same proof permits a menu of at most \(J\) actual
integers \(E\) after the single first negative anchor
\(b\), provided \(E\ne0,-4b^2\): replace the \(m\)
first-root choices by \(mJ\) in the weighted-pair
proof, using the elementary unweighted bound \(m^2J\).
This gives (4) times \(J\). For pure cubes the excluded
\(E=-4b^2\) is impossible on a regular native row,
since \(q\mid E\) would imply \(q\mid b\).
This one-anchor menu must be fixed without the
opposite folded square; arbitrary menus depending
on that square cannot be summed by (4).

## 2. The actual window, normalization, and signed scope

For any one global interval of width \(O(KPQ)\), the
number of possible nonzero integers \(E\) in it is
\(O(1+KPQ)\). In particular
\(0<|E|\le KPQ\), \(K\ge1\), is a genuine numerical
neighborhood, not a supplied exact menu after the
pinned chords. Apply (4) to its nonzero defect values.
For each counted actual first square at its exact
\(D\ne0\), the other square of the folded fourth tuple
in its named row bank has \(O(M^\eta W)\) true choices:
expose one real native chord and complete the determined
nonzero binary score by the divisor bound. Here
\(W\ll M^\eta n^2/(P^2Q)\). Thus the complete folded
subcount in this window is
\[
                            O_\eta(M^\eta K n^4/P).
\]
The same holds in the mirror orientation, and a fixed
union of these windows is harmless. Relative to \(B_4\)
it is smaller by a power when
\[
                       \log_n K+4a+4\beta<2\delta
\]
by a fixed margin, taking the divisor losses small.
The exact \(D=0\) sector is paid separately as in the
earlier fourth-count reduction. The modulus \(pq\) on
\(E\) was used to attach its actual labels; there is
no approximation of the real score by a modular
congruence.

This is a positive removal inside the actual
all-native fourth count. If one expands that same
exact subfamily in the four-distinct aliases, each
of its four genuine scores is a multiple of \(q\),
so its exact zero-frequency weight is
\((q)_4/q^4\). This is **not** a pointwise absolute
estimate for the full signed distinct-alias expansion,
whose other residue patterns are unaffected.

## 3. Genuine nonresonant exact off-diagonal fixtures

For pure cubes, \(p=5,q=11\), take
\[
 (a,b,c,d)=(207,272,9,294),\qquad
 (\widetilde a,\widetilde b,\widetilde c,\widetilde d)
                         =(37,292,224,369).
\]
Both same-direction square scores are \(D=14\,157\,550\);
all eight actual roots are positive and distinct.
The two true \(p\)-rows are 2 and 4.
All four native \(p\)-gaps have exact depth one, and
the four actual \(q\)-gaps have exact depth one with
derivative residues \(1,5,4,9\).
The first square has \(w=220\) and \(E=220=4pq\).
Neither square is on either diagonal resonance or
either side resonance in the earlier pivot argument.
The opposite-gap resultants are \(-80\,694\,900\) and
\(532\,403\,025\), and the whole ordinary and squared
defects of the paired collision are nonzero.
This is a finite witness for the genuine nonzero
window and actual \(R\ne R'\), not an affine extremizer
or a primitive original comparison with no shared
native marks. For \(k=7\), the genuine pair
\((256,251,47,97)\), \((11,171,187,237)\) similarly
gives a first nonzero defect \(E=pq\) and
\(D=1\,773\,200\).

[Exact regression](../experiments/true_rectangle_nonzero_defect_checks.py)
checks both examples, the actual matching signs, the
score identity, and effective square-root pitches.

## 4. The two exact first digits

For either matching prime \(\ell=p,q\), let the two
specified native classes be \(r_0,r_1\) modulo \(\ell\).
If their derivatives are distinct, then the second
matching gives
\(A\equiv r_0+r_1,\ t^2\equiv(r_0-r_1)^2\bmod\ell\).
Because \(\ell\mid E,w,D\), (1) gives exactly
\[
 3(r_0+r_1)\frac E\ell
  +\big(3(r_0-r_1)^2+4k\big)\frac w\ell
              \equiv \frac{4D}\ell\pmod\ell.                \tag{5}
\]
The first coefficient is a unit. This is a joint digit,
not a condition on \(E\) alone. Given actual closure \(w\),
both row pairs and the exact score \(D\), it puts
\(E/(pq)\) in **one** class modulo \(pq\). The named
\(p\)-row pair is known without exposing any \(q\)-row
and gives the corresponding single \(p\)-digit already.
In particular two true squares in the same actual
\(p\)-row bank at the same score satisfy the homogeneous
version of (5) for \(E-E'\), \(w-w'\) at \(\ell=p\).
The \(q\)-row pair is not given by the \(p\)-bank.
Even when both digits are supplied, the fixed-\(E\)
upper in (4) still has its one possible lift per
exposed ordered pair. No additional saving against
that constant term, or forced short menu, follows
from (5) alone.

## 5. A varying nonzero defect with fixed center remainder

The proof does not actually need a *globally fixed value*
of \(E\). Let there be a prescribed rule producing one
actual integer \(E\) after the exposed negative
diagonal \(b,c\), with
\[
                           E\equiv C\pmod B                 \tag{6}
\]
for one fixed polynomial-height integer \(C\). This covers
\(E=F(B)\) for every supplied integral polynomial \(F\)
with polynomial-height constant term \(F(0)=C\), including
genuinely quadratic \(F(B)\) at full height \(M^2\).
Only its evaluations at actual \(B\) are counted.
It also covers \(E=F(B)/T\) with \(F\) integral, a fixed
polynomial-height \(T\ne0\), and \((T,B)=1\), restricted
to genuine integral evaluations.

To prove the integral assertion, attach the actual primes
after \(b,c\), using \(pq\mid E\ne0\); their divisor cost
is still subpower. Equation (2) now yields
\(\rho^2\mid4b^2+C\); this is independent of the second
exposed root \(c\). Thus for every fixed \(S,L\) the same
pair count applies. One may further dyadically partition
\(R=\sqrt{|E|}\) (now dependent on \(b,c\)); within each
bin the width bounds and the geometric-mean estimate
of §1 are unchanged. Exceptional \(b\)'s with
\(4b^2+C=0\) are still \(O(1)\). For each actual pair
in this case the universal width comparison used in §1,
with \(\rho\le\sqrt{|B|}\), gives
\(O(M^\eta(1+\sqrt M/Q))\) possible \(s\), independent
of the actual value of \(R\); this again pays the
exceptional pairs. For rational \(F(B)/T\) use
\(\rho^2\mid4Tb^2+F(0)\) instead. This proves exactly (4)
with its same fourth-scale consequence, though the
actual \(E\)'s need not lie in a single narrow interval.
The proof also permits \(J\) prescribed channels after
the first actual root \(b\), each channel specifying
one \(E\) per \(B\) with a fixed residue \(C_b\bmod B\)
of polynomial height and \(C_b\ne-4b^2\); this costs
\(J\) times (4). This does not allow choosing a channel
after the other folded square or treating every
possible quotient \(E/B\) as a single channel.

Here is a genuinely varying family of real rectangles,
without asserting a growing paired-energy lower.
Take \(p=5,\ q=11,\ t=1,\ s=34\),
\(B=57+110m,\ w=B-2,\ A=B+w\), and put
\(b=(B+t)/2,\ c=(B-t)/2,\ a=(A-s)/2,\ d=(A+s)/2\).
All roots are positive for \(m\ge0\); their \(p\)-rows
are 4 and 3 and their native \(q\)-derivatives for
pure cubes are distinct and nonzero. Omit the bounded
residue classes of \(m\bmod p\) or \(q\) where a
native gap has excessive depth. The exact defect
is \(E=B^2-2B+1155\), quadratic and comparable to
the square of the root height. The regression
checks the shared matching, both exact first
digits, and this variable defect.
