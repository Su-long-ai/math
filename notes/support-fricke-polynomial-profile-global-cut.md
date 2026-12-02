# Fricke descent and the global pure-cube polynomial-profile cut

**Unconditional for arbitrary actual sets and polynomial profiles of
any degree.** In a pure-cube eight-root scalar collision on an
\(n\)-element set of height \(M\), choose a specified balanced
four-slot block. The contribution in which this block lies on
some nonconstant \(\mathbb Q\)-polynomial curve at its own literal
ordinary defect \(h\) and literal scalar defect \(t\) is
\(O_\epsilon(M^\epsilon n^5)\). The curve can vary arbitrarily:
no curve menu, coefficient height or degree bound is assumed.
For non-pure fixed cubics the same descent forces the single
physical signed squareclass \(3\), but the analogous global upper
still has an unremoved loss. Arbitrary scalar excess need not
provide any such profile; the unrestricted theorem remains open.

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

## 2. Fixed endpoint completion and zero branches

The divisor losses below are subpower at the actual polynomial
heights. At fixed \(h,t\), expose the actual first positive root
\(x\), write the others \(u;v,w\), then the exact three-cube
identity gives
\[
 f(x)-f(x-h)-t=-3(v+w)(u-v)(u-w).                          \tag{5}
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

## 3. Pure-cube global counting and general-cubic limitation

Take \(\kappa=0\), fixed nonzero \(t\), and
\(L=4t-h^3\) in the nonzero part of (4).
Write \(h=\lambda r_0^2,\ L=\nu s_0^2\) with signed squarefree
\(\lambda,\nu\). The class of \(hL\) is \(3\) and
\(\gcd(h,L)\mid4t\); hence every prime in either class divides
\(12t\) and there are divisor-many signed assignments. Now
\[
            \lambda^3(r_0^3)^2+\nu s_0^2=4t .
\]
Multiply by \(\lambda^3\). Since \(\lambda^3\nu=3d^2\),
this is the norm of
\(\lambda^3r_0^3+d s_0\sqrt{-3}\) in the single fixed
imaginary field \(\mathbb Q(\sqrt{-3})\). The norm is nonzero;
divisor-many ideals and finitely many units give
\(O(M^\epsilon)\) possibilities for \(h\) at this exact \(t\).
Together with (5), **all** eligible profile blocks cost
\(O(M^\epsilon n)\) per literal \(t\). Pair with the true
opposite block of score \(-t\), and sum the latter's actual
multiplicities over \(t\), at most \(n^4\). No summation over
curves or Vieta words is needed.

For \(\kappa\ne0\), the rational descent and fixed class remain
valid for the actual score \(t\) (not the virtual pure score).
The constant-norm step is replaced by
\[
         \lambda^3r_0^6+4\kappa\lambda r_0^2+\nu s_0^2=4t.
\]
The [non-pure two-label analysis](support-nonpure-multiplicative-labels-genus-two.md)
and [Chow--Dietmann, Theorem 2.2](https://wrap.warwick.ac.uk/167876/1/WRAP-Towards-van-der-Waerdens-conjecture-Chow-22.pdf#page=6)
give \(M^\epsilon\min((1+M/|\lambda|)^{1/4},
(1+M^3/|\nu|)^{1/12})\) per class pair, by the unequal boxes
and pure monomials \(s_0^2,r_0^6\). Irreducibility holds since
a cubic square with only degrees \(6,2,0\) and nonzero constant
term is impossible by descending its coefficients. This
gives only \(O(M^{1/4+\epsilon} n^5)\) in the general fixed
cubic, not a target-scale conclusion. A sufficient missing
estimate is divisor-many \(h\) at each fixed nonzero \(t\) in
this specific physical class, or an adequate weighted average
against true opposite block multiplicities.

[Exact BigInt regression](../experiments/check_support_fricke_polynomial_descent.js)
checks (1)--(5), polynomial degree descent, and a genuine
eight-distinct pure example, on the original integral coordinates.
