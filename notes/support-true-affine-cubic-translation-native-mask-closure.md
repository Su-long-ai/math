# Varying-slope affine pure-cubic translates exist over Q but fail the native physical mask

This is a discriminating test for the latest exact translated-score and joint BSG branches. One must not rule out **all** affine four-channel charts using the fixed-slope invariant. There are genuine affine polynomial examples before imposing native privacy. Nevertheless the original native score injection gives a separate rigorous obstruction to a polynomial-size affine pure-cubic translated chart.

## 1. A true varying-slope affine countermodel without the native mask

Take positive slope pairs
\[
 (a,b)=(243,1600),\qquad(c,d)=(484,1587).
\]
They satisfy \(a^3+b^3=c^3+d^3=L=4110348907\), \(ab=3\cdot360^2\), \(cd=3\cdot506^2\). For either pair \((u,v)\) write \(uv=3w^2\), take \(J=91080=\mathop{\rm lcm}(360,506)\), and use intercepts
\[
 A=Jv^2/w,\qquad B=-Ju^2/w .
\]
Both \((uT+A,vT+B)\) and \((uT-A,vT-B)\) are actual affine integer-root pairs and have cube scores \(L T^3+9J^2 L T\pm(A^3+B^3)\). Indeed \(u^2 A+v^2 B=0\) and \(u A^2+v B^2=3J^2 L\). For the two slope types the intercept pairs are
\[
 (647680000,-14939397),\qquad(453342420,-42166080).
\]
Their nonzero distinct cubic offsets \(C_1,C_2\) give four score polynomials with offsets
\[
 C_1,\ C_2,\ -C_2,\ -C_1.
\]
Thus they form two real exact-\(h\) leaves with \(h=C_1-C_2\ne0\), translated by \(U=-C_1-C_2\notin\{0,\pm h\}\). All eight raw affine functions are distinct and give positive pairwise distinct roots for sufficiently large integer \(T\) off a finite set; one can also select arbitrarily many parameters with roots disjoint between states by avoiding finitely many collisions per earlier parameter. This is not an example of score low doubling: the shared cubic polynomial gives the [bounded-difference expansion](support-true-joint-score-label-bsg-cube-and-carrier-tests.md) on any of these integer parameter sets.

The example uses genuinely different slopes in one translated edge and therefore explains why the fixed-slope intercept argument is not the full obstruction. It does not satisfy the native score mask.

## 2. An elementary algebraic obstruction at a usable native mark

Over a field of characteristic \(r>3\), consider four pure-cubic affine score polynomials with the same nonconstant coefficients and exactly the four offsets \(S,S+U,S-h,S+U-h\) (in any original rectangle orientation). Suppose their affine coefficients and actual chosen parameter are integral at the native prime \(r\), and **all eight affine raw slopes reduce nonzero modulo \(r\)**. In the original root-private chart with at least two states at that same prime, this nonzero-slope condition is automatic once coefficients and rational parameters are integral at \(r\) and each physical raw function is genuinely nonconstant: a zero reduced slope gives the same raw residue at both states, contrary to global original raw injectivity.

At either genuine native prime, two pairs of channels have equal score polynomials modulo \(r\), and the two opposite residue score groups are distinct because the other literal exact translation is a unit. We prove that one matched pair, in fact each in the nondegenerate case, has the exact same **unordered pair of individual cube polynomials** modulo \(r\).

Write a channel as
\[
 \alpha(T+\xi)^3+\beta(T+\eta)^3,\quad
 \alpha=u^3,\ \beta=v^3,\qquad \alpha\beta\ne0 .
\]
Let \(L=\alpha+\beta\) be the common leading coefficient.

* If \(L\ne0\), translate the parameter once, in the native field, to remove the common quadratic coefficient. Then \(\alpha\xi+\beta\eta=0\). The common linear coefficient is \(3R\), where \(R=\alpha\xi^2+\beta\eta^2\). If \(R=0\), then \(\xi=\eta=0\) in every channel (substitute \(\eta=-\alpha \xi/\beta\)); all their offsets would coincide modulo \(r\), contrary to the original transverse unit. For \(R\ne0\), a channel's constant coefficient \(C=\alpha\xi^3+\beta\eta^3\) satisfies
  \[
    C^2/R^3=L/(\alpha\beta)-4/L .
  \]
  Thus matched offsets \(C\) determine the unordered nonzero pair \(\alpha,\beta\). With a fixed ordering \(R\) determines the intercepts up to simultaneous sign, and \(C\) chooses the sign unless \(\alpha=\beta\), in which case changing the sign exchanges the two summands (the case \(\alpha=-\beta\) would give \(L=0\)). This proves equality of the unordered individual cubes.
* If \(L=0\), then \(\beta=-\alpha\) and the common reduced quadratic coefficient is \(D=3\alpha(\xi-\eta)\). If \(D=0\), all score polynomials vanish identically, again contrary to the transverse unit. Otherwise the common linear coefficient determines \(\xi+\eta\), and the matched constant coefficient determines \(\xi^2+\xi\eta+\eta^2\) after division by \(D/3\). This fixes the unordered \(\xi,\eta\). Then \(D\) determines \(\alpha\) up to the same swap, so again the unordered individual cube polynomials coincide.

Evaluating at any admissible actual parameter makes two distinct original physical roots share a cubic residue, violating signed score injectivity. The obstruction is exact over the residue field; it applies even at split primes and does not infer an affine chart from BSG. Denominators with bad reduction, or a genuinely constant root slot that is not private between states, are outside the indicated large-sample hypothesis.

In the numerical family above \(p=433\mid U,\ q=241\mid h\) are distinct genuine transverse divisors; at each of them the matching unordered individual cubes fail the actual native injective score mask. The [exact regression](../experiments/true_affine_cubic_translates_native_mask.py) checks the integer score identities, positivity and root-distinctness, both divisibility conditions, and the polynomial collisions in both residue fields. No unrestricted scalar closure is claimed.
