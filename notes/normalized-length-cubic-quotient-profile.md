# A rational cubic-length quotient profile for actual normalized blocks

This is a new selectable *length* marker, not the canonical marker
\(p\mid d-Hr\) and not a way to force a global tag class. It also
gives a shared bank that compares actual centers modulo an independent
prime without identifying their integer labels.

Use the true re-paired oriented chord gaps \(u,v\), positive
endpoint sums \(S_u,S_v\), exact signed subtotal \(d\ne0\) and
\(r=-uv\ne0\) of the
[normalized profile](normalized-resultant-profile-and-signed-mean.md).
For \(f(X)=X^3+kX\) put
\[
 J(u,v)=-\frac{u^3+v^3+4k(u+v)}{4uv},\qquad
 4d=-4uv J+3(u S_u^2+v S_v^2).                       \tag{1}
\]
The other actual block has corresponding gaps \(H,K\) and
labels \(r'=-HK\), \(J'=J(H,K)\). Both block distributions
agree at exact \(d\) because the orientations of the two
re-paired chords are the same positive score-sum convention.
Both can discard the existing zero-center-norm resonance at
absolute fourth-scale cost.

## 1. Uniform exact \((d,J)\) rows

Let \(4J=A/B\) in lowest terms with \(B>0\), and set \(s=u+v\).
The length equation is
\[
             (A-3Bs)uv=-B s(s^2+4k).                    \tag{2}
\]
If \(A(A^2+36 k B^2)\ne0\), then \(A-3Bs\ne0\) on any
solution; substituting \(3Bs\equiv A\) in the multiplied right
side shows
\[
                  A-3Bs\mid B A(A^2+36 k B^2).
\]
All these integers have polynomial height. Choose the signed
divisor to fix \(s\); (2) then fixes \(uv\), so it gives at most
two signed gap pairs. At fixed \(d\) each such pair has only
divisor-many centers by the nonzero binary norm in (1),
off the same center resonance removed for the original profile.

For completeness the exceptional rational \(J\)'s are
finite, depending on the fixed cubic. If \(A=0\), the gap equation
is
\[
     (u+v)(u^2-uv+v^2+4k)=0.
\]
For \(v=-u\), (1) and \(d\ne0\) show
\(4d=3u(S_u^2-S_v^2)\), so both the gap and nonzero square
difference are divisor-sized; the second factor alone has only
boundedly many fixed gap pairs by definiteness. For the purposes
of the signed inverse one can simply remove \(J=0\) on both
sides: the fixed \(u+v=0\) case costs at most \(n^3\) first
blocks and hence \(M^\eta n^5\) full collisions, and the bounded
gap alternatives cost at most \(n^2\) first blocks.
If \(A\ne0\) and \(A^2+36 kB^2=0\), write
\(s_0=A/(3B)\), so \(s_0^2=-4k\). Then (2) gives
\[
             (s-s_0)\bigl(s(s+s_0)-3uv\bigr)=0.
\]
The first factor is a fixed ordinary first-block defect
and costs at most \(n^3\) first blocks by fixing three actual
roots; another block costs at most \(M^\eta n^2\) at that
exact \(d\). The other factor gives the positive definite
quadratic \(u^2-uv+v^2+s_0(u+v)=0\), with only
boundedly many integer gap pairs since \(s_0\) is fixed.
Thus these exceptional \(J\)'s may also be removed absolutely
at fifth scale, symmetrically in both blocks.

