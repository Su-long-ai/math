# Exact common score modulus gives short actual raw cylinders, including bad primes

**Original unrestricted cubic eighth moment: OPEN.** This is a receiver for a supplied congruence or a supplied cover by address cosets. It does not extract either one from an eighth-moment excess. The local estimates do not assume that the modulus is squarefree, that prime factors avoid the leading coefficient or discriminants, or that the raw residue classes are known before the score is specified.

Let \(f(X)=aX^3+bX^2+cX+d_0\) with fixed integer coefficients and \(a\ne0\), and put
\[
 I=b^2-3ac,\qquad D_s=\operatorname{disc}(f(X)-s).
\]
The invariant \(I\) vanishes exactly for a real/rational affine cube plus a constant (with a nonzero overall scalar); \(I\ne0\) means the two critical points are distinct over \(\mathbb C\). For an arbitrary \(p^k\), put
\[
 \ell_p(k,s)=\max\left\{0,\ 
    \left\lceil\frac{k-v_p(a)}3\right\rceil,\ 
    \left\lceil\frac{2k-v_p(2I)}4\right\rceil\ (I\ne0),\
    k-\left\lfloor\frac{v_p(D_s)}2\right\rfloor\ (D_s\ne0)\right\}.       \tag{1}
\]
The terms with the stated exceptional zero invariants are omitted. The exponent depends only on the score \(s\bmod p^k\) for purposes of the assertions when one chooses a fixed representative \(s\); different representatives may give valid different precision. No uniqueness of the representative or of the lift is needed.

## 1. Exact local cylinder

The actual integers satisfying \(f(x)\equiv s\bmod p^k\) belong to at most three classes modulo \(p^{\ell_p(k,s)}\).

To prove this, factor \(f(X)-s=a\prod_{i=1}^3(X-\alpha_i)\) in an algebraic closure of \(\mathbb Q_p\), with multiplicities. All valuations are extended with \(v(p)=1\). For a solution \(x\) not identically a root, put \(u_i=v(x-\alpha_i)\), and choose \(i\) maximizing \(u_i\). The first bound in (1) comes from
\[
 k\le v(a)+\sum_i u_i\le v(a)+3u_i.
\]
If \(I\ne0\), Vieta gives
\[
 \sum_{j<l}(\alpha_j-\alpha_l)^2=\frac{2I}{a^2}.
\]
All three \(u_j\) cannot exceed \(\tfrac12v(2I/a^2)\), since then all three squared pairwise differences have strictly larger valuation than the right-hand side. Thus at least one \(u_j\) is at most this threshold, giving
\[
 k\le v(a)+2u_i+\tfrac12v(2I/a^2)=2u_i+\tfrac12v(2I).
\]
If \(D_s\ne0\), the roots are distinct. In general \(v(\alpha_j)\ge-v(a)\): otherwise the leading term uniquely minimizes valuation in the relation \(f(\alpha_j)-s=0\). For the nearest index \(i\), ultrametricity gives \(u_j\le v(\alpha_i-\alpha_j)\) for \(j\ne i\), including the case \(u_i=u_j\). The omitted one of the three root differences has valuation at least \(-v(a)\). Since \(D_s=a^4\prod_{j<l}(\alpha_j-\alpha_l)^2\), we obtain
\[
 \sum_{j\ne i}u_j\le \tfrac12v(D_s)-v(a),\qquad
 u_i\ge k-\tfrac12v(D_s).
\]
The claimed bound on the nearest distance is immediate for an exact integer root by using that root itself. If two integers use the same index, their difference has valuation at least the maximum of these lower bounds, hence at least its ceiling by integrality. Therefore each index supplies at most one class of the claimed pitch. This proof includes all bad primes. In particular it never assumes that a pure cube has three distinct local roots at its critical score.

For fixed \(1\le g\le M^{C_0}\) and an actual score residue \(s\), define
\[
 q_s=\prod_{p^k\parallel g}p^{\ell_p(k,s)}.
\]
We have \(q_s\mid g\), and CRT gives at most \(3^{\omega(g)}=O_{C_0,\epsilon}(M^\epsilon)\) actual classes modulo \(q_s\). Uniformly in \(s\),
\[
 q_s\ge (g/|a|)^{1/3},\qquad
 q_s\ge g^{1/2}/|2I|^{1/4}\quad(I\ne0).                         \tag{2}
\]
The extra score-sensitive option is
\[
 q_s\ge \frac{g}
 {\prod_{p^k\parallel g}p^{\min(k,\lfloor v_p(D_s)/2\rfloor)}}\quad(D_s\ne0). \tag{3}
\]
This can retain almost all of \(g\) when the actual score class is unramified, even for composite \(g\); no count of hypothetical lifts is used. The worst root exponents in (2) are sharp locally: for \(f(X)=X^3\), \(s=0\), \(g=p^{3m}\) the raw pitch is \(p^m\); for \(f(X)=X^3+3X^2\), \(s=0\), \(g=p^{2m}\), \(p>3\), the zero branch has all roots \(p^m\mathbb Z\) and not a higher raw precision. Such a branch can occupy arbitrarily many residues at any larger raw pitch.

