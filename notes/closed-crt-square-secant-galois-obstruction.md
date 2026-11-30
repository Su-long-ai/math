# True separated closed CRT squares need not have a low-degree secant third point

This is a **pointwise** counterexample to a forced algebraic
degeneration in the [exact two closed-square sector](two-closed-crt-squares-separation.md).
At the genuine critical prime scales one can have two actual
closed squares at the same exact nonzero level, both outside
every rational or quadratic line, whose nontangent secant's
third point is likewise outside every line defined over a
number field of degree at most two. The pair does not lie on
any common rational conic. The construction gives one such
pair per input below; it gives no large square mean.

**Scope of separation.** The two squares have disjoint ordinary
residue vertices, but their sets of rows or columns are the
negatives of each other at each marked prime. Corresponding
roots in the two squares therefore have the same squared
residues modulo \(pq\). The optional adaptive opposite-row
deletion, or \(x^2\bmod pq\) injectivity, removes this witness.
It does **not** disprove a forced Galois degeneration on that
finer residual. All assertions here use ordinary \(pq\)
injectivity only.

Fix \(0<\delta<1/4\), \(\sigma=\delta/8\) and a fixed
\(0<\kappa<3\delta/16\). Let \(N\to\infty\), \(M=N^2\).
There are inert primes
\[
       p,q\asymp N^{1/2+\sigma},\qquad m\asymp N^\kappa
\]
and an actual \(A\subset[1,M]\) of size \(N\), light in
these residue rows and injective modulo \(pq\), supporting
two ordered line-free nondegenerate four-root blocks at one
common nonzero exact pure-cube level \(d\), \(|d|\asymp M^3\).
Both blocks have two \(p\)-matched and two crossed \(qm\)-matched
opposite-sign gaps. Their \(p\)-rows are distinct and disjoint
across blocks; the same holds for the coarse \(q\)-columns and
the \(m\)-columns. All displayed assigned gap valuations,
and \(v_p(d),v_q(d),v_m(d)\), are exactly one. The eight roots
are distinct and all their real separations are \(\asymp M\).

