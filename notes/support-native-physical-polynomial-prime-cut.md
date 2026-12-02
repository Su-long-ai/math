# A true native-prime polynomial deletion and the B04 generic leading gates

This pays fixed algebraic failures at the original eighth scale; it does not manufacture a fixed polynomial from a rainbow cycle whose entire prefix is still moving.

Let \(f(X)=X^3+\kappa X\) (including \(\kappa=0\), and allowing polynomial-height integral \(\kappa\)). For a genuine native row put
\[
 F_0(x,y,z,w)=f(x)-f(y)-f(z)+f(w),\qquad u=F_0(x,y,z,w)\ne0.
\]
Keep marked primes \(p\mid u\) with injective, or uniformly bounded-multiplicity, reduction on the actual root support. A fixed balanced choice of the signs or of the omitted slot is not essential. Counts below are on the actual full normalized root support, not filled residue classes.

## 1. One further nonidentity in four true physical roots

Let \(H(x,y,z,w)\) be one prescribed nonzero integral polynomial of bounded degree and polynomial height in \(M\). Its coefficients may depend on the original input but not on the selected prime or on unexposed roots. If \(F_0\nmid H\) over \(\mathbb Q[x,y,z,w]\), then
\[
    \#\{(\text{true row},p):p\mid u,\ p\mid H(x,y,z,w)\}
           \ll_\eta M^\eta n^3.
\]
Consequently comparing these rows against other true rows at the same exact scalar costs \(O_\eta(M^\eta n^5)\), including a subpower menu.

Indeed \(F_0\) is geometrically irreducible: its leading homogeneous form is a smooth diagonal cubic in \(\mathbb P^3\), and is irreducible since nontrivial projective factors meet and would create singularities. A factorization of \(F_0\) would factor that leading form. The monic \(F_0\) as a polynomial in \(w\) is therefore coprime to \(H\) over \(\mathbb Q(x,y,z)[w]\). Hence \(R(x,y,z)=\operatorname{Res}_w(F_0,H)\) is nonzero of bounded degree and polynomial height. For a true triple with \(R\ne0\), the eligible primes divide that one nonzero integer; at each such prime \(F_0=0\bmod p\) fixes at most three \(w\) residues, and there are only boundedly many true values per residue. The \(R=0\) exact grid has \(O(n^2)\) true triples; for those choose \(w\) freely and give each row divisor-many possible primes from its nonzero exact \(u\). In both cases the count is \(n^3M^{o(1)}\). The other same-\(u\) row costs \(n^2M^{o(1)}\) by exposing two opposite-role roots then solving a fixed binary difference, including its off-diagonal definite norm at zero. This is not the same as a general composite sieve in free score variables.

## 2. Limited but useful actual-anchor adaptivity

The coefficients of \(H\) above may be chosen after exposing one or two of the retained true coordinates, as long as the specialized \(F_0\) does not divide the specialized \(H\) and the relevant specialized \(F_0\) is irreducible. Run the previous resultant after each actual anchor choice. For one anchor the highest homogeneous form in the other three variables is still smooth and irreducible; exact-zero resultants cost \(O(n)\) of the remaining two free true variables. For two anchors in the same original chord, the companion polynomial is a nonzero level \(f(z)-f(w)=g\), geometrically irreducible: a factor would give an affine line, whose coefficients force \(g=0\). A zero original chord level gives only \(O(n)\) possible anchor pairs and can be removed separately at the \(n^3\) marked-row scale. For the nonzero companion a nonzero resultant is now univariate; again exact-zero slices cost one variable. More general two-anchor observations require checking the corresponding specialized factorization rather than assuming it.

There is also a useful numerical three-anchor version. Expose actual \(x,y,z\), so \(F_0=f(w)-k\) with \(k=f(y)+f(z)-f(x)\). Outside the separately payable reducible \(f(w)-k\) case, one may prescribe any bounded-degree polynomial of polynomial height in \(w\), **nonzero modulo this cubic**, with coefficients depending arbitrarily on the three actual roots. The numerical resultant is a nonzero integer of polynomial height for each such triple. Hence this again gives only divisor-many native primes and boundedly many actual \(w\)'s per prime. For example every nonzero forecast of degree at most two in the omitted physical root qualifies. The reducible cases are already paid even on a fixed exact \(u\): a rational root \(v\) is integral, \(f(w)-f(v)=u\) gives divisor-many \(w,v\), and the other true triple takes at most \(nM^{o(1)}\) completions using a fixed opposite-role difference. None of these formulations allows choosing \(H\) arbitrarily after learning the test prime; the resulting numerical resultant could then be made divisible by that prime on purpose.

## 3. All genuine B04 leading degeneracies are fixed payable shapes

Use the actual B04 variables of [the leading discriminant bridge](support-b04-leading-discriminant-moment-bridge.md):
\[
 \alpha=(x-y)/(z-w),\qquad L=(y-w)/(z-w).
\]
On the geometric variety \(F_0=0\), the rational shape map \((x,y,z,w)\mapsto(\alpha,L)\) is dominant. Set \(z-w=1\), \(x=w+L+\alpha,\ y=w+L,\ z=w+1\). For every generic \((\alpha,L)\) with \(\alpha\ne1\), the equation becomes a quadratic in \(w\) with leading coefficient \(3(\alpha-1)\ne0\), so it has a geometric solution. Hence for **any** fixed nonzero polynomial \(h(\alpha,L)\) its substitution after clearing powers of \(z-w\) is not divisible by \(F_0\). This remains true after a single fixed true root anchor \(w=w_0\) with \(f'(w_0)\ne0\): using the variable \(R=z-w_0\), divide the exact zero-level equation by the **nonzero** geometric \(R\) in the chart and solve
\[
 A_2 R^2+3A_1 w_0 R+(\alpha-1)f'(w_0)=0 .
\]
A generic shape has \(A_2\ne0\) and the required nonzero constant, hence a nonzero geometric root \(R\). The finitely many critical anchors can instead be paid directly by fixing that coordinate. The irreducibility in §2 then allows one degree-bounded shape forecast per fixed true \(w_0\), still not per independent prime or per arbitrary long cycle prefix.

In particular the four B04 bad leading conditions
\[
 \alpha=1,\qquad A_2=0,\qquad
 9A_1^2-12A_2(\alpha-1)=0,\qquad
 A_2-3A_1+3(\alpha-1)=0
\]
are all \(n^5M^{o(1)}\)-payable on genuine marked comparisons. They are nonzero polynomials in the shape plane; the physical denominator \(z-w\) is already a unit on an endpoint-distinct injective prime support. After these trims every retained B04 edge has exactly three distinct nonzero leading multipliers and the unit branch is simple. This does not prove their quadratic fields are distinct or their cycle products nontrivial.

[Exact regression](../experiments/check_support_native_shape_resultant.py) verifies the true shape substitution and the nonzero leading gates. The generic scalar eighth remains open.
