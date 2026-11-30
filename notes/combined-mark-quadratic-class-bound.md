# One combined squareclass pins the ordinary defect for any depressed cubic

**Unconditional arithmetic theorem.** Let \(M\ge2\), \(k,d\in\mathbb Z\),
\(d\ne0\), with \(|k|,|d|,|h|\le M^{C_0}\) for a fixed constant. Define
\[
 \begin{aligned}
 N(h)&=h(4d-h^3-4kh)/3,\quad V(h)=h^3+4kh-4d,\\
 W(h)&=(h^3-3kh-d)^2+12kh^4,\\
 {\cal T}(h)&=N(h)W(h).
 \end{aligned}
\]
For any prescribed class \(e\in\mathbb Q^\times/\mathbb Q^{\times2}\)
and every \(\eta>0\),
\[
 \#\{h\in\mathbb Z: |h|\le M^{C_0},\ {\cal T}(h)\ne0,\
                     [{\cal T}(h)]=e\}\ll_{C_0,\eta} M^\eta.           \tag{1}
\]
This is uniform even in polynomial-height \(k,d\), and includes the
singular case \(27d^2+16k^3=0\). No assertion about \([N]\) alone at
arbitrary \(k\) is implicit. For true normalized blocks \(N\) is an
integer, but (1) also holds for the indicated rational expression for
arbitrary integral \(h\).

## 1. Separation of the two marks

Suppose \(k\ne0\), \(27d^2+16k^3\ne0\), and a solution exists so
that the signed squarefree integer representing \(e\) has polynomial
height. We have
\[
 \begin{gathered}
 W(h)\equiv d^2\bmod h,\qquad \gcd(h,V(h))=\gcd(h,4d),\\
 W(h)\equiv(3d+kh)^2\bmod V(h),\qquad
 \operatorname{Res}_h(V,W)=d^2(27d^2+16k^3)^2\ne0 .
 \end{gathered}
\]
Indeed the remainder identity follows by setting \(h^3=4d-4kh\);
the resultant follows by evaluating the linear factor at the three
roots of the monic cubic \(V\). Outside the primes of
\(6de\,\operatorname{Res}(V,W)\) the three integers \(h,V(h),W(h)\)
are pairwise coprime in support, and their product has even valuation.
In particular there are only \(M^{o(1)}\) possible choices for
the two signed squarefree parts
\(\mu=\operatorname{sf}(h)\), \(\nu=\operatorname{sf}(W(h))\).
This uses just the divisor bound for a fixed polynomial-height
nonzero integer. Put \(h=\mu u^2\) with \(u>0\).

## 2. A quadratic splitting field, with **uniform** squareclass count

Choose \(t\) with \(t^2=-3k\), \(K=\mathbb Q(t)\) (possibly
\(\mathbb Q\)), and put
\[
       F_\pm=h(h\pm t)^2-d,\qquad W=F_+F_-.
\]
A prime ideal dividing both factors divides \(4t h^2\). Away from
\(2td\) this is impossible: if \(h=0\) modulo the prime then
\(F_+=-d\). Thus away from prime ideals over \(6kd\nu\),
\(\operatorname{ord}_{\mathfrak p}F_+\) is even, since
\(W=\nu v^2\) over \(\mathbb Q\). The number of possible parity
vectors for the nonzero principal ideals \((F_+)\) is \(M^{o(1)}\):
there are at most two ideals over each rational prime, and the
rational integer above has polynomial height.