The full eight-root equation can satisfy the public
predicate and \(R\ne R'\). For every fixed \(\rho>0\), the
gcd of any two distinct disjoint opposite-sign chord scores
in the eight slots, after removing its \(p,q,m\) factors, is
\(<M^\rho\). This is a primitivity assertion outside the
three genuinely prescribed primes, not avoidance of every
outer-adaptive auxiliary cut.

## 1. An exact identity on a split quadric

Take \(\epsilon=(1,1,-1,-1)\) and
\(S=(243,1600,484,1587)\), for which
\(\sum_i\epsilon_i S_i^3=0\), and put
\[
                  Q(w)=\sum_i\epsilon_i S_i w_i^2 .
\]
If \(Q(w)=0\), the two positive root arrays
\(S u+w\) and \(S u-w\), supplied with their original signs
\(\epsilon\), have signed cube sums \(d,-d\), where
\[
            d=3u^2\sum_i\epsilon_i S_i^2 w_i
                               +\sum_i\epsilon_i w_i^3 .    \tag{1}
\]
Thus after reversing the signs of the second block its
actual level is also \(d\). For its coordinates in the
standard \((+,+,-,-)\) order put the old third and fourth
entries first. This is the actual ordered second point used
in the secant computation below.

The quadric is split. Put \(z=(9w_1,40w_2,22w_3,23w_4)\);
its equation becomes
\[
          3(z_1-z_4)(z_1+z_4)=(z_3-z_2)(z_3+z_2).
\]
Thus it is the rank-one locus of
\(\begin{pmatrix}3(z_1-z_4)&z_3-z_2\\z_3+z_2&z_1+z_4\end{pmatrix}\).
Use two integer Segre factors \(A=(A_1,A_2)\),
\(B=(B_1,B_2)\), and the integral bilinear parametrization
\[
 {\cal W}(A,B)=D_0\left(
 \frac{A_1B_1/3+A_2B_2}{18},
 \frac{A_2B_1-A_1B_2}{80},
 \frac{A_2B_1+A_1B_2}{44},
 \frac{A_2B_2-A_1B_1/3}{46}
 \right),\qquad D_0=2\cdot3\cdot9\cdot40\cdot22\cdot23.
                                                               \tag{2}
\]
It is an invertible fixed linear map of the four rank-one
matrix entries, up to the displayed scalar. Away from the
finitely many denominator primes it identifies the quadric
with the usual Segre surface, including its two rulings.

## 2. Actual local matchings and small real lifts

Use primes \(p\equiv2\pmod3\) at which \(13/241\) is a
nonzero square, and primes \(q,m\equiv2\pmod3\) at which
\(93/112\) is a nonzero square. All avoid the finitely
many coefficient and certificate primes. Such bands exist
with positive density: each indicated real quadratic
character is independent of the character for the imaginary
quadratic field of discriminant \(-3\), and the simultaneous
conditions are fixed residue classes. The prime number
theorem in fixed arithmetic progressions suffices.

Modulo \(p\) prescribe \(w\) projectively proportional to
\[
               (\alpha,1,\alpha,1),\qquad
                    \alpha^2=13/241.
\]
Modulo \(q\) and \(m\) instead prescribe a vector of the
form
\[
               (\beta,1,1,\beta),\qquad
                    \beta^2=93/112 .
\]
They are exact points of \(Q=0\) in the respective fields:
the binary restrictions are
\(-241\alpha^2+13\) and \(-1344\beta^2+1116\).
All these local coordinates are units and their two row
values have different squares, outside the finite bad set.
With \(u\equiv0\pmod{pqm}\), the \(+\) block thus has the
first opposite matching at \(p\), the crossed one at \(q,m\),
and the \(-\) block has the same matching patterns at the
negatives of its residues. Since the two signs give disjoint
row sets on every axis, both resulting squares have distinct
vertices and are vertex-disjoint.

We must realize these local data at a height below the
naive \((pqm)^2\) height of a CRT secant parametrization.
Each target gives one prescribed projective residue line for
each factor in (2). For each factor, the two conjugate
target ratios at a given prime are the reductions of fixed
quadratic irrational ratios. Indeed, over characteristic zero
the two target points are conjugate. If either ruling
coordinate were shared by both, the line joining those two
points would be contained in the split quadric. But the
displayed binary restriction along that line is not
identically zero. Thus each factor ratio satisfies a fixed
irreducible homogeneous binary quadratic, whose coefficients
are independent of \(p,q,m\).

For one factor let \(\Lambda\subset\mathbb Z^2\) be the
lattice of integer vectors reducing into its target lines at
\(p,q,m\), allowing zero for the moment. It has index
\(D=pqm\). Every nonzero vector in it has length
\(\gg\sqrt{\max(p,q,m)}\), since the appropriate fixed binary
quadratic at the largest prime evaluates to a nonzero integer
divisible by that prime. The shortest vector is
\(O(\sqrt D)\) by the lattice pigeonhole/Minkowski bound.
Extend a shortest vector to a basis and reduce the other
vector along it. The perpendicular component of the other
basis vector has length \(D\) divided by the shortest
length, and its parallel component can be at most half the
shortest length. Thus the basis has length
\[
        O(D/\sqrt{\max(p,q,m)})=O(N^{3/4+3\sigma/2+\kappa}).
                                                               \tag{3}
\]
This exponent is less than \(9/10\) in the stated range.
The same proof applies if one of the three prime conditions
is temporarily omitted.

The fixed certificate modulus below is \(L_*=7\cdot29\),
coprime to \(D\). The basis determinant is a unit modulo
\(L_*\), so any prescribed factor vector there is represented
by a coefficient class modulo \(L_*\) on this lattice basis.
Use the basis and round within that class to put each factor
arbitrarily close, relatively, to any selected real vector
at scale \(N^{9/10}\). The error is \(O_{L_*}\) of (3).
At each prime at least one basis vector has nonzero
reduction: the index is divisible by each prescribed prime
only once. A fixed small set of linear combinations of the
two vectors therefore contains one that is nonzero at all
three primes (each prime has at most one forbidden coefficient
in a family \(v_1+jv_2\), unless already all choices are
nonzero). Adding a bounded number of multiples of that
vector times \(L_*\), one can make each chosen factor
nonzero at all three primes without appreciably changing
the archimedean point or its certificate residues. This
supplies \(w\) of height \(O(N^{9/5})=o(M)\), on the actual
quadric with all desired nonzero local ratios.

### Prescribe depth one in the actual common level

Write \(G(w)=\sum_i\epsilon_i w_i^3\). At any of the paired
local targets \(G\equiv0\), but its differential on the
quadric tangent space is nonzero. Indeed proportionality of
\((3\epsilon_iw_i^2)_i\) and \((2\epsilon_iS_iw_i)_i\) would
require \(w_i/S_i\) independent of \(i\); the two equal
nonzero coordinates of a matched pair have distinct \(S_i\)'s
modulo that prime. The two factor derivatives in the
rank-one parametrization span the three-dimensional affine
tangent space; since the scaling derivative of \(G\) is zero
at \(G=0\), at least one ruling direction changes \(G\).

For a prime \(r\in\{p,q,m\}\), choose that factor, and take
a basis vector of its lattice with the **other two** prime
conditions only, whose reduction mod \(r\) is not parallel
to the chosen factor's target line. Such a vector exists
because this two-prime lattice determinant is a unit mod
\(r\). Use \(rL_*\) times this vector as a perturbation step
in the chosen factor. Its size still satisfies the exponent
in (3): for instance the \(p\)-step is of size
\(O(p\sqrt q\,m)\), and the \(m\)-step of size
\(O(m(pq)/\sqrt p)\). It preserves the other local target
lines and the certificate residues. At its own prime it
varies the first lift digit of \(G/r\) with nonzero slope,
provided the two reduced factors are nonzero.

Take each of the three step coefficients from a sufficiently
large **fixed** grid. For a given prime, vanishing of a
factor modulo that prime excludes at most a bounded number
of slices of the other step coefficients: its scalar is
an affine function on the small grid, initially nonzero.
When both factors are nonzero, the prime's own step excludes
at most one choice by its nonzero first-lift derivative.
Thus the union of all bad grids for three primes has
\(O(L^2)\) elements in a grid of side \(L\), and a suitable
fixed \(L\) leaves a choice. It gives \(v_r(G)=1\) at all
three primes. Since \(u\equiv0\pmod{pqm}\), the \(u^2\)-term
of (1) is divisible by each prime square, so
\(v_p(d)=v_q(d)=v_m(d)=1\). This argument does not take a
new modulus search as a substitute for the exact level.

Choose the archimedean Segre targets in fixed open boxes
where every \(w_i\) and \(\sum_i\epsilon_i S_i^2 w_i\)
is nonzero, and away from the finitely many nonzero linear
relations specified below. A nonzero linear form does not
vanish identically on the split quadric; equivalently its
pullback to the real Segre factors is a nonzero bilinear
form. Finite unions cannot cover an open box of factors.
Then \(\|w\|\asymp N^{9/5}\) before rescaling. Multiply \(w\)
by a unit at \(p,q,m\) congruent to \(1\bmod L_*\), of size
a chosen small constant times \(M/\|w\|\). The admissible
interval has length tending to infinity, and removing the
three nonunit classes costs a vanishing fraction. Now
\(\|w\|\asymp cM\), every coordinate is macroscopic, all
certificate residues and projective matches are unchanged,
and the depth-one property persists.

## 3. True archimedean and primitive checks

Choose \(u\) in a fixed positive interval of length
\(\asymp M\), with
\[
      u\equiv0\pmod{pqm},\qquad u\equiv22\bmod29,
                                     \quad u\equiv1\bmod7 .
\]
The scale of the interval is small enough that all anchors
lie below \(M/3\), and \(c\) in the \(w\)-scaling is much
smaller than the chosen scale of \(u/M\) times the minimum
difference of the \(S_i\)'s. Distinct macro centres
\(S_i u\), and the two offsets \(\pm w_i\) at each centre,
then give eight positive distinct roots with pairwise
distances \(\asymp M\). Equation (1) has \(|d|\asymp M^3\):
the \(u^2\)-term is macroscopic and dominates \(G(w)\)
when \(c\) is sufficiently small.

For each actual marked gap at \(p,q,m\), its coefficient
as an affine polynomial in \(u\) is \(S_i-S_j\ne0\).
As \(u\) moves on this genuine progression, dividing by the
marked prime gives a unit slope modulo that prime. Hence at
most one further class per matched gap gives depth two.
All other gaps at that prime are units by the prescribed
disjoint rows/columns. Since the primes are inert and the
matched roots are units, the corresponding nonzero cubic
scores have the same depth one as their matched gaps.

The two inner ordinary defects in common-level orientation
are respectively
\(u\sum\epsilon_i S_i+\sum\epsilon_iw_i\) and
\(-u\sum\epsilon_i S_i+\sum\epsilon_iw_i\).
They are both macroscopic, and their difference is the
nonzero whole ordinary defect \(2u\sum_i\epsilon_iS_i=-456u\).
For a public opposite \(2+2\) ordinary or square comparison,
the top polynomial coefficient in \(u\) is a difference
of two sums (or sums of squares) of the positive-side
macro slopes \(243,1600\) and negative-side slopes
\(484,1587\), allowing multiplicity two from the \(\pm\)
partners. The two lists are disjoint in each case, checked
directly by their three sums. Thus each unwanted equality
excludes only boundedly many actual \(u\)'s.

The two resultants are products of the four factors
\((S_i-S_j)u\pm(w_i-w_j)\) for \(i\) a positive-centre role,
\(j\) a negative-centre role; reversing the signs of the
second block changes no product sign. The coefficient of
\(u^3\) in their difference is a nonzero fixed scalar
times the linear form
\(\sum_{i,j}(w_i-w_j)/(S_i-S_j)\).
It is nonzero as a linear form, for instance both
denominators in the coefficient of \(w_1\) have the same
negative sign. Include its zero plane in the archimedean
exclusions. Then \(R=R'\) costs only boundedly many \(u\)'s.

For extra score gcds, the complex roots in \(u\) of any
actual opposite-sign score are the three linear functions
\[
              \frac{\zeta f w_j-e w_i}{S_i-\zeta S_j},
        \qquad \zeta^3=1,\quad e,f\in\{1,-1\},
\]
where \(e,f\) mark the actual \(\pm\) offsets. For two
disjoint chords these functions cannot be identically
equal: different centre pairs have different variable
support; equal centre pairs force both offset signs
opposite, when comparing both coefficients would give
the same \(\zeta\) and denominators of opposite signs,
impossible. All equality hyperplanes are therefore
proper and can be avoided on the real quadric. The two
score polynomials have nonzero resultant in \(u\) for our
chosen \(w\), of polynomial height in \(M\).
A common divisor outside \(p,q,m\) divides this fixed
resultant. For each such divisor \(g\ge M^\rho\), one of
the polynomials imposes a cubic congruence with fixed
nonzero leading coefficient \(S_i^3-S_j^3\). Its roots
are in \(M^\eta\) lanes of pitch \(\gg g^{1/3}\), by
the elementary leading-coefficient interpolation bound
in [the affine projection witness](long-affine-cubic-projection-witnesses.md#2-actual-score-primitivity-including-every-opposite-re-pairing).
Intersecting with the actual \(u\)-progression costs at
most its parameter length divided by that pitch, plus one,
up to the fixed certificate modulus. The finite resultant
divisor lists and all compared pairs thus delete \(o(1)\)
of the available \(u\)'s. The progression contains
\(\asymp M/(pqm)\) values, a fixed positive power of \(M\),
so the bounded exclusions above are harmless.

## 4. The finite public and Galois certificates

At \(7\) take \(u=1\), and use the factor vector residues
\(A=(1,1)\), \(B=(1,2)\) in (2). This gives
\(w=(0,2,5,1)\bmod7\). The three distinguished positive
roots \((S_1u+w_1,S_2u+w_2,S_1u-w_1)\) have residues
\((5,6,5)\), whose cube sum is \(4\bmod7\).
It is not a cube residue. Thus it cannot represent any
integer cube, whether or not its root is in the input.

At \(29\) use the certificates
\[
        u=22,\quad A=(12,6),\quad B=(16,8),\quad
                     w=(24,0,27,1)\pmod {29}.
\]
The two ordered common-level affine points are
\[
       X=(5,23,3,28),\qquad X'=(7,26,15,23),\quad d=28
                 \pmod {29}.
\]
In projective coordinates with final coordinate \(1\),
the two mixed coefficients of the homogeneous secant cubic
after removing the common \(3\) are \(L=26,Q=17\).
They are nonzero and unequal. The third affine point,
from \((QX-LX')/(Q-L)\), is
\[
                            R=(14,22,28,20)\pmod {29}.
\]
This verifies that the real secant is not tangent at either
block and its third point is affine, even before the
direction tests.

At each of these three mod-\(29\) points \(X_0\), a
projective line direction \(v\) must satisfy
\[
       \sum_i\epsilon_i X_{0i}^2 v_i=0,\quad
       \sum_i\epsilon_i X_{0i}v_i^2=0,\quad
       \sum_i\epsilon_i v_i^3=0.
\]
The fourth coordinate is eliminated by the linear equation.
In the patch \(v_1=1\) the monic resultants in \(U=v_2\),
in the order \(X,X',R\), are
\[
\begin{split}
 U^6+3U^5-U^2-8U+7,\quad&
 U^6-3U^5+7U^4+5U^3-14U^2+14U-13,\\
 &U^6+12U^5+9U^4+8U^3-13U^2-5U+14 .
\end{split}
\]
They are each irreducible over \(\mathbb F_{29}\). The
remaining projective patch \(v_1=0\) has no solution
over \(\mathbb F_{29^2}\) either: use \(v_2=1\) and the
gcd of the two resulting univariate polynomials in
\(v_3\), then separately check \(v_2=0,v_3=1\).
A completely exact check is below.

Any affine line through the actual characteristic-zero
point defined over a number field of degree at most two
would have a nonzero projective reduction at a prime
above \(29\) (normalize its valuations before reducing).
Its residue field has degree at most two, and the
homogeneous direction equations survive reduction.
The actual third point is \(29\)-integral because
\(Q-L\) is a unit there. This contradicts all of the
above tests, for both endpoint points and for the
nontangent third point. If a common rational conic
existed, its rational plane would have a rational residual
line. Since neither endpoint lies on any rational line,
this residual line would pass through the secant third
point, which was also ruled out.

## 5. One actual critical input

The eight roots occupy different **ordinary** actual
\(pq\)-cells. Corresponding roots in the two squares are
negatives at both primes, so their squares collide modulo
\(pq\); no padding can repair the optional squared-injectivity
condition while retaining the witness. One can pad them to
\(n=N\) with simultaneously light rows at \(p,q,m\), still
injective in the ordinary sense modulo \(pq\).
For example sample distinct fresh \(pq\)-cells uniformly,
and from each choose one uniform actual representative
in \([M/2,M]\). The count per \(p\)- or \(q\)-row is
hypergeometric with means \(O(N/p),O(N/q)\). Conditional
on the sampled cells each representative has probability
\(O(1/m)\) of any specified \(m\)-class, since a \(pq\)
progression contains \(\asymp M/(pq)\gg m\) choices and
\(\gcd(m,pq)=1\). The same degree estimates therefore
hold at \(m\) by exponential tails and a union bound.
Conditioning additionally on each coarse \(q\)-column load
\(O(N/q)\), the same independent actual choices give every
fine \(qm\)-column cap \(O(N/(qm))\); one can use the same
argument for \(pm\). Zero classes may be avoided at all three inert primes
without changing these estimates. If ordinary spread is
desired, the same random pad has ordinary additive energy
\(O(N^2)\) with positive probability: any four distinct
prescribed actual roots survive with probability
\(O((N/M)^4)\) (or zero if some cells coincide), and there
are \(O(M^3)\) additive quadruples in the ambient interval.
The three-distinct and diagonal terms cost \(O(N^2)\)
as well. Markov and the high-probability lightness
condition give \(|A-A|\gg N^2\) simultaneously.

This is one genuine pair of squares with all the stated
arithmetic properties. It demonstrates that simultaneous
exact closures and disjoint ordinary actual rows do **not** force
the secant third point to lie on a rational/quadratic
line, or the pair to have a common rational conic.
It does not assert a high eighth moment on the padded
input or refute a quantitative bound for the remaining
high-degree square mean.

## 6. Exact finite certificate

Run the [reproducible certificate](../experiments/closed_crt_square_secant_galois_checks.py).
The check is separate from the asymptotic actual-height and
integer lattice argument in Sections 2–3.
