# A coefficient-uniform planar Λ6 for a cubic and any independent lower reading

This is the uniform planar estimate used by the genuine AP moment-lattice
argument. It does not prove that a general sparse alphabet has its
eight-root moment differences on a line or even on a small menu of lines.

Let \(P,Q\) be any real polynomials with \(\deg P=3\) and
\(1\le\deg Q\le2\). Let \(T\) be a finite subset of a translate of
\(\mathbb Z\) in an interval of length \(H\ge2\). Write
\[
\mathcal F(\theta)=\sum_{t\in T}a_t e(\theta_1P(t)+\theta_2Q(t)).
\]
The normalized mean over arbitrarily large Euclidean squares satisfies
\[
\lim_{L\to\infty}\frac1{(2L)^2}\int_{[-L,L]^2}|\mathcal F(\theta)|^6\,d\theta
       \ll_\epsilon H^\epsilon\Big(\sum_{t\in T}|a_t|^2\Big)^3 .
\tag{1}
\]
The constant is independent of all coefficients and of the location
of the interval of parameters. If \(P,Q\) are integer valued on the
actual alphabet this is the usual Haar probability moment on
\(\mathbb T^2\). The same proof applies to an arbitrary set of
uniformly separated real parameters, under the corresponding ratio
of interval width to separation.

## 1. Preserve the exact equations through the changes of coordinates

An invertible affine change \(\gamma\mapsto B\gamma+c\) of the
frequency curve preserves every balanced zero-vector relation. Thus
it preserves its limiting even moment, whether or not it is a
torus endomorphism. Indeed on expanding an even power, the normalized
integral of each nonconstant exponential tends to zero on Euclidean
squares; the sum here is finite. No claim about a change of coordinates
on a fixed two-dimensional Haar torus is needed.

If \(Q\) is linear, translate the raw parameter to remove the
quadratic term from \(P\), and undo nonzero linear scalings and the
remaining linear term by an invertible affine change of the two
outputs. This gives the curve \(\gamma(t)=(t,t^3)\). If \(Q\) is
quadratic, translate the parameter to complete its square, use
multiples of this output to remove the quadratic term of \(P\) in
the new parameter, and undo the fixed leading coefficients. This
gives \(\gamma(t)=(t^2,t^3+\kappa t)\) with arbitrary real \(\kappa\).
All parameter translations here preserve unit separation. Neither
\(\kappa\) nor the real location of the translated interval needs
a height bound.

## 2. Uniform curvature after local affine Taylor normalization

For the quadratic reading, write \(t=t_0+\ell h\) on a patch
centred at \(t_0\), with \(|h|\le1\). The three Taylor vectors are
\[
v_1=(2t_0,3t_0^2+\kappa),\quad
v_2=(1,3t_0),\quad v_3=(0,1).
\]
Their first determinant is \(D=\det(v_1,v_2)=3t_0^2-\kappa\).
When \(D\ne0\), send \(\ell v_1,\ell^2v_2\) by an invertible
linear map to the standard two basis vectors. The image, up to
translation, is **exactly**
\[
\left(h-\frac{\ell^2}{D}h^3,\quad
h^2+\frac{2t_0\ell}{D}h^3\right).
\tag{2}
\]
If \(\kappa\ge0\), let \(r=\sqrt{\kappa/3}\) and require
\(\ell\le c\min(|t_0-r|,|t_0+r|)\), for a fixed small numerical \(c\).
The factorization \(D=3(t_0-r)(t_0+r)\) gives
\(\ell^2/|D|\le c^2/3\) and
\(2|t_0|\ell/|D|\le 2c/3\).
If \(\kappa<0\), impose \(\ell\le c|t_0|\); as
\(|D|\ge3t_0^2\), the same bounds hold. Thus (2) has uniformly
bounded \(C^3\) norm and its curvature determinant is uniformly
bounded away from zero: for
\((h+a h^3,h^2+b h^3)\) that determinant is
\(2+6bh-6ah^2\). The sign and location of \(\kappa\) cause no loss.

For the linear reading, the same procedure on \((t,t^3)\),
assuming \(t_0\ne0\), gives
\((h,h^2+(\ell/(3t_0))h^3)\).
The condition \(\ell\le c|t_0|\) again makes the normalized curve
uniformly curved.