Fix a parity vector. The number of *realized* squareclasses of
\(F_+\in K^\times/K^{\times2}\) above it is at most
\(\lvert\mathrm{Cl}(K)[2]\rvert\,[\mathcal O_K^\times:
\mathcal O_K^{\times2}]\). Indeed dividing any two representatives
gives a square fractional ideal; its square root has class of order
at most two, and after fixing that ideal class, element lifts differ
only by a unit modulo squares. The unit factor is absolutely bounded
in degree at most two. For the quadratic class group, genus theory
gives \(\lvert\mathrm{Cl}(K)[2]\rvert\ll 2^{\omega(D_K)}=M^{o(1)}\),
as \(|D_K|\ll |k|+1\); see also
[Fouvry–Klüners' quadratic-class-group notation and genus input](https://math.uni-paderborn.de/fileadmin-eim/mathematik/AG-Computeralgebra/Publications-klueners/ranks.pdf).
An elementary upper suffices: if \([\mathfrak a]^2=1\), conjugation
sends its class to itself, so \(\bar{\mathfrak a}=\alpha\mathfrak a\)
with \(N\alpha=\pm1\). In the \(+1\) case choose \(\alpha=\beta/\bar\beta\)
(use \(1+\alpha\), or a trace-zero element if \(\alpha=-1\)).
Then \(\beta\mathfrak a\) is conjugation-invariant. In its ideal
factorization equal split exponents and inert factors come from rational
fractional ideals, and each ramified exponent is relevant only modulo
two. The possible classes thus number at most \(2^{\omega(D_K)}\).
If there is a \(-1\) case, division by any one such representative
reduces all of them to \(+1\), costing at most a factor two. For \(K=\mathbb Q\)
the class factor is one.

Choose for each realized squareclass a single actual representative
\(\lambda=F_+(h_0)\). Its conjugates have polynomial size, *without*
assuming a small generator for an arbitrary ideal or a small regulator.
Every \(F_+\) in this class equals \(\lambda\gamma^2\) with
\(\gamma\in K\). Since \((\lambda\gamma)^2=\lambda F_+\) is integral,
\(\lambda\gamma\in\mathcal O_K\); with
\(C=|N_{K/\mathbb Q}(\lambda)|\in\mathbb Z_{>0}\) one has
\(C/\lambda\in\mathcal O_K\) and hence \(C\gamma\) integral.
All archimedean absolute values of \(\gamma\) are polynomially bounded:
use \(\gamma^2=F_+/\lambda\) and the polynomial upper bound and nonzero
integer norm of \(\lambda\) to bound inverses of its conjugates.

For fixed \(\mu,\lambda\) we have the inhomogeneous equation
\[
              \mu[u(h+t)]^2-\lambda\gamma^2=d .
\]
In \(L=K(\sqrt{\mu\lambda})\), of degree at most four, set
\[
 X=C\mu u(h+t)+\sqrt{\mu\lambda}\,C\gamma,\qquad
 Y=C\mu u(h+t)-\sqrt{\mu\lambda}\,C\gamma .
\]
They are algebraic integers, all conjugates polynomially bounded, and
\(XY=C^2\mu d\ne0\). No nonsplit-field or real-positivity hypothesis
is needed. The ideal \((X)\) divides the ideal of that nonzero rational
integer. There are uniformly \(M^{o(1)}\) such ideal divisors: factor the
rational integer and use at most four primes above each prime with
ramification at most four. For a fixed ideal the possible \(X\)'s differ
by units whose logarithmic absolute embeddings lie in a box of size
\(O_{C_0}(\log M)\); lower bounds come from \(XY\ne0\) and bounded \(Y\).
Differences of these logarithmic vectors for nontorsion ratios are
uniformly separated from zero in degree at most four: algebraic-integer
units with all conjugates bounded by 2 have minimal polynomials in a fixed
finite set, and absolute value one at every embedding implies torsion.
The torsion count is uniformly bounded in degree four. Packing gives
\(O_{C_0}((1+\log M)^4)\) possible units. This proves that \(X\) has only
\(M^{o(1)}\) possibilities without a class-group bound in the varying
quartic field. Each \(X\) fixes \(Y=C^2\mu d/X\), hence fixes
\(u(h+t)=\mu u^3+tu\), a nonconstant cubic in \(u\).
There are at most three \(u\)'s. Multiplying the divisor-size menus proves
(1) in the nonsingular case.

## 3. Singular fibres and pure cubes

If \(k\ne0\) and \(27d^2+16k^3=0\), set \(r=-3d/(4k)\).
Then \(k=-3r^2,\ d=4r^3\), and \(r\in\mathbb Z\): in lowest terms
the square of its denominator divides 3. Take \(t=3r\); now \(K=\mathbb Q\).
One has
\[
 N=-h(h-4r)(h+2r)^2/3,\qquad F_-=(h-r)^2(h-4r).
\]
Consequently \([{\cal T}]=[-hF_+/3]\) wherever nonzero.
Since \(\gcd(h,F_+)\mid d\), the squarefree parts of \(h,F_+\)
are both supported on the primes of \(6de\), giving divisor-many
choices. The same final binary factorization in §2 applies directly
with these two rational squareclasses. Thus there is no discarded
nonzero integer level.

If \(k=0\), \(W=(h^3-d)^2\). The nonzero class is simply \([N]\).
The [pure-cube argument](both-open-whole-defect-squareclass.md#1-a-given-class-at-an-exact-level-determines-divisor-many-ordinary-defects)
is elementary: \(\gcd(h,4d-h^3)\mid4d\) gives divisor-many squarefree
parts \(\mu,\nu'\) respectively. With \(h=\mu u^2,\ 4d-h^3=\nu'v^2\),
one has \(\mu^3(u^3)^2+\nu'v^2=4d\ne0\), bounded in the same
inhomogeneous binary norm manner. This completes (1) before any
character or actual-bank hypothesis is used.

## 4. Transfer to genuine crossed axes

In the actual fully locked inverse \(q\mid x-x'\), \(s\mid y'-y\).
At \(q\), the whole normalized \(h\) equals \(y'-y\) and
\(d=f(y')-f(y)\) modulo \(q\); similarly at \(s\) it is \(x-x'\) with
score \(f(x)-f(x')\). The genuine squared-cell deletion makes \(N\)
a unit square on each axis (exclude the bounded scale primes).
For either real chord put \(z\) equal to its upper signed endpoint,
\(w=h-z\) the negative of its other endpoint. As in the
[common virtual score formulas](shared-virtual-chord-moduli.md), \(zw=(h^3+kh-d)/(3h)\).
One has the identity
\[
              W(h)/h^2=(3z^2+4k)(3w^2+4k)
\]
when \(f(z)+f(w)=d,\ z+w=h\), by multiplying and substituting \(zw\).
Thus the right sides at the two actual marked primes are genuine
endpoint-tag products, not new independent random signs.

Both can be made **nonzero squares on the actual marked axes** with
constant cost in the positive lower. In the fixed-polynomial inverse
remove the at most two actual roots with \(3z^2+4k=0\) over the integers
at the beginning (a bounded number of individual frequencies has bounded
eighth norm). For the rest, each nonzero integer \(3z^2+4k\) has only \(O(1)\)
prime divisors in either polynomial-size band. If \(B_q\) is the set
of roots on which it vanishes mod \(q\), the positive exact expansion
of the eighth moment, charging one specified root position, gives
\(\sum_q\|F_{B_q}\|_8^8\ll T_8\), similarly for \(s\).
For all but a power-small fraction of labels the omitted norm is then
negligible, preserving the original full-order good label population.
For each good \((p,q,s)\), intersect its genuine retained \(Z\) with
these unit conditions and partition by the two Legendre signs of
\(3z^2+4k\) at \(q,s\). Minkowski picks one of the four subsets \(Y\)
with \(\|F_Y\|_8\gg T_8^{1/8}\). The [positive four-contact lower](independent-cross-prime-four-contact-inverse.md#1-common-retained-sets-and-positive-two-axis-splitting)
already works **per good triple**. Use \(Y\) for all actual positions
in that triple: pointwise \(U_p\ge |F_Y|^2/p-n\), while the portion
of \(\int |F_Y|^8\) on \(|F_Y|^2<C nP\) is
\(O_\eta(M^\eta n^4P^2)=o(T_8)\) by the binary fourth moment and the
strict parameter margin. The same positive axis splitting therefore has
the old lower up to a constant, with the same upper and divisor prunings
because all new sets are subsets of the old ones. Since both actual
endpoints have the same nonzero sign at each relevant prime, the
displayed identity shows \(W\), and hence \({\cal T}\), is a **unit square
at both**. In the [affine record normalization](record-primitive-both-open-reduction.md)
the positive splitting stays in the original primitive polynomial units;
form the extra signs on the actual injectively affine-transformed roots
and omit primes dividing the fixed-for-that-record scale. Polynomial
heights in the original record parameter suffice for the unit deletion;
its uniform binary fourth-moment and positive splitting estimates are
unchanged on these subsets. Thus the local refinement is also valid in
that stated record setting, without any claim for uncontrolled heights.

Finally at fixed \(p,d\), write \(B_h\) for any nonnegative genuine
horizontal profile and \(B_e=\sum_{h:[{\cal T}(h)]=e}B_h\) on
\({\cal T}\ne0\). Cauchy with (1) gives
\(\sum_e B_e^2\ll_\eta M^\eta\sum_h B_h^2\). In particular the
earlier per-colour horizontal energy saving gives a power-small relative
maximum class inside each true rich colour. The original paired
same-class or adaptive-class-menu bounds, and fixed-arity extraction
with no short multiplicative class relation, transfer exactly as in
the [pure-class cut](both-open-whole-defect-squareclass.md), now for the
single combined \({\cal T}\) and every fixed integral cubic after integer
depression. Nothing forces all the \({\cal T}\)'s into a short menu; the
class comparison does not by itself bound the whole unrestricted mean.

Quantitatively, summing the equal-class square on the \(p,d\)-only
projection costs \(O_\eta(M^\eta n^5)\) by the [ordinary horizontal
joint bound](global-horizontal-rational-predictors.md), even though
the marked lower there has scale \(T/(P^2(\log n)^{O(1)})\).
Summing it on the fully locked \(p,q,s,d\) projection instead costs
\(O_\eta(M^\eta n^4)\) by the [locked equal-horizontal bound](fully-locked-horizontal-polynomial-predictors.md),
including the separately controlled shared-root pairs; its marked lower
has scale \(T/(P^2QS(\log n)^{O(1)})\). These are distinct projections
and the second saving cannot be used as a bound for the first.

[Exact symbolic and finite tests](../experiments/combined_mark_quadratic_class_checks.py) check the eliminant, both factorizations, and the local endpoint formulas; the tests do not establish the uniform class count.
