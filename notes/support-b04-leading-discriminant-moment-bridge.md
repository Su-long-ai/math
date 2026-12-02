# The exact B04 leading field is a true moment and cross-gap norm

This connects the [exact B04 cubic correspondence](https://github.com/Su-long-ai/math/blob/research/aux-b04-cycle-monodromy/auxiliary/B04/CHECKPOINT-10-EXACT-CUBIC-SIX-CYCLE-NO-IDENTITY.md) to the [true moment-plane curve-cut](support-uniform-true-moment-plane-curve-escape.md) on the *same* actual roots. It is not a proof that quadratic fields of edges in an excessive packed cycle are independent.

Write \(f(X)=X^3+\kappa X\) and let
\[
 u=f(x)-f(y)-f(z)+f(w)\ne0,\quad
 j=x-y,\ j'=z-w,\quad
 m=x+y,\ m'=z+w ,
\]
all true roots, with distinct physical endpoints. With \(\alpha=j/j'\), \(L=(y-w)/j'\), define
\[
 A_1=2\alpha L+\alpha^2-1,\qquad
 A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1 .
\]
The exact correspondence at fixed \((u,\alpha,L)\) between \(W=w\) and \(W'=z=W+\delta\) is
\[
 A_2\delta^3+3A_1W\delta^2+
             (\alpha-1)(3W^2+\kappa)\delta=u .
\]
When the leading roots are simple, its three multipliers at infinity are \(1\) and the two roots of
\[
 A_2\mu^2+(-2A_2+3A_1)\mu+
                A_2-3A_1+3(\alpha-1)=0 .
\]
These assertions follow by substituting \(x=W+(L+\alpha)\delta,\ y=W+L\delta\), and leading \(\delta=(\mu-1)W\).

## 1. Intrinsic discriminant, independent of the recut

The quadratic's discriminant is \(9A_1^2-12A_2(\alpha-1)\). Multiplying by the square \(j'^4\), its integer representative is
\[
 \Delta=9jj'(m-m')^2
             -3(j-j')^2(j^2+jj'+j'^2).
\]
This follows either by expansion or by setting \(L+( \alpha-1)/2=(m-m')/(2j')\) before simplifying. Now put
\[
 S=x-y-z+w=j-j',\qquad Q=x^2-y^2-z^2+w^2=jm-j'm'.
\]
The **exact** same-row identity \(3(jm^2-j'(m')^2)=4u-(j^3-j'^3)-4\kappa S\), together with
\((jm-j'm')^2=jj'(m-m')^2+S(jm^2-j'(m')^2)\), gives
\[
                    \boxed{\Delta=9Q^2+12\kappa S^2-12uS.}
\]

Equivalently, with the true cross-gap product \(K=(x-y)(x-z)(w-y)(w-z)\), the [true moment-plane product identity](support-uniform-true-moment-plane-curve-escape.md) gives \(12K=S^4+3Q^2-4S(u-\kappa S)\) and hence
\[
                    \boxed{\Delta=36K-3S^4.}
\]
Thus the leading quadratic field label is intrinsic to the signed four-root record. Re-pairing the same two positive and two negative slots into other chords cannot make another independent quadratic field; reversing all signs negates \(S,Q,u\) together and leaves \(\Delta\) unchanged. A nontrivial extension corresponds to the nontrivial square class of this true integer, not the appearance of a square root in a changed coordinate chart.

## 2. Exact arithmetic consequences and two payable square-class subregimes

Every fixed exact \(\Delta\), and every supplied nonzero bounded-degree relation between \(\Delta\) and \(S,Q\) whose specialization is not identically zero, costs \(O_\eta(nM^\eta)\) actual rows at a fixed nonzero \(u\), by the true moment-plane cut. For a prescribed signed squarefree \(D\) the condition \(\Delta=D v^2\) instead gives the two exact norms
\[
       (3Q)^2-D v^2=12 S(u-\kappa S),
       \qquad (3S^2)^2+3D v^2=108K .
\]
Consequently the allowed \(Q\)'s at each fixed \(S\) with nonzero first right-hand side are subpower-many, uniformly in the varying quadratic field by the usual ideal/units argument. The at most two \(S\)'s giving zero right-hand side are already whole-line moment-plane cuts. A fixed nonzero \(K\) also gives only subpower-many \((S,\Delta,Q)\) at the class \(D\) by the second norm. This does **not** sum over all values of \(S\) or of \(K\).