A dyadic Whitney partition of the actual length-\(H\) interval
around the one or two indicated exceptional points gives only
\(O(1+\log H)\) nonempty patches at scales \(\ell\gtrsim1\).
For clarity, if a point is farther than a fixed multiple of \(H\)
from the input interval, it needs no subdivision. Otherwise
split into distance ranges from the nearest exceptional point
of sizes \(1,2,\ldots,O(H)\), and subdivide each range into a fixed
number of intervals fitting the displayed inequalities. The
near-exception leftovers of bounded length contain \(O(1)\)
actual grid points. The singleton estimate there is elementary.

## 3. Use the discrete curved-graph result at the physical mesh

Use [Demeter–Langowski, arXiv:2104.11367v2, Theorem 3.2](https://arxiv.org/pdf/2104.11367#page=8), the standard discrete
Bourgain–Demeter planar \(\ell^2(L^6)\) decoupling result.
It applies to \(C^3\) curves with curvature determinant comparable
to one, with caps of length \(R^{-1/2}\) and every Euclidean square
of diameter at least a constant times \(R\). Here all the normalized
charts have common \(C^3\) bounds and a common lower curvature
constant, so use the uniform quantitative form. Equivalently, the
usual uniformization follows from the parabola estimate by Taylor
approximation at length \(\delta^{1/3}\): at thickness \(\delta\)
a uniformly \(C^3\) graph is \(O(\delta)\) from its quadratic
model on such an interval. First decouple the graph at thickness
\(\delta^{2/3}\) into these intervals, then apply parabola
decoupling at the remaining scale \(\delta^{1/3}\) after parabolic
rescaling. Iterating the resulting bound costs only a constant
per \(O(\log\log\delta^{-1})\) steps and an arbitrarily small
power of \(\delta^{-1}\), uniformly in the bounded \(C^3\) class.

On a physical patch, the parameter \(h\) is \(1/\ell\)-separated.
Choose \(R\) a sufficiently large fixed multiple of \((1+\ell)^2\).
Each decoupling cap then contains at most one physical point
(or a uniformly bounded number, which gives the same estimate).
The cap's normalized \(L^6\) is simply \(|a_t|\) in the
singleton case. Let the square grow to infinity and use §1 to
transfer back to the physical integer readings. This bounds the
patch limiting \(L^6\) norm by \(C_\epsilon H^\epsilon\|a\|_2\).
Minkowski over all patches costs at most the square root of their
number after Cauchy on their disjoint \(\ell^2\) coefficient
vectors. Absorb the logarithm and the fixed factor from taking a
sixth power into a reselected \(\epsilon\). This proves (1).

## 4. Fixed arbitrary translated lines in the genuine eighth ledger

For unweighted input let \(D_j=\sum_{i=1}^4 t_i^j-\sum_{i=5}^8 t_i^j\),
for \(j=1,2\). On the true
scalar \(P\)-equality, impose any nontrivial affine line
\(q_1D_1+q_2D_2=b\), with \((q_1,q_2)\ne(0,0)\).
It is exactly the translated second reading for
\(Q(t)=q_1t+q_2t^2\). Fourier orthogonality, or the limiting
Euclidean average if the data are real, bounds its count by
the absolute mass of the eighth moment of the two-readout sum.
The pointwise bound \(|\mathcal F|\le n\), with (1), gives
\[
 \#\{\text{original octets on this actual line}\}
             \ll_\epsilon H^\epsilon n^5 .
\tag{3}
\]
The same is an absolute bound for multiplying any physical records by
weights of magnitude at most one, by unweighted domination.
In particular \(K\) arbitrary translated lines cost
\(O_\epsilon(H^\epsilon K n^5)\). They may have different slopes.
This is not permission to select a line separately after reading
each octet. Parallel-line counts from an actual bounded moment
lattice use (3) without a dependence on their arithmetic coefficients.

## 5. Uniform Hughes–Wooley tenth moment when the lower reading is linear

When \(Q\) is nonzero linear modulo a constant, the argument for
[Hughes–Wooley, arXiv:1911.12262v1, Theorem 2.1 and (2.2)–(2.3)](https://arxiv.org/pdf/1911.12262#page=3)
actually gives the coefficient-uniform bound
\[
{\mathbb E}|F_{P,t}|^{10}\ll_\epsilon
       H^{1+\epsilon}n^5,\qquad
{\mathbb E}|F_{P,t}|^{8}\ll_\epsilon
       H^{1/2+\epsilon}n^4
\tag{4}
\]
for unweighted sets of \(n\) true lattice inputs in an interval of
length \(H\). This includes varying quadratic terms in \(P\); an
integer translation to an odd cubic is not needed. The second bound
is Cauchy interpolation of the tenth and (1).

Here is the coefficient check. Translate the physical input lattice
to integer parameters of height \(O(H)\). If necessary replace the
three nonconstant coefficients of \(P\) by bounded-height integers
preserving all genuine \((P,t)\) exact tenth-moment equalities, and
preserving the nonzero cubic leading coefficient. Indeed all such
coefficient constraints are integer rows \(D_1,D_2,D_3\) of
height \(H^{O(1)}\) in dimension three; a Cramer's-rule nullspace
basis has polynomial height, and one of its members keeps the cubic
coefficient nonzero. This may only enlarge the unweighted count.
The fixed-origin affine parameter change does not change any
balanced linear reading.

For the resulting integer \(P(t)=At+Bt^2+Ct^3+\text{constant}\),
foliate the true ten-root equality over the common linear difference
\(h\) of the four- and six-root portions. There are \(O(H)\) choices.
The absolute \(h\)-Fourier coefficients of \(|F|^4,|F|^6\) in the
linear variable are bounded by the zero coefficients, for each
fixed cubic angle, since the integrands are nonnegative.
After replacing both common reads by zero, cubic orthogonality
bounds the moment by
\[
O(H)\sum_l b_2(l)b_3(l),
\]
where \(b_i(l)\) counts true \(2i\)-root raw-zero-difference
records at exact cubic difference \(l\).

For \(b_2\), write \(x_1+x_2=y_1+y_2=S\),
\(u=x_1-y_1,\ v=x_2-y_1\). On these exact rows,
\[
D_2=-2uv,\quad D_3=-3Suv,\quad l=-(3CS+2B)uv.
\]
If \(l\ne0\), the three factors are signed integer divisors of
\(l\) (polynomial height). Each choice recovers \(S,u,v\) and all
four actual roots, so \(b_2(l)\ll H^\epsilon\). At zero, a zero
\(u\) or \(v\) gives equality up to permutation, and
\(3CS+2B=0\) fixes one raw pair sum; together these cost \(O(n^2)\).
Also \(b_3(0)\ll H^\epsilon n^3\) by (1), and
\(\sum_l b_3(l)\le n^5\) by fixing five raw roots in a balanced
linear equality. This proves (4).
For a translated line \(D_1=b\) in the scalar eighth ledger, (4)
also bounds its count by the latter eighth moment via Fourier
coefficient majorization, independently of the line's offset.

## 6. Full-moment \(\ell^3\), directed mixed line interpolation, and shifts

Let \(F_\gamma\) be the genuine three-moment sum on \((t,t^2,t^3)\)
and \(W(D)\) the nonnegative Fourier coefficients of \(|F_\gamma|^8\).
The weighted
[Bourgain–Demeter–Guth, discrete Theorem 4.1](https://annals.math.princeton.edu/wp-content/uploads/annals-v184-n2-p07-p.pdf#page=5)
gives \(\|F_\gamma\|_{12}\ll_\epsilon H^\epsilon\sqrt n\).
Hausdorff–Young at \(3/2\) therefore gives \(\|W\|_{\ell^3}\ll_\epsilon
H^\epsilon n^4\), uniformly. Any menu of \(K\) true complete
moment defects costs \(H^\epsilon n^4 K^{2/3}\). This is stronger
than paying every vector separately when \(K\) is large.

For a primitive line direction \(v\) of the genuine scalar plane,
choose a nonconstant \(Q\) of degree at most two whose moment
functional vanishes on \(v\). Such a \(Q\) exists because the
projection of any nonzero scalar-plane direction to the first
two moment components is nonzero (\(C\ne0\)).
If its homogeneous joint 12-root line contains at most \(k\) lattice
vectors in the physical 12-slot box, then
\(\mathbb E|F_{P,Q}|^{12}\ll H^\epsilon k n^6\): each exact complete
defect costs at most the full three-moment twelfth moment.
Interpolating with (1) gives a joint eighth bound
\(H^\epsilon k^{1/3}n^4\). If the real 8-slot scalar vectors lie
on \(m\) translated parallels to \(v\), apply the same bound
to each line's coefficient and get \(H^\epsilon m k^{1/3}n^4\).
One must count \(k\) in the **12-slot** box and \(m\) in the
**8-slot** box; bounded slot-size constants are harmless.

For the AP \(x=x_0+dt\), divide its cubic nonconstant coefficient
vector by \(d\), giving \(P=(c_1,c_2d,ad^2)\) with
\(c_1=f'(x_0)\), \(c_2=3a x_0+b\). For the \(D_1\) lines,
\[
m\ll1+H\,\gcd(c_1,d)/d,\qquad
k\ll1+H^2\,\gcd(c_2,ad)/(|a|d)\quad(c_1c_2\ne0).
\]
The first follows directly mod \(d\); for the second put \(D_1=0\)
and solve \(c_2D_2+ad D_3=0\). If both \(c_1,c_2\) are fixed
nonzero, \(H\asymp n^{1+\eta},d\asymp n^{1-\eta}\) gives
\(mk^{1/3}\ll n^{1/3+3\eta}\), sufficient for \(\eta\le2/9\).
The exact period on \(D_1\) is
\(\gcd(c_2d,ad^2)/\gcd(c_1,c_2d,ad^2)\).
If it is comparable to \(d^2\), use (4) for the \(D_1\) reading:
\(m H^{1/2}\ll n^{\max(0,3\eta-1)+(1+\eta)/2}\), which fits
\(n\) for \(\eta\le3/7\). The fixed nonpure inflection
\(c_2=0,\ c_1\ne0\) is one case, but the exact period formulation
can also cover nonzero \(c_2\). A pure cubic at its true
inflection has \(c_1=c_2=0\) and is not such a case.

Finally, if \(S\) is a finite reservoir of allowed **actual
integer** shifts, set \(B=T+S\) as an unweighted union of
distinct values. A balanced moment vector \(v\) is sent by
shifting every physical root by \(h\) to
\[
T_hv=(v_1,\ v_2+2h v_1,\ v_3+3h v_2+3h^2v_1).
\]
For fixed \(w\ne0\), the polynomial
\((A,B_2,C)\cdot T_{-h}w\) has degree at most two and is not
identically zero: successively its quadratic, linear, constant
coefficients would give \(w_1=w_2=w_3=0\), since \(C\ne0\).
A receiver therefore has at most two representations
\((h,v)\) on the original scalar plane. Translating every actual
tuple by every \(h\in S\), a chosen \(K\)-vector nonzero original
menu is bounded by twice the received stock in \(B^8\) on a
menu of at most \(K|S|\) true vectors. The preceding \(\ell^3\)
bound and division by \(|S|\) give
\[
 \#\{\text{selected nonzero original records}\}
 \ll_\epsilon H_B^\epsilon |B|^4 K^{2/3}|S|^{-1/3}.
\tag{5}
\]
Here \(H_B\) is the real diameter of the receiving arithmetic
lattice index set, and \(B_2\) in the polynomial is the original
quadratic coefficient. The zero vector is excluded from the
two-to-one statement and separately costs \(H^\epsilon n^4\).
Writing \(|B|=g n\), (5) fits \(n^5\) whenever
\(K\ll n^{3/2}|S|^{1/2}/g^6\), up to the subpower losses. It is
not an improvement for arbitrary sparse APs merely by taking
a full interval of shifts: at \(H=n^{1+\eta}\) and
\(K\asymp n^{1+5\eta}\), that worst-case comparison reaches
only \(\eta\le2/21\); use genuine raw shift stability for gains.

The [finite arithmetic regression](../experiments/check_uniform_planar_cubic_moment_lattice.js)
uses the original raw tuples, verifies that the joint 12-root count
is the sum on the actual homogeneous axis, checks the interpolation
and ℓ³ inequalities, and constructs an actual nonzero shift
receiver with exactly two different physical translations.
