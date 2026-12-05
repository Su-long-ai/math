# Pure-cube true carriers for the relative-discriminant / old-phase separation

The two-sided obstruction and exact old mixed-phase collision in [the relative-discriminant note](support-relative-discriminant-old-mixed.md) also have **pure cube** versions at the genuinely root-count-scaled old prime and critical height. These are original positive integers, not residue-model cubics. They are not claimed to violate the scalar fifth-power bound.

## 1. Two complete integer families at one true signed level

For \(f(x)=x^3\), choose positive \(a,h\) and put
\[
 B_h(u)=6hu^3,\quad C_h(u)=6hu^2,\qquad
 R_{a,h}(u)=(a,B_h(u)-h,C_h(u),B_h(u)+h)
\]
in ordered signs \((+,-,-,+)\). The signed level is exactly \(a^3+2h^3\) because
\[
 (B_h+h)^3-(B_h-h)^3=6hB_h^2+2h^3,\qquad C_h^3=6hB_h^2.
\]
With two true early parameters \(m>5r>0\), set
\[
 a=m^2-4mr-r^2,\ h=(m+r)^2,\qquad
 a'=m^2+4mr-r^2,\ h'=(m-r)^2.
\]
All four constants are positive and the two rosters \(R_{a,h}\), \(R_{a',h'}\) share the same exact level
\[
 T(m,r)=a^3+2h^3=(a')^3+2(h')^3
       =3m^6+75m^4r^2-15m^2r^4+r^6.                         \tag{1}
\]
The equality also follows by taking the equal ordinary totals \(a+2h=a'+2h'\) and using the displayed Pythagorean parameters.

