# Six-root CRT hexagons forced by excess over the sharp sixth moment

There is a six-root version of the [short eighth-moment CRT inverse](target-threshold-weighted-crt-walks.md#5-short-walks-at-small-prime-scales-eight-distinct-actual-roots). It reduces the missing sixth-moment estimate to actual distinct-root hexagons with two cyclic matching congruences. It uses a sharper nonreal spectral error, even with unequal weights and parallel actual edges. It does not establish the required arithmetic upper for those hexagons.

Let \(n=|A|\), \(A\subset[1,M]\cap\mathbb Z\), \(M\le n^C\), and \(P\) an integral cubic of polynomial coefficient height. Put \(T_j=\int|\sum_{x\in A}e(\alpha P(x))|^j\,d\alpha\). If \(T_6\ge n^{3+\delta}\), fix \(0<b\le a\) with \(4(a+b)<\delta\). Then for all but a power-small fraction of distinct prime pairs \(p\asymp n^a,q\asymp n^b\), there are
\[
                      \gg_{\eta,a,b,\delta} T_6 n^{-3(a+b)-O(\eta)}
\tag{1}
\]
ordered actual six-root zero-score CRT hexagons, with pairwise distinct actual roots and scalar values. They may repeat residue vertices. In suitable order write their roots as positive slots \(x_1,x_2,x_3\) and negative slots \(y_1,y_2,y_3\). They have
\[
                  y_i\equiv x_i\bmod p,\qquad y_i\equiv x_{i+1}\bmod q,
                  \qquad i\bmod 3,
\tag{2}
\]
and \(\sum P(x_i)=\sum P(y_i)\) exactly. Each fixed actual tuple has \(O(1)\) prime labels, by factoring two nonzero actual root differences. If \(T_8\ge n^{5+\delta}\), the hypothesis \(T_6\ge n^{3+\delta}\) follows from \(T_8\le n^2 T_6\). More quantitatively, a high phase band of amplitude \(\lambda=n^\sigma\) giving \(T_8/\log n\) contributes \(\gg T_8/(\lambda^2\log n)\) to \(T_6\), so that lower-density high amplitudes can give a larger sixth-moment excess.

## 1. Nonreal eigenvalues are bounded in number by the vertex dimension

Use the same actual-edge transfer \(\mathcal B=K U\) as in the eighth moment, with \(K=SS^*-\operatorname{diag}(b_e)\), where all amplitudes \(b_e>0\), and \(U\) is the phased Hermitian reversal. If the graph has \(N\) vertices, \(K\) has at most \(N\) positive eigenvalues, because its quadratic form is negative definite on \(\ker S^*\). Let \(\mathcal R=\operatorname{ran}K\). It is invariant under \(\mathcal B\), its compression \(K_{\mathcal R}\) is invertible Hermitian, and every nonzero generalized eigenspace of \(\mathcal B\) lies in \(\mathcal R\). Indeed the induced \(\mathcal B\) on the quotient is zero.

On \(\mathcal R\) the operator \(\mathcal B_{\mathcal R}\) is self-adjoint with respect to the nondegenerate indefinite Hermitian form
\[
                      [z,w]=\langle K_{\mathcal R}^{-1}z,w\rangle.
\]
This follows from \(K_{\mathcal R}^{-1}\mathcal B_{\mathcal R}=\Pi_{\mathcal R}U|_{\mathcal R}\), a Hermitian compression. Generalized eigenspaces at \(\lambda\) and \(\mu\) are orthogonal for this form if \(\lambda\ne\overline\mu\): on the latter eigenspace \((\mathcal B_{\mathcal R}-\bar\lambda I)^h\) is invertible, while for sufficiently large \(h\) its form adjoint annihilates the former space. Consequently the sum of generalized eigenspaces in the upper half-plane is totally isotropic, as is the sum in the lower half-plane. The projection of a totally isotropic subspace onto the positive component of the form is injective, so each of these subspaces has dimension at most the positive inertia of \(K\). There are therefore at most \(2N\) nonreal eigenvalues with algebraic multiplicity.

Together with the earlier nonreal radius \(\tau=\sqrt{A_0L_0}\), where \(-A_0 I\le K\le L_0 I\), this bounds the negative error in any even trace by \(2N\tau^{2k}\) rather than the number of actual oriented edges times that power. The real positive eigenvalue argument is unchanged.

## 2. Use the sixth moment, keeping all actual edges

Let \(d_p=n^{1-a},d_q=n^{1-b}\); as before \(w_v\) is the maximum of its actual degree and the relevant \(d_p\) or \(d_q\). Weight actual edges by \(b_e=(w_rw_s)^{-1}\), retaining all parallel edges. At a good prime pair the degree-square bounds from actual nonzero root differences give
\[
 s(\alpha)=\lambda_{\max}(H(\alpha))\gg_\eta
   \frac{|F(\alpha)|}{n^{1+\eta}\sqrt{d_p d_q}},\qquad
 A_0=(d_p d_q)^{-1},\quad L_0=d_p^{-1},\quad N=O(n^a).
\]
As in the earlier proof, phases with \(|F|<n^{(1+a)/2+3\eta}\) have \(T_6\)-contribution \(O_\eta(n^{3+a+O(\eta)})=o(T_6)\), by the scalar fourth moment. On the rest \(s\gg n^{2\eta}\tau\), so there is a positive real eigenvalue at least \(s/2\). Hence
\[
 \int \operatorname{tr}\mathcal B^6
    \gg_\eta \frac{T_6}{n^{6+O(\eta)}(d_p d_q)^3}
                      -O\big(n^a(A_0L_0)^3\big).
\]
After division by \(A_0^6\), the error is \(O(n^a d_q^3)=O(n^{3+a-3b})\), smaller than the main term \(T_6 n^{-3(a+b)-O(\eta)}\) when \(4a<\delta\).

Integration counts actual cyclically nonbacktracking walks with exact zero score and positive weights at most \(A_0^6\). The unrestricted count with an equal scalar value in two of the six slots is \(O_\eta(M^\eta n^3)\). For opposite signs cancel their scores and use the scalar fourth moment with \(O_P(n)\) choices of equal-score pair. Once opposite signs have no common score, a repeated same-sign score costs only boundedly many choices for its second root from the first, since a cubic has at most three preimages. Fix three actual roots after identifying that pair and leave an opposite signed pair with nonzero prescribed difference, completed by the divisor bound. These repeated-score walks are negligible by \(3(a+b)<\delta\). The remaining six distinct edges in cyclic order yield (2), since edge orientations alternate. Divisor-factor multiplicity uses one adjacent distinct root difference for each prime as in the eight-root case.

One can also use **any prescribed pair** of coprime moduli \(g_1\asymp n^a,g_2\asymp n^b\), including deep prime powers, if \(8(a+b)<\delta\), at the weaker lower bound \(T_6 n^{-6(a+b)-O(\eta)}\) on the true hexagons. Indeed the crude uniform degree-square norm on each part is \(O(n^2)\) since its degrees sum to \(n\) and the contribution of all floor weights is at most \(n^2\). Thus \(s\gg |F|/n^2\), while \(A_0,L_0,N\) are unchanged. The low-amplitude cutoff \(|F|<n^{1/2+a+b/2+3\eta}\) has sixth-moment mass \(O(n^{3+2a+b+O(\eta)})\), and the unweighted positive lower is now \(T_6 n^{-6(a+b)}\), compared to the same error \(n^{3+a-3b}\) and repeat bound \(n^{3+o(1)}\). This argument uses no primality and no degree-square average on the prescribed moduli. It does not make their product comparable to \(M\).

## 3. A signed symmetric tag and what remains

For a pure cube, (2) forces all elementary symmetric differences between the two actual triples to be divisible by \(pq\). It also forces the **ordered Vandermonde difference**
\[
 J=\prod_{i<j}(x_i-x_j)-\prod_{i<j}(y_i-y_j)
\]
to be divisible by \(pq\): modulo \(p\) use the identity matching, and modulo \(q\) the relative matching is a three-cycle, an even permutation. This signed invariant is meaningful in the actual cyclic order, whether or not the residues within a side are distinct.

The exact branch \(J=0\) costs \(O_\eta(M^\eta n^3)\). Fix the actual positive triple; its Vandermonde \(V\ne0\) is known. The three ordered signed factors of \(V\) list divisor-many possibilities for the three negative gaps. Consistent gaps determine the negative triple up to translation. Its positive-root cube sum is a strictly increasing function of that translation on the permitted positive interval, and its prescribed value therefore gives at most one remaining choice. The same subpower bound works for a general fixed cubic: the translation equation then has degree exactly three, with leading coefficient three times the leading coefficient of \(P\). The equal whole ordinary sum branch also costs \(O_\eta(M^\eta n^3)\) by the joint exact sixth moment (or the pair-sum product identity).

**A full cube class of this same-side difference product is also affordable.** For a distinct sorted positive triple \(y_1<y_2<y_3\), let \(u=y_2-y_1\), \(v=y_3-y_2\), and let \(\mathscr V(y)=uv(u+v)>0\) be its absolute Vandermonde. This is the product of three **differences**, not the product of the three pair sums used in earlier triple-score cuts. For every nonzero fixed scalar sum \(\ell=y_1^3+y_2^3+y_3^3\) and every prescribed positive cube class \(d\) (take its cube-free representative), there are \(O_\eta(M^\eta)\) such triples in the full positive height interval with \(\mathscr V(y)\in d(\mathbb Q^\times)^3\).

To prove this let \(g=\gcd(u,v)\) and write \(u=g u_0,v=g v_0\). The three integers \(u_0,v_0,u_0+v_0\) are pairwise coprime; dividing out \(g^3\) preserves the cube class. Assign each prime power of \(d\) to the one factor in that coprime triple where it occurs. In divisor-many choices write \(u_0=d_1r^3,\ v_0=d_2s^3,\ u_0+v_0=d_3t^3\) with \(\gcd(r,s,t)=1\). The homogeneous diagonal cubic \(d_1r^3+d_2s^3=d_3t^3\) has \(O_\eta(M^\eta)\) primitive positive possibilities by [Heath-Brown, Theorem 1.3](https://arxiv.org/pdf/2601.07817). Thus only subpower-many primitive gap shapes \((u_0,v_0)\) are possible.

For one shape write \(y=(z,z+g u_0,z+g(u_0+v_0))\). The remaining exact level is the homogeneous binary cubic
\[
              F(z,g)=z^3+(z+g u_0)^3+(z+g(u_0+v_0))^3=\ell .
\]
This binary cubic has no repeated factor. Its \(g=1\) derivative is a sum of three squared real shifts times \(3\), strictly positive on the real line; a nonreal repeated root would force its conjugate repeated as well, impossible for a cubic. It also has no root at infinity since its \(z^3\) coefficient is \(3\). If irreducible use the uniform primitive Thue bound of [Evertse, Theorems 6.1 and 6.4](https://pub.math.leidenuniv.nl/~evertsejh/jhethesis.pdf), which is \(\exp(O(1+\omega(|\ell|)))\) in fixed degree; split the common gcd of \((z,g)\) first, whose cube divides \(\ell\). If reducible, use an integral linear factor and choose its nonzero value as a signed divisor of \(\ell\). On that affine line the homogeneous quadratic cofactor is nonconstant, since otherwise it would be a multiple of the square of the linear factor; it supplies at most two points. This proves the pointwise bound with no restriction on additive structure of \(A\).

The same proof works for **any** signed cubic level \(\ell=\sum_{i=1}^3\epsilon_i y_i^3\ne0\). The gap shape enumeration is unchanged. In the signed binary cubic the \(z^3\) coefficient is a sum of three signs and hence nonzero. A repeated finite root would again have to be real, since otherwise its conjugate would also repeat. With all signs the same the derivative cannot vanish for three distinct shifts; otherwise a repeated root would give real shifted values \(r,s,t\) with both \(r^2+s^2=t^2\) and \(r^3+s^3=t^3\), up to reordering and an overall sign. If \(r,s\) are both nonzero, \(|r^3+s^3|\le |r|^3+|s|^3<(r^2+s^2)^{3/2}=|t|^3\), impossible. If one is zero the other two shifted values coincide, also impossible. Thus uniform Thue applies in the signed cases too.

Accordingly one may discard an arbitrary subpower list of Vandermonde cube classes for the negative triple **chosen after knowing the full actual positive triple** (including its own class), at a sixth-moment cost \(M^\eta n^3\). In the eighth moment, after fixing one actual singleton from each side, the respective triple levels differ by their prescribed scalar shift. The negative triple is still at a fixed positive level in a prespecified cube class, so the same argument costs \(M^\eta n^5\); the signed result also permits regrouping into two mixed-sign original triples as long as the prescribed level is nonzero.

The same bound is uniform for **polynomial-height rational affine cubes**, including ones with roots on both sides of the affine center. After clearing denominators use integral affine coordinates; the Vandermonde scales by a cube and the transformed exact scalar is homogeneous. The signed binary proof did not require a positive base \(z\). Except for the one root that has affine coordinate zero, no signed triple can have exact level zero by Fermat exponent three. Tuples touching that one root cost \(O_\eta(M^\eta n^3)\) in the sixth moment and \(O_\eta(M^\eta n^5)\) in the eighth by the corresponding scalar fifth/seventh moment from the divisor fourth bound and the supremum. This extension is not asserted for the extra linear term of a general depressed cubic. Equality modulo \(p,q\) of the ordered Vandermondes does not force their rational cube classes to agree.

**Fixed general cubics: an unconditional weaker bound on the same class.** For a fixed integral cubic, go to its integral depressed coordinates as usual, remove the possible single zero coordinate by the preceding marked-root estimate, and absorb the constant into the specified signed scalar level \(\Lambda\). The shape enumeration is still identical. For one shape the equation is
\[
                F_3(z,g)+K L_1(z,g)=\Lambda
\]
with \(F_3\) the signed homogeneous binary cubic above, \(L_1\) the corresponding sum of signed coordinates, and \(K\) a fixed coefficient. The leading \(z^3\) coefficient is nonzero, and \(F_3\) has distinct roots over \(\mathbb C\). If \(\Lambda\ne0\) the plane cubic is absolutely irreducible. Indeed a factorization would give a line, not a vertical line because of the \(z^3\) coefficient, and on \(z=\alpha g+\beta\) the \(g^3,g^2\) coefficients force \(F_3(\alpha,1)=0\), \(\beta\partial_z F_3(\alpha,1)=0\), hence \(\beta=0\). The constant term is then \(-\Lambda\), impossible. Uniform [Bombieri--Pila on an irreducible cubic](https://people.maths.ox.ac.uk/pila/Ovals.pdf) gives \(O_{P,\eta}(M^{1/3+\eta})\) actual lifts. Alternatively fixing \(z\) from the actual set leaves a cubic in \(g\), whose leading coefficient is a signed sum of cubes of the two different nonzero shifts \(u_0,u_0+v_0\), so one also has \(O(n)\).

For \(\Lambda=0\), \(K\ne0\), the only possible line factor is \(L_1=0\) by the same leading and linear coefficient tests; if it occurs, write \(F_3+K L_1=L_1(F_3/L_1+K)\). On the linear branch the signed ordinary sum and signed cubic sum both vanish, so the product of the three coordinates is zero by the sum-zero cubic identity. That branch was removed. The remaining nondegenerate homogeneous quadratic form \(F_3/L_1\) has fixed nonzero value \(-K\), with subpower-many lifts by the [uniform binary norm estimate](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform), after clearing rational denominators. If the line factor is absent the same plane-cubic estimate applies. The homogeneous \(K=0\) case was already proved. Thus the general fixed-cubic class has a pointwise bound \(O_{P,\eta}(M^\eta(1+\min(n,M^{1/3})))\), not the sharp affine-cube bound. On any special shape for which \(L_1\mid F_3\) the nonzero \(\Lambda\) case has divisor-many \(L_1\)'s and a nonconstant quadratic on each such affine line, giving subpower lifts there as well.

For nonzero \(J\), mere divisor averaging over the two primes does not give \(n^3\): the unrestricted six-root pool is \(O_\eta(M^\eta n^4)\). Nor can the separately known cut for one fixed auxiliary line force such a line from only two small-prime matchings. An \(O_\eta(M^\eta n^3)\) average bound on the actual hexagons for arbitrarily small fixed \(a,b\) would suffice to prove \(T_6\ll_\eta M^\eta n^3\) and then the desired \(T_8\ll_\eta M^\eta n^5\). This is a new concrete sufficient arithmetic estimate, not an assertion that it holds.

[Finite checksum](../experiments/crt_hexagon_vandermonde_checks.py): normalized gaps, the binary discriminants, and signed CRT Vandermonde invariance. These checks do not test the uniform estimate in Heath-Brown's theorem or the Thue estimate.

## 4. A small primitive-shape cut using both true turn moduli

The two matchings impose **different** projective linear restrictions on the actual gap direction, even without fixing a Vandermonde class. For the first actual triple set \(U=x_2-x_1,\ V=x_3-x_2\). For the other write \(y_2-y_1=g u,\ y_3-y_2=g v\), with \(g>0\) and \(\gcd(u,v)=1\). Assume the first triple is not all in one residue at either \(p\) or \(q\), so \(g\) is a unit at both primes by (2). Then
\[
                V u-U v\equiv0\pmod p,\qquad
        (U+V)u+V v\equiv0\pmod q .
\]
The first is projective matching to \((U,V)\), the second to its cyclic shape rotation \((V,-U-V)\). Each linear form is nonzero at its own prime, and CRT shows that these two constraints give a two-dimensional lattice of determinant \(pq\). No independence of their integer coefficient vectors is needed.

In the square \(\max(|u|,|v|)\le K\) there are \(O(1+K^2/(pq))\) **primitive** such vectors. If its lattice points span a line, there are at most two primitive vectors on that line. Otherwise use the two successive minima and the determinant bound on their product, as in the [defect-plane lattice argument](uniform-moment-defect-plane.md#2-the-anisotropic-dual-coefficient-height-and-second-minimum). Each primitive shape and fixed nonzero pure cubic level gives divisor-many actual lifts by the binary Thue argument of Section 3. Thus for pure or polynomial-height affine cubes this entire branch costs
\[
                    O_\eta\big(M^\eta n^3 (1+K^2/(pq))\big)
\]
at fixed \(p,q\), including all actual imposed turn congruences. In particular \(K\ll\sqrt{pq}\) is a sharp-scale stratum. If one of the primes sees all three first roots in one residue, it cannot be used in this shape determinant estimate without additional arithmetic. In the generic case of large primitive shapes the bound does not settle the hexagon average.

The [explicit primitive CRT hexagon family](genuine-primitive-crt-hexagon-family.md) gives genuine growing-prime examples outside the rational cube-class diagonal and with macroscopic ordinary and square difference. It is a pointwise limitation, not a weighted lower obstruction.
