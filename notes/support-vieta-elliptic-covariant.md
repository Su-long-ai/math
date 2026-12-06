# Literal Vieta collinearity covariant: mixed cubic classes and numerator splitting

Scope: one physical directional arm on the same clean original positive octet as
[the directional supplier](https://github.com/Su-long-ai/math/blob/1bb94e02703da38c7d52b04c465ab8937f04a086/notes/support-original-inert-directional-cross-primes.md).
This is a local decoder and a restriction on the actual numerator support,
not a bound on the joint class/prime-name menu, nor a signed lower.
The elliptic curve here is an auxiliary rational covariant of three **full**
scores, even for \(\kappa\ne0\); it does not identify the full raw nonpure
orbit with the Fermat cubic.

Write \(a,b\) for the two true binary scores on this arm, \(t=a-b\ne0\) for its
actual score lag (rename the original comparison's other lag if necessary),
and \(S=b+\lambda t\) for its literal third Vieta score. All variables have
polynomial height in the raw bound \(M\) for the fixed cubic. Define
\[
 D=(a+b+S)^3-27abS=t^2\Psi,\quad
 \Psi=9b(1-\lambda+\lambda^2)+(1+\lambda)^3t .
\]
Tests use this actual \(S\), not a modeled independent label. Work with
\(abD\ne0\), which is automatic on the directional pole chart below.

## 1. Split numerator primes

For any prime \(q\equiv1\pmod3\), \(q>3\), at which \(a,b,S\) are units and
\(q\mid\operatorname{num}(D)\), their three cubic residue classes in
\(\mathbb F_q^*/(\mathbb F_q^*)^3\) **coincide**. In particular it is not
enough to require that their product be a cube.

Indeed take cube roots \(\alpha,\beta,\sigma\in\mathbb F_{q^3}\). The exact
radical identity
\[
 D=\prod_{i,j\in\mathbb Z/3}(\alpha+\omega^i\beta+\omega^j\sigma)
\]
follows by grouping each three \(\sigma\)-factors, then expanding the
ordinary ternary cubic norm. Since \(D=0\) and \(27\) is a cube,
\(abS\) is a cube. Hence the three character exponents (sum zero in
\(\mathbb F_3\)) are either equal or all different. The latter makes the
three summands of any radical factor lie in distinct eigenspaces of the
\(\mathbb F_q\)-linear Frobenius on \(\mathbb F_{q^3}\). Three such nonzero
vectors cannot sum to zero. Equivalently these good split numerator primes
split completely in the relative extension generated over
\(\mathbb Q(\omega)\) by \(\sqrt[3]{a/S},\sqrt[3]{b/S}\).
At inert \(q\) away from the three scores, the \(\mathbb F_q\) units already
are cubes, so there is no corresponding restriction on which inert
numerator primes occur. A directional pole prime with
\(v_q(S)\not\equiv0\bmod3\) is ramified in the relative extension and is
**not** an instance of the numerator assertion.

## 2. One genuine mixed class gives an exact short rational palette

Put \(A=ab,\ L=a+b,\ U=L+S\). The binary cubic
\(F(u,v)=u^3+Cuv^2+Kv^3\), with \(C=-27A,\ K=27AL\), takes value \(D\)
at \((U,1)\). Its Hessian (normalized according to the displayed formula)
and Jacobian covariant are
\[
 H=-3Cu^2-9Kuv+C^2v^2,\quad J=F_uH_v-F_vH_u,\quad
 \Delta=-4C^3-27K^2=-27^3 A^2t^2.
\]
Direct expansion gives \(4H^3=J^2+27\Delta F^2\). At the stated actual
argument this is the rational point
\[
 (X,Y)=(4H(U,1),4J(U,1)),\qquad
 Y^2=X^3+B^2,\quad B=4\cdot3^6 A t D.
\]
If the single mixed cubic class \([ab\Psi]\in\mathbb Q^*/\mathbb Q^{*3}\)
is prescribed, then \([B]\) is prescribed because \(D=t^2\Psi\).
Choose its positive cube-free integer representative \(d\): reducing
all valuations modulo three gives \(B=d z^3\) for signed rational \(z\).
The height of \(z,d\), and of \(X/z^2,Y/z^3\), is polynomial in \(M\).
This gives bounded-height rational points on the **one** curve
\(Y'^2=X'^3+d^2\), with rational exact order-three point \((0,d)\).
[Dujella, Theorem 1.1 and Corollary 1.3](https://arxiv.org/pdf/2312.03655#page=2)
apply over the fixed field \(\mathbb Q\), uniformly in this
polynomial-height \(d\), and give only \(M^{o(1)}\) possible points
and therefore possible literal values
\[
 r=Y/B=Y'/d=J(U,1)/(3^6 A t D).
\]
In particular the short rational palette does not take \(t\), \(a\),
\(b\), or the marked prime as inputs. It does take the exact cubic
class as an input, and is not a bound on how many such classes occur.

## 3. An actual directional pole reads both genuine endpoint scores

A second direct expansion yields
\[
 \frac{J(U,1)}{-3^6 A} - L D
 =18A(3A-L^2+LS-S^2).
\]
On the actual directional prime \(q>3\) of the accepted branch,
\(a,b,t\) are \(q\)-units and \(v_q(S)=-e\), \(e=1,2\).
Then \(v_q(D)=-3e\), and the correction on the right has valuation
\(-2e\). Thus
\[
 r\equiv-(a+b)/t\pmod {q^e}.
\]
This is an actual native \(q\)-adic readout of the original score sum;
it does not require replacing the pair by an equal-modulus Vieta model.
Given the true lag \(t\), the actual marked \(q\), one physical root
on one of these binary pairs, and the single mixed class,
the \(M^{o(1)}\) choices for \(r\) give \(a,b\bmod q\). The missing root
on the first pair has at most three score-preimage residues since
\(f(y)=y^3+\kappa y\); when the dictionary is globally raw-isolated
at this \(q\), or the unknown root is restricted to the original
raw-isolated subset, each residue has at most one actual lift.
Recover the first exact score and then the other by the actual \(t\).
The opposite binary pair has \(M^{o(1)}\) complete raw realizations
using \(f(x)+f(y)=(x+y)(x^2-xy+y^2+\kappa)\) on its nonzero chart.

This prices one genuine directional arm, conditional on the two
named inputs \(q\) and the mixed class. It does not price the opposite
arm from that one class alone, nor may the locally branched \(q\) in
this section be chosen from the split numerator primes in §1.

## Verification

Run [the exact BigInt regression](https://github.com/Su-long-ai/math/blob/be71bf50630a16a11ae81b6252fbc161908f3f4d/experiments/check_support_vieta_elliptic_covariant.js).
The private pure octet from the directional supplier provides three
full physical readouts at \(11,23,29\); its score and lag equalities are
checked independently. The private nonpure octet with \(\kappa=7\)
checks the full crossed lag \(-120856\) and the literal nonpure
Vieta score at \(17\). Exact rational signed inputs also check both
polynomial identities. At seven split primes the exhaustive residue
check has 371,520 unit triples, with 7,656 numerator hits, including
5,104 in a common **nontrivial** cubic class. The latter explicitly
rules out the stronger false claim that each score must itself
be a cube at numerator primes.
