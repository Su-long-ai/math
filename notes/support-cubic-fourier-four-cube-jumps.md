# Actual cubic Fourier four-cube: slice by one physical score jump

This is a global ordinary-integer Fourier-cube bound. It uses the original cubic alphabet and full, untruncated score polynomial. It neither invokes a modular supplier nor upgrades Haar control to a prescribed top scalar band. Write \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(n=|A|\ge1\), \(T=\int_{\mathbb T}|F|^8\), \(f\in\mathbb Z[X]\) fixed of degree three, and \(L=(2+M)^{o(1)}\) as a divisor-loss notation for \(A\subset[-M,M]\). Then
\[
 \boxed{\ \ \|F/\sqrt n\|_{U^4(\mathbb T)}^{16}\ll L\,T/n^6.\ \ } \tag{1}
\]
In particular the extra \(n^7\) term from simply choosing affine jump data at a unique zero can be removed without assuming a fifth-moment-scale lower bound.

## 1. Fourier dual, including genuine raw multiplicities

Let \(\nu(a)=\#\{x\in A:f(x)=a\}\le3\). For a nonzero integer \(d\), the genuine oriented chord count \(r(d)=\sum_a\nu(a)\nu(a+d)\) is \(\ll L\): the nonzero signed raw gap must divide \(d\), and for each such gap the quotient is a nonconstant quadratic in one raw root. Also \(r(0)\le3n\). Put \(D=\{d\ne0:r(d)>0\}\); in particular \(|D|\le n^2\), \(D=-D\). Positivity of ordinary convolution gives
\[
 E(D)=\|1_D*1_D\|_2^2\le\|r*r\|_2^2=T .
\]
Also \(T\ge \|F\|_2^8\ge n^4\).

Expanding the sixteen factors of the Gowers cube for actual \(F\), each integer score array \(s:\{0,1\}^4\to\operatorname{supp}\nu\) has weight \(\prod_\omega\nu(s_\omega)\). The five exact orthogonality conditions are
\[
 \sum_\omega(-1)^{|\omega|}s_\omega
 =\sum_\omega(-1)^{|\omega|}\omega_i s_\omega=0
 \qquad(1\le i\le4).
\]
In the unique multi-affine Boolean interpolation these are precisely the vanishing of the degree-four coefficient and all four degree-three coefficients: the first equation kills the highest coefficient, and each next equation is the corresponding third difference on the face \(\omega_i=1\). Equivalently, write \(s(u,b)=s_0(u)+b\,d(u)\) on a vertical split, \(u\in\{0,1\}^3\). Then \(d\) is affine and \(\sum_u(-1)^{|u|}s_0(u)=0\). Conversely these two conditions imply all five original Fourier orthogonality conditions. For \(d\equiv0\), the contribution (before dividing by \(n^8\)) is exactly
\[
 \int_{\mathbb T}\left|\sum_a \nu(a)^2 e(a\theta)\right|^8\le 3^8 T;
\]
in the score-injective case this is \(T\) itself. The genuine numerator need not count only identical raw choices on the two slices.

## 2. Classify affine jumps by number of zeros

If \(d\not\equiv0\), it has at most four zero vertices: for a coordinate with a nonzero coefficient, at most one point in each fibre over the other two coordinates can be zero; for a nonzero constant there are none. If there are \(z\) zeros then ignoring the remaining third-difference equation gives at most \(L n^z\) physical lifts of each affine jump (one factor \(r(d(u))\) per vertical edge; only a fixed number of factors).

* **No zeros.** Fix one full two-face. Its four values form a parallelogram in \(D\), counted by \(E(D)\). The value of one vertex in the opposite face (at most \(|D|\) choices) determines the full affine three-cube. This costs at most \(L|D|E(D)\).
* **Exactly one zero.** Reflect cube coordinates so its zero sits at the origin. Then the entries at \(100,010,110\) are \(x,y,x+y\in D\). The number of choices for the first two is at most \(\sqrt{|D| E(D)}\), by Cauchy applied to \(\sum_{z\in D}(1_D*1_D)(z)\). The value at \(001\) has at most \(|D|\) choices, and these three initial slopes determine the cube. Sum over the eight possible positions of the zero. The lift-weighted price is \(\ll L n|D|^{3/2}\sqrt T\le L n^4\sqrt T\le L n^2T\).
* **Two, three, or four zeros.** Respectively the affine evaluation constraints have rank at least \(2,3,3\): no three distinct Boolean vertices are collinear. Complete their span using vertex evaluations, each with at most \(|D|+1\) choices; only constantly many prescribed zero sets occur. The resulting lift costs are \(\ll L n^6, L n^5, L n^6\), all bounded by \(L n^2T\).

The all-zero case and these four cases prove (1); they concern the actual coefficients and the full \(\mathbb T^5\) Haar integral.

## 3. Five-slope scope and a necessary normalization warning

If \(L_i(x,y)=a_i x+b_i y\) for five pairwise projectively distinct nonzero integer forms, the usual iterated Cauchy–Schwarz argument with a one-dimensional translation in each of the other four kernels bounds a signed singleton term:
\[
 \left|\int_{\mathbb T^2} F(L_0)/\sqrt n\ \prod_{j=1}^4 G_j(L_j)\right|
 \le \|F/\sqrt n\|_{U^4}\prod_{j=1}^4\|G_j\|_\infty .
\]
Complex conjugation at the singleton also works. Along each chosen integral kernel direction, the singleton form takes a nonzero integral multiplier, so the induced circle increments are Haar. The other four factors can be arbitrary bounded functions of their own forms. This argument does **not** justify replacing the singleton by its modulus, its positive band restriction, a conditional Haar law from a scalar spectrum, or an adapted joint weight of the two circle variables. Any such step needs its own estimate.

For instance the divisor cap gives \(\int|F|^4=\sum_d r(d)^2\ll L n^2\), so nearly the opposite conclusion holds for the positive modulus at the singleton:
\[
 \||F|/\sqrt n\|_{U^4}\ge \|F\|_1/\sqrt n\gg L^{-1}.
\]
Here the first inequality is the Gowers norm lower bound by the modulus of the mean, and the last follows from \(\|F\|_2\le \|F\|_1^{1/3}\|F\|_4^{2/3}\) and \(\|F\|_2\ge\sqrt n\). This obstruction is on the very same cubic alphabet. When \(T\ll n^{6-c}\), (1) gives a genuine signed power saving (up to \(L\)), whereas the bound with the positive singleton would have no such decay. In particular bounding the four other factors by constants cannot repair that replacement.

## 4. A tail estimate when the total power is below eight

For the five forms above, any two of them give an onto integer linear map \(\mathbb T^2\to\mathbb T^2\); thus their output coordinates have independent Haar marginals. The pair estimates imply
\[
 \int_{\mathbb T^2}\prod_i G_i(L_i)\le\prod_i\|G_i\|_{p_i}
 \quad(G_i\ge0,\quad 1\le p_i\le\infty,\quad\textstyle\sum_i1/p_i=2).
\]
Indeed \((1/p_i)_i\) is a convex combination of vectors with two \(1\)'s and all other entries \(0\), and applying Hölder to the corresponding pairwise product integrands gives the inequality, with limiting interpretation for \(p_i=\infty\).

Put \(h=F/\sqrt n\), take powers \(r_i\in\mathbb N\), \(m=\sum_i r_i<8\), \(r_0=1\), and other factors with magnitudes bounded by \(|h|^{r_i}\). The singleton is still signed \(h\) (or its conjugate). Choose \(1/p_i=2r_i/m\), which is at most one because there are five positive powers and \(m\le7\). For a truncation at \(B\ge1\) on any one of the other factors the tail costs
\[
 \int \prod_i |h(L_i)|^{r_i}\,1_{\{|h(L_j)|>B\}}
 \ll L\, B^{-r_j(8-m)/m};
\]
this follows by bounding the \(p_j\)-moment of its tail by \(B^{m/2-4}\int|h|^4\) and bounding the four other marginals using that same fourth-moment cap. There is no truncation on the signed singleton. With \(\eta=(8-m)/m\) the original signed product integral is therefore bounded by
\[
 L\left(B^{m-1}(T/n^6)^{1/16}+B^{-\eta}\right).
\]
If \(T\le n^{6-c}\) with \(c>0\), balancing \(B=n^{c/[16(m-1+\eta)]}\) saves the exponent \(c\eta/[16(m-1+\eta)]\), up to \(L\). For five first powers this is \(3c/(16\cdot23)\). This estimate is against full Haar, not Haar conditioned and renormalized on an event; at total power eight it supplies no tail saving. It permits additional cutoffs separately measurable on the four other forms, but not a new cutoff on the signed singleton.

## 5. Independent regression

The [immutable test](https://github.com/Su-long-ai/math/blob/b7043f3e036a0a84a4476d7811824ac5af0aea52/experiments/support_cubic_fourier_four_cube.js) passed in [public GitHub Actions job 149414791415](https://github.com/Su-long-ai/math/actions/runs/48619841057/job/149414791415). It includes six literal cubic alphabets and exhibits every possible zero-jump class. Its no-fold nonpure wide-difference example gives exact counts T=21645 and dual cube count 276509; 24448 of those cubes have exactly one zero jump. It compares two independent exact integer counts: one takes the alternating Fourier moments of the two genuine eight-slot slices, while the other enumerates affine jumps and directly convolves their physical cubic score lifts, retaining the slice parity. For two small fixtures it also compares the actual sixteen-complex-factor cube integral on a five-variable Haar grid beyond every nonzero constraint in the equivalent slice equations, with deliberately aliased grid modulus \(2\) as a negative check. Repeated cubic scores are preserved, and the zero-jump count is separately checked against the squared-coefficient ordinary eighth moment.
