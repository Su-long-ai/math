# Fricke descent and the global polynomial-profile cut for every fixed cubic

**Unconditional for arbitrary actual sets, every fixed cubic, and
polynomial profiles of any degree.** In an eight-root scalar
collision on an \(n\)-element set of height \(M\), fix one balanced
four-slot block. The contribution where this block lies on some
nonconstant \(\mathbb Q\)-polynomial curve at its own literal
ordinary and scalar defects \(h,t\) is \(O_{P,\epsilon}(M^\epsilon n^5)\).
No curve menu, coefficient-height or degree bound is used.
In integral depressed coordinates the decisive arithmetic is
**\(h\mid4t\)** when \(h\ne0\); this is stronger than the old
squareclass-\(3\) conclusion. No assertion is made that arbitrary
scalar excess supplies these curves. The unrestricted theorem is open.

## 1. Exact, symmetric normalization

Use integral one-sign depressed coordinates, \(f(x)=x^3+\kappa x\).
Write the roots as \((A+U,A-U;\ A-H+V,A-H-V)\).
Their ordinary defect is \(h=2H\). For \(H\ne0\) put
\[
 C=(t-2\kappa H-2H^3)/6
   =AU^2-(A-H)V^2+HA(A-H),\qquad
 \xi=2A/H-1,\quad S=(U+V)/H,\quad T=(U-V)/H .
\]
Direct expansion yields the equivalent, invertible affine chart
\[
 \xi^2+S^2+T^2+2\xi ST=K=1+4C/H^3.                    \tag{1}
\]
Suppose (1) holds for nonconstant data in \(\mathbb Q[r]\).
If all degrees are positive, order them \(a\le b\le c\).
Comparison of the maximal square and the mixed term forces
\(c=a+b>b\): otherwise one term is strictly highest.
For the coordinates \(u,v,w\) of respective degrees \(a,b,c\),
the following Vieta involution preserves the equation:
\[
 w'=-2uv-w,\qquad ww'=u^2+v^2-K.                         \tag{2}
\]
The right side has degree \(2b\), since squares cannot cancel
at leading order over \(\mathbb Q\). Hence \(\deg w'=b-a\).
The total degree drops by \(2a\), and each involution is invertible,
so the descent reaches a nonconstant profile with one constant
coordinate \(c_0\). The two other coordinates must both vary.
If \(c_0=\pm1\), their equation is \((u\pm v)^2=K-1\).
Otherwise factor \(u^2+2c_0uv+v^2=K-c_0^2\) into two
distinct linear forms over the algebraic closure. Nonzero
constant product would force both forms constant; hence the
right side is zero. We get \(K=c_0^2\) and a rational slope
\(\lambda\) solving \(\lambda^2+2c_0\lambda+1=0\).
In every case
\[
                   K-1=q^2,\quad q\in\mathbb Q .          \tag{3}
\]
The terminal profiles lie on affine lines. In particular every
rational polynomial profile is obtained from a terminal line by
explicit Vieta involutions. We use only the necessary condition
(3), not that every physical point on such a level lies on a line
orbit. The arithmetic physical label is
\[
       h(4t-h^3-4\kappa h)=48HC=12 H^4q^2.                \tag{4}
\]
Thus it is zero or has **signed squareclass \(3\)**.

A polynomial profile means an exact identity over \(\mathbb Q[r]\),
not a local series, a few integer samples, or a profile defined
only over an algebraic extension. It includes a rational curve
whose normalization is \(\mathbb P^1_{\mathbb Q}\) and for which
the four actual coordinates collectively have just one geometric
pole, since that pole is rational and can be sent to infinity.
We do not need to bound the parameter of an individual actual
record on the image.

## 2. Actual Vieta orbit isolation forces \(h\mid4t\)

Fix \(K=1+q^2\) with rational \(q\ne0\) and a rational point
on its Fricke cubic. At a prime \(\ell\) with \(Q=-v_\ell(q)>0\),
write each coordinate's pole order as \(-v_\ell(x)\) (or
\(-\infty\) at zero), and let \(\tau=v_\ell(2)\).
If all three orders \(a,b,c\) are \(<Q\), all squares have order
less than \(2Q\); thus the mixed term has pole order exactly
\(2Q\) and \(a+b+c-\tau=2Q\). Since the other two orders are
integers \(\le Q-1\), each is at least \(\tau+2\).

