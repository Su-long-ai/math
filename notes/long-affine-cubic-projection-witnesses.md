# True long fixed-level fibres and adaptive conic-list obstructions

These are two **pointwise** obstructions in the ordinary and curved
chord projection, with actual integer cubes, macroscopic gaps and
subtotals, and small common divisors of disjoint opposite-sign scores.
Both come from the same finite affine identity. Neither is a
counterexample at the fifth-power scale. In particular the exhibited
fixed-level fibre has order \(n\), not \(n^{1+\delta}\), and the
exhibited collision family contains only \(O(n^2)\) tuples.

## 1. A nonzero constant cubic score

Let
\[
 (a_1,a_2,a_3,a_4)=(484,1587,243,1600),\qquad
 (b_1,b_2,b_3,b_4)=(4389228,-557271,-6356119,0),
\]
and write \(\epsilon=(1,1,-1,-1)\). The following is an exact
binary polynomial identity:
\[
 \sum_{i=1}^4\epsilon_i(a_i t+b_i p)^3=d_0p^3,
 \qquad d_0=341175620251648000000.                    \tag{1}
\]
Indeed, the coefficients of \(t^3,t^2p,tp^2,p^3\) are respectively
\(0,0,0,d_0\). Put
\[
  \ell_i^+(t)=a_it+b_ip,\qquad \ell_i^-(s)=a_is-b_ip.
\]
Replacing \(p\) by \(-p\) in (1) gives the score \(-d_0p^3\)
for the negative-intercept family. Thus the genuine collision has
positive roots
\[
     \ell_1^+(t),\ \ell_2^+(t),\ \ell_1^-(s),\ \ell_2^-(s)
\]
and negative roots
\[
     \ell_3^+(t),\ \ell_4^+(t),\ \ell_3^-(s),\ \ell_4^-(s).
\]
Both branches use the **same** sign ordering. Replacing the second
branch by another positive-intercept block and reversing its signs
would wrongly give an all-repairings gcd example: all four
same-role crossing gaps would then share \(t-s\). We do not use
that version.

Take arbitrarily large primes \(p\ne13\). The normalized variables
\(T=t/p,S=s/p\) lie in two fixed short compact intervals about
\(10^7,12\cdot10^6\), respectively. They can be slightly displaced
or shrunk when needed below. At the exact centres the eight normalized
roots, in increasing order, are
\[
\begin{split}
 2423643881&<2922356119<4844389228<5803610772\
          &<15869442729<16000000000<19044557271<19200000000.
\end{split}
\]
Consequently the eight affine root role intervals can be made
positive and pairwise disjoint. Take \(M=Cp\) with a sufficiently
large fixed integer \(C\). All eight-root gaps, each opposite
one-root score difference, and \(d=d_0p^3\) are macroscopic in
their respective units, with fixed nonzero constants.

There is also a stronger finite strictness check at the displayed
centre, reproduced below. No proper opposite-side subset sums of
matching cardinality \(1,2,3\) and powers \(1,2,3\) agree.
Both full first and second power defects are nonzero. In every
opposite-sign pairing the four individual chord scores have distinct
absolute values. All these are finitely many strict real polynomial
conditions, so they hold uniformly on the same product of short
compact intervals. In particular every proper nonempty chord
subtotal and every difference of two absolute chord scores in
these pairings is bounded below by a fixed constant times \(M^3\).
The full ordinary defect is explicitly \(228(t+s)\).

Impose the independent congruences
\[
        t\equiv p\pmod {13},\qquad s\equiv5p\pmod {13},
         \qquad p\nmid ts.                              \tag{2}
\]
At \((T,S)=(1,5)\) modulo 13 all four three-root cube sums on each
side are noncube residues. Multiplication by the unit cube \(p^3\)
preserves this. Thus, in particular, the distinguished first
positive triple cannot equal any integer cube. The distinct-root
and cross-pair ordinary and square-sum public exclusions also hold
by the preceding strictness check. Each eligible parameter interval
still contains \(\asymp p\) integers.