The old primes \(p>3\) used here are split in \(\mathbb Q(\mu_3)\). Indeed if \(p\mid T(m,r)\) with \(r\) a unit, then \(m,h,h'\) are nonzero modulo \(p\). If \(p\equiv2\bmod3\), the two ratios \(a/h,a'/h'\) must agree, as both are cube roots of \(-2\). However \(a-a'=-2(h-h')\) and \(h-h'=4mr\ne0\); their common ratio would be \(-2\), impossible since \(p>3\). Literal \(H,Q\) and the four veto/transport charts are all defined at these split primes; no inert-only **upper** is invoked.

## 2. Getting the old prime at the critical scale, not a huge-parameter lift

Let the good prime bank consist of primes \(p\) for which \(T(X,1)\) splits into six simple roots (one can take all primes splitting completely in its splitting field). The Chebotarev density theorem gives \(\gg P/\log P\) such primes in \([P,2P]\); they are used only to construct explicit integer families, and no distribution assumption on the original arbitrary sets is used.

For any root \(\alpha\bmod p\) of \(T(X,1)\), let \(\Lambda_{p,\alpha}=\{(m,r)\in\mathbb Z^2:m\equiv\alpha r\bmod p\}\), of determinant \(p\). Except for \(O(P/(\log P)^4)\) primes in the entire bank, **none** of these lattices contains a nonzero vector of norm less than \(\sqrt P/(\log P)^2\): count the \(O(P/(\log P)^4)\) possible nonzero vectors once, and each such fixed vector has only \(O(1)\) prime divisors \(p\in[P,2P]\) of the nonzero integer \(T(m,r)\). This uses \(T(X,1)\) irreducible over \(\mathbb Q\) (also checked exactly), and \(T(m,0)=3m^6\). The polynomial height here is \(O(P^3)\).

For a surviving large prime, a shortest nonzero vector \(v\) in \(\Lambda_{p,\alpha}\) has norm between \(\sqrt p/O((\log p)^2)\) and \(O(\sqrt p)\); the upper follows by a square pigeonhole on the residue \(m-\alpha r\). It is primitive in the full lattice and extends to a basis. Subtract the nearest multiple of \(v\) from the other basis vector so its orthogonal component has length \(p/|v|\) and its parallel component is at most \(|v|/2\). Hence we have a basis of norm \(O(\sqrt p(\log p)^2)\). Round a point sufficiently deep in the positive cone \(m>5r>0\), at distance of this order from zero and a large fixed multiple of it from the cone boundaries, in that basis. This gives a true \((m,r)\) in the cone of size \(O(\sqrt p(\log p)^2)\). Since \(0<r<p\), (1) is nonzero and genuinely divisible by the selected \(p\), fixed before any roster parameters. Consequently \(h,h',a,a'\ll p(\log p)^4\).

Choose roster parameters in an interval of length \(\asymp p^{1/3}/(\log p)^2\) around that value so all raw roots are positive and \(O(p^2)\). The 257 signed-isolation, literal four-view, and \(H\ne0\) polynomial gates have been checked modulo the irreducible sextic \(T(m,1)\) in characteristic zero. Indeed after scaling by \(r^2\) the gates are homogeneous and may be tested at \(r=1\); each gate has a coefficient in its two roster parameters that is not divisible by the sextic. A cleared Bézout identity excludes only finitely many rational primes per gate. At every surviving selected \(p\), each gate is a genuinely nonzero polynomial, hence with \(O(1)\) exceptional source parameters after which it excludes only \(O(1)\) target parameters. Distinctness conflicts in either raw or score residues from any already selected endpoint also cost \(O(1)\) new parameter values; all moving functions have degree at most 9. Thus a small constant fraction in each roster can be packed as one Cartesian product, protecting the early fixed heads, with all relevant scores/raw roots up to sign isolated in one ambient \(A\). As before the simultaneous constraints \(p\nmid t_S\) for all 14 intermediate physical paired exchanges cost \(O(1)\) target parameters per source, since the proper nonempty subsums of the three moving signed scores are nonconstant polynomials. Pad freely with fresh signed raw/score residues to have \(n\asymp p\), \(M\asymp n^2\). Both real roster sizes are \(\gg n^{1/3}/(\log n)^2\).

For any first two noncollinear genuine reference differences from the left roster the two actual relative labels on the right restrict to a rank-two affine projection of its coefficient plane: the determinant is \(2(a^3-(a')^3)^2\) in the bases of [the complementary Lorentz pairing](support-relative-discriminant-old-mixed.md#3-scale-growing-true-absence-of-a-bounded-relative-menu-from-coherent-phases-or-recut-transport). Those two plane coordinates have degrees precisely 18 and 24 in the target parameter. Consequently any one nontrivial linear direction has at most 24 target parameters per exact value without changing the first four source roots, the true fifth target root, or the exact \(t\). A fixed finite family of native phase sectors or bounded-order colors can retain a constant fraction by pigeonhole, without giving a short exact relative menu. This neither asserts high scalar excess nor claims the same result for a prescribed exact field-value cell of large-order characters.

## 3. An actual exact old mixed collision for pure cubes

At \(p=397\), \((m,r)=(46,5)\) gives \(a=1171,h=2601,a'=3011,h'=1681\) and the common exact \(t=36798298813\). Choose left parameters \(286,294\) and right parameters \(60,332\). Use their 14 actual raw roots and the padding raw root 5 as the **same** ambient input \(A\). Its raw and cubic score residues are isolated up to sign. Each of the four cross records is fully physical, with all four literal native views live, and only the full/empty paired recuts keeping \(p\mid t_S\).

Using the actual opposite-lower-port \(H,Q\) normalization of CP50, both right targets give \((293,391)\) at the first source and \((113,96)\) at the second. Their old forward chord score colors \(190,111\) have the common bank count \(3\) in this same \(A\); the source counts are respectively \(3,2\). Nevertheless the exact relative discriminant using those two real sources has residues \(109\) and \(359\) at the same old prime. In particular these genuine rooted data give the failure of deterministic residue descent also for pure cubes, even with the matched row weights and fixed five known roots. No extra fixed target alternate score plane is being asserted.

[Runnable pure-gate and true-collision regression](../experiments/check_support_relative_discriminant_old_mixed_pure.py).
