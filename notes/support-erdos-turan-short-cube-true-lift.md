# Short physical cubes on the Erdős–Turán residue graph

For the literal roots
\[
 x_j=2pj+r_j,\qquad r_j=[j^2]_p\in[0,p-1],\quad 1\le j<p,
\]
at an odd prime \(p\), and every fixed integral cubic \(f\) of leading
coefficient \(A\ne0\), the original weighted scalar moment obeys
\[
 \int_{\mathbb T}\left|\sum_{1\le j<p}w_j e(\theta f(x_j))\right|^8
       d\theta\ \ll_\epsilon p^{6-1/32+\epsilon},
                    \qquad |w_j|\le1.                         \tag{1}
\]
This is an improvement of the actual \(p^{6-1/64+\epsilon}\)
quadratic-row estimate in
[63e42863](https://github.com/Su-long-ai/math/commit/63e42863).
It is not a fifth-power bound and not a result for arbitrary
raw Sidon sets. The only finite-field reduction below is used on
small physical mixed **second** differences, then lifted by a
strict integer interval test; \(f(x_j)\bmod p\) is not
substituted for \(f(x_j)\bmod p^3\).

## 1. Short-shift Gowers graph, with the actual roots

Put \(H=\lfloor\sqrt{p/32}\rfloor\), ignoring bounded \(p\).
Split the entire physical point set \((j,r_j)\) into \(O(1)\)
boxes of side at most \(p/4\) in \(j\) and \(p/16\) in \(r\).
For one such box write \(g_\theta(j)=w_j e(\theta f(x_j))\) on
its assigned roots and zero otherwise, treating \(j\in\mathbb F_p\).
For \(x\in\mathbb F_p\) and independent \(u_i,v_i\in[0,H-1]\),
\(i=1,\dots,6\), form the actual cube
\[
 Q(\theta)=\mathbb E_x\mathbb E_{u,v}
       \prod_{\omega\in\{0,1\}^6}
       \mathcal C^{|\omega|} g_\theta
       \left(x+\sum_{i=1}^6[(1-\omega_i)u_i+\omega_i v_i]\right).
\]
For each \(x\) the inner average is the box norm to the 64th
power of a function on \([0,H-1]^6\). It is nonnegative and
bounded below by the absolute 64th power of its mean by
the box Cauchy–Schwarz inequality. Jensen in \(x\), which is
uniform on the full cyclic group, therefore gives
\(Q\ge|\mathbb E_{\mathbb F_p}g_\theta|^{64}\).
This lower is valid even with complex \(w_j\) or holes.

Put \(h_i=v_i-u_i\) and rebase \(x\) by \(\sum u_i\).
This leaves a uniform base and independent triangular weights
\(\nu_H(h_i)\le1/H\) on \(|h_i|<H\). If a term is occupied, each
actual \(j\)-edge is exactly \(h_i\): it is congruent mod \(p\),
and the real box and the shift size rule out wrapping. On any
physical mixed second face in directions \(i,k\), the raw residue
digit has congruence
\[
       r_{11}-r_{10}-r_{01}+r_{00}\equiv 2h_i h_k\pmod p .
\]
The actual left side lies in an interval of radius \(p/8\)
around zero, and the integer \(2h_i h_k\) has magnitude less
than \(p/16\). Hence the equality is exact on **every**
occupied face, not just one given base. This makes \(r_j\) on
the whole Boolean cube a quadratic function whose mixed
coefficients are \(2h_i h_k\), by successive real telescoping
of its first differences. Since \(2pj\) is affine on the
same cube, \(x_j\) has the identical quadratic part. Equivalently
write \(x_j=(\sum_i\omega_i h_i)^2+\text{an affine function of }
\omega\), since \(\omega_i^2=\omega_i\) on the cube.
The only monomial in \(f(x_j)\) carrying all six distinct
Boolean coordinates comes from cubing the homogeneous
degree-two part. Therefore the true sixth alternating degree
of the actual score values is
\[
                           6! A\,h_1\cdots h_6.               \tag{2}
\]
There is no claim about any nonoccupied path or arbitrary larger
shifts.

If (2) is zero, some \(h_i=0\), an event of total weight
at most \(6/H\). For a nonzero product \(b\), at most
\(O(\tau_6(|b|))\) signed six-tuples have that product, and each
has weight \(\le H^{-6}\), even before imposing physical
occupancy. Hence the true Fourier atoms of \(Q\) have absolute
bounds \(O(1/H)\) at zero and \(L/H^6\) at the nonzero frequencies
\(6!A b,\ 0<|b|<H^6\). Averaging the \(O(1)\) boxes,
Jensen retains a bound \(p^{-64}|F(\theta)|^{64}\) up to an
absolute constant for \(F=\sum w_j e(\theta f(x_j))\).

## 2. Fourth scalar measure contraction

Let \(V_s\) count the original ordered four-root words of
signed score \(s\) on the same alphabet, without the complex
weights. Then \(V_0\ll Lp^2\) by the binary cubic divisor bound,
including its central score (where each pair count is \(O(p)\)).
The [ordinary genuine binary window estimate](https://github.com/Su-long-ai/math/blob/964349c8/checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md#binary-score-window-bound)
gives \(\sum_{|b|\le H^6}V_{6!A b}\ll Lp^2(p+H^4)\):
fix the first two original roots and use the translated
score window on the remaining pair. Multiplying the **true**
Fourier coefficients, and taking absolute values on the upper
side only, yields
\[
 p^{-64}\int |F|^{68}\ll
             L(p^3/H^6+p^2/H+p^2/H^2).
\]
Combine \(\int|F|^4\le V_0\) with Hölder at weight \(1/16\) on
the 68th moment. This gives \(Lp^6(p/H^6+H^{-1}+H^{-2})^{1/16}\),
which is (1) for \(H\asymp\sqrt p\).

The true ET spacing \(x_{j+1}-x_j\ge p+1\) makes the signed
nonzero contraction substantially smaller than needed above.
In a real pair-score window of diameter \(W\), reserve a raw
coordinate on the largest modulus dyad \(D\ge p\). There
are \(O(\min(p,D/p))\) choices for the other coordinate, and
on each fixed choice the remaining real monotone interval has
length \(O_f(\min(D,W/D^2))\). Spacing gives a contribution
\[
       \ll L\big(p + p^{-2}\min(D^2,W/D)\big)
       \ll L(p+W^{2/3}/p^2).
\]
This works for any window offset; no modular spacing for
\(f(x_j)\) or for amplitudes is claimed. Thus fixing the two
early roots bounds \(\sum_{|b|\le H^6}V_{6!A b}\ll Lp^3\)
at \(H\asymp\sqrt p\). The genuine Fourier contraction
\(\int |F|^4(Q-Q_0)\) of the nonzero product modes alone is
\(O(L)\), also if \(Q\) is shifted by an arbitrary real angle.
One cannot infer a positive lower for this signed quantity.

In fact for the unweighted full alphabet the zero comparison
has the exact larger scale up to \(L\). Choose a populated box
of size \(\gg p\) and impose one zero horizontal step (weight
\(1/H\)). The remaining five occupied dimensions are the short
box cube test of that box's indicator, hence their mean is
bounded below by a constant by the same box Jensen argument.
All zero-product terms of the unweighted test are nonnegative
and independent of \(\theta\). It follows that \(Q_0\gg1/H\)
and \(\int |F|^4 Q_0\gg p^{3/2}\) by the actual fourth-moment
diagonal. Thus the zero term really dominates this particular
whole fourth-measure proof; improving it requires more than
controlling all its nonzero atom incidences.

The same proof allows an integer quadratic residue digit
\([a j^2+bj+c]_p\): the mixed second integer becomes
\(2a h_i h_k\), the sixth frequency in (2) is multiplied by
\(a^3\), and one may take \(H\asymp\sqrt{p/|a|}\) if this tends
to infinity. The shifted stage \(2pj\) may be any fixed
integer affine function of \(j\) on the chosen boxes.
For wider \(H\), finite-field rank one is not generally an
integer identity. For example at \(p=4093\), \(h_i=64\)
for all six shifts and base \(j=64\), the same genuine cube
lies in one coarse box and has \(r_{64k}=3k^2\) at all its
vertices, \(1\le k\le7\). Its actual quadratic mixed
coefficient in Boolean coordinates is 6, not \(2\cdot64^2\).
It therefore has true sixth cubic frequency \(6!A\,3^3\),
not \(6!A\,64^6\). The small-shift gate cannot be deleted.

## 3. Equivalent tilted-strip proof and basis invariant

There is also a physical block proof that avoids chopping up a
near-linear floor into short residue rows. On each original
\(j\)-block \(j_0+t,\ |t|\le R\asymp\sqrt p\), use \(v=
\lfloor(j_0+t)^2/p\rfloor-\lfloor j_0^2/p\rfloor\). This is a
graph in the thin integral strip
\[
 |t|\le R,\qquad |v-(2j_0/p)t|\le2 .
\]
A convenient finite group is simply
\(\mathbb Z/(4R+1)\times\mathbb Z/K\), with fixed \(K>16\).
Map \((t,v)\) to \((t\bmod (4R+1),v\bmod K)\).
A genuine edge has a unique integer horizontal shift \(h\).
Any compatible true vertical shift \(k\) satisfies
\(k-\alpha h\in[-4,4]\) by the strip condition; thus its
mod-\(K\) value also has a unique lift. Opposite physical
edges consequently agree over the integers and the full
occupied cube is truly affine in \((t,v)\). The total
ambient size is already \(O(R)\). This compact quotient
argument requires no choice of a lattice basis.

For an alternative entirely in integer lattice coordinates,
a centrally symmetric strip of norm
\(\max(|t|/R,|v-\alpha t|)\) has successive lattice minima
\(\lambda_1,\lambda_2\) with \(\lambda_1\lambda_2\asymp1/R\)
(Minkowski's second theorem), and \(\lambda_2\ll1\) by a
vertical unit vector and \((1,\lfloor\alpha\rceil)\).

Here is the basis argument, also valid for any fixed number of
independent floor-digit coordinates in a thin strip of volume
\(\asymp R\). Take successively independent lattice vectors
\(b_i\) of respective norm \(\le\lambda_i\), and let
\(\Lambda_i=\operatorname{span}_{\mathbb R}(b_1,\ldots,b_i)
\cap\mathbb Z^d\). The rank-one quotients
\(\Lambda_i/\Lambda_{i-1}\) are torsion-free. For a generator
\(e_i\) of this quotient write \(b_i=m_i e_i+v_i\),
\(m_i\ne0,\ v_i\in\Lambda_{i-1}\); adjusting \(e_i\) by the
earlier basis gives
\(e_i=b_i/m_i+\sum_{j<i}\xi_j e_j,\ |\xi_j|\le1/2\).
Inductively \(\|e_i\|\ll_d\lambda_i\). At the end this is a
unimodular basis. Cramer's rule in the linear coordinates
taking the tilted strip to a fixed box bounds the \(i\)-th
basis coordinate of every physical point by
\(O_d(R\prod_{j\ne i}\lambda_j)=O_d(1/\lambda_i)\).
One may choose each torus side to be a constant multiple of
\(1+1/\lambda_i\), large enough that an occupied edge has
its unique true integer lift and opposite edges agree.
The total ambient group size is \(\asymp R\), including
an incomplete last physical block: no minimum number of
occupied entries is needed for that comparison.

On the physical strip the raw \(x_j\) is polynomial in \((t,v)\),
with homogeneous quadratic part \(t^2\); thus its \(f\)-score has
homogeneous degree-six part \(A t^6\). A genuine lifted shift
\((h,k)\) of an occupied cube satisfies
\(k=\alpha h+O(1)\), so for each fixed \(h\) it has \(O(1)\)
candidate \(k\)'s. When \(h=0\), raw graph injectivity gives
\(k=0\) exactly. Therefore the full torus \(U^6\) test costs
\(O(1/R)\) at zero and \(L/R^6\) at each nonzero atom, with the
same frequency (2) and width \(O(R^6)\). There are \(O(p/R)\)
actual blocks, each of ambient size \(O(R)\); their true total
capacity is \(O(p)\). This yields precisely (1) by the same
fourth-measure contraction, without any common lattice basis
or common quotient slope among physical blocks.

## 4. Published-result boundary

The [original Erdős–Turán paper](https://www.renyi.hu/~p_erdos/1941-01.pdf#page=1)
constructs and verifies the raw Sidon family. I did not find
an eighth-moment theorem there or in current work specifically
for the scalar coefficients \(f(x_j)\) of this family.
[Lai–Wu, v2, Proposition 2.2 and the graph formulation](https://arxiv.org/html/2611.32210v2#S2)
requires equality of the additional raw index sum in the
\((x,x^3)\) planar eighth moment; counting all possible raw
defects at height \(p^2\) does not give (1).
Likewise [Maldague's planar theorem](https://arxiv.org/abs/2612.07774)
is not the fixed scalar slice on this sparse input.
The usual finite-field completion does give
\(\sum_j e_p(a f(x_j))\ll_f\sqrt p\) for each nonzero \(a\)
at good \(p\), since \(f(x_j)\equiv f(j^2)\pmod p\).
At depth \(p^3\) the actual formula instead is
\[
 f(x_j)\equiv f(j^2)+p(2j-\lfloor j^2/p\rfloor)f'(j^2)
      +p^2(2j-\lfloor j^2/p\rfloor)^2 f''(j^2)/2\pmod{p^3}.
\]
The nonpolynomial integer carry occurs already in the
first lift. A finite-field Weil bound at \(p\) therefore
cannot simply be promoted to a scalar moment bound at \(p^3\).