The first Vieta mutation replaces whichever order \(d<Q\)
was changed by \(2Q-d>Q\), with no cancellation between
terms of different orders. The just-mutated coordinate is
now the unique highest. At every next step of a reduced
word (no adjacent repeated involutions), the moved coordinate
is not the current highest. Its new pole is the previously
highest plus the other unchanged pole minus \(\tau\), strictly
greater than the old highest since all poles are \(>\tau\).
Thus these words never create a coordinate of pole order \(0\)
or \(Q\), and the initial point has neither. Any word can be
reduced by deleting adjacent equal involutions. The orbit
cannot meet a terminal line of Section 1: the constant
coordinate \(\pm1\) would have order \(0\), and a constant
satisfying \(c_0^2=K\) would have order \(Q\).

The degree descent on the entire polynomial profile supplies
a Vieta word to a terminal line also at every actual integer
tuple on it. Hence for each prime with \(Q>0\) its tuple must
have at least one coordinate of order \(\ge Q\). In the
physical coordinates the integers
\[
 h\xi=X_++X_-+Y_++Y_-,\quad
 hS=(X_+-X_-)+(Y_+-Y_-),\quad
 hT=(X_+-X_-)-(Y_+-Y_-)
\]
all have parity \(h\bmod2\). For \(\ell\mid h\), \(e=v_\ell(h)>0\),
the poles are at most \(e\) at odd \(\ell\), and at most \(e-1\)
when \(\ell=2\). These respective bounds also hold for \(Q\)
if \(Q>0\). With \(L=4t-h^3-4\kappa h\) the exact relation is
\[
 q^2=4L/(3h^3),\qquad v_\ell(L)=3e+v_\ell(3)-v_\ell(4)-2Q .
\]
It follows that \(v_\ell(L)\ge e\), including both \(\ell=2,3\).
When \(Q\le0\), the same follows from \(3e-v_\ell(4)\ge e\);
when \(q=0\), \(L=0\) already. Thus \(h\mid L\) and
\[
                              h\mid4t .                   \tag{5}
\]

The squareclass result alone is strictly weaker. The positive
four-distinct block \((58,106;86,15)\) has \(h=63\),
\(t=746697+63\kappa\), \(L=2736741\), and \(hL=3\cdot7581^2\)
but \(h\nmid4t\). At \(\ell=3\), its normalized coordinates
\((265/63,23/63,-119/63)\) all have pole \(2\), while
\(q=722/189\) has pole \(3\). It is an actual isolated point
with class \(3\), not an eligible polynomial-profile record.

## 3. Fixed endpoint completion and zero branches

The divisor losses below are subpower at the actual polynomial
heights. At fixed \(h,t\), expose the actual first positive root
\(x\), write the others \(u;v,w\), then the exact three-cube
identity gives
\[
 f(x)-f(x-h)-t=-3(v+w)(u-v)(u-w).                          \tag{6}
\]
The right side is nonzero on positive distinct opposite roots.
The three divisor factors determine \(u,v,w\) by a nonsingular
linear system. Therefore \(O(M^\epsilon n)\) true blocks are
possible per fixed pair \(h,t\).