On the remaining genuine profile \(a_d(J)\) one has
\(a_d(J)\ll M^\eta\) pointwise and
\(\sum_{d,J} a_d(J)^2\ll M^\eta n^4\).
In particular exact equal quotients \(J=J'\) cost
\(O(M^\eta n^4)\), by first choosing one entire actual block.
This is an equality of rational quotients before any prime
reduction, with no assumption on the chosen cofactor centers.

## 2. A dominant prime on the true length residual

Compare the inner \(J\)-profile with the actual outer ordinary
gap profile of \(H\). At \(p\) require \(p\nmid uv d H A B\)
(with \(4J=A/B\) in lowest terms), and match by identity
\(J\equiv H\pmod p\). Define the true integer
\[
                    Z=4uv(H-J)=u^3+v^3+4k(u+v)+4Huv .
\]
In the critical regime \(M\asymp n^2, T\ge n^{5+\delta}\),
take \(P_0\asymp n^{1+\kappa}\) with \(0<\kappa<\delta\).
The genuine aggregate lower over the \(p\)-band is
\(\gg T/\log n\) with \(v_p(Z)=1\).
It also holds on any fixed positive-density prime subband.

The details are elementary variants of the
[canonical exact-prime scale](normalized-tag-ratio-class-and-exact-prime-valuation.md).
An unequal exact rational pair \(A/B,A'/B'\) can collide modulo
a good prime only at prime divisors of \(AB'-A'B\ne0\)
(up to the same fixed factor of 4 on both sides).
Consequently the sum of inner uncentered squared norms is
\(O(M^\eta(P_0n^4+T))\), while the outer centered ordinary one
is \(O(M^\eta P_0n^4)\) by the ordinary large sieve.
Center only the outer profile and use Cauchy on the matched
comparison; this gives aggregate absolute error power-smaller
than \(T/\log n\). Each unit pruning divisor comes from a fixed
actual nonzero numerator or denominator of polynomial height,
so the principal unit loss is \(O(T/P_0)\) in the prime sum.
Every exact \(Z=0\) tuple costs only fourth scale in total:
choose its entire outer block, determining the exact \(d,H=J\),
then lift the inner row by §1. Hence even accounting for this
once per \(p\) it is negligible. All repeated and public
exceptions on the nonzero true \(Z\) have bounded prime labels,
and retain their usual fifth-scale budget.

Modulo \(p^2\) the same inner squared bound holds, while
the actual outer gap support injects because \(p^2\gg M\);
the outer centered bound stays \(O(M^\eta P_0n^4)\).
The constant term now costs only \(O(T/(P_0\log P_0))\), and
the same error is negligible. This removes \(p^2\mid Z\)
and proves the exact valuation assertion.

One may also retain \(\chi_p(r)=-1\) in a positive proportion
of this lower. Before matching, actual polarity balance is
proved by the Paley operator in the
[separate ratio note](normalized-tag-ratio-class-and-exact-prime-valuation.md#3-both-actual-quadratic-polarities-can-be-retained-at-the-selected-prime).
The restricted inner profile, even when its labels are \(J\)
rather than \(r\), is bounded by the unfiltered one; one-sided
centering continues to apply. Remove actual aliases
\(p\mid S_u S_v\) at negligible pre-match cost
\(O(nT_6)=o(T)\) at typical primes, as in that proof.
On this retained length-marked branch,
\[
     uS_u^2+vS_v^2 \, \not\equiv0\pmod p,
     \qquad p\nmid t .
\]
Indeed its nonzero scalar multiple is the anisotropic norm
\((uS_u)^2-r S_v^2\) at the selected prime, and
\(4t=Z+3(uS_u^2+vS_v^2)\).
Thus the natural length and full normalized canonical marks
are distinct and cannot both be imposed at the same inert
place for that actual varying norm.

## 3. An independent common bank on the actual length quotient

At another prime \(q\) one may bank both blocks by their true
\(J,J'\) residues, or by both \((J,r)\) and \((J',r')\).
Trim the denominator/unit failures on the two sides first.
At typical polynomial-scale \(q\)'s this loses \(o(T)\)
before banking by divisor averaging on the fixed nonzero
labels of each true tuple. The symmetric actual bank
totals at each \(d\) still coincide. Thus the paired mass
is at least \((T-o(T))/q^j\), with \(j=1\) or \(2\) for
one or two bank labels, by Cauchy across the true banks.
The canonical comparison \(p\mid d-Hr\) or the length
comparison \(p\mid Z\) can now be made separately inside
these common banks. The inner uncentered squared bound
is \(O(M^\eta(P_0 n^4+J_q))\), where \(J_q\) is the
actual paired bank mass: the unequal exact-label charge
preserves the very same bank. The outer centered bound
remains fourth scale before the prime factor.
Consequently the required strict condition is
\(\kappa+jb<\delta\) for \(q\asymp n^b\).
For each fixed \(q\), prune the exact equal-quotient diagonal at
fourth scale after summing \(p\), by charging the nonzero
dominant marker. This deletion is negligible against
\(J_q/\log n\). Only after removing exact \(J=J'\) need one
sum the \(q\)-labels, now bounded by the nonzero cross product
of the two rational quotients. The equal-\(r\) diagonal can
be discarded the same way if desired in the two-label bank.

In particular the two-label bank imposes the exact local
center comparison
\[
       \frac{S_u^2}{v}+\frac{S_v^2}{u}
        \equiv
       \frac{S_H^2}{K}+\frac{S_K^2}{H}\pmod q ,
\]
by dividing (1) by each actual length product and using the
shared nonzero exact \(d\) and both bank congruences.
This is a forceable comparison on the genuine quadratic
center labels, but it is still modular; it does not place
the true \(t\) or its quotient into a short global class list.
