# The rational-graph slice is payable before any Newton-slope test

Support only, on the same real \((J,K,G)\) carrier and actual four roots of the [Walsh dichotomy](original-robust-walsh-prescribed-horizontal-dichotomy.md). This is independent of the parent surface's boundary profile. The remaining low-degree irreducible slices may still be genuine multisections over \(J\); the unrestricted count remains open.

Use actual \(j=x-y\), \(k=u-v\), \(g=P(x)-P(y)\), \(g-t=P(u)-P(v)\) on the original one-sign strict tail. At a fixed actual signed head \(z=x\) (or \(z=-y\)), write \(H_z(J)=G_z(J)-t\). It is the old monic cubic. Outside the \(L=M^{o(1)}\) exceptional signed heads where \(H_z\) factors over \(\mathbb Q\), it is irreducible: an integer root \(r\ne0\) divides \(t\), and for each \(r\) the condition on \(z\) is quadratic. Each exceptional fixed physical endpoint costs \(Ln\) true rows at the level.

## 1. Any nonconstant rational gap graph is paid at the **one** fixed head

Let a bounded-degree recovered absolutely irreducible slice factor have degree one in \(K\), so on it
\[
                  K=A(J)/B(J),\qquad A,B\in\mathbb Z[J]
\]
with no common nonconstant factor. The ratio has polynomial coefficient height by the bounded-degree point-minor recovery in the [two-boundary proof](original-two-chord-surface-boundaries.md); if too few actual points were available to recover it, they are already paid. Degree bounds below depend only on the fixed low-slice cutoff, not the growing parent degree. The constant graph is treated separately.

* If \(B\) is nonconstant, exact integrality of the actual gap gives \(B(j)\mid A(j)\). After excluding the finite poles, the nonzero resultant shows \(B(j)\) divides a fixed integer of polynomial height. There are only \(L\) actual \(j\)'s.
* If \(B\) is constant and nonzero, then \(A\) is nonconstant for a nonconstant graph. The actual cubic factorization \(k\mid H_z(j)\) gives \(A(j)=Bk\mid B H_z(j)\). If \(A,H_z\) are coprime, again a fixed resultant times \(B\) pays all \(j\)'s.
* Otherwise \(A=H_z U\) since \(H_z\) is irreducible (and monic, so \(U\in\mathbb Z[J]\)). The actual **lower** cofactor is
\[
          (g-t)/k=Q(u,v)=u^2+uv+v^2+\kappa=B/U(j).
\]
If \(U\) is nonconstant, its actual value is a divisor of \(B\), giving \(L\) choices of \(j\). If \(U\) is constant, the actual cofactor \(Q(u,v)\) is fixed; the positive-definite binary quadratic norm gives \(L\) possible physical lower pairs, after which their true score and \(t\) read the actual first chord at divisor cost. A zero norm on the signed positive tail has at most constant possibilities and causes no problem.

Each bounded set of \(j\)'s reads the first true chord using the fixed head and the second with boundedly many lifts from its gap and score. Thus the rational-graph slice cost is \(L\) at that one actual head, with no assumption on the parent Newton profile and no rational parametrization of an arbitrary multisection.

A vertical component \(J=j_0\) is already paid by the old complementary fixed true score. A constant graph \(K=k_0\) may be rich under **one** head; only these horizontal lines still need the genuine second signed-head argument. If a row is horizontal at both signed heads, apply exactly the original reasoning: at fixed \(x\) there are \(O(D)\) horizontal slice possibilities; after globally pricing the actual fixed \(K\)-planes, each \(F(J,k_0,G)\not\equiv0\), and horizontality at \(-y\) forces the distinct factor \(G-G_{-y}(J)\) of this polynomial. This pays at most \(L D^2n\) over the two-head pairs. If a row on a horizontal line at one head was already paid at the other, do not buy it again.

Consequently the low-degree slices remaining after this cut on both genuine signed heads are genuine **degree-at-least-two multisections in \(K\) over \(J\)**. In particular a global quadratic-in-\(K\) carrier that splits at its actual good signed heads into rational graphs is handled by this cut, even if its homogenized lower Newton polygon had both slopes 0 and 1. Globally over \(\mathbb Q(J,G)\), irreducible splitting after adjoining the first-chord midpoint discriminant is possible exactly when the root field contains that quadratic extension; this is a useful classification of the generic split branch, not a specialization hypothesis on every head.

## 2. An irreducible both-axis, two-slope regression cannot demand an empty small branch

The open [upstream pure-cube negative-energy tool](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/8113) supplies the genuinely positive, root-private tail family
\[
 (x,y;u,v)=(6s-5,\,6s-3;\,3s+2,\,3s-6),\quad
 t=126,\quad j=-2,\quad k=8 .
\]
It is a true fixed-defect affine line, already paid in the [actual line receiver](support-fixed-ordinary-defect-raw-surface-energy.md), not a counterexample to its \(Ln\) scale or the main eighth. It lies on the following irreducible both-axis carrier:
\[
 F=(8J+2K)G+tJ(K-8)+(J+2)K^2G+(K-8)J^2(G-t).
\]
Its constant coefficient in \(G\) is \(tJ(1-J)(K-8)\); none of \(J,J-1,K-8\) divides the leading coefficient, so the linear-in-\(G\) polynomial is irreducible. On the two distinguished boundary lines it vanishes identically. In the \(K\) profile at \(G=t\) its valuation vector is \((1,0,0)\); in the \(J\) profile at \(G=0\) it is also \((1,0,0)\). Thus both profiles genuinely have slopes 0 and 1 while this true same-level family carries \(\asymp n\) rows. A proof must pay such branches rather than forbid their existence. No fixed-power superlinear carrier is exhibited by this example.