A fixed nonzero binary score \(f(x)-f(y)\) gives divisor-many
chords: choose its ordinary gap by divisors and solve the
remaining quadratic. At zero score the nonzero gaps give only
\(O_\kappa(1)\) pairs by \(x^2+xy+y^2=-\kappa\). As a result a
fixed four-root score has \(O(M^\epsilon n^2)\) blocks, including
at zero (whose eight-root contribution is \(O(M^\epsilon n^4)\)).
If \(h=0,t\ne0\) the common positive ordinary pair sum divides
\(t=-3s(X_+X_--Y_+Y_-)\); fixed \(s\) fixes the difference of
the two gap-discriminants, and factoring that nonzero difference
of squares gives divisor-many blocks per \(t\).
If \(C=0,h\ne0\), write the opposite chords with gaps \(g,k\)
and sums \(S_0,V_0\). The equation \(4t=h^3+4\kappa h\) becomes
\(gS_0^2+kV_0^2-gkh=0,\ h=g+k\).
Neither gap is zero (otherwise the other gap forces its positive
sum zero), so \(k\mid gS_0^2\ne0\). The first actual chord in
\(n^2\) ways and signed divisors determine \(k,V_0\). This
bounds all terminal blocks even over fluctuating \(t,h\) by
\(O(M^\epsilon n^2)\), and their eight-root contribution by
\(O(M^\epsilon n^4)\).

Repeated opposite roots cancel and cost \(nE_6\). A same-side
repeat likewise costs at most \(nE_6\), bounding its doubled
Fourier factor by \(n\) and the six remaining factors by
\(|F|^6\). Since \(E_6\le n^2 E_4\) and the binary divisor bound
gives \(E_4\ll M^\epsilon n^2\), all repeat cases are at target.

## 4. Global actual counting for every fixed cubic

At every \(t\ne0\), (5) gives divisor-many nonzero \(h\)
simultaneously for all eligible profile blocks. At each \(h,t\),
(6) and one actual endpoint cost \(O(M^\epsilon n)\).
Pair with an arbitrary true opposite block of score \(-t\),
and then sum its multiplicities over \(t\), at most \(n^4\).
This yields the stated \(O(M^\epsilon n^5)\) without counting
curves, directions, Vieta words, or extra moduli.
All zero or repeated-root exceptions of Section 3 are paid.

The usual fixed affine integral depression of an arbitrary
fixed integral cubic preserves rational polynomial profiles
and multiplies their balanced scores by a fixed nonzero scalar.
Clear any fixed denominators first. The fixed finite head outside
the one-sign positive tail may be deleted at target cost:
fix one such actual root and bound the seven remaining factors by
\(nE_6\). The resulting physical height is \(O_P(M)\).
No non-pure loss remains in this **polynomial stratum**.

For comparison, the earlier squareclass-only proof works in the
pure case independently of the orbit lemma. At fixed \(t\ne0\),
write \(h=\lambda r^2,\ 4t-h^3=\nu s^2\) in signed squarefree parts.
All prime factors of \(\lambda,\nu\) divide \(12t\), by class \(3\)
and \(\gcd(h,4t-h^3)\mid4t\). Each assignment yields a fixed
nonzero norm in \(\mathbb Q(\sqrt{-3})\) after multiplying
\(\lambda^3(r^3)^2+\nu s^2=4t\) by \(\lambda^3\), since
\(\lambda^3\nu=3d^2\). Ideals and finite units give the divisor
bound. The extra term \(4\kappa h\) prevents this particular
fixed norm for actual non-pure scores; isolation avoids it.

## 5. Integer orbit rigidity, even without a polynomial carrier

The local isolation proof needs only the pole of \(K\), not
its rational squareclass. If \(v_\ell(K)<0\), set
\(Q=-v_\ell(K)/2\in\frac12\mathbb Z_{>0}\). For an actual rational
point all coordinate orders still are integers. If all are \(<Q\),
the same equality \(a+b+c-\tau=2Q\) holds. Since each of the other
two orders is \(\le\lceil Q\rceil-1\), every order is at least
\(\tau+1\), enough for the same strict mutation growth. The
first moved pole is \(2Q-d>Q\), and each later reduced step
strictly increases the maximum. In particular **a nonempty
reduced word never returns to the same physical denominator
ceiling**. This argument includes the half-integral \(Q\) case.