## 1b. Full cylinders and uniform division of the genuine score gcd

One can replace the necessary classes by at most three full classes at each prime, still of pitch at least \(p^{\ell_p(k,s)}\), but with possibly different exponents. This refinement lets us actually divide the score map and keep an integral polynomial.

For a nearest root \(\alpha_i\), put \(\gamma_{ij}=v(\alpha_i-\alpha_j)\), with \(\gamma_{ii}=+\infty\) (also \(+\infty\) for duplicate roots). For actual \(x\), ultrametricity and the nearest choice give
\[
 v(x-\alpha_j)=\min\{v(x-\alpha_i),\gamma_{ij}\}.
\]
Indeed if the distance valuations differ their smaller value is the valuation of the root difference, and if they agree the root difference can only have at least that valuation. If all roots are nonintegral, all the values \(v(x-\alpha_j)=v(\alpha_j)\) are constant on integer \(x\), and the fibre is either empty or all integers. In the latter case split at the precision (1); the at-most-three-class result already proves this split has size at most three.

Otherwise, the maximal distance valuation for integer \(x\) is nonnegative. For each used index define
\[
 \beta_i=\min\{t\ge0:v(a)+\sum_j\min(t,\gamma_{ij})\ge k\}.
\]
It exists because the summand with \(j=i\) tends to infinity and every summand is continuous nondecreasing. Every actual \(x\) assigned to this index has \(v(x-\alpha_i)\ge\beta_i\). It also has \(v(x-\alpha_i)\) at least the *unrounded* maximum in (1), which gives differences divisible by \(p^{\ell_p(k,s)}\). Thus they occupy one class of exponent
\[
 e_i=\min\{k,\ \max(\ell_p(k,s),\lceil\beta_i\rceil)\}.
\]
This class is entirely in the fibre. For \(e_i=k\) this follows from the polynomial congruence modulo \(p^k\). Otherwise take an actual centre \(x_0\) assigned to \(i\); any integer \(y\equiv x_0\bmod p^{e_i}\) has \(v(y-\alpha_i)\ge\beta_i\), so \(v(y-\alpha_j)\ge\min(\beta_i,\gamma_{ij})\) for every \(j\). This proves the full-class claim. Nested or duplicate classes can be removed. Exact integer roots obey the same argument by starting with the zero-distance valuation \(+\infty\).

CRT now covers the entire fibre by \(3^{\omega(g)}\) full raw cylinders \(r+q\mathbb Z\), whose individual pitches divide \(g\) and are all multiples of \(q_s\). If \(G(h)=f(r+qh)\), then \(G(h)-s\) is divisible by \(g\) for every integer \(h\). The degree-three Newton finite-difference expansion consequently gives
\[
               \frac{6}{g}\big(f(r+qh)-s\big)\in\mathbb Z[h].              \tag{7}
\]
The factor \(6\) is only to convert the binomial basis to integral coefficients; it is not a modulus loss in the integer root set. If \(\gcd(g,6)=1\), even the unmultiplied quotient is integral by this same identity. The actual scores shrink by the factor \(g/6\), the raw length is \(O(1+M/q)\), and the balanced integer moment on that cylinder is unchanged exactly. In a lattice-address coset the translated score homomorphism also divides by \(g\) literally, so one may use (7) without increasing its rank, rescaling that homomorphism by the harmless factor \(6\). This is a conditional normalization inside a supplied true coset, not a license to apply it to an arbitrary quantized geometric shape.

## 2. Integer eighth moment preserved, with the short length rather than original height