Take two parameter sets \(\mathcal T,\mathcal S\), each of size
\(m=\lfloor \sqrt p\rfloor\), chosen in the corresponding
eligible intervals. Put all \(8m\) roots of the two families in a
single actual \(A\). There are exactly \(n=8m\) roots since the
role intervals are disjoint and every affine form is injective in
its own parameter. In particular \(n\asymp\sqrt M\).
The choices can be made to retain essentially every pair
\((t,s)\in\mathcal T\times\mathcal S\) after the gcd deletions
in §2.

## 2. Actual score primitivity, including every opposite re-pairing

Fix \(\rho>0\). We can arrange that all but \(o(m^2)\) marked
pairs have
\[
 \gcd(|V_1|,|V_2|)<M^\rho
\]
for **any** two disjoint distinct opposite-sign chords among the
eight actual slots, where \(V_i=x_i^3-y_i^3\).
Here is a certificate of the relevant resultant assertions, including
uniformity as the prime \(p\) grows.

Call a chord \(t\)-only, \(s\)-only or mixed by its two parameter
sources. If two disjoint scores are both \(t\)-only, they exhaust
that branch and sum to \(d\). Neither score is divisible by large
\(p\), since modulo \(p\) it is
\((a_i^3-a_j^3)t^3\) and \(p\nmid t\). Hence their gcd divides
\(|d_0|\). The corresponding \(s\)-only statement follows
with \(-d\). If one score is \(t\)-only and the other depends on
\(s\), fix \(t\); the possible common divisors are among the
divisors of a fixed nonzero polynomial-height integer.

For the remaining cases use normalized \(T,S\). The roots in \(S\)
of a mixed score polynomial over \(\mathbb C(T)\) are the three
affine functions coming from
\[
                 a_{\rm var} S-b_{\rm var}
                    =\zeta(a_{\rm fix}T+b_{\rm fix}),
          \qquad\zeta^3=1.                              \tag{3}
\]
The eight ratios \(a_{\rm fix}/a_{\rm var}\) for the possible
mixed opposite-sign chords are
\[
  \frac{484}{243},\ \frac{121}{400},\ \frac{243}{484},\
  \frac{400}{121},\ \frac{529}{81},\ \frac{1587}{1600},\
  \frac{81}{529},\ \frac{1600}{1587}.
\]
They are pairwise distinct; hence two mixed polynomials have
different absolute values of the \(T\)-leading coefficient of every
root of (3), and cannot have a common root over \(\mathbb C(T)\).
A mixed and an \(s\)-only polynomial cannot have a common root
either: the roots of the latter are constants independent of \(T\),
and all three roots in (3) have nonzero slope. These furnish nonzero
univariate resultants in normalized \(T\) for all needed cases.
Choose the \(T\)-compact interval within the strictness neighbourhood
but avoiding their finitely many real zeros. After \(t,p\) are
specialized and the forms interpreted as the original integral
polynomials in \(s\), the resultant is nonzero and has
polynomial height in \(M\). Any common integer divisor of two scores
at an actual \(s\) divides this resultant, by the integral Sylvester
adjugate identity. No estimate on the *size* of a nonzero resultant
other than polynomial height is used.

Each nonzero integer \(g\ge M^\rho\) from a possible divisor list
then imposes a cubic congruence on \(s\) whose leading coefficient
is a fixed nonzero integer, independent of \(t,p\). The leading
coefficient is \(\pm a_i^3\) for a mixed score and
\(a_i^3-a_j^3\) for an \(s\)-only score. The number of actual
\(s\) in the full parameter interval that satisfy this congruence is
\[
           \ll_\eta M^\eta\bigl(Mg^{-1/3}+1\bigr).        \tag{4}
\]
For clarity, at a prime power \(q^e\mid g\), put
\(b=\max(0,v_q(\mathrm{lc}))\). If \(e>b\), four roots in distinct
classes modulo \(q^{\lceil(e-b)/3\rceil}\) would interpolate the
cubic by Lagrange with leading coefficient valuation \(>b\):
each product of three denominator differences has valuation at
most \(3(\lceil(e-b)/3\rceil-1)<e-b\).
This is a contradiction. Thus use at most three classes at this
effective pitch, and pitch one when \(e\le b\). CRT gives at most
\(3^{\omega(g)}\) classes of pitch \(\gg g^{1/3}\) with a
constant depending on the fixed leading coefficient; this proves
(4). The divisor list and \(3^{\omega(g)}\) cost only subpowers.
For sufficiently small intermediate \(\eta\), the bad \(s\)'s
number \(o(M)\) uniformly in the actual \(t\).

