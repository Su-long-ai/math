# A transverse quotient of the true squared centers

The unrestricted scalar eighth moment remains open. This gives an
exact divisor profile of a genuine **normalized center norm**.
It differs both from the length quotient and from simply projecting
the product of the two ordinary re-paired lengths.

Use \(f(X)=X^3+kX\) on its positive injective tail, the true
two-chord score \(d\ne0\), gaps \(u,v\ne0\), their positive
actual centers \(S_u,S_v\), and write
\[
   z=uv,\ s=u+v,\ r=-z,\qquad N=uS_u^2+vS_v^2,\qquad
   \Gamma=N/z=S_u^2/v+S_v^2/u .
\]
As before the true resonance \(N=0\) is deleted at an absolute
fourth scale. Denote by \(J\) the
[true cubic-length quotient](normalized-length-cubic-quotient-profile.md).
The chain of exact equations is
\[
 4d=s(s^2+4k)+3(\Gamma-s)z
    = r(4J-3\Gamma).
 \tag{1}
\]
In particular \((1/r,J,\Gamma)\) lie in a common exact affine
plane at the true subtotal. This does not make any one of the
coordinates a function of \(d\) alone.

## 1. Exact rows \( (d,\Gamma) \) are subpower off an absolute cut

Write \(\Gamma=A/B\) in lowest terms, \(B>0\). The length relation
in (1) implies
\[
       (A-Bs)\mid 4B^3d-A^3-4kAB^2 .
 \tag{2}
\]
Indeed multiply the equation by \(B^3\) and reduce the
polynomial in \(Bs\) at \(A\). If the right side of (2) is
nonzero, even the potentially vanishing left side is ruled out,
and its signed divisors fix \(s\) in \(O(M^\eta)\) ways.
For each such \(s\), equation (1) supplies \(z\), hence at
most two ordered pairs \((u,v)\). As \(N=z\Gamma\ne0\),
the uniform binary norm count gives \(O(M^\eta)\)
true center choices including the split form case. All coefficients,
norm targets, and solution heights are polynomial.