For \(A_s=\{x\in A:f(x)\equiv s\bmod g\}\), write \(n_s=|A_s|\). Given \(q_s\) as above,
\[
 n_s\ll M^\epsilon(1+M/q_s),\qquad
 T_8(A_s)\ll_{f,C_0,\epsilon} M^\epsilon(1+M/q_s)n_s^4.        \tag{4}
\]
For the first assertion count the actual classes. For the second, on one class write the **actual** \(x=r+q_s h\). The new roots \(h\) lie in an interval of length \(O(1+M/q_s)\) and \(f(r+q_s h)\) is a cubic of height \(M^{O_{f,C_0}(1)}\) there, even after translating the interval to the origin. This reparametrization gives an exact bijection on the original integer eight-tuples within the class. The proof of [Hughes--Wooley, Theorem 4.1 / (4.2)](https://arxiv.org/pdf/1911.12262), not an assertion of uniformity in its statement, gives the bound \(M^\epsilon(1+M/q_s)n_{s,r}^4\) for the individual class. Indeed its support-length factor comes only from the auxiliary exact linear \(2+2\) equation (4.4); the remaining divisor arguments use the maximum *height of a nonzero integer difference*. That height is polynomial in \(M\) here. The zero-difference cases use fixed polynomial degree and not coefficient bounds. Apply Minkowski in \(L^8\) over the true classes, then Cauchy to \(\sum_r\sqrt{n_{s,r}}\), absorbing the subpower number of classes. This prices also the mixed original octets in \(A_s\); it does not discard them.

For any set of actual score-residue fibers occupied by \(A\), let \(N_s=1+M/q_s\). Expanding the original moment by its residue tuples, all terms with \(s_1+\cdots+s_4\not\equiv s_5+\cdots+s_8\bmod g\) vanish. For the remaining terms use Hölder and (4), obtaining the exact upper receiver
\[
 T_8(A)\ll M^\epsilon
 \sum_{\substack{s_1+\cdots+s_4=s_5+\cdots+s_8\bmod g}}
        \prod_{i=1}^8 N_{s_i}^{1/8}\sqrt{n_{s_i}}.              \tag{5}
\]
One may replace these weighted residue correlations by the coarser Cauchy bound if only the number of occupied fibers is supplied. Large residue collision energy is not asserted to give an inverse small-residue cover.

## 3. Application to a genuine lattice-score address space

Suppose the actual root addresses \(z_x\) in a lattice \(\Gamma\) satisfy \(\pi(z_x)=f(x)-s_0\) with \(\pi\) integer-valued, and occupy \(H\) affine cosets of \(\Gamma\cap U\), for a rational real subspace \(U\). If \(\pi(\Gamma\cap U)=g\mathbb Z\) with \(g>0\) of polynomial height, each such coset has one actual score residue \(s\) modulo \(g\). With \(\nu=2\) in the nonpure case and \(\nu=3\) in the pure case, (2)--(5) imply
\[
 \begin{split}
 n &\ll M^\epsilon H(1+M/g^{1/\nu}),\\
 T_8(A)&\ll M^\epsilon H^4(1+M/g^{1/\nu})n^4.                  \tag{6}
 \end{split}
\]
For example, if \(H=M^{o(1)}\), and \(g\gtrsim(M/n)^\nu\), this gives the desired fifth scale for that supplied branch. If \(\pi(\Gamma\cap U)=0\), each coset has just one exact integer score, hence at most three true roots. The validity of (6) is about the actual occupied cosets, not the volume, an inferred effective rank, or cosets of a different sublattice. The conditional application is to a real block of supplied large common-gcd score directions, not a replacement for selecting a cheap missing modulus in the [physical Hermite argument](https://github.com/Su-long-ai/math/blob/db9fc6d1212933f69a7cf4261b8a348a180bbac5/checkpoints/original-cubic-occupancy-hermite-physical-kernel.md).

A useful bookkeeping distinction when the maximizer comes from \(\Gamma_{d^3}=\{z:d^3\mid\pi(z)\}\): the projection of \(\Gamma\) onto \(U^\perp\) and the projection of \(\Gamma_{d^3}\) need not be the same lattice. Their index is exactly
\[
 [\Gamma:\Gamma_{d^3}+(\Gamma\cap U)]
 =\frac{\gcd(d^3,g)}{\gcd(d^3,g_\Gamma)},\qquad
 \pi(\Gamma)=g_\Gamma\mathbb Z.
\]
This follows by taking the preimage under \(\pi\) of \(d^3\mathbb Z+g\mathbb Z\) inside \(g_\Gamma\mathbb Z\). Thus a quotient-coset bound for the modular lattice cannot be transferred to the true observed addresses silently. Establishing a sufficiently small true \(H\) remains a separate requirement.

The [exact regression](../experiments/original-score-modulus-raw-cylinders.py) checks the precision and class cap for pure and nonpure cubics, includes ramified and nonunit leading coefficients at \(2,3,5\), checks genuinely composite moduli and exact true-moment reparametrizations. These are finite checks of the stated interfaces, not verification of any unsupplied structure.