Choose the two \(m\)-subsets uniformly from their eligible intervals.
For every tested disjoint chord pair the expected proportion of bad
marked pairs tends to zero by the uniform preceding bound. There
are only finitely many comparisons, so there is one realization
with \(o(m^2)\) bad marked pairs altogether. The same realization
can, if desired, have \(|A-A|\gg n^2\). To see this for one
\(t\)-root role alone, ordinary difference quadruples with four
distinct parameters in that eligible pool number \(O(p^3)\), and
each appears with probability \(O((m/p)^4)\). Exactly three
distinct parameters cost \(O(p^2)\) and probability \(O((m/p)^3)\);
at most two distinct parameters cost \(O(m^2)\) after sampling.
Thus its expected difference energy is \(O(m^2+m^4/p)=O(m^2)\).
Markov for this and the bad fraction, and Cauchy for difference
support, give the joint choice.

For the natural fixed-level pairing use threads
\((1,3),(2,4)\) inside each four-root branch. They separately have
small own \,\(\gcd(h_1,h_2),\gcd(h_1,S_2),\gcd(h_2,S_1)\).
Indeed the corresponding linear determinants for the positive
branch are \(5387200,-34379723200,430705600\); the negative branch
changes their signs. The gcd divides the relevant constant times
\(p\), and is prime to \(p\) by (2) and the nonzero leading gap
coefficients \(241,-13\). Thus the associated nonzero curved
centre label \(N=h_1S_1^2+h_2S_2^2\) also has a large reduced
denominator when divided by \(h_1h_2\).

These are physical score gcds and the specified own mixed gcds.
We do **not** claim avoidance of every auxiliary outer-adaptive gcd
label. In particular in the cross-switched grouping in §4 any
partner \(F_+(t)\) itself reveals \(t\), since its individual roots
are affine injective. An arbitrary supplied label of those roots
can exploit this and predict the corresponding same-parameter gap.

## 3. Fixed-level projection loss on true roots

Write \(E_+(t),F_+(t)\) for the two opposite-sign chord scores
\((1,3),(2,4)\) inside the positive-intercept branch, and \(E_-(s),F_-(s)\)
for their counterparts in the negative-intercept branch. Then
\[
 E_+(t)+F_+(t)=d,\qquad -E_-(s)-F_-(s)=d .
\]
Use these as two restricted actual clouds of two-chord blocks at
the **same nonzero exact scalar** level \(d\), reversing the
orientations of both second-cloud chords. The respective planar
horizontal tags are the ordinary sums
\[
       H_+(t)=228t+10188076p,qquad
       -H_-(s)=-228s+10188076p.                          \tag{5}
\]
Each is injective and the two images have opposite signs.
The same is true, with opposite roles, for the curved norm tag.
Indeed if \(h_1,h_2\) are the two signed gaps of the block, then
for pure cubes
\[
             3N=4d-h_1^3-h_2^3 .
\]
In the positive-intercept branch
\((h_1,h_2)=(241t+10745347p,-13t-557271p)\).
The cubic sum on the right is much larger than \(4d\) at the
chosen normalized centre, and its derivative in \(t\) is positive
there. For the unreversed negative-intercept branch take instead
\((241s-10745347p,-13s+557271p)\); its cubic sum is positive
and increasing at the second centre. After reversal its sign
changes, so the second cloud has \(N>0\) and injective \(N\).
All are strict and persist on the chosen compact intervals.
Equivalently the curved horizontal tag \(h_1^3+h_2^3\) is injective
within each cloud.

Thus each cloud has \(m\) genuine blocks, scalar square mass \(m^2\)
at \(d\), and exactly \(m\) square mass for the *same* blocks when
lifting by either the paired ordinary or the curved horizontal
tag. The mixed scalar overlap of the two clouds is \(m^2\), of
which \((1-o(1))m^2\) survives the disjoint-score gcd cut. The exact
mixed lifted overlap is **zero**, for both tags, because their
supports lie on opposite sign half-lines. The \(m\asymp n\) loss
for the same-cloud square mean does not depend on allowing
arbitrary fake coordinates in the plane.