If the right side of (2) vanishes, the monic equation
\(\Gamma^3+4k\Gamma=4d\) makes the rational \(\Gamma\) integral.
Hence the **whole actual common score** \(4d\) lies in the
fixed cubic image \(X^3+4kX\). This is not a weak assumption
on some auxiliary resultant label. Apply the
[additive two-factor cubic-image detector](bilinear-power-class-sieve.md#4-polynomial-detectors-in-place-of-a-power-class-detector)
to two actual re-paired score factors, with signs and the
fixed factor four included. They have mass \(n^2\) each and
squared norm \(O(M^\eta n^2)\) by the binary cubic divisor
bound. This gives \(O(M^\eta n^3)\) true first blocks with
such a score; the exact partner cap \(O(M^\eta n^2)\)
costs \(O(M^\eta n^5)\) in all. The case \(k=0\)
is the fixed cubic power class test. The zero level itself
is fourth scale. These removals are symmetric.

Thus the exact, actual profile at nonexceptional \(d\) satisfies
\[
 m_d^\Gamma(\gamma)\ll M^\eta,\qquad
                \sum_{d,\gamma}m_d^\Gamma(\gamma)^2\ll M^\eta n^4.
 \tag{3}
\]
Like the earlier normalized resultant, exact equal
\(\Gamma\)'s, fixed exact differences, and bounded-degree
comparison curves on \((\Gamma,\Gamma')\) then cost fourth
scale per curve. The exceptional specializations of a curve
permit boundedly many exact rational first labels per \(d\);
these have divisor-sized lift and the total actual partner mass
over \(d\) is at most \(n^4\).
A corresponding mixed curve in any two of the three
separately transverse projections \(r,J,\Gamma\) also works
if the two block profiles are pruned as indicated in their notes.
Curve coefficients can depend on \(d\); they do not require
any assumption about where the ambient lattice points lie.

## 2. Fourth-scale squared norm for actual positive affine directions

Let \(H=a x+b y\), \(a,b>0\) coprime fixed integers, on
one actual chord of the other block. Write \(b_d(H)\) for its
actual profile at the same \(d\). Then
\[
                     \sum_{d,H} b_d(H)^2\ll M^\eta n^4 .
 \tag{4}
\]
This estimate is uniform even when \(a,b\) have polynomial
height. To see it, expose the other actual chord of each
of the two \(H\)-profile blocks being compared. The common
\(d\) fixes the score difference \(\Delta\) of the two chords
having the same \(H\). Their endpoints necessarily differ
by \((bt,-at)\) for an integer \(t\). A positive \(t\) strictly
increases their score and a negative \(t\) decreases it
on the tail. Thus \(\Delta=0\) forces identical chords;
the total for this branch is at most \(n^2\) times the
binary divisor fourth-scale pair count \(O(M^\eta n^2)\).

For nonzero \(\Delta\), the factorization of the true cubic
difference shows \(t\mid\Delta\) and
\[
 4\Delta/t
     = (a^3+b^3)t^2+4k(a+b)
       +3\left[b(2x+bt)^2+a(2y-at)^2\right].
 \tag{5}
\]
With \(t\) supplied this is a *definite* binary norm with
nonzero attained target, since the two genuine endpoint
sums are positive. It has only \(O(M^\eta)\) lifts uniformly
in the coefficients (or multiply by \(b\) and use the fixed
nonzero norm bound). There are at most \(n^4\) choices for
the other two actual chords and divisor-many \(t\).
This proves (4), including the usual genuine center
\(H=x+y\). It is not an assertion for arbitrary nonlinear
selectors of the two roots.

## 3. An exact-once prime comparison on the normalized true norm

Use (3) for the first block, and (4) for the other block.
Keep the same symmetric block deletions so that totals at
each \(d\) agree, including deleting the whole exceptional
score image in §1. When \(T\ge n^{5+\delta}\),
\(M\asymp n^2\), take \(p\sim P_0=n^{1+\kappa}\)
with \(\kappa<\delta\), excluding bounded prime divisors of
each actual nonzero label. Match \(\gamma=\Gamma\equiv H\bmod p\).
For first weights reduced modulo \(p\) (or \(p^2\)),
an unequal rational \(\gamma=A/B,\gamma'=A'/B'\)
can alias only at divisors of its nonzero cross determinant.
The uncentered squared budget over primes is
\(O(M^\eta(P_0 n^4+T))\). Center only the other profile:
its centered ordinary-additive variance is \(O(M^\eta P_0 n^4)\)
by (4) and the ordinary large sieve at modulus \(p\).
The actual support length of \(H\) is \(O((a+b)M)\);
fixed \(a,b\) suffice, or one can explicitly retain
\((a+b)M\ll P_0^2\). The rational finite-field coordinate
\(\gamma\) is matched by identity with \(H\).

The resulting error is power smaller than \(T/\log n\),
whereas the principal term is \(\gg T/\log n\).
The exact zero tag \(\Gamma=H\) costs fourth scale by
choosing the outer block and applying (3); it can be removed
even once per prime. Other public deletions are negligible
after charging the residual actual nonzero integer tag
\[
                        Y=N-uv H
\]
to its prime divisors. For the \(p^2\) comparison the actual
\(H\)-labels inject modulo \(p^2\) when
\((a+b)M<p^2\); thus the centered bound still holds, and
the harmonic main for these deep marks is smaller by \(P_0\).
The same estimates as for the
[older exact-valuation cut](normalized-tag-ratio-class-and-exact-prime-valuation.md)
therefore give \(\gg T/\log n\) genuine marked tuples with
the **actual normalized norm residual**
\[
                          v_p(N-uv H)=1 .
 \tag{6}
\]
At the same dominant \(p\) one may keep either actual
polarity of \(r\), or any of the fixed joint local signatures
from the cited note: use the same small Paley bias and
one-sided centering on our \(\Gamma\) profile. In particular
(6) is not a claim that \(p\mid N\); when \(uvH\) is a
unit, \(N\) is also a unit at the marked prime. That other
true condition is accounted for separately by the
[positive norm extraction](actual-center-norm-positive-extraction.md).

This gives an exact normalized norm row and a controllable
real center direction. The right next objective is an
upper on the resulting actual residue/lifting graph, not
an assumption that (6) imposes an exact identity
or a globally bounded list of center norms.

## 4. A useful exact Eisenstein factor and the cubic convolution obstacle

The formal exceptional expression has a second exact factorization:
\[
 4(\Gamma^3+4k\Gamma-4d)
  =(\Gamma-s)\bigl((2\Gamma+s)^2+3(u-v)^2+16k\bigr).
 \tag{7}
\]
For pure cubes, the second factor is a rational Eisenstein norm.
For a prime \(p\equiv2\bmod3\) where all denominators are
units, its nonzero valuation is even, since
\(x^2+3y^2\) is anisotropic over the residue field.
In particular if the entire nonzero left side has valuation
one, then \(v_p(\Gamma-s)=1\). This deduction does not
assert a lower supplying that prime for the left side.

There is a direct parabolic representation of the remaining
factor. Orient the two first-block chords as \(u,w=-v\) and
their score/label comparison by subtraction, so
\(N=L(e)-L(e')\). Then
\[
 uv(\Gamma-s) = L(e)-L(e') + u^2w-uw^2,\qquad
 3(u^2w-uw^2)=u^3-w^3-(u-w)^3 . \tag{8}
\]
Thus for a prime field and nonzero additive frequency, the
kernel comparing the two gaps is a cubic additive convolution
up to diagonal phases. A complete cubic Weil bound gives
operator norm \(O(\sqrt p)\), but the kernel is *not* in
general positive. The positivity used for the true \(N\) mark
does not already apply to \(\Gamma-s\). A Fourier comparison
must pay or cancel the possibly negative spectrum after
concentrating on the real scored gap profiles. Treating the
frequency zero contribution alone as a lower bound would not
be justified.

These polynomial identities are checked in [Lean](../GoldbachResearch/CrossedNormResultantAlgebra.lean) and by [finite rational regression](../experiments/normalized_center_quotient_checks.py). The divisor, ideal, Fourier and norm estimates are not formalized there.