At a good prime \(\ell\mid K\) with \(\ell\nmid S\), \(\Delta\equiv-3 S^4\bmod\ell\) so the splitting sign of the leading field is \(({-3}/\ell)\) there, regardless of \(\kappa,u\). If \(\Delta=Dv^2\) and \(\ell\) is inert in \(\mathbb Q(\sqrt{-3D})\) (away from \(6D\)), its valuation on \(K\) is even by the second norm. In fact any genuine cross equality mod such an inert \(\ell\) forces \(S\equiv0\bmod\ell\) by the first boxed congruence and the square-class assumption, and then forces the companion cross equality because \(S\) is the exact cross-pair sum difference. On pure cubes, at the different native primes \(p\mid u\) with \(p\nmid Q\) the same exact formula instead gives \(\Delta\equiv9Q^2\bmod p\), a square. One must distinguish these two sources of prime labels.

Two special budgets are immediate:
* Given a uniform polynomial-height bound \(|\Delta|\le H\), one fixed class \(|D|\ge H/L^2\) permits at most \(O(L)\) exact \(\Delta\)'s. It therefore costs \(O_\eta(LnM^\eta)\) per exact \(u\). This is an actual partner cutoff even for a class prescribed after learning the opposite full quartet, but requires a large squarefree part.
* For the split class \(D=1\) and the score subregime \(|12S(\kappa S-u)|\le L |Q|\), \(Q\ne0\), if \(\Delta=b^2\) then \(m_0=|b|-3|Q|\) is an integer with \(|m_0|\le L/3\). Each value gives \(6m_0|Q|+m_0^2=12S(\kappa S-u)\), a nonzero fixed-degree curve after taking one of the two signs of \(Q\). Hence also \(O_\eta((1+L)nM^\eta)\) at fixed \(u\). This is a near-square gate, not a proof that all split discriminants are near squares in that quantitative sense.

## 3. A precise conditional no-identity criterion for exact cycles

For a fixed true switch cycle, suppose \(\alpha_i\ne1\), all leading multipliers are simple and nonzero, each \(\Delta_i\) is nonsquare, and these square classes are linearly independent over \(\mathbb F_2\). A product of leading multipliers or inverse multipliers can then equal \(1\) only if every chosen \(\mu_i=1\). Indeed the compositum admits a quadratic sign flip acting on any chosen single factor and fixing the others. Flipping it in a product \(1\) would force its two distinct conjugate non-unity multipliers to agree.

For the sole surviving unit-multiplier branch the exact correspondence is
\[
 W'=W+\frac{u}{3(\alpha-1)}W^{-2}+O(W^{-3})
\]
before any further fixed scaling of \(W\). Inverse traversal changes the sign of this first nonconstant coefficient. Thus on an exact cycle with common original \(u\) and signs \(\epsilon_i=\pm1\), the first possible nonidentity term is a fixed nonzero multiple of
\[
                 u\sum_i\epsilon_i\frac{j_i'}{S_i}.
\]
If there is a prime for which one such rational summand has uniquely minimum valuation, this coefficient is nonzero. For example a uniquely maximal reduced denominator valuation suffices after common factors are cleared. This criterion does not assert that either discriminant independence or the private-denominator condition follows from the current common \(p,t,T\), lift/borrow, or rainbow labels. It is a sufficient condition for a **fixed exact cycle**, not a weighted count over growing prefixes.

[Exact regression](../experiments/check_support_leading_discriminant_moments.py) reconstructs the physical discriminant from the two formulas and independently checks all substitutions on actual integer tuples. The main estimate remains open.
