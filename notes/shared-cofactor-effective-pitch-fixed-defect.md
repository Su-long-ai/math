# A predictor-free fixed cubic-defect cut from a large shared true cofactor

Let the actual root sets have size at most n and lie in \([-C M,C M]\) for fixed C. Put \(f(x)=x^3+\kappa x\). Write two true opposite pairs as \((X,Y),(Z,W)\) with signed exact scores \(hQ,uD\), where \(h=X-Y,u=Z-W,\ Q=X^2+XY+Y^2+\kappa,\ D=Z^2+ZW+W^2+\kappa\). Fix \(L=hQ+uD\ne0\). As usual tuples with an individual zero score cost \(O_\eta(M^\eta n)\) once: the other binary score is a fixed nonzero L, and the zero score costs \(O(n)\). Work otherwise.

The following bounds do not require a supplied score, shape or curve predictor, beyond the exact fixed L. They select large shared genuine cofactor divisors, not generic low-gcd tuples. Any common divisor \(d>0\) of the two true cofactors is a divisor of L, so selecting one or taking the union over all such actual d incurs only subpower cost. For each d put
\[
 r(d)=\prod_{p^e\Vert d}p^{\lfloor e/2\rfloor}.
\]

## 1. Pure cubes: pairwise allocation of the effective pitch

When \(\kappa=0\), put \(R(d,L)=r(d)\gcd(r(d),|L/d|)\). The absolute fixed-L count with this mark is
\[
 O_\eta\!\left(M^\eta n[1+M\sqrt{R(d,L)}/d]\right).
\]
In particular it is \(O_\eta(M^\eta n)\) whenever \(d/\sqrt R\gg M\). Every squarefree \(d\gg M\) qualifies; if d carries full L-valuations at every prime dividing r, then \(R=r\le\sqrt d\), so \(d\gg M^{4/3}\) suffices. The criterion treats the actual valuation distribution, not just squarefree d.

For fixed X, the condition \(d\mid Q(X,Y)\) imposes only divisor-many residue classes of Y modulo \(d/\gcd(X,r(d))\). Here is the local proof for \(p^e\Vert d\). Write \(v=v_p(X)\). If \(e\le2v\), any Y with \(v_p(Y)<\lceil e/2\rceil\) has valuation of Q exactly \(2v_p(Y)<e\), because the lowest-valuation square appears uniquely. Thus Y is zero modulo \(p^{\lceil e/2\rceil}\). If \(e>2v\), all actual solutions must have \(v_p(Y)=v\) by the same lowest-term argument. Divide by \(p^{2v}\); with the rescaled X a p-unit, the remaining quadratic has discriminant \(-3(X/p^v)^2\). At \(p\ne3\) it has at most two simple residue classes modulo \(p^{e-2v}\) (at 2 no roots; the unit-normalized polynomial is \(t^2+t+1\) modulo 2). At \(p=3\), a root modulo 3 has rescaled \(X\equiv Y\not\equiv0\), so \(Q=(X-Y)^2+3XY\) has valuation exactly one in those units. No higher exponent occurs and modulo 3 there is just one class. Multiplying back by \(p^v\) yields at least the pitch \(p^{e-v}\). Combining these cases gives the CRT modulus \(d/\gcd(X,r(d))\), with at most \(2^{\omega(d)}\) classes.

In each pair both actual roots, hence its gap, are divisible by its \(g_i=\gcd(X,r)\) or \(\gcd(Z,r)\) respectively, by that local argument. Its score is therefore divisible by \(dg_i\). Hence \(\gcd(g_1,g_2)\mid L/d\), and \(\operatorname{lcm}(g_1,g_2)\mid r\), giving \(g_1g_2\le R(d,L)\). Some true pair thus has \(g_i\le\sqrt R\). Sum over the two possibilities, choose that first actual endpoint at cost n, then use its true residue pitch at least \(d/\sqrt R\), with at most \(M^\eta(1+M\sqrt R/d)\) actual partners. The other pair has fixed nonzero score and costs subpower by the standard binary divisor factorization. This proves the bound, uniformly without a fixed sign of the individual physical coordinates.

## 2. Fixed nonzero linear term: anchor sparsity offsets singular quadratic pitch

For fixed \(\kappa\ne0\), the absolute fixed-L count with \(d\mid Q,D\) is
\[
 O_{\kappa,\eta}\!\left(
 M^\eta\max_{t\mid r(d)}
 \min(n,1+M/t^2)\min(n,1+Mt/d)\right).
\]
Consequently \(d\gg M^{3/2}/\sqrt n\) suffices for \(O_{\kappa,\eta}(M^\eta n)\). The constants in this line are not uniform for varying polynomial-height \(\kappa\).

Let \(\Delta(X)=3X^2+4\kappa\) and split the actual first endpoints by the maximum \(t\mid r(d)\) with \(t^2\mid\Delta(X)\), including \(\Delta(X)=0\) with \(t=r(d)\). There are divisor-many such t. For fixed X, \(d\mid Q\) gives
\[
           (2Y+X)^2\equiv-\Delta(X)\pmod{4d}.
\]
At an odd \(p^e\Vert d\), a quadratic root of a value of valuation \(2j<e\) is in at most two classes of pitch \(p^{e-j}\); in the zero case the pitch is \(p^{\lceil e/2\rceil}\). This follows by extracting \(p^j\) and using the unit square congruence. At 2 work modulo \(2^{e+2}\) for \(2Y+X\), where unit squares have at most four classes. Dividing the affine coefficient 2 loses one digit, still leaving pitch at least \(2^{e-\min(\lfloor e/2\rfloor,\lfloor\nu_2(\Delta(X))/2\rfloor)}\). The CRT therefore gives \(M^\eta\) classes of pitch at least \(d/t\), costing \(M^\eta\min(n,1+Mt/d)\) actual Y per X.

The same actual X satisfies \(3X^2+4\kappa\equiv0\pmod{t^2}\). At \(p\nmid6\kappa\) there are at most two simple classes modulo \(p^{v_p(t^2)}\). At each fixed exceptional p, if the modulus exponent exceeds \(b=v_p(4\kappa)\), then \(v_p(3)+2v_p(X)=b\); extraction and the same unit square congruence lose at most a fixed number of digits depending on \(\kappa\). Bounded lower exponents can be absorbed into that loss. Thus the CRT gives \(M^\eta\) anchor classes with pitch \(\gg_\kappa t^2\), costing \(M^\eta\min(n,1+M/t^2)\) actual X. Multiply, absorb the divisor-many t, and complete the other true nonzero binary score by divisors.

If \(t\le d/M\), the Y factor is bounded. Otherwise the product of the two uncapped nonconstant factors is \(M^2/(dt)<M^3/d^2\), which is \(O(n)\) under the stated threshold. Expanding with the caps, the one-factor terms are each \(O(n)\), so the product is \(O(n)\) uniformly. In both sections a union over qualifying d is absorbed by \(d\mid L\). No conclusion is drawn when no eligible common d occurs.