This is a barrier to a uniform \(o(n)\) fibre-loss estimate under
only these hypotheses. It does not assert that a heavy
\(n^{1+\delta}\)-point score fibre exhibits this behaviour, and it
does not contradict a theorem using averaged or superlinear
fibre size as an extra input. Also macroscopic separation here
means lower bounds \(cM^j\) for fixed positive constants \(c\)
on the finitely tested forms of degree \(j\). It is not a claim
about avoiding an arbitrary prescribed narrow band: \(d\) itself
is constant for these clouds. An extremal argument that discards
a supplied narrow score band can discard this particular fixed
level.

## 4. Independent cross-switch defeats adaptive conic lists

Use the alternative exact pairing
\[
            E_+(t)+E_-(s)=-F_+(t)-F_-(s).
\]
The eight actual roots and signs, and hence all verified strict
public conditions and physical gcd comparisons, are unchanged.
Let \(e\) be the first chord \(E_+(t)\), which is fixed as a
complete actual endpoint pair. The second actual chord
\(e'=E_-(s)\) has gap \(241s-10745347p\) and score a cubic in
\(s\) with nonzero leading coefficient \(484^3-243^3\).
Consequently its ordinary planar displacement
\[
                  (U,D)=(h(e')-h(e),,V(e')-V(e))
\]
lies on an irreducible cubic graph \(D=Q_e(U)\): \(U\) is a
nonconstant affine function of \(s\), so \(Q_e\) is a polynomial
of degree exactly three. Every nonzero real polynomial
\(R_e(U,D)\) of total degree at most two specializes to a
nonzero polynomial of degree at most six in \(s\). Indeed
the graph ideal is generated by \(D-Q_e(U)\), which cannot
divide a nonzero polynomial of total degree \(\le2\).
Thus any one such conic covers at most six genuine \(s\)'s,
even if it is chosen after observing \(e\), all of \(A\), and
the entire valid fibre. The bound includes reducible conics and
vertical or horizontal lines.

Since \((1-o(1))m^2\) sampled pairs pass the gcd trim, all but
\(o(m)\) of the fixed first chords have at least \(m/2\) such
partners. Any prescribed collection of \(J\) conics per first
chord catches at most \(6Jm\) of the represented pairs; covering
a positive proportion of them requires \(J\gg m\asymp n\).
A cubic selector does exist here, and the auxiliary adaptive
label caveat in §2 also applies. Most importantly the witness
population of this whole two-parameter construction is only
\(O(n^2)\). This rules out a uniform pointwise conic coverage
claim, not an extremal statement for the fifth-power residual.

## 5. Reproducible exact checks

The following checks only finite coefficients and strictness at one
rational centre. Polynomial continuity, the distinct ratios in (3),
and the divisor argument above are the proof for growing \(p\).

```python
from itertools import combinations, permutations, product
from fractions import Fraction
from math import comb

a = (484, 1587, 243, 1600)
b = (4389228, -557271, -6356119, 0)
sig = (1, 1, -1, -1)
d0 = 341175620251648000000
assert [sum(s*comb(3,j)*x**j*y**(3-j)
            for x,y,s in zip(a,b,sig)) for j in range(4)] == [d0,0,0,0]
pos = [(i,j) for i in (0,1) for j in (0,1)]
neg = [(i,j) for i in (2,3) for j in (0,1)]
def value(z, T, S):
    i,j = z
    return a[i] * ((T,S)[j]) + ((1,-1)[j]) * b[i]
def sides(T,S):
    return [value(z,T,S) for z in pos], [value(z,T,S) for z in neg]
P,N = sides(10**7, 12*10**6)
assert min(P+N)>0 and len(set(P+N))==8
for q in (1,2,3):
    assert (sum(x**q for x in P)==sum(x**q for x in N)) == (q==3)
    for k in (1,2,3):
        def subs(X):
            return {sum(x**q for x in C) for C in combinations(X,k)}
        assert not subs(P) & subs(N)
for pi in permutations(range(4)):
    vv = [P[i]**3-N[j]**3 for i,j in enumerate(pi)]
    assert len({abs(v) for v in vv})==4 and 0 not in vv
P13,N13 = sides(1,5)
cubes = {x**3 % 13 for x in range(13)}
for X in (P13,N13):
    assert all(sum(x**3 for x in C)%13 not in cubes
               for C in combinations(X,3))
ratios = []
for x,y in product(pos,neg):
    if x[1] != y[1]:
        fix,var = (x,y) if x[1]==0 else (y,x)
        ratios.append(Fraction(a[fix[0]],a[var[0]]))
assert len(set(ratios)) == len(ratios) == 8
uv = [(241,10745347),(-13,-557271)]
st = [(727,-1966891),(3187,-557271)]
def det(u,v):
    return u[0]*v[1]-u[1]*v[0]
assert [det(*uv),det(uv[0],st[1]),det(uv[1],st[0])] == [
       5387200,-34379723200,430705600]
for W,sgn in [(10**7,1),(12*10**6,-1)]:
    u,v = (A*W+sgn*B for A,B in uv)
    assert u**3+v**3 > 4*d0 and 241*u**2-13*v**2>0
```

## 6. A fixed-level joint ordinary/curved curve cut

The preceding witness is sharp in the following sense. Let
\(P(x)=x^3+kx\), with fixed integral \(k\), or with \(k\) of
uniformly polynomial height; actual integer root heights are also
polynomial in \(M\). For an actual ordered chord \(e=(x,y)\)
put \(h=x-y\), \(V=P(x)-P(y)\), and \(g(h)=h^3+4kh\). Write
\[
 d=V(e_1)+V(e_2),\qquad
 u=h(e_1),\quad v=h(e_2),\quad
 H=u+v,\quad C=g(u)+g(v).
\]
To interpret these as displacements between two ordinary and
curved chord clouds, reverse \(e_2\). Then \(d,H,C\) are the
coordinate differences in scalar, ordinary and curved units,
respectively. Equivalently use \(N=(4d-C)/3\), which on these
actual pairs equals \(uS_1^2+vS_2^2\) with \(S_i=x_i+y_i\).

**Claim.** Fix any nonzero integer \(d\), and choose any nonzero
real polynomial \(\Phi_d(H,C)\) of bounded total degree, separately
at this exact level if desired. There are at most
\(O_{\deg\Phi,\eta}(M^\eta n)\) genuine ordered two-chord blocks
in the exact fibre on \(\Phi_d(H,C)=0\), uniformly in the actual
subsets and the coefficients of \(\Phi_d\). This also holds for
\(\Phi_d(H,N)=0\), or directly for any supplied nonzero
bounded-degree polynomial constraint \(F_d(u,v)=0\) in the two
actual signed gaps. If a marked score of either chord is zero,
its branch obeys the same bound at \(d\ne0\); in the proof we
therefore restrict to two nonzero chords of nonzero score.
In particular the statement holds on the positive tail with
either orientation. The exclusion \(d=0\) is essential: reversal
of the same chord gives up to \(n^2\) choices with \(H=C=0\).

For the claim in \((H,C)\), the map
\((u,v)\mapsto(u+v,g(u)+g(v))\) has Jacobian determinant
\(3(v^2-u^2)\), so its image contains an open set, and the
pullback of \(\Phi_d\) is a nonzero real polynomial of bounded
degree in \(u,v\). At fixed \(d\) the replacement of \(C\) by
\(N\) is an invertible affine change. If needed, replace the
real polynomial in \(u,v\) by a nonzero integer one vanishing
on all its actual hits and having polynomial coefficient height:
form the integer matrix of monomial evaluations on those hits.
It has a nonzero real kernel; take a maximal nonsingular minor,
give one free coordinate value \(1\), solve for the pivot
coordinates and clear that determinant. Its entries and its
size are bounded in the required sense. This argument does not
require \(\Phi_d\) itself to have rational coefficients.

Write this integral replacement as \(F(u,v)\). Divide the
maximal common monomial factor \(u^r\); this is allowed on
\(u\ne0\), and ensures \(F(0,v)\not\equiv0\). Separately count
at most \(\deg F\) exact \(u\)'s for which \(F(u,\cdot)\equiv0\):
they are roots of any one of its nonzero coefficient polynomials
in \(u\). Each such \(u\) costs \(O(M^\eta n)\), by choosing the
base root of that chord (the gap gives its other actual root)
and then completing the other chord with a prescribed nonzero
score. This is exactly the vertical \(u\)-factor contribution;
no factoring or factor-height bound is needed. For completeness a
chord of any nonzero prescribed score \(w\) has divisor-many
lifts: its nonzero signed gap divides \(w\), and then its base
root satisfies a genuine quadratic. A chord of zero score has
\(O(n)\) lifts, since for each actual endpoint its mate is a root
of a fixed cubic equation. At \(d\ne0\) its other chord has fixed
nonzero score, giving the stated zero-score removal.

Now expose the actual base root \(y\) of the \(v\)-chord. Every
remaining block satisfies
\[
   u\mid F(0,v),\qquad
   u\mid d-\bigl(P(y+v)-P(y)\bigr).
\]
The second follows from the score of the \(u\)-chord being
divisible by \(u\), independently of its sign. Thus \(u\) divides
the integer resultant
\[
 \mathcal R(y)=
 \operatorname{Res}_v\!\left(F(0,v),\,d-P(y+v)+P(y)\right).
\]
This is a nonzero polynomial in \(y\). Indeed every complex
root \(v_0\) of the first, nonzero constant-coefficient polynomial
has \(d-P(y+v_0)+P(y)\not\equiv0\): for \(v_0\ne0\) the coefficient
of \(y^2\) is \(-3v_0\), and for \(v_0=0\) it is the nonzero
constant \(d\). If the first polynomial is itself a nonzero
constant, the same resultant assertion holds directly. The
degree of \(\mathcal R\) is bounded, and its specializations have
polynomial height. Away from the boundedly many exceptional
actual roots \(y\) of \(\mathcal R\), choose the signed divisor
\(u\) in \(O_\eta(M^\eta)\) ways and then \(v\) in boundedly many
ways from \(F(u,\cdot)\not\equiv0\). This fixes the whole
\(v\)-chord; its complementary nonzero score again has
divisor-many lifts. On an exceptional \(y\), instead choose its
other actual endpoint in at most \(n\) ways and make the same
complementary score completion, without using the resultant.
This proves the fixed-level bound.

The same argument permits a curve chosen **after the entire
opposite four-root block** of an eight-root scalar equality has
been exposed: then the other block has the fixed exact \(d\), and
we apply the preceding uniform bound to it. Summing over the
\(n^4\) possible outer blocks gives \(O(M^\eta n^5)\) on this
mark, or \(O(M^\eta Jn^5)\) for a list of \(J\) curves. The bounded
degree and nonzero-polynomial requirements are after fixing the
outer block. This does not permit fitting the curve using an
unexposed root of the block being counted. Even before that
outer sum, a representative level of size \(R_d\) has at most
fraction \(O(M^\eta Jn/R_d)\) in a union of \(J\) such curves.
Thus on a truly superlinear representative level a small joint
ordinary/curved algebraic codebook is impossible, rather than
forced by the high scalar mass.

One can allow very slowly growing degree if useful. In terms
of the post-pullback degree \(D\), there are \(O((D+1)^2)\)
monomials, so the real-to-integral replacement via minors has
logarithmic coefficient height \(O((D+1)^3\log M)\) for
\(D\ll\log\log M\). The resultant then has logarithmic value
height \(O((D+1)^4\log M)\) on the actual roots. Applying the
elementary divisor bound to that height and accounting for the
polynomial-in-\(D\) exceptional branches gives
\(nM^{O((D+1)^4/\log\log M)+o(1)}\) for the fixed-level hit
count in this range. Thus \(D=o((\log\log M)^{1/4})\) is still
subpower. If the nonzero integer polynomial in \(u,v\) is
directly supplied with uniformly polynomial coefficient height,
the resultant log-height is \(O((D+1)\log M)\), and
\(D=o(\log\log M)\) suffices instead.