If an actual block has \(h\nmid4t\), choose a prime \(\ell\mid h\)
with \(e=v_\ell(h)>v_\ell(L)\). Since
\[
 D=K-1=4L/(3h^3),\qquad
 2Q=3e+v_\ell(3)-v_\ell(4)-v_\ell(L),
\]
the value \(K\) has a pole and \(Q>e\) for odd \(\ell\), or
\(Q>e-1\) for \(\ell=2\). All actual physical coordinates
are strictly below \(Q\), by Section 2's exact parity ceilings.
Therefore no nonempty reduced Vieta word can return them to
any actual integer four-root block at these same exact \(h,t\).

One can allow permutations of \(\xi,S,T\) and simultaneous
sign changes in an even number of slots: they conjugate the
named Vieta involutions and preserve poles, so transfer them to
one end of the word. For positive physical roots and \(h>0\),
\(\xi\) is positive and strictly larger than both
\(|S|,|T|\), by comparing the positive total of the four
roots with their signed differences. A signed permutation
giving another positive tuple must therefore keep \(\xi\)
fixed, and the remaining switch and simultaneous sign
change of \(S,T\) are exactly reordering the two physical
pairs. Negative \(h\) reduces by reversing both sides.
Thus **two genuinely different positive blocks related by the
Fricke group at their same literal \(h,t\) require \(h\mid4t\)**.
This whole sector has the same global \(M^\epsilon n^5\) bound
by Section 4, with no supplied polynomial curve. An arbitrary
cubic correspondence or a modular switch is not automatically a
Fricke word at the same two literal levels.

For example \((1,10;2,4)\) has \(h=5\),
\(t=929+5\kappa\), \((\xi,S,T)=(17,-11,-7)/5\),
\(K=14739/375\). The \(5\)-adic orders are \((1,1,1)<Q=3/2\);
this is a genuine block to which the broader nonsquare isolation
applies. It is separate from the squareclass-\(3\) example above.

## 6. Geometric one-place profiles

Degree descent also works for polynomial data over
\(\overline{\mathbb Q}\) or \(\mathbb C\): squares may now
cancel on the right of (2), which gives only the required
upper bound \(\deg w'\le b-a\) and can even yield a zero
coordinate. The terminal line has one coordinate \(\pm1\)
or \(c_0^2=K\), exactly as before. Thus for any actual rational
point on such a profile the preceding orbit argument rules
out \(h\nmid4t\), even when the polynomial coefficients were
not rational. The Vieta word itself always has rational
integer coefficients in the normalized coordinates.

In fact on the positive four-distinct branch such a
geometric profile's image is already defined over \(\mathbb Q\).
A terminal line with coordinate \(\pm1\) has its other linear
constant rational when it contains a rational point. With
\(c_0^2=K\), a terminal line through a rational point is likewise
rational unless the point has both moving coordinates zero.
That apex stays an apex under all mutations and finite
symmetries. For positive roots it forces \(S=T=0\), i.e. two
same-side repeats, already paid. This explains the relation
to the signed class \(3\) without assuming the polynomial
parameter itself rational.

The same argument works on the normalization of an embedded
geometrically integral fixed-\((h,t)\) curve with only one
**geometric** pole among all physical coordinates. Replace
polynomial degree by the pole order at that place. Every
nonconstant coordinate must have positive order; (2)
decreases it exactly as above. At a constant coordinate, the
two terminal linear factors have constant product. If this
product were nonzero they would be units with all zeros and
poles in the sole place, hence constant by the degree of a
principal divisor. Thus the terminal image is a line, and
pulling back by the invertible Vieta word makes the original
embedded image a polynomial curve. This does not claim descent
when different geometric places can choose different leading
coordinates.

[Exact BigInt regression](../experiments/check_support_fricke_polynomial_descent.js)
checks all identities, rational Vieta evaluations at four primes,
and actual positive integral fixtures including the isolated class-\(3\) block.
